'use client'

import { useState, type ReactNode } from 'react'

type Length = 'half' | 'full'
type Finish = 'cold' | 'warm'
export type PickerPanels = Record<`${Length}-${Finish}`, ReactNode>

const QUESTIONS = {
  length: {
    legend: 'What kind of week was it?',
    options: [
      { value: 'half', title: 'First time or a normal week', hint: '30 minutes' },
      { value: 'full', title: 'A race or a heavy week', hint: '60 minutes' },
    ],
  },
  finish: {
    legend: 'What are you doing after?',
    options: [
      { value: 'cold', title: 'Work or training', hint: 'End in the ice bath' },
      { value: 'warm', title: 'Massage, dinner or bed', hint: 'End in the sauna' },
    ],
  },
} as const

const SHELL =
  'max-w-6xl mx-auto mb-3 sm:mb-5 grid lg:grid-cols-[360px_minmax(0,1fr)] overflow-hidden rounded-2xl bg-white dark:bg-white/[0.04] border border-gray-100 dark:border-white/[0.08]'
const ASK = 'p-5 sm:p-8 border-b lg:border-b-0 lg:border-r border-gray-100 dark:border-white/[0.08]'

type Option = { value: string; title: string; hint: string }

function Question({ name, legend, options, value, onPick }: {
  name: string
  legend: string
  options: readonly Option[]
  value: string
  onPick: (value: string) => void
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-base sm:text-lg font-black text-gray-900 dark:text-white">{legend}</legend>
      <div className="grid grid-cols-2 lg:grid-cols-1 gap-2.5">
        {options.map((o) => (
          <label
            key={o.value}
            className="cursor-pointer rounded-xl border border-gray-200 dark:border-white/15 px-4 py-3 text-gray-900 dark:text-white transition-colors hover:border-[#513394]/60 has-[:checked]:border-[#513394] has-[:checked]:bg-[#513394] has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#A78BFA]"
          >
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onPick(o.value)} className="sr-only" />
            <span className="block text-[15px] font-black leading-snug">{o.title}</span>
            <span className="block mt-0.5 text-[13px] font-medium opacity-80">{o.hint}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

/** One question, one answer. Every answer is in the HTML; CSS hides the ones not picked. */
export function AnswerPicker({ name, legend, options }: { name: string; legend: string; options: (Option & { panel: ReactNode })[] }) {
  const [value, setValue] = useState(options[0].value)
  return (
    <div className={SHELL}>
      <div className={ASK}>
        <Question name={name} legend={legend} options={options} value={value} onPick={setValue} />
      </div>
      <div className="p-5 sm:p-8">
        <p className="sr-only" role="status">Showing the answer for: {options.find((o) => o.value === value)?.title}</p>
        {options.map((o) => (
          <div key={o.value} className={o.value === value ? '' : 'hidden'}>{o.panel}</div>
        ))}
      </div>
    </div>
  )
}

/** Two questions, one answer. All four panels stay in the HTML; CSS hides the three that do not apply. */
export function SessionPicker({ panels }: { panels: PickerPanels }) {
  const [length, setLength] = useState<Length>('half')
  const [finish, setFinish] = useState<Finish>('cold')
  const picked = { length, finish }

  const pick = (question: keyof typeof QUESTIONS, value: string) =>
    question === 'length' ? setLength(value as Length) : setFinish(value as Finish)

  return (
    <div className={SHELL}>
      <div className={`${ASK} space-y-6 sm:space-y-8`}>
        {(['length', 'finish'] as const).map((q) => (
          <Question key={q} name={`picker-${q}`} {...QUESTIONS[q]} value={picked[q]} onPick={(v) => pick(q, v)} />
        ))}
      </div>
      <div className="p-5 sm:p-8">
        <p className="sr-only" role="status">
          Showing the {length === 'half' ? '30' : '60'}-minute session that ends {finish}
        </p>
        {(Object.keys(panels) as (keyof PickerPanels)[]).map((key) => (
          <div key={key} className={key === `${length}-${finish}` ? '' : 'hidden'}>
            {panels[key]}
          </div>
        ))}
      </div>
    </div>
  )
}
