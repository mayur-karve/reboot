'use client'

import { useEffect, useRef, useState } from 'react'
import { Countdown } from './Countdown'
import { Runner } from './Runner'
import { useMarathonSeason, useRaceCountdown } from './season'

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
    <div className="fixed inset-x-0 top-0 z-[101] h-20 bg-[#513394] text-white shadow-md">
      <div className="flex h-14 items-center justify-center gap-4 max-[340px]:gap-2 whitespace-nowrap px-3 font-bold">
        <p className="text-[13px] leading-snug md:flex md:items-center md:gap-4 md:text-sm">
          <span className="block text-[10px] uppercase tracking-[0.08em] text-white/85 md:text-sm md:tracking-[0.12em] md:text-white">Marathon season is here</span>
          <span className="hidden text-white/50 md:inline">|</span>
          <span className="block">Mumbai Marathon · 17 Jan</span>
        </p>
        <span className="hidden text-white/50 md:inline">|</span>
        {season.phase === 'pre' && left ? (
          <Countdown {...left} />
        ) : (
          <span>{season.phase === 'day' ? 'Race day' : 'Recover right'}</span>
        )}
      </div>
      <div className="relative mx-3 mt-1 h-5 sm:mx-6" aria-hidden>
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
