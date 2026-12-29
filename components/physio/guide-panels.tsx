import { Check } from 'lucide-react'
import type { VisitStep } from '@/components/physio/landing'
import { PHYSIO_PRICE_LABEL, PHYSIO_SESSION_MINUTES } from '@/lib/physio/pricing'

/** Guide panels shared by the city and clinic pages, so price and session facts are written once. */

const MUTED = 'text-gray-600 dark:text-gray-400'
const STRONG = 'text-gray-900 dark:text-white'

/** Same ranges as the condition pages. */
const sessionGuide: { label: string; from: number; to: number }[] = [
  { label: 'Neck pain from desk work', from: 4, to: 6 },
  { label: 'Mild sprain or strain', from: 4, to: 8 },
  { label: 'Recent back pain', from: 4, to: 8 },
  { label: 'Shoulder pain', from: 6, to: 10 },
  { label: 'Knee pain', from: 6, to: 12 },
  { label: 'Long-standing back pain', from: 8, to: 12 },
]
const MAX_SESSIONS = 12

const included = [
  `${PHYSIO_SESSION_MINUTES} minutes with one physiotherapist`,
  'Full assessment on the first visit',
  'First treatment in the same visit',
  'Exercises to do at home',
]

export function CostPanel({ where }: { where: string }) {
  return (
    <div className="grid md:grid-cols-2 gap-6 lg:gap-10">
      <div>
        <p className={`text-4xl lg:text-5xl font-black tracking-tight ${STRONG}`}>{PHYSIO_PRICE_LABEL}</p>
        <p className={`mt-1 mb-4 text-[15px] ${MUTED}`}>per session, {where}</p>
        <ul className="space-y-2.5">
          {included.map((x) => (
            <li key={x} className={`flex gap-2.5 text-[15px] ${STRONG}`}>
              <Check className="w-4 h-4 mt-1 shrink-0 text-[#513394] dark:text-[#A78BFA]" strokeWidth={3} />
              {x}
            </li>
          ))}
        </ul>
      </div>
      <div className={`text-[15px] leading-relaxed ${MUTED}`}>
        <h4 className={`font-black text-base mb-2 ${STRONG}`}>Why {PHYSIO_PRICE_LABEL} when some charge ₹600?</h4>
        <p className="mb-3">
          Listings in Mumbai commonly show about ₹600 to ₹2,500 a session. Ours is at the higher end because you are paying for time:
          one physiotherapist stays with you for the full {PHYSIO_SESSION_MINUTES} minutes, tests what is causing the pain, treats it
          and adjusts the plan at every visit.
        </p>
        <p className={`font-bold mb-1.5 ${STRONG}`}>Comparing clinics? Ask each one:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>How many minutes do I get with the physiotherapist?</li>
          <li>Will they treat anyone else during my session?</li>
          <li>Is the first assessment charged separately?</li>
          <li>How many sessions do you expect, and what if I am not improving?</li>
        </ul>
      </div>
    </div>
  )
}

export function SessionsPanel() {
  return (
    <>
      <dl className="space-y-3.5">
        {sessionGuide.map((s) => (
          <div key={s.label} className="grid grid-cols-[1fr_auto] sm:grid-cols-[200px_1fr_70px] items-center gap-x-4 gap-y-1.5 text-[15px]">
            <dt className={MUTED}>{s.label}</dt>
            <dd className={`font-black sm:order-3 sm:text-right ${STRONG}`}>{`${s.from} to ${s.to}`}</dd>
            <dd aria-hidden className="col-span-2 sm:col-span-1 sm:order-2 relative h-2 rounded-full bg-gray-100 dark:bg-white/[0.08]">
              <span
                className="absolute inset-y-0 rounded-full bg-[#513394] dark:bg-[#A78BFA]"
                style={{ left: `${(s.from / MAX_SESSIONS) * 100 - 100 / MAX_SESSIONS}%`, right: `${100 - (s.to / MAX_SESSIONS) * 100}%` }}
              />
            </dd>
          </div>
        ))}
      </dl>
      <p className={`mt-5 text-[14px] ${MUTED}`}>A guide only. Recovery after surgery takes longer. You get your own estimate at the first visit.</p>
    </>
  )
}

export function StepList({ steps }: { steps: VisitStep[] }) {
  return (
    <ol className="space-y-4">
      {steps.map((step, i) => (
        <li key={step.title} className="flex gap-4">
          <span className="w-8 h-8 shrink-0 rounded-full bg-[#513394] text-white text-sm font-black flex items-center justify-center">{i + 1}</span>
          <div>
            <h4 className="font-black text-base text-gray-900 dark:text-white">{step.title}</h4>
            <p className="mt-1 text-[15px] leading-relaxed text-gray-600 dark:text-gray-400">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
