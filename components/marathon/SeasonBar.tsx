'use client'

import { useEffect, useRef, useState } from 'react'
import { Runner } from './Runner'
import { useMarathonSeason, useRaceCountdown } from './season'

const two = (n: number) => String(n).padStart(2, '0')

/** Strip above the homepage navbar: season message, live countdown and a runner that moves with scroll. */
export function SeasonBar() {
  const season = useMarathonSeason()
  const left = useRaceCountdown()
  const [progress, setProgress] = useState(0)
  const [back, setBack] = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    if (!season) return
    const measure = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0)
    }
    const onScroll = () => {
      setBack(window.scrollY < lastY.current)
      lastY.current = window.scrollY
      measure()
    }
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
    }
  }, [season])

  if (!season) return null

  return (
    <div className="fixed inset-x-0 top-0 z-[101] h-[52px] bg-[#513394] text-white shadow-md">
      <p className="flex h-8 items-center justify-center gap-x-3 whitespace-nowrap px-3 text-[11px] font-bold sm:text-sm">
        <span className="uppercase tracking-[0.12em]">Marathon season is here</span>
        <span className="hidden text-white/50 md:inline">|</span>
        <span className="hidden md:inline">Tata Mumbai Marathon · 17 Jan</span>
        <span className="text-white/50">|</span>
        {season.phase === 'pre' && left ? (
          <span className="tabular-nums" suppressHydrationWarning>
            {left.days}d {two(left.hours)}h {two(left.mins)}m<span className="hidden sm:inline"> {two(left.secs)}s</span>
          </span>
        ) : (
          <span>{season.phase === 'day' ? 'Race day' : 'Recover right'}</span>
        )}
      </p>
      <div className="relative mx-3 h-5 sm:mx-6" aria-hidden>
        <div className="absolute inset-x-0 bottom-[5px] h-[2px] rounded-full bg-white/25" />
        <div className="absolute bottom-[5px] left-0 h-[2px] rounded-full bg-white" style={{ width: `${progress * 100}%` }} />
        <span className="absolute bottom-[2px] right-0 h-3 w-4 rounded-[2px] bg-[conic-gradient(#fff_25%,#141019_0_50%,#fff_0_75%,#141019_0)] bg-[length:8px_8px]" />
        <div className="absolute bottom-[3px]" style={{ left: `calc(${progress} * (100% - 34px))` }}>
          <Runner phase={progress * 24} className={`h-7 w-auto ${back ? '-scale-x-100' : ''}`} />
        </div>
      </div>
    </div>
  )
}
