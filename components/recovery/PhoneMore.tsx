'use client'

import { useState, type ReactNode } from 'react'

/** Long detail: always open from md up, behind a button on phones. The text is in the HTML either way. */
export function PhoneMore({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <div className={open ? '' : 'max-md:hidden'}>{children}</div>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="md:hidden mt-4 w-full h-12 rounded-full border border-gray-300 dark:border-white/20 text-[15px] font-bold text-gray-900 dark:text-white"
        >
          {label}
        </button>
      )}
    </>
  )
}
