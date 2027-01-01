'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Runner } from './Runner'
import { useMarathonSeason } from './season'

const FULL = 42.2
const RUN_MS = 10_000
const REST_MS = 2_500

// Approximate distances, based on the 2026 course. Icons are drawn on a 48 x 40 grid.
const STOPS = [
  { km: 0, name: 'CSMT', line: 'Start slower than you want to.', icon: 'M6 40V22h36v18M14 22v-6h20v6M17 16c0-10 14-10 14 0M24 9V3M13 40v-9M24 40v-9M35 40v-9' },
  { km: 7, name: 'Marine Drive', line: 'Find your rhythm. Sip before you feel thirsty.', icon: 'M2 40c12-10 32-10 44 0M10 34V14M24 32V12M38 34V14M7 14h6M21 12h6M35 14h6' },
  { km: 11.4, name: 'Haji Ali', line: 'Relax your shoulders. Check your breathing.', icon: 'M8 40V28h32v12M16 28c0-13 16-13 16 0M24 18v-6M10 28V14M38 28V14M2 40h44' },
  { km: 19.8, name: 'Sea Link', line: 'Open and windy. Run by effort, not by watch.', icon: 'M0 34h48M16 40V4M32 40V4M16 6L2 34M16 6l13 28M32 6L19 34M32 6l14 28' },
  { km: 25.1, name: 'Shivaji Park', line: 'Past halfway. Refuel now.', icon: 'M14 40V28M14 28c-14 0-12-20 0-18 2-8 16-6 13 3 10 2 6 17-4 15zM36 40V30M36 30c-10 0-9-14 0-13s10 13 0 13' },
  { km: 36, name: 'Pedder Road', line: 'The climb. Shorten your stride and keep moving.', icon: 'M0 40c14 0 16-24 28-24s10 16 20 24M28 16V6h10l-3 4 3 4H28' },
  { km: FULL, name: 'Finish', line: 'You did it. Keep walking for ten minutes, then recover.', icon: null },
]

/** Course position in percent, leaving room for the start building and the finish gate. */
const at = (km: number) => 8 + (km / FULL) * 82

function FinishGate({ done }: { done: boolean }) {
  return (
    <svg viewBox="0 0 120 150" className="h-full w-auto" fill="none" aria-hidden>
      <defs>
        <pattern id="finish-checks" width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="#fff" />
          <path d="M0 0h6v6H0zM6 6h6v6H6z" fill="#141019" />
        </pattern>
      </defs>
      {/* Line painted across the road */}
      <path d="M48 126h24l8 24H40z" fill="url(#finish-checks)" />
      <path d="M14 24v106M106 24v106" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <rect x="4" y="4" width="112" height="34" rx="4" fill="#fff" />
      <rect x="4" y="4" width="112" height="6" fill="url(#finish-checks)" />
      <rect x="4" y="32" width="112" height="6" fill="url(#finish-checks)" />
      <text x="60" y="27" textAnchor="middle" fontSize="16" fontWeight="900" letterSpacing="3" fill="#513394">FINISH</text>
      {done ? (
        <path d="M14 82c-6 14 6 22-4 38M106 82c6 14-6 22 4 38" stroke="#A78BFA" strokeWidth="5" strokeLinecap="round" />
      ) : (
        <path d="M14 82h92" stroke="#A78BFA" strokeWidth="5" />
      )}
    </svg>
  )
}

/** Very last block of the homepage footer: a marathon the visitor can run by dragging. */
export function MarathonFinish() {
  const season = useMarathonSeason()
  const pathname = usePathname()
  const [km, setKm] = useState(0)
  const [back, setBack] = useState(false)
  const [auto, setAuto] = useState(true)
  const [inView, setInView] = useState(false)
  const section = useRef<HTMLDivElement>(null)
  const kmRef = useRef(0)

  const moveTo = (next: number) => {
    setBack(next < kmRef.current)
    kmRef.current = next
    setKm(next)
  }

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setAuto(false)
  }, [])

  useEffect(() => {
    if (!section.current) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 })
    observer.observe(section.current)
    return () => observer.disconnect()
  }, [season, pathname])

  // Runs by itself while on screen, rests at the finish, then starts again
  useEffect(() => {
    if (!auto || !inView) return
    let frame = 0
    let last: number | null = null
    let finishedAt: number | null = null
    const step = (time: number) => {
      if (kmRef.current >= FULL) {
        finishedAt ??= time
        if (time - finishedAt > REST_MS) {
          finishedAt = null
          kmRef.current = 0
          setKm(0)
        }
      } else {
        moveTo(Math.min(FULL, kmRef.current + ((time - (last ?? time)) / RUN_MS) * FULL))
      }
      last = time
      frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [auto, inView])

  if (pathname !== '/' || !season) return null

  const stop = [...STOPS].reverse().find((s) => km >= s.km - 0.05) ?? STOPS[0]
  const done = km >= FULL - 0.05

  return (
    <div ref={section} id="finish-line" className="relative mt-10 border-t border-white/10 pt-8 text-center">
      <button
        type="button"
        role="switch"
        aria-checked={auto}
        onClick={() => setAuto((on) => !on)}
        className="mb-6 inline-flex items-center gap-2 text-xs font-bold text-white/70 hover:text-white sm:absolute sm:right-0 sm:top-8 sm:mb-0"
      >
        Auto run
        <span className={`flex h-5 w-9 items-center rounded-full p-0.5 transition-colors ${auto ? 'bg-[#A78BFA]' : 'bg-white/20'}`}>
          <span className={`h-4 w-4 rounded-full bg-white transition-transform ${auto ? 'translate-x-4' : ''}`} />
        </span>
      </button>

      <p className="text-[11px] font-black uppercase tracking-[0.3em] text-[#A78BFA]">Marathon season is here</p>
      <p className="mt-2 text-2xl font-black text-white sm:text-3xl">
        {done ? 'Mumbai done. Now recover.' : 'Run Mumbai in 10 seconds.'}
      </p>
      <p className="mt-1 text-sm text-white/60">{auto ? 'Grab the runner to take over.' : done ? 'Drag back to run it again.' : 'Drag the runner to the finish line.'}</p>

      <div className="relative mt-6 h-36 sm:h-48">
        {/* Road */}
        <div className="absolute inset-x-0 bottom-0 h-7 rounded-md bg-white/10 sm:h-9">
          <div className="absolute inset-x-3 top-1/2 h-0.5 -translate-y-1/2 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.35)_0_14px,transparent_14px_28px)]" />
          <div
            className="absolute left-3 top-1/2 h-0.5 -translate-y-1/2 bg-[repeating-linear-gradient(90deg,#A78BFA_0_14px,transparent_14px_28px)]"
            style={{ width: `calc(${at(km)}% - 12px)` }}
          />
        </div>

        {/* Landmarks stand on the roadside and light up as the runner reaches them */}
        {STOPS.map((s) => s.icon && (
          <svg
            key={s.name}
            viewBox="0 0 48 41"
            className={`absolute bottom-7 h-8 -translate-x-1/2 transition-colors duration-300 sm:bottom-9 sm:h-16 ${km >= s.km - 0.05 ? 'text-[#A78BFA]' : 'text-white/25'}`}
            style={{ left: `${s.km === 0 ? 4 : at(s.km)}%` }}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d={s.icon} />
          </svg>
        ))}

        <div className="absolute bottom-0 h-[116px] -translate-x-1/2 sm:h-44" style={{ left: `${at(FULL)}%` }}>
          <FinishGate done={done} />
        </div>

        <div className="pointer-events-none absolute bottom-1.5 -translate-x-1/2 sm:bottom-2" style={{ left: `${at(km)}%` }}>
          <Runner phase={km * 0.28} className={`h-[72px] w-auto sm:h-28 ${back ? '-scale-x-100' : ''}`} />
        </div>

        <input
          type="range"
          min={0}
          max={FULL}
          step={0.1}
          value={km}
          onChange={(e) => { setAuto(false); moveTo(Number(e.target.value)) }}
          aria-label="Drag to run the Mumbai Marathon"
          aria-valuetext={`${km.toFixed(1)} kilometres, ${stop.name}`}
          className="peer absolute bottom-0 left-[calc(8%-8px)] h-full w-[calc(82%+16px)] cursor-grab touch-pan-y opacity-0 active:cursor-grabbing"
        />
        <div className="pointer-events-none absolute -inset-2 rounded-xl peer-focus-visible:ring-2 peer-focus-visible:ring-[#A78BFA]" />
      </div>

      <div className="mt-5 min-h-[84px]">
        <p className="text-3xl font-black tabular-nums text-white">
          {km.toFixed(1)} <span className="text-base text-white/50">km</span>
        </p>
        <p className="text-sm font-black text-[#A78BFA]">{stop.name}</p>
        <p className="mx-auto max-w-sm text-sm text-white/70">{stop.line}</p>
      </div>
      <p className="mt-4 text-[11px] text-white/50">Approximate distances from the 2026 course. R3BOOT is not affiliated with any race or organiser shown on this page.</p>
    </div>
  )
}
