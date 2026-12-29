'use client'

import { useState, type CSSProperties, type ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'

export type GuideItem = { id: string; title: string; hint: string; content: ReactNode }

/**
 * One set of markup, two layouts: an accordion on phones, tabs beside a panel from lg up.
 * Every panel is always in the HTML, so nothing is lost to search or AI crawlers.
 */
export function PhysioGuide({ items }: { items: GuideItem[] }) {
  const [active, setActive] = useState(0)
  // Phones can close everything. Desktop always keeps the last picked panel open.
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div
      className="max-w-6xl mx-auto grid gap-2.5 lg:gap-x-6 lg:gap-y-2 lg:grid-cols-[300px_minmax(0,1fr)] lg:[grid-template-rows:var(--guide-rows)]"
      style={{ '--guide-rows': `repeat(${items.length}, min-content) 1fr` } as CSSProperties}
    >
      {items.map((item, i) => {
        const selected = i === active
        const open = selected && !collapsed
        return (
          <div key={item.id} id={item.id} className="scroll-mt-28 lg:contents">
            <h3 className="lg:col-start-1">
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`${item.id}-panel`}
                onClick={() => {
                  setCollapsed(selected && !collapsed)
                  setActive(i)
                }}
                className={`w-full flex items-center justify-between gap-3 text-left px-4 py-3.5 lg:px-5 lg:py-4 border transition-colors ${
                  open ? 'rounded-t-2xl lg:rounded-2xl' : 'rounded-2xl'
                } ${
                  selected
                    ? `${collapsed ? 'max-lg:bg-white max-lg:dark:bg-white/[0.04] max-lg:border-gray-200 max-lg:dark:border-white/[0.08]' : ''} bg-[#513394] border-[#513394] text-white`
                    : 'bg-white dark:bg-white/[0.04] border-gray-200 dark:border-white/[0.08] text-gray-900 dark:text-white hover:border-[#513394]/50'
                } ${selected && collapsed ? 'max-lg:text-gray-900 max-lg:dark:text-white' : ''}`}
              >
                <span className="min-w-0">
                  <span className="block font-black text-[15px] sm:text-base leading-snug">{item.title}</span>
                  <span className="block mt-0.5 text-[13px] font-medium opacity-75">{item.hint}</span>
                </span>
                <ChevronDown className={`lg:hidden w-4 h-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
              </button>
            </h3>
            <div
              id={`${item.id}-panel`}
              className={`${open ? 'block' : selected ? 'hidden lg:block' : 'hidden'} p-4 sm:p-6 lg:p-8 rounded-b-2xl lg:rounded-2xl bg-white dark:bg-white/[0.04] border border-t-0 lg:border-t border-gray-200 dark:border-white/[0.08] lg:col-start-2 lg:row-start-1`}
              style={{ gridRowEnd: `span ${items.length + 1}` }}
            >
              {item.content}
            </div>
          </div>
        )
      })}
    </div>
  )
}
