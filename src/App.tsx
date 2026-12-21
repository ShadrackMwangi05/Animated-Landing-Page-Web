import { useEffect, useRef, useState } from 'react'
import type { PointerEvent, RefObject } from 'react'
import deonteImage from './Deonte.webp?inline'
import { createDeonteRig } from './deonteRig'

const navigation = [
  ['Home', '#home'], ['About', '#about'], ['Experience', '#experience'], ['Contact', '#contact'],
]

function Icon({ name, size = 18 }: { name: 'arrow' | 'down' | 'left' | 'pause' | 'play' | 'cursor'; size?: number }) {
  const paths = {
    arrow: 'M4 12h15m-6-6 6 6-6 6', down: 'M12 4v15m-6-6 6 6 6-6',
    left: 'M20 12H5m6 6-6-6 6-6', pause: 'M9 5v14m6-14v14',
    play: 'm8 5 12 7-12 7Z', cursor: 'm5 3 14 9-7 1-3 7Z',
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

function SpeedMark() {
  return <svg aria-hidden="true" width="29" height="23" viewBox="0 0 29 23" fill="currentColor"><path d="M8 1h9L9 22H0zM20 1h9l-8 21h-9z" /></svg>
}

const towers = [
  { x: 5, y: 467, w: 55, h: 152 }, { x: 66, y: 511, w: 30, h: 108 },
  { x: 104, y: 443, w: 68, h: 176 }, { x: 177, y: 500, w: 40, h: 119 },
  { x: 226, y: 522, w: 54, h: 97 }, { x: 289, y: 490, w: 33, h: 129 },
  { x: 329, y: 458, w: 47, h: 161 }, { x: 383, y: 503, w: 58, h: 116 },
  { x: 449, y: 465, w: 42, h: 154 }, { x: 500, y: 421, w: 66, h: 198 },
  { x: 574, y: 495, w: 35, h: 124 }, { x: 617, y: 455, w: 50, h: 164 },
  { x: 673, y: 518, w: 39, h: 101 },
]

function Palm({ x, y, scale, color }: { x: number; y: number; scale: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill={color}>
      <path d="M-6 0C3-72 11-140 0-220l8-2C23-151 18-70 7 0Z" />
      <path d="M4-219C-19-245-55-248-85-231c32-4 54 1 83 15-36-11-70 3-82 29 22-16 49-23 78-25-26 10-42 30-42 52 12-21 30-37 52-50 0 20 7 39 23 54-7-24-13-42-19-56 24 10 45 29 57 52-1-27-20-48-51-55 31-6 59 2 80 19-10-24-43-38-82-24 23-24 46-29 67-28-32-11-56-1-70 24-5-27-20-44-44-49 17 14 29 32 39 54Z" />
    </g>
  )
}

function Landscape({ layer }: { layer: number }) {
  return (
    <svg viewBox="0 0 720 850" preserveAspectRatio="none" className="h-full w-[max(50vw,32rem)] shrink-0 lg:w-[max(50vw,45rem)]" aria-hidden="true">
      {layer === 0 && <>
        <path fill="#edba94" d="M0 288h130l-29 7H0zm321-22h267l-43 9H369zM0 344h235l-38 8H0zm492 31h228v8H449zM105 405h274l-45 7H137z" />
        <path fill="#c88570" d="M0 505 62 489l54-28 39 12 75-38 57 9 63-47 52 20 43 37 43-10 61 29 37-6 52 32 82 6v111H0Z" />
        <path fill="#a97066" d="m0 538 80-27 54 8 80-28 53 4 63-28 38 16 45-20 71 38 52 4 35 18 54-10 95 25v88H0Z" />
        <path fill="none" stroke="#efb594" strokeWidth="2" opacity=".65" d="m213 491 54 4 63-28 38 16m45-20 71 38 52 4" />
      </>}
      {layer === 1 && <>
        <path fill="#4b7271" d="M0 582h720v47H0z" />
        {towers.map(({ x, y, w, h }, i) => (
          <g key={x}>
            <path fill={i % 3 === 0 ? '#658583' : i % 3 === 1 ? '#547676' : '#436666'} d={`M${x} ${y+9}h${w*.22}v-9h${w*.54}v9h${w*.24}v${h-9}H${x}Z`} />
            <path fill="#345858" opacity=".65" d={`M${x+w-10} ${y+9}h10v${h-9}h-10z`} />
            {Array.from({ length: Math.floor((h - 24) / 17) }, (_, row) => <path key={row} fill="#e8ba87" opacity={row % 3 === 1 ? '.59' : '.35'} d={`M${x+8} ${y+20+row*17}h${Math.max(w-24, 6)}v3h-${Math.max(w-24, 6)}z`} />)}
          </g>
        ))}
        <path fill="#305555" d="M0 602h720v31H0z" />
        <Palm x={193} y={614} scale={.6} color="#3c6461" />
        <Palm x={462} y={612} scale={.51} color="#3b605d" />
        <Palm x={648} y={612} scale={.73} color="#345953" />
      </>}
      {layer === 2 && <>
        <path fill="#273e3e" d="M0 616h720v234H0z" />
        <path fill="#ba8871" d="M0 617h720v11H0z" />
        <path fill="#526361" d="M0 628h720v23H0z" />
        <path fill="#314747" d="M0 653h720v41H0zM0 739h720v2H0z" />
        <path fill="#1e3334" d="M0 808h720v42H0z" />
        <path fill="none" stroke="#82918a" opacity=".45" d="M0 635h720M0 647h720M0 705h720M0 778h720" />
        <path fill="#cca489" opacity=".65" d="M-18 735h75l-9 4h-75zm180 0h75l-9 4h-75zm180 0h75l-9 4h-75zm180 0h75l-9 4h-75zm180 0h75l-9 4h-75z" />
        <path fill="#a49584" opacity=".45" d="M95 648h3l-62 59h-4zm203 0h2l-17 59h-3zm205 0h3l24 59h-4zm183 0h3l65 59h-4zM-34 648h3l65 59h-4z" />
        <path stroke="#253f3c" strokeWidth="4" fill="none" d="M126 626v-119q0-18 19-18h11m414 137V503q0-18-19-18h-13" />
        <path fill="#ebad78" d="M146 487h19v5h-19zm384-4h19v5h-19z" />
        <Palm x={79} y={630} scale={1.06} color="#213f3d" />
        <Palm x={633} y={630} scale={.91} color="#244441" />
        <path fill="#213f3d" d="M0 619h28l16-6 13 3 20-7 14 5 23-4 16 9h22v7H0zm553 0h22l13-8 22 4 20-7 18 7 16-5 25 9h31v7H553z" />
      </>}
    </svg>
  )
}

const deadZone = 0.09
const clampOffset = (value: number) => Math.min(1, Math.max(-1, value))
const layerSpeeds = [.25, .6, 1]

function useStageMotion(stage: RefObject<HTMLDivElement | null>, paused: boolean) {
  const input = useRef({ offset: 0, last: -Infinity, touchStart: null as number | null, touch: false })
  const stopped = useRef(paused)
  useEffect(() => { stopped.current = paused }, [paused])

  useEffect(() => {
    const node = stage.current
    if (!node) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const mobile = matchMedia('(hover: none), (pointer: coarse), (max-width: 767px)')
    const tracks = node.querySelectorAll<HTMLElement>('[data-track]')
    const canvas = node.querySelector<HTMLCanvasElement>('[data-rig]')!
    const actor = node.querySelector<HTMLElement>('[data-actor]')!
    const clock = node.querySelector<HTMLElement>('[data-clock]')!
    const tile = tracks[0].firstElementChild!
    const measureTile = () => Math.max(tile.getBoundingClientRect().width, 1)
    let width = measureTile()
    const sizeObserver = new ResizeObserver(() => { width = measureTile() })
    sizeObserver.observe(node)
    let actorVisible = true
    const viewObserver = new IntersectionObserver(([entry]) => { actorVisible = entry.isIntersecting })
    viewObserver.observe(actor)
    let draw: ReturnType<typeof createDeonteRig>
    const image = new Image()
    image.onload = () => {
      draw = createDeonteRig(canvas, image)
      if (draw) {
        draw(0, 0, 0, -1)
        actor.dataset.ready = 'true'
      }
    }
    image.src = deonteImage
    let frame = 0
    let lastTime = 0
    let cycle = 0
    let speed = 0
    let facing = -1
    let travel = 0
    let phase = 0
    let walk = 0
    let breath = 0
    let renderedHalt = false
    let previousStatus = ''
    function tick(now: number) {
      const dt = lastTime ? Math.min((now - lastTime) / 1000, .05) : 0
      lastTime = now
      frame = requestAnimationFrame(tick)
      const halted = reduced.matches || stopped.current
      if (!halted) cycle = (cycle + dt) % 9.8
      const manual = now - input.current.last < (input.current.touch ? 1700 : 600)
      const automatic = cycle < 3.7 ? -.67 : cycle < 4.2 ? 0 : cycle < 8 ? .67 : 0
      let target = halted ? 0 : manual ? input.current.offset : mobile.matches ? automatic : 0
      if (Math.abs(target) < deadZone) target = 0
      speed = halted ? 0 : speed + (target - speed) * (1 - Math.exp(-dt * 7))
      if (Math.abs(speed) < .002 && !target) speed = 0
      if (target && Math.abs(speed) > .035 && Math.sign(speed) === Math.sign(target)) facing = Math.sign(target)
      travel += speed * dt * 235
      tracks.forEach((track, i) => {
        const distance = travel * layerSpeeds[i]
        const wrapped = ((distance % width) + width) % width
        const offset = `translate3d(${-wrapped}px,0,0)`
        if (track.style.transform !== offset) track.style.transform = offset
      })
      const magnitude = Math.abs(speed)
      walk = halted ? 0 : walk + (Math.min(1, magnitude * 1.55) - walk) * (1 - Math.exp(-dt * 11))
      if (!halted) {
        phase = (phase + dt * Math.min(1, magnitude * 3) / .82) % 1
        breath = (breath + dt / 3.1) % 1
      }
      if (draw && actorVisible && (!halted || !renderedHalt)) {
        draw(phase, walk, halted ? 0 : (1 - walk) * Math.sin(breath * Math.PI * 2) * 2.5, facing)
        renderedHalt = halted
      }
      const status = halted ? 'Paused' : Math.abs(speed) < .06 ? 'Idle' : facing < 0 ? 'Moving left' : 'Moving right'
      if (status !== previousStatus) {
        clock.textContent = status
        previousStatus = status
      }
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      sizeObserver.disconnect()
      viewObserver.disconnect()
      image.onload = null
    }
  }, [stage])

  function drive(offset: number, touch = false) {
    Object.assign(input.current, { offset: clampOffset(offset), last: performance.now(), touch })
  }
  function track(event: PointerEvent<HTMLDivElement>) {
    if (event.target instanceof Element && event.target.closest('button')) return
    const { width } = event.currentTarget.getBoundingClientRect()
    if (event.pointerType === 'touch') {
      if (input.current.touchStart !== null) drive((event.clientX - input.current.touchStart) / (width * .24), true)
      return
    }
    const actor = event.currentTarget.querySelector<HTMLElement>('[data-actor]')!
    const actorBounds = actor.getBoundingClientRect()
    const actorCenter = actorBounds.left + actorBounds.width / 2
    drive((event.clientX - actorCenter) / (width / 2))
  }
  function touchStart(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'touch' || (event.target instanceof Element && event.target.closest('button, a'))) return
    input.current.touchStart = event.clientX
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  return {
    drive,
    pointerEvents: {
      onPointerMove: track, onPointerDown: touchStart,
      onPointerUp: () => { input.current.touchStart = null },
      onPointerCancel: () => { input.current.touchStart = null; input.current.last = -Infinity },
      onPointerLeave: (event: PointerEvent<HTMLDivElement>) => {
        if (event.pointerType !== 'touch' && !input.current.touch) input.current.last = -Infinity
      },
    },
  }
}

function Environment() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[linear-gradient(180deg,#915650,#c8836b_32%,#edac7c_61%,#eebf91_76%)]">
      <div className="absolute right-[5%] top-[20%] aspect-square w-[69%] max-w-[min(47svh,32rem)] rounded-full bg-[#ffdaa0] [mask-image:linear-gradient(to_bottom,#000_0_66%,transparent_66%_67%,#000_67%_72%,transparent_72%_74%,#000_74%_79%,transparent_79%_81%,#000_81%_85%,transparent_85%_87%,#000_87%)] md:right-[9%] md:top-[16%] md:w-[35%]" />
      {layerSpeeds.map((_, i) => <div key={i} className="absolute inset-0">
        <div data-track className="flex h-full w-max will-change-transform">{[0,1,2].map(tile => <Landscape key={tile} layer={i} />)}</div>
      </div>)}
      <svg className="absolute inset-0 h-full w-full opacity-15">
        <filter id="paper-grain"><feTurbulence type="fractalNoise" baseFrequency=".81" numOctaves="3" stitchTiles="stitch" /></filter>
        <rect width="100%" height="100%" filter="url(#paper-grain)" opacity=".64" />
      </svg>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#211c20b8,transparent_23%,transparent_68%,#152326ed),linear-gradient(90deg,#151819ec,#241c21b8_49%,#211b2140)] md:bg-[linear-gradient(180deg,#211c20ab,transparent_20%,transparent_76%,#152326ef),linear-gradient(90deg,#151718f2_2%,#1b1a20da_28%,#2421257d_47%,transparent_71%)]" />
    </div>
  )
}

function Deonte() {
  const [missing, setMissing] = useState(false)
  return (
    <div data-actor className="group relative mx-auto aspect-[600/770] w-[min(88vw,23rem)] shrink-0 self-center md:w-[min(49vw,57svh,35rem)]">
      <canvas data-rig width={600} height={770} aria-hidden="true" className="pointer-events-none absolute inset-0 invisible size-full group-data-[ready=true]:visible" />
      <div className="absolute inset-0 grid place-items-center group-data-[ready=true]:sr-only">
        {missing ? <span className="rounded-full bg-ink px-4 py-2 text-sm text-paper">Deonte image unavailable</span> : <img src={deonteImage} width={467} height={735} alt="Deonte in a backward orange cap, teal jersey, loose jeans, and pink sneakers" className="h-[95%] w-auto max-w-full object-contain" onError={() => setMissing(true)} draggable={false} />}
      </div>
    </div>
  )
}

function StageControls({ paused, toggle, drive }: { paused: boolean; toggle: () => void; drive: (offset: number, touch?: boolean) => void }) {
  return (
      <div className="flex flex-wrap items-center justify-between gap-3 md:justify-end md:gap-4">
        <div className="flex items-center gap-2 text-paper">
          <span className="grid size-10 shrink-0 place-items-center rounded-full border border-paper/35"><Icon name="cursor" size={17} /></span>
          <div>
            <p className="font-mono text-xs font-bold tracking-[.13em]">WALK CONTROLS</p>
            <p className="text-sm text-[#f0ebe2]"><span className="hidden [@media(hover:hover)_and_(min-width:768px)]:inline">Move right or left of Deonte</span><span className="[@media(hover:hover)_and_(min-width:768px)]:hidden">Swipe to explore</span></p>
          </div>
        </div>
        <div className="flex items-center gap-0.5 rounded-full border border-paper/35 bg-[#182625] p-0.5">
          <span data-clock className="sr-only">Idle</span>
          <button type="button" aria-label="Move left" disabled={paused} onClick={() => drive(-.85, true)} className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-paper hover:text-ink disabled:cursor-default disabled:text-[#9daaa2] disabled:hover:bg-transparent"><Icon name="left" /></button>
          <button type="button" aria-label={paused ? 'Resume stage motion' : 'Pause stage motion'} onClick={toggle} className="grid size-11 cursor-pointer place-items-center rounded-full bg-paper text-ink hover:bg-orange"><Icon name={paused ? 'play' : 'pause'} /></button>
          <button type="button" aria-label="Move right" disabled={paused} onClick={() => drive(.85, true)} className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-paper hover:text-ink disabled:cursor-default disabled:text-[#9daaa2] disabled:hover:bg-transparent"><Icon name="arrow" /></button>
        </div>
      </div>
  )
}

const experience = [
  ['01', 'Find your pace.', 'Move farther from Deonte to pick up speed. Return your cursor to his position to slow down.'],
  ['02', 'Change direction.', 'Move your cursor to his right to walk right, or to his left to walk left. You can also swipe the stage or use the arrow buttons.'],
  ['03', 'Take a breath.', 'Step away from the controls to let the street settle, or pause the stage whenever you like.'],
]

export default function App() {
  const stage = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)
  const { drive, pointerEvents } = useStageMotion(stage, paused)
  return (
    <div ref={stage} {...pointerEvents} className="relative isolate touch-pan-y bg-ink text-paper">
      <Environment />
      <main id="home">
      <section aria-label="Deonte in motion" className="flex min-h-svh flex-col px-6 sm:px-[8vw]">
          <header className="flex flex-wrap items-center justify-between gap-x-5 py-4 lg:py-6">
            <a href="#home" className="flex min-h-11 items-center gap-2.5" aria-label="Deonte home"><span className="text-orange"><SpeedMark /></span><span className="font-display text-[1.8rem] font-bold leading-none tracking-wide">DEONTE<span className="text-orange">.</span></span></a>
            <nav aria-label="Main navigation" className="flex flex-wrap gap-x-4 lg:gap-x-8">
              {navigation.map(([label, href]) => <a key={href} href={href} className="inline-flex min-h-11 items-center text-sm font-medium text-[#ded9d1] transition-colors first:text-orange hover:text-orange">{label}</a>)}
            </nav>
          </header>
          <div className="grid flex-1 items-center pb-3 md:grid-cols-[47%_53%] md:pb-0">
          <div className="relative z-[1] min-w-0 pt-11 pb-5 md:py-6">
            <p className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs font-bold tracking-[.15em] text-[#ffe1ca] sm:mb-7"><span className="h-px w-7 bg-orange" /> THE CHARACTER SERIES <span className="text-orange">/</span> 01</p>
            <h1 className="font-display text-[clamp(4rem,13.5vw,7rem)] font-extrabold leading-[.84] tracking-[-.018em] md:text-[clamp(4rem,min(8.2vw,15svh),9.5rem)]">
              <span className="block">LIFE IS</span> <span className="block">BETTER IN</span> <span className="block text-orange">MOTION.</span>
            </h1>
            <p className="mt-7 max-w-[24rem] text-base leading-[1.65] text-[#f1e8dd] sm:text-lg">Every step tells a story. Explore a world where personality, movement and creativity come together.</p>
            <a href="#experience" className="mt-7 inline-flex min-h-13 w-fit items-center gap-5 rounded-sm bg-orange px-5 font-mono text-sm font-bold tracking-tight text-[#181411] transition-[transform,background-color,box-shadow] hover:-translate-y-0.5 hover:bg-[#ff835a] hover:shadow-[0_8px_24px_#ff764336] sm:mt-8 sm:px-6">EXPLORE THE EXPERIENCE <Icon name="arrow" /></a>
          </div>
            <Deonte />
          </div>
          <div className="grid items-center gap-5 pb-6 md:grid-cols-[1fr_auto] md:pb-8">
            <div className="hidden items-center gap-3 md:flex">
              <a href="#about" className="grid size-11 shrink-0 place-items-center rounded-full border border-paper/40 transition-colors hover:bg-paper hover:text-ink" aria-label="Scroll to About"><Icon name="down" size={16} /></a>
              <p className="font-mono text-xs font-bold tracking-[.13em] text-paper"><span className="text-orange">01</span> / SUNSET DISTRICT</p>
            </div>
            <StageControls paused={paused} toggle={() => setPaused(p => !p)} drive={drive} />
          </div>
      </section>
      <section id="about" className="px-6 py-18 sm:px-[8vw]">
        <div className="grid max-w-xl gap-6 md:max-w-[min(36rem,43vw)]">
          <div><p className="mb-4 font-mono text-sm font-semibold tracking-wider text-orange">01 / ABOUT</p><h2 className="font-display text-6xl leading-[.9] font-extrabold sm:text-7xl">MEET DEONTE.</h2></div>
          <p className="max-w-md text-lg leading-relaxed text-[#f1e8dd]">From the backward cap to the oversized teal jersey, Deonte brings his own style to Sunset District. The street moves around him while he holds his place in the frame.</p>
        </div>
      </section>
      <section id="experience" className="px-6 py-18 sm:px-[8vw]">
        <div className="max-w-xl md:max-w-[min(36rem,43vw)]">
          <p className="mb-4 font-mono text-sm font-semibold tracking-wider text-[#f8b195]">02 / EXPERIENCE</p>
          <h2 className="font-display text-6xl leading-[.9] font-extrabold sm:text-7xl">THE STREET IS YOURS.</h2>
          <div className="mt-8 grid gap-7">
            {experience.map(([num, title, text]) => <article key={num} className="grid max-w-md grid-cols-[2.1rem_1fr] gap-x-4"><p className="mt-1 font-mono text-sm font-bold text-[#f8b195]">{num}</p><div><h3 className="text-xl font-semibold">{title}</h3><p className="mt-2 text-base leading-relaxed text-[#f1e8dd]">{text}</p></div></article>)}
          </div>
          <a href="#home" className="mt-7 inline-flex min-h-11 items-center gap-3 text-sm font-semibold underline underline-offset-4 hover:text-[#f8b195]">Return to the stage <Icon name="arrow" /></a>
        </div>
      </section>
      <footer id="contact" className="px-6 py-13 sm:px-[8vw]">
        <div className="flex max-w-xl flex-wrap items-end justify-between gap-6 md:max-w-[min(36rem,43vw)]">
          <div><p className="font-mono text-sm font-semibold tracking-wider text-orange">03 / CONTACT</p><h2 className="mt-3 font-display text-5xl font-extrabold">KEEP IN TOUCH.</h2><p className="mt-2 text-[#d8d1c8]">Contact details haven’t been added yet.</p></div>
          <a href="#home" className="inline-flex min-h-11 items-center gap-2 font-mono text-sm font-bold text-paper hover:text-orange">BACK TO TOP <Icon name="arrow" /></a>
        </div>
      </footer>
      </main>
    </div>
  )
}
