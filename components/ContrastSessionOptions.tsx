import {
  CONTRAST_ICE_BATH_TEMP_RANGE,
  CONTRAST_SAUNA_TEMP_LABEL,
  FULL_CYCLE_PRICE_LABEL,
  HALF_CYCLE_PRICE_LABEL,
  SINGLE_ICE_BATH_SUMMARY,
  SINGLE_SAUNA_SUMMARY,
  SINGLE_SESSION_PRICE_LABEL,
} from '@/lib/contrast-therapy/protocol'

const cycles = [
  {
    name: 'Half Cycle',
    length: '30 min, sauna and ice bath',
    price: HALF_CYCLE_PRICE_LABEL,
    detail: 'Day: two 10-minute sauna rounds and two 3-minute ice baths, ending cold. Night: an extra short sauna round, ending warm.',
  },
  {
    name: 'Full Cycle',
    length: '60 min, sauna and ice bath',
    price: FULL_CYCLE_PRICE_LABEL,
    detail: 'Longer sauna rounds and three ice baths of 3 to 5 minutes. Day ends cold. Night ends warm.',
  },
]

const beforeYouCome = [
  'Drink water or electrolytes beforehand. Skip caffeine before the session.',
  'A physiotherapist runs a short assessment and checks your blood pressure.',
  'A shower before the session is compulsory. There is a shower for afterwards too.',
  'There is a bell in the room if you need help. We stop straight away if you feel dizzy or unwell.',
]

const tellUsFirst = [
  'Heart conditions or high blood pressure that is not under control',
  "Raynaud's or a known intolerance to cold",
  'Severe circulation or nerve disorders',
  'Open wounds, skin infection, fever or any acute illness',
  'Pregnancy',
]

export function ContrastSessionOptions({ focus }: { focus: 'sauna' | 'ice-bath' }) {
  const single =
    focus === 'sauna'
      ? { name: 'Sauna only', length: '15 min', price: SINGLE_SESSION_PRICE_LABEL, detail: SINGLE_SAUNA_SUMMARY }
      : { name: 'Ice bath only', length: '15 min', price: SINGLE_SESSION_PRICE_LABEL, detail: SINGLE_ICE_BATH_SUMMARY }

  return (
    <section className="py-16 lg:py-24 bg-[#F8F9FA] dark:bg-[#0D0D0D]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <h2 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white mb-4 tracking-tight">
          Sessions, Timings and Prices
        </h2>
        <p className="text-gray-600 dark:text-gray-400 text-base md:text-lg leading-relaxed mb-10 max-w-3xl">
          Sauna at {CONTRAST_SAUNA_TEMP_LABEL}, ice bath at {CONTRAST_ICE_BATH_TEMP_RANGE}. If that feels too intense, ask
          and we will ease the temperature. We never push it past these settings.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-12">
          {[single, ...cycles].map((option) => (
            <div
              key={option.name}
              className="bg-white dark:bg-white/5 p-6 sm:p-8 rounded-2xl border border-gray-100 dark:border-white/10"
            >
              <h3 className="text-lg font-black text-gray-900 dark:text-white">{option.name}</h3>
              <p className="text-sm font-bold text-[#513394] dark:text-[#A78BFA] mb-3">{option.length}</p>
              <p className="text-2xl font-black text-gray-900 dark:text-white mb-3">{option.price}</p>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{option.detail}</p>
            </div>
          ))}
        </div>

        <h3 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white mb-3">Day Cycle or Night Cycle?</h3>
        <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed mb-12 max-w-3xl">
          Pick a Day Cycle if you still have work or training ahead: it ends in the ice bath, so you leave alert. Pick a
          Night Cycle to wind down, or before a massage: it ends in the sauna, so you leave warm and relaxed. Both cost
          the same, and your physiotherapist will help you choose.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <div>
            <h3 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white mb-4">Before your session</h3>
            <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-400 text-base leading-relaxed">
              {beforeYouCome.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white mb-4">Tell us first if you have</h3>
            <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-400 text-base leading-relaxed">
              {tellUsFirst.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
