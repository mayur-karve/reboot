import { Fragment } from 'react'

/** Clock cards: one white card per unit, and each digit drops in when it changes. Seconds hide on narrow phones. */
export function Countdown({ days, hours, mins, secs }: { days: number; hours: number; mins: number; secs: number }) {
  const units: [string, number][] = [['Days', days], ['Hrs', hours], ['Min', mins], ['Sec', secs]]

  return (
    <div className="flex items-start gap-1 sm:gap-1.5" role="timer" aria-label={`${days} days ${hours} hours to go`}>
      {units.map(([label, value], i) => (
        <Fragment key={label}>
          {i > 0 && <span className={`flex h-8 items-center text-base font-black text-white/60 ${label === 'Sec' ? 'max-[385px]:hidden' : ''}`} aria-hidden>:</span>}
          <span className={`flex flex-col items-center gap-1 ${label === 'Sec' ? 'max-[385px]:hidden' : ''}`} aria-hidden>
            <span className="flex h-8 w-9 max-[340px]:w-8 items-center justify-center overflow-hidden rounded-md bg-white text-lg font-black leading-none tabular-nums text-[#513394] shadow-[0_2px_0_rgba(0,0,0,0.25)] sm:w-11 sm:text-xl">
              {String(value).padStart(2, '0').split('').map((digit, place) => (
                <span key={`${place}-${digit}`} className="motion-safe:animate-[tick-in_0.25s_ease-out]">{digit}</span>
              ))}
            </span>
            <span className="text-[10px] font-bold leading-none text-white/85">{label}</span>
          </span>
        </Fragment>
      ))}
    </div>
  )
}
