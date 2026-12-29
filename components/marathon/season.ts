'use client'

import { useEffect, useState } from 'react'

export type Phase = 'pre' | 'day' | 'post'

// Tata Mumbai Marathon: Sunday 17 January 2027 (IST). Theme switches itself off after 31 January.
const RACE_DAY = Date.parse('2027-01-17T00:00:00+05:30')
const RACE_END = Date.parse('2027-01-18T00:00:00+05:30')
const SEASON_END = Date.parse('2027-02-01T00:00:00+05:30')

/** Null on the server, before mount, and outside the season. */
export function useMarathonSeason() {
  const [season, setSeason] = useState<{ phase: Phase; days: number } | null>(null)

  useEffect(() => {
    const now = Date.now()
    if (now >= SEASON_END) return
    const phase: Phase = now < RACE_DAY ? 'pre' : now < RACE_END ? 'day' : 'post'
    setSeason({ phase, days: Math.max(0, Math.ceil((RACE_DAY - now) / 86_400_000)) })
  }, [])

  return season
}

const RACE_START = Date.parse('2027-01-17T05:00:00+05:30')

/** Live countdown to the 5 AM start. Null until mounted. */
export function useRaceCountdown() {
  const [left, setLeft] = useState<number | null>(null)

  useEffect(() => {
    const tick = () => setLeft(Math.max(0, RACE_START - Date.now()))
    tick()
    const timer = setInterval(tick, 1000)
    return () => clearInterval(timer)
  }, [])

  if (left === null) return null
  return {
    days: Math.floor(left / 86_400_000),
    hours: Math.floor(left / 3_600_000) % 24,
    mins: Math.floor(left / 60_000) % 60,
    secs: Math.floor(left / 1000) % 60,
  }
}
