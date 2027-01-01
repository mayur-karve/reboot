'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FaWhatsapp } from 'react-icons/fa'
import { normalisePhone } from '@/components/physio/CallbackForm'
import { useMarathonSeason } from './season'

// Flip to true once the physio-approved guide exists and someone is ready to send it.
// Until then the modal shows in local development only.
const GUIDE_READY = false

const SEEN_KEY = 'r3boot-marathon-guide'
const SOURCE = 'marathon-guide-popup'

const INSIDE = [
  { when: 'Race week', what: 'What to do, what to skip' },
  { when: 'First 48 hours', what: 'After you cross the finish' },
  { when: 'Days 3 to 14', what: 'Back to running, step by step' },
]

const field =
  // 16px minimum: iOS Safari zooms the page when a focused input is smaller.
  'h-12 w-full rounded-xl border border-gray-300 bg-white px-4 text-[16px] text-gray-900 outline-none placeholder:text-gray-400 focus:border-[#513394] focus:ring-2 focus:ring-[#513394]/20 dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:placeholder:text-white/40 dark:focus:border-[#A78BFA]'

/** Recovery guide request. Opens once per visitor, after they have scrolled a third of the homepage. */
export function GuideModal() {
  const season = useMarathonSeason()
  const dialog = useRef<HTMLDialogElement>(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState('')

  const enabled = !!season && (GUIDE_READY || process.env.NODE_ENV !== 'production')

  useEffect(() => {
    if (!enabled) return
    try {
      if (localStorage.getItem(SEEN_KEY)) return
    } catch {}

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (window.scrollY < max * 0.33) return
      window.removeEventListener('scroll', onScroll)
      dialog.current?.showModal()
      dialog.current?.focus() // keep the close button from grabbing focus
      document.documentElement.style.overflow = 'hidden' // onClose undoes this
      try {
        localStorage.setItem(SEEN_KEY, '1')
      } catch {}
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      document.documentElement.style.overflow = ''
    }
  }, [enabled])

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    if (honeypot) return
    const mobile = normalisePhone(phone)
    if (name.trim().length < 2) return setError('Please enter your name.')
    if (!mobile) return setError('Please enter a valid 10-digit WhatsApp number.')

    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: `+91 ${mobile}`,
          subject: 'Marathon recovery guide request',
          message: 'Please send the marathon recovery guide on WhatsApp.',
          source: SOURCE,
        }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
      window.dataLayer?.push({ event: 'generate_lead', lead_source: SOURCE })
    } catch {
      setStatus('idle')
      setError('Could not send right now. Please WhatsApp us on +91 97023 68612.')
    }
  }

  if (!enabled) return null
  const ran = season.phase === 'post'

  return (
    <dialog
      ref={dialog}
      tabIndex={-1}
      onClose={() => { document.documentElement.style.overflow = '' }}
      onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      aria-labelledby="guide-title"
      className="m-auto outline-none max-h-[calc(100dvh-24px)] w-[calc(100vw-24px)] max-w-[920px] overflow-y-auto rounded-[28px] bg-white p-0 text-left shadow-[0_40px_120px_rgba(0,0,0,0.6)] backdrop:bg-black/75 dark:bg-[#121016]"
    >
      <div className="relative grid md:min-h-[560px] md:grid-cols-[1fr_1.05fr]">
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white transition-colors hover:bg-black/60 md:bg-gray-100 md:text-gray-700 md:hover:bg-gray-200 md:dark:bg-white/10 md:dark:text-white md:dark:hover:bg-white/20"
        >
          <svg viewBox="0 0 20 20" className="h-4 w-4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
            <path d="M4 4l12 12M16 4L4 16" />
          </svg>
        </button>

        {/* Photo carries the message; the form side stays quiet */}
        <div className="relative h-60 overflow-hidden md:h-auto">
          <Image
            src="/images/marathon/mumbai-runners-sea-link-dawn.webp"
            alt="Runners on a seaside road in Mumbai at dawn with the Sea Link behind them"
            fill
            loading="eager" // a closed dialog would otherwise load it only once open
            fetchPriority="low"
            sizes="(min-width: 768px) 450px, 100vw"
            className="object-cover object-[50%_32%] md:object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A0B3B] via-[#1A0B3B]/25 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 md:p-8">
            <p className="text-[26px] font-black leading-[1.08] text-white md:text-[34px]">
              {ran ? <>You did the 42.<br />Now the recovery.</> : <>The race ends at 42.<br />Recovery starts there.</>}
            </p>
            {season.phase === 'pre' && (
              <p className="mt-2 text-sm font-semibold text-white/80 md:mt-3 md:text-base">
                {season.days} {season.days === 1 ? 'day' : 'days'} to race day
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col justify-center p-6 md:px-10 md:py-12">
          {status === 'sent' ? (
            <div role="status">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366]/15 text-[#1DA851]">
                <FaWhatsapp size={28} aria-hidden />
              </span>
              <p id="guide-title" className="mt-5 text-3xl font-black text-gray-900 dark:text-white">Done, {name.trim().split(' ')[0]}.</p>
              <p className="mt-2 text-gray-600 dark:text-white/70">We will send the guide to your WhatsApp. {ran ? 'Rest well.' : 'Run strong.'}</p>
              <button type="button" onClick={() => dialog.current?.close()} className="mt-7 h-12 rounded-full bg-[#513394] px-8 font-bold text-white transition-colors hover:bg-[#603eb0]">
                Back to the site
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <h2 id="guide-title" className="text-2xl font-black leading-tight text-gray-900 dark:text-white md:pr-8 md:text-[32px]">
                {ran ? 'Ran the Tata Mumbai Marathon?' : 'Running the Tata Mumbai Marathon?'}
              </h2>
              <p className="mt-2 text-gray-600 dark:text-white/65">Get the free R3BOOT recovery guide on WhatsApp.</p>

              <dl className="mt-5 hidden divide-y divide-gray-200 border-y border-gray-200 dark:divide-white/10 dark:border-white/10 md:block">
                {INSIDE.map((item) => (
                  <div key={item.when} className="flex items-baseline gap-4 py-2.5 text-sm">
                    <dt className="w-28 shrink-0 font-black text-[#513394] dark:text-[#A78BFA]">{item.when}</dt>
                    <dd className="text-gray-700 dark:text-white/80">{item.what}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 space-y-3">
                <input className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" aria-label="Your name" autoComplete="name" />
                <div className="relative">
                  <span className="pointer-events-none absolute left-4 top-1/2 flex -translate-y-1/2 items-center gap-2 text-[16px] font-semibold text-gray-700 dark:text-white/80">
                    <FaWhatsapp className="text-[#25D366]" size={20} aria-hidden /> +91
                  </span>
                  <input className={`${field} !pl-[86px]`} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="WhatsApp number" aria-label="WhatsApp number" type="tel" inputMode="tel" autoComplete="tel-national" />
                </div>
                <input className="hidden" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} name="company" tabIndex={-1} autoComplete="off" aria-hidden />
                {error && <p role="alert" className="text-sm font-semibold text-red-600 dark:text-red-400">{error}</p>}
                <button disabled={status === 'sending'} className="h-[52px] w-full rounded-full bg-[#513394] text-base font-bold text-white transition-colors hover:bg-[#603eb0] disabled:opacity-60">
                  {status === 'sending' ? 'Sending...' : 'Send me the guide'}
                </button>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-gray-500 dark:text-white/50">
                R3BOOT may message you on WhatsApp. <Link href="/privacy" className="underline">Privacy Policy</Link>. Not affiliated with the race organiser.
              </p>
            </form>
          )}
        </div>
      </div>
    </dialog>
  )
}
