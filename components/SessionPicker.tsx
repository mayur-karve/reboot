'use client'

import { useId, useState } from 'react'
import {
  FULL_CYCLE_PRICE_LABEL,
  HALF_CYCLE_PRICE_LABEL,
  SINGLE_ICE_BATH_SUMMARY,
  SINGLE_SAUNA_SUMMARY,
  SINGLE_SESSION_PRICE_LABEL,
} from '@/lib/contrast-therapy/protocol'

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
  }
}

const SESSIONS = {
  sauna: {
    name: 'Sauna only',
    minutes: 15,
    price: SINGLE_SESSION_PRICE_LABEL,
    detail: SINGLE_SAUNA_SUMMARY,
    message: 'infrared sauna only',
  },
  'ice-bath': {
    name: 'Ice bath only',
    minutes: 15,
    price: SINGLE_SESSION_PRICE_LABEL,
    detail: SINGLE_ICE_BATH_SUMMARY,
    message: 'ice bath only',
  },
  half: {
    name: 'Sauna + ice bath',
    minutes: 30,
    price: HALF_CYCLE_PRICE_LABEL,
    detail: 'Half Cycle: short sauna rounds with two 3-minute ice baths.',
    message: 'contrast therapy Half Cycle, sauna and ice bath',
  },
  full: {
    name: 'Sauna + ice bath',
    minutes: 60,
    price: FULL_CYCLE_PRICE_LABEL,
    detail: 'Full Cycle: longer sauna rounds with three ice baths of 3 to 5 minutes.',
    message: 'contrast therapy Full Cycle, sauna and ice bath',
  },
} as const

export type SessionId = keyof typeof SESSIONS

const FINISHES = [
  { id: 'unsure', label: 'Not sure', message: 'Please help me choose between Day and Night Cycle.' },
  { id: 'day', label: 'Day, end cold', message: 'Day Cycle (ending cold).' },
  { id: 'night', label: 'Night, end warm', message: 'Night Cycle (ending warm).' },
] as const

const ORDER: Record<SessionId, SessionId[]> = {
  sauna: ['sauna', 'ice-bath', 'half', 'full'],
  'ice-bath': ['ice-bath', 'sauna', 'half', 'full'],
  half: ['half', 'full', 'sauna', 'ice-bath'],
  full: ['full', 'half', 'sauna', 'ice-bath'],
}

const optionClass =
  'cursor-pointer border transition-colors border-white/15 hover:border-white/40 has-[:checked]:border-[#A78BFA] has-[:checked]:bg-[#513394]/30 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#A78BFA]'

/** Session chooser for dark cards. WhatsApp opens with the chosen session already typed. */
export function SessionPicker({ initial, source }: { initial: SessionId; source: string }) {
  const groupId = useId()
  const [sessionId, setSessionId] = useState<SessionId>(initial)
  const [finishId, setFinishId] = useState<(typeof FINISHES)[number]['id']>('unsure')

  const session = SESSIONS[sessionId]
  const hasCycle = sessionId === 'half' || sessionId === 'full'
  const finish = FINISHES.find((f) => f.id === finishId) ?? FINISHES[0]

  const text = [
    `Hi R3BOOT, I want to book ${session.message} (${session.minutes} min, ${session.price}).`,
    hasCycle ? finish.message : '',
    'What slots do you have?',
  ]
    .filter(Boolean)
    .join(' ')

  const track = (method: 'whatsapp' | 'call') =>
    window.dataLayer?.push({
      event: 'session_picker_click',
      session_option: sessionId,
      session_cycle: hasCycle ? finishId : 'none',
      contact_method: method,
      lead_source: source,
    })

  return (
    <div className="relative">
      <fieldset>
        <legend className="text-white font-black text-lg mb-4">Choose your session</legend>
        <div className="space-y-2.5">
          {ORDER[initial].map((id) => {
            const option = SESSIONS[id]
            return (
              <label key={id} className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-3 ${optionClass}`}>
                <input
                  type="radio"
                  name={`${groupId}-session`}
                  value={id}
                  checked={sessionId === id}
                  onChange={() => setSessionId(id)}
                  className="sr-only"
                />
                <span>
                  <span className="block text-white font-bold text-[15px] leading-snug">{option.name}</span>
                  <span className="block text-white/60 text-[13px]">{option.minutes} min</span>
                </span>
                <span className="text-white font-black text-lg tabular-nums whitespace-nowrap">{option.price}</span>
              </label>
            )
          })}
        </div>
      </fieldset>

      <p className="text-white/70 text-sm leading-relaxed mt-4" aria-live="polite">
        {session.detail}
      </p>

      {hasCycle && (
        <fieldset className="mt-4">
          <legend className="text-white font-bold text-sm mb-2">How do you want to finish?</legend>
          <div className="grid grid-cols-3 gap-2">
            {FINISHES.map((f) => (
              <label
                key={f.id}
                className={`flex items-center justify-center text-center rounded-xl px-2 py-2.5 min-h-11 text-white text-[13px] font-bold leading-tight ${optionClass}`}
              >
                <input
                  type="radio"
                  name={`${groupId}-finish`}
                  value={f.id}
                  checked={finishId === f.id}
                  onChange={() => setFinishId(f.id)}
                  className="sr-only"
                />
                {f.label}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <a
        href={`https://wa.me/919702368612?text=${encodeURIComponent(text)}`}
        target="_blank"
        rel="nofollow noopener noreferrer"
        onClick={() => track('whatsapp')}
        className="mt-6 block text-center bg-[#513394] hover:bg-[#603eb0] text-white font-black px-6 py-4 rounded-2xl transition-colors text-base"
      >
        Book on WhatsApp
      </a>
      <a
        href="tel:+919702368612"
        onClick={() => track('call')}
        className="mt-3 block text-center border border-white/20 text-white font-bold px-6 py-3.5 rounded-2xl transition-colors hover:bg-white/10 text-base"
      >
        Call +91 97023 68612
      </a>
    </div>
  )
}
