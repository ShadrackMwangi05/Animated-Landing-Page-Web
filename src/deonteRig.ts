type Point = [number, number]
type Part = { image: HTMLCanvasElement; x: number; y: number }
const point = (x: number, y: number): Point => [x, y]
const rad = Math.PI / 180
const mix = (a: number, b: number, t: number) => a + (b - a) * t

const hem: Point[] = [[164,522],[172,506],[185,493],[209,473],[233,454],[241,476],[255,491],[276,498],[301,513],[327,523],[353,535]]
const trouserSeam: Point[] = [[291,502],[315,521],[302,555],[286,585],[270,616],[237,640],[190,672],[177,680]]
const frontCuff: Point[] = [[75,619],[98,621],[114,603],[135,609],[151,619],[165,635],[175,650],[193,670],[207,674]]
const backCuff: Point[] = [[334,648],[348,639],[365,626],[379,611],[391,593],[399,574],[403,555],[413,550]]
const sleeveSeam: Point[] = [[297,251],[275,291],[266,329],[254,368],[234,406],[225,432],[231,459],[247,482],[272,502]]

const legs = [
  { hip: point(279,501), knee: point(319,577), ankle: point(389,611), seam: point(12,-36),
    lengths: [87, 84], neutral: 272, pitch: 43, offset: .5,
    pants: [...trouserSeam.slice(0,5), ...backCuff, [339,537], [325,532], [307,520]] as Point[],
    shoe: [...backCuff, [467,551], [467,735], [302,735], [304,670]] as Point[],
    sole: [[337,710],[350,725],[376,724],[402,708],[431,671],[450,625],[455,596]] as Point[],
  },
  { hip: point(233,499), knee: point(171,571), ankle: point(127,637), seam: point(32,30),
    lengths: [94, 88], neutral: 229, pitch: -31, offset: 0,
    pants: [[96,554],[151,533],[171,519],[179,507],[191,494],[211,478],[235,459],[246,485],[265,502], ...trouserSeam, ...[...frontCuff].reverse(),[95,594]] as Point[],
    shoe: [...frontCuff,[203,735],[0,735],[0,608]] as Point[],
    sole: [[6,640],[25,662],[59,690],[91,711],[117,722],[135,724],[152,716],[165,700]] as Point[],
  },
]

function path(ctx: CanvasRenderingContext2D, points: Point[]) {
  ctx.beginPath()
  points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))
  ctx.closePath()
}

function prepare(source: HTMLImageElement, polygon: Point[], half?: Point[]): Part {
  const x = Math.max(0, Math.floor(Math.min(...polygon.map(p => p[0]))))
  const y = Math.max(0, Math.floor(Math.min(...polygon.map(p => p[1]))))
  const image = document.createElement('canvas')
  image.width = Math.ceil(Math.max(...polygon.map(p => p[0]))) - x
  image.height = Math.ceil(Math.max(...polygon.map(p => p[1]))) - y
  const ctx = image.getContext('2d')!
  ctx.translate(-x, -y)
  path(ctx, polygon)
  ctx.clip()
  if (half) { path(ctx, half); ctx.clip() }
  ctx.drawImage(source, 0, 0)
  return { image, x, y }
}

function halfPlane(knee: Point, side: Point, hip: Point, upper: boolean): Point[] {
  const sign = Math.sign((hip[0] - knee[0]) * -side[1] + (hip[1] - knee[1]) * side[0]) * (upper ? 1 : -1)
  const [dx, dy] = [-side[1] * sign, side[0] * sign]
  const [x, y] = knee
  return [-30, 30, 30, -30].map((s, i) => {
    const depth = i < 2 ? -.05 : 30 // overlap the antialiased edge at the knee
    return [x + side[0] * s + dx * depth, y + side[1] * s + dy * depth]
  })
}

function draw(ctx: CanvasRenderingContext2D, part: Part, origin: Point, target: Point, angle: number) {
  ctx.save()
  ctx.translate(...target)
  ctx.rotate(angle)
  ctx.drawImage(part.image, part.x - origin[0], part.y - origin[1])
  ctx.restore()
}

// Map the bone axis and the shared knee edge onto the new pose in one affine transform.
function bone(ctx: CanvasRenderingContext2D, part: Part, joint: Point, axisEnd: Point, side: Point, to: Point, toEnd: Point, toSide: Point) {
  const [ux, uy] = [axisEnd[0] - joint[0], axisEnd[1] - joint[1]]
  const [vx, vy] = side
  const [ax, ay] = [toEnd[0] - to[0], toEnd[1] - to[1]]
  const [bx, by] = toSide
  const det = ux * vy - uy * vx
  ctx.save()
  ctx.translate(...to)
  ctx.transform((ax * vy - bx * uy) / det, (ay * vy - by * uy) / det, (bx * ux - ax * vx) / det, (by * ux - ay * vx) / det, 0, 0)
  ctx.drawImage(part.image, part.x - joint[0], part.y - joint[1])
  ctx.restore()
}

function kneeFor(hip: Point, ankle: Point, [upper, lower]: number[]): Point {
  const dx = ankle[0] - hip[0], dy = ankle[1] - hip[1]
  const reach = Math.hypot(dx, dy)
  const stretch = Math.max(1, (reach + 1) / (upper + lower))
  const a = upper * stretch, b = lower * stretch
  const distance = (a * a - b * b + reach * reach) / (2 * reach)
  const bend = Math.sqrt(Math.max(0, a * a - distance * distance))
  return [hip[0] + (dx * distance - dy * bend) / reach, hip[1] + (dy * distance + dx * bend) / reach]
}

export function createDeonteRig(canvas: HTMLCanvasElement, source: HTMLImageElement) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const torso = prepare(source, [[113,240],[199,180],[270,160],[329,232],[378,277],[384,536], ...[...hem].reverse(),[127,534]])
  const sleeve = prepare(source, [...sleeveSeam,[291,511],[379,512],[390,263],[323,246]])
  const head = prepare(source, [[72,0],[425,0],[425,124],[332,125],[322,141],[290,150],[265,174],[270,199],[216,212],[200,179],[72,179]])
  const braids = prepare(source, [[286,129],[325,111],[426,124],[431,209],[431,240],[291,239],[258,181]])
  const articulated = legs.map(leg => ({
    ...leg,
    thigh: prepare(source, leg.pants, halfPlane(leg.knee, leg.seam, leg.hip, true)),
    shin: prepare(source, leg.pants, halfPlane(leg.knee, leg.seam, leg.hip, false)),
    sneaker: prepare(source, leg.shoe),
  }))

  return (phase: number, step: number, breathing: number, facing: number) => {
    const weight = Math.min(1, step)
    const sway = Math.cos(phase * 2 * Math.PI)
    const rise = -5 * weight * (1 - Math.cos(phase * 4 * Math.PI)) / 2 + breathing
    const lean = (sway * 1.75 * weight - 1.5 * weight) * rad
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.translate(300,16)
    ctx.scale(facing < 0 ? 1 : -1, 1)
    ctx.translate(-233,0)

    ctx.save()
    ctx.translate(234,735)
    ctx.scale(1,.10)
    const shadow = ctx.createRadialGradient(0,0,8,0,0,173)
    shadow.addColorStop(0,'#0c1819ad')
    shadow.addColorStop(1,'#0c181900')
    ctx.fillStyle = shadow
    ctx.fillRect(-173,-173,346,346)
    ctx.restore()

    for (const leg of articulated) {
      const p = (phase + leg.offset) % 1
      const planted = p < .6
      const t = planted ? p / .6 : (p - .6) / .4
      const swing = (1 - Math.cos(t * Math.PI)) / 2
      const stride = planted ? mix(-78, 78, t) : mix(78, -78, swing)
      const lift = planted ? 0 : 58 * Math.pow(Math.sin(t * Math.PI), 1.35)
      const pitch = planted ? mix(12, -25, t) : mix(-25, 12, swing)
      const angle = (leg.pitch + pitch * weight) * rad
      const sin = Math.sin(angle), cos = Math.cos(angle)
      const bottom = Math.max(...leg.sole.map(([x, y]) => (x - leg.ankle[0]) * sin + (y - leg.ankle[1]) * cos))
      const ankle: Point = [leg.neutral + stride * weight, 731 - bottom - lift * weight]
      const hip: Point = [leg.hip[0], leg.hip[1] + rise]
      const knee = kneeFor(hip, ankle, leg.lengths)
      const axis = Math.atan2(ankle[1] - hip[1], ankle[0] - hip[0])
      const seamAngle = axis - Math.PI / 2
      const sign = leg.seam[0] * (leg.ankle[1] - leg.hip[1]) - leg.seam[1] * (leg.ankle[0] - leg.hip[0]) > 0 ? 1 : -1
      const seamWidth = Math.hypot(...leg.seam) * sign
      const seam: Point = [Math.cos(seamAngle) * seamWidth, Math.sin(seamAngle) * seamWidth]
      draw(ctx, leg.sneaker, leg.ankle, ankle, angle)
      bone(ctx, leg.thigh, leg.knee, leg.hip, leg.seam, knee, hip, seam)
      bone(ctx, leg.shin, leg.knee, leg.ankle, leg.seam, knee, ankle, seam)
    }

    ctx.save()
    ctx.translate(251,490 + rise)
    ctx.rotate(lean)
    ctx.translate(-251,-490)
    draw(ctx, torso, [0,0], [0,0], 0)
    // The visible sleeve and braids lag slightly behind the weight shift.
    draw(ctx, sleeve, [297,271], [297,271], (-sway * 2.3 * weight) * rad)
    draw(ctx, braids, [281,143], [281,143], (sway * 3.4 * weight - breathing * .45) * rad)
    draw(ctx, head, [235,185], [235,185], (-sway * 1.1 * weight + breathing * .25) * rad)
    ctx.restore()
  }
}
