import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { PhoneMore } from '@/components/recovery/PhoneMore'
import { PHOTOS, SESSION_OPTIONS, TELL_US_FIRST, type ClinicName, type SessionId } from '@/lib/recovery-content'
import { PhysioHero, PhysioSection, whatsappHref } from '@/components/physio/landing'
import { client, urlFor } from '@/sanity/lib/client'

/** Building blocks shared by the sauna, ice bath and contrast therapy pages. Copy lives in each page. */

const CARD = 'rounded-2xl bg-white dark:bg-white/[0.04] border border-gray-100 dark:border-white/[0.08]'
const BODY = 'text-gray-600 dark:text-gray-400 leading-relaxed'

/** The physiotherapy hero itself, with sessions in the form's dropdown instead of pain types. */
export function RecoveryHero({
  image,
  imageAlt,
  imagePosition,
  darkLeft,
  phoneFocus,
  parent,
  crumb,
  eyebrow,
  title,
  lead,
  initial,
  source,
  clinic,
}: {
  image: string
  imageAlt: string
  imagePosition?: string
  darkLeft?: boolean
  phoneFocus?: string
  parent?: { href: string; label: string }
  crumb: string
  eyebrow: string
  title: ReactNode
  lead: string
  initial: SessionId
  source: string
  clinic?: ClinicName
}) {
  return (
    <div className="md:[&_h1_span]:text-[#A78BFA]">
      <PhysioHero
        fullBleed
        image={image}
        imageAlt={imageAlt}
        imagePosition={imagePosition}
        darkLeft={darkLeft}
        phoneFocus={phoneFocus}
        parent={parent ?? null}
        crumb={crumb}
        eyebrow={eyebrow}
        title={title}
        lead={lead}
        source={source}
        clinic={clinic}
        sessions={{ options: Object.values(SESSION_OPTIONS), initial: SESSION_OPTIONS[initial] }}
        whatsapp={whatsappHref(`Hi R3BOOT, I just sent a booking request${clinic ? ` for ${clinic}` : ''} on your website. What slots do you have?`)}
      />
    </div>
  )
}

export type Round = { kind: 'cold' | 'heat' | 'break'; minutes: number }

const ROUNDS: Record<Round['kind'], { label: string; className: string }> = {
  heat: { label: 'Sauna', className: 'bg-[#C2410C] text-white' },
  cold: { label: 'Ice bath', className: 'bg-[#17658F] text-white' },
  break: { label: 'Break', className: 'bg-gray-200 text-gray-900 dark:bg-white/15 dark:text-white' },
}

/** One session drawn to scale. Sits inside a PhysioSection, on the same 1152px grid as the other cards. */
export function SessionTimeline({ rounds, steps, photo }: { rounds: Round[]; steps: { title: string; body: string }[]; photo?: { src: string; alt: string } }) {
  const kinds = (['heat', 'cold', 'break'] as const).filter((k) => rounds.some((r) => r.kind === k))
  return (
    <div className={`max-w-6xl mx-auto overflow-hidden ${CARD} ${photo ? 'lg:grid lg:grid-cols-[2fr_3fr]' : ''}`}>
      {photo && (
        <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[520px]">
          <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 460px, 100vw" className="object-cover object-[50%_75%]" />
        </div>
      )}
      <div className="p-4 sm:p-8 lg:self-center">
      <ul className="flex flex-wrap gap-x-5 gap-y-1 mb-4 text-[13px] sm:text-sm font-bold text-gray-900 dark:text-white">
        {kinds.map((k) => (
          <li key={k} className="flex items-center gap-2">
            <span className={`w-3 h-3 rounded-sm ${ROUNDS[k].className}`} />
            {ROUNDS[k].label}
          </li>
        ))}
      </ul>
      <ol className="flex gap-1 sm:gap-1.5">
        {rounds.map((r, i) => (
          <li
            key={i}
            style={{ flexGrow: r.minutes, flexBasis: 0 }}
            className={`min-w-0 h-14 sm:h-20 rounded-lg sm:rounded-xl flex items-center justify-center font-black text-base sm:text-xl tabular-nums ${ROUNDS[r.kind].className}`}
          >
            <span className="sr-only">{ROUNDS[r.kind].label} </span>
            {r.minutes}
            <span className="max-sm:sr-only text-sm font-bold ml-1">min</span>
          </li>
        ))}
      </ol>
      <dl className={`mt-6 sm:mt-8 grid gap-4 ${photo ? 'sm:gap-6' : 'sm:grid-cols-3 sm:gap-8'}`}>
        {steps.map((n) => (
          <div key={n.title}>
            <dt className="font-black text-base sm:text-lg text-gray-900 dark:text-white mb-1">{n.title}</dt>
            <dd className={`${BODY} text-[15px]`}>{n.body}</dd>
          </div>
        ))}
      </dl>
      </div>
    </div>
  )
}

/** One picker result. Rendered on the server for every combination, so all of it is in the HTML. */
export function SessionPanel({ name, why, rounds, sequence, finish, message }: {
  name: string
  why: string
  rounds: Round[]
  sequence: string
  finish: string
  message: string
}) {
  return (
    <div>
      <h3 className="mb-2 text-xl sm:text-2xl font-black text-gray-900 dark:text-white tracking-tight">{name}</h3>
      <p className={`${BODY} text-[15px] sm:text-base mb-5`}>{why}</p>
      {/* The sentence below says the same thing in words. */}
      <div aria-hidden className="flex gap-[3px] sm:gap-1">
        {rounds.map((r, i) => (
          <span
            key={i}
            style={{ flexGrow: r.minutes, flexBasis: 0 }}
            className={`min-w-0 h-12 sm:h-16 rounded-md sm:rounded-lg flex items-center justify-center font-black text-[13px] sm:text-lg tabular-nums ${ROUNDS[r.kind].className}`}
          >
            {r.minutes > 1 && r.minutes}
          </span>
        ))}
      </div>
      <ul aria-hidden className="flex flex-wrap gap-x-5 gap-y-1 mt-3 mb-5 text-[13px] font-bold text-gray-900 dark:text-white">
        {(['heat', 'cold', 'break'] as const).map((k) => (
          <li key={k} className="flex items-center gap-2">
            <span className={`w-3 h-3 rounded-sm ${ROUNDS[k].className}`} />
            {ROUNDS[k].label}
          </li>
        ))}
        <li className="font-medium text-gray-500 dark:text-gray-400">Numbers are minutes</li>
      </ul>
      <p className={`${BODY} text-[15px]`}><b className="text-gray-900 dark:text-white">Your rounds: </b>{sequence}</p>
      <p className={`${BODY} text-[15px] mt-2`}><b className="text-gray-900 dark:text-white">You finish: </b>{finish}</p>
      <a
        href={whatsappHref(message)}
        target="_blank"
        rel="nofollow noopener noreferrer"
        className="mt-6 inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-[#513394] px-8 py-3.5 text-[15px] font-black text-white hover:bg-[#43297C] transition-colors"
      >
        Check slots for this session
      </a>
    </div>
  )
}

export const PICKER_BUTTON =
  'mt-6 inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-[#513394] px-8 py-3.5 text-[15px] font-black text-white hover:bg-[#43297C] transition-colors'

/** One answer inside an AnswerPicker. */
export function PickerAnswer({ verdict, wait, title, cta, children }: { verdict: string; wait?: boolean; title: string; cta: ReactNode; children: ReactNode }) {
  return (
    <div>
      <span
        className={`inline-block rounded-full px-3 py-1 mb-3 text-[13px] font-bold ${
          wait ? 'bg-amber-100 text-amber-900 dark:bg-amber-400/15 dark:text-amber-200' : 'bg-emerald-100 text-emerald-900 dark:bg-emerald-400/15 dark:text-emerald-200'
        }`}
      >
        {verdict}
      </span>
      <h3 className="mb-3 text-xl sm:text-2xl font-black text-gray-900 dark:text-white tracking-tight">{title}</h3>
      <Prose>{children}</Prose>
      {cta}
    </div>
  )
}

export const bookButton = (label: string, message: string) => (
  <a href={whatsappHref(message)} target="_blank" rel="nofollow noopener noreferrer" className={PICKER_BUTTON}>{label}</a>
)

export type RoomPhoto = { image: string; imageAlt: string; imagePosition?: string; title: string; body: string; points: string[] }
export type RoomsContent = { eyebrow: string; heading: ReactNode; intro: string; sauna: RoomPhoto; iceBath: RoomPhoto }

/** The sauna and the ice bath side by side, one photo each. Used on the location pages; copy must differ per page. */
export function RoomPair({ eyebrow, heading, intro, sauna, iceBath }: RoomsContent) {
  const rooms = [
    { ...sauna, badge: 'Infrared sauna, 70°C', badgeClass: 'bg-[#C2410C]', href: '/infrared-sauna-mumbai', link: 'More about the sauna' },
    { ...iceBath, badge: 'Ice bath, 6-8°C', badgeClass: 'bg-[#17658F]', href: '/ice-bath-mumbai', link: 'More about the ice bath' },
  ]
  return (
    <PhysioSection id="sauna-and-ice-bath" eyebrow={eyebrow} heading={heading} intro={intro}>
      <div className="grid md:grid-cols-2 gap-4 sm:gap-5 max-w-6xl mx-auto">
        {rooms.map((r) => (
          <div key={r.href} className={`flex flex-col overflow-hidden ${CARD}`}>
            <div className="relative aspect-[4/3]">
              <Image src={r.image} alt={r.imageAlt} fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover" style={{ objectPosition: r.imagePosition ?? '50% 60%' }} />
              <span className={`absolute left-4 bottom-4 rounded-full px-3.5 py-1.5 text-[13px] font-bold text-white ${r.badgeClass}`}>{r.badge}</span>
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-7">
              <h3 className="mb-2 text-xl sm:text-2xl font-black tracking-tight text-gray-900 dark:text-white">{r.title}</h3>
              <p className={`${BODY} mb-4 text-[15px]`}>{r.body}</p>
              <BulletList items={r.points} />
              <Link href={r.href} className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[15px] font-black text-[#513394] dark:text-[#A78BFA] hover:underline">
                {r.link}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </PhysioSection>
  )
}

/** Three short explainers. Folded behind a button on phones, always in the HTML. */
export function FactCards({ label, facts }: { label: string; facts: { title: string; body: ReactNode; image?: string }[] }) {
  return (
    <div className="max-w-6xl mx-auto">
      <PhoneMore label={label}>
        <div className="grid md:grid-cols-3 gap-3 sm:gap-5">
          {facts.map((f) => (
            <div key={f.title} className={`overflow-hidden ${CARD}`}>
              {/* Decorative: the heading names the topic. */}
              {f.image && (
                <div className="relative aspect-[16/10]">
                  <Image src={f.image} alt="" fill sizes="(min-width: 768px) 380px, 100vw" className="object-cover object-[50%_58%]" />
                </div>
              )}
              <div className="p-5 sm:p-7">
                <h3 className="text-lg sm:text-xl font-black text-gray-900 dark:text-white mb-3">{f.title}</h3>
                <Prose>{f.body}</Prose>
              </div>
            </div>
          ))}
        </div>
      </PhoneMore>
    </div>
  )
}

/** Side-by-side answer for "which one" searches. Scrolls inside its own box on phones. */
export function CompareTable({ columns, rows, highlight = columns.length - 1 }: { columns: string[]; rows: [string, ...ReactNode[]][]; highlight?: number }) {
  return (
    <div className="max-w-6xl mx-auto">
    {columns.length > 3 && <p className="md:hidden mb-2 text-right text-[13px] font-bold text-gray-500 dark:text-gray-400">Swipe to compare →</p>}
    <div className={`overflow-x-auto ${CARD}`}>
      <table className={`w-full ${columns.length > 3 ? 'min-w-[620px]' : ''} text-left text-[14px] sm:text-[15px]`}>
        <thead>
          <tr className="border-b border-gray-200 dark:border-white/10">
            {columns.map((c, i) => (
              <th key={c || i} scope="col" className={`px-4 sm:px-6 py-4 font-black ${i === highlight ? 'text-[#513394] dark:text-[#A78BFA]' : 'text-gray-900 dark:text-white'}`}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, ...cells]) => (
            <tr key={String(label)} className="border-b last:border-0 border-gray-100 dark:border-white/[0.06] align-top">
              <th scope="row" className="px-4 sm:px-6 py-4 font-bold text-gray-900 dark:text-white">{label}</th>
              {cells.map((cell, i) => (
                <td key={columns[i + 1]} className={`px-4 sm:px-6 py-4 ${i + 1 === highlight ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </div>
  )
}

const CLINICS = [
  {
    name: 'Dadar East',
    address: 'Palai Plaza, 203, Swami Gyanjivandas Road, Mumbai 400014',
    hours: ['Mon, Tue, Thu to Sat: 8 AM to 9 PM', 'Wednesday: 8 AM to 4 PM', 'Sunday: 1 PM to 9 PM'],
    note: 'A short walk or taxi ride from Dadar station.',
    map: 'https://maps.google.com/?cid=3927524433644528268',
    page: { href: '/contrast-therapy-dadar', label: 'Dadar clinic page' },
  },
  {
    name: 'Lower Parel',
    address: 'Lodha Signet, A-303, Senapati Bapat Marg, Prabhadevi West, Mumbai 400013',
    hours: ['Monday to Saturday: 7:15 AM to 9 PM', 'Sunday: closed'],
    note: 'Close to Worli, Prabhadevi and Kamala Mills.',
    map: 'https://www.google.com/maps/search/?api=1&query=19.0031784,72.8293508',
    page: { href: '/contrast-therapy-lower-parel', label: 'Lower Parel clinic page' },
  },
]

export function TwoClinics({ heading, nearby }: { heading: ReactNode; nearby?: boolean }) {
  return (
    <PhysioSection id="clinics" eyebrow="Our clinics" heading={heading}>
        <div className="grid md:grid-cols-2 gap-3 sm:gap-5 max-w-6xl mx-auto">
          {CLINICS.map((c) => (
            <div key={c.name} className={`flex flex-col p-5 sm:p-7 ${CARD}`}>
              <h3 className="text-xl font-black text-gray-900 dark:text-white mb-2">{c.name}</h3>
              <p className={`${BODY} text-[15px] mb-4`}>{c.address}</p>
              <ul className="space-y-1 text-[15px] font-bold text-gray-900 dark:text-white mb-4">
                {c.hours.map((h) => <li key={h}>{h}</li>)}
              </ul>
              <p className={`${BODY} text-[15px] mb-5`}>{c.note} By appointment.</p>
              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px] font-black text-[#513394] dark:text-[#A78BFA]">
                <a href={c.map} target="_blank" rel="noopener noreferrer" className="hover:underline">Get directions</a>
                <Link href={c.page.href} className="inline-flex items-center gap-1.5 hover:underline">
                  {c.page.label}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
        {nearby && (
          <p className={`${BODY} max-w-3xl mx-auto mt-6 text-center text-[15px] [&_a]:font-bold [&_a]:text-[#513394] dark:[&_a]:text-[#A78BFA] [&_a]:underline [&_a]:underline-offset-4`}>
            Travel tips from <Link href="/contrast-therapy-worli">Worli</Link>, <Link href="/contrast-therapy-wadala">Wadala</Link>, <Link href="/contrast-therapy-bandra">Bandra</Link> and <Link href="/contrast-therapy-andheri">Andheri</Link>.
          </p>
        )}
    </PhysioSection>
  )
}

/** Related links on the same 1152px grid as the cards and banner above. */
export type Read = { href: string; title: string; body: string }

/** Three blog cards with each post's own thumbnail from Sanity, or a clinic photo when the post has none. */
export async function RecoveryReads({ heading, intro, reads }: { heading: ReactNode; intro: string; reads: [Read, Read, Read] }) {
  const slugs = reads.map((r) => r.href.split('/').pop() ?? '')
  const posts: { slug: string; mainImage: Parameters<typeof urlFor>[0] | null; minutes: number }[] = await client
    .fetch(
      `*[_type == "post" && slug.current in $slugs] { "slug": slug.current, "mainImage": select(defined(mainImage.asset) => mainImage), "minutes": round(length(pt::text(body)) / 1000) }`,
      { slugs },
      { next: { revalidate: 3600 } },
    )
    .catch(() => [])

  return (
    <PhysioSection eyebrow="From our blog" heading={heading} intro={intro}>
      <ul className="max-w-6xl mx-auto grid md:grid-cols-3 gap-4 sm:gap-5">
        {reads.map((r, i) => {
          const post = posts.find((p) => p.slug === slugs[i])
          const fallback = slugs[i].startsWith('sauna') ? PHOTOS.sauna : PHOTOS.iceBathTub
          return (
            <li key={r.href}>
              <Link href={r.href} className={`group flex flex-col h-full overflow-hidden ${CARD} hover:border-[#513394]/40 dark:hover:border-[#A78BFA]/40 transition-colors`}>
                {/* Decorative: the title below already names the post. */}
                <div className="relative aspect-video overflow-hidden bg-gray-100 dark:bg-white/[0.06]">
                  <Image
                    src={post?.mainImage ? urlFor(post.mainImage).width(800).height(450).fit('crop').quality(80).auto('format').url() : fallback}
                    unoptimized={Boolean(post?.mainImage)}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 380px, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col flex-1 p-5 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-black leading-snug text-gray-900 dark:text-white group-hover:text-[#513394] dark:group-hover:text-[#A78BFA] transition-colors mb-2">
                    {r.title}
                  </h3>
                  <p className={`${BODY} text-[15px] mb-5`}>{r.body}</p>
                  <span className="mt-auto flex items-center justify-between text-sm">
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#513394] dark:text-[#A78BFA]">
                      Read article
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                    {post && post.minutes > 0 && <span className="text-gray-500 dark:text-gray-400">{post.minutes} min read</span>}
                  </span>
                </div>
              </Link>
            </li>
          )
        })}
      </ul>
      <p className="mt-7 sm:mt-10 text-center">
        <Link href="/blog" className="inline-flex items-center h-12 px-7 rounded-full border border-gray-300 dark:border-white/20 text-[15px] font-bold text-gray-900 dark:text-white hover:border-[#513394] dark:hover:border-[#A78BFA] transition-colors">
          See all articles
        </Link>
      </p>
    </PhysioSection>
  )
}

export type VisitChoice = { title: string; tag: string; body: ReactNode; wait?: boolean }
export type PrepColumn = { title: string; items: string[] }

const DEFAULT_PREP: PrepColumn[] = [
  { title: 'What to bring', items: ['We provide shorts, towels and a shower', 'Bring your own swimwear if you prefer it', 'A shower before the session is compulsory'] },
  { title: 'On the day', items: ['Drink water or electrolytes', 'Skip caffeine before the session', 'No heavy meal in the 90 minutes before'] },
  { title: 'Tell us first if you have', items: TELL_US_FIRST },
]

/** Timing and preparation as cards and checklists, so it never reads like a second FAQ. */
export function VisitPlan({ choices = [], prep = DEFAULT_PREP, note }: { choices?: VisitChoice[]; prep?: PrepColumn[]; note?: ReactNode }) {
  return (
    <div className="max-w-6xl mx-auto space-y-3 sm:space-y-5">
      {choices.length > 0 && <ul className={`grid gap-3 sm:gap-5 ${choices.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'}`}>
        {choices.map((c) => (
          <li key={c.title} className={`flex flex-col p-5 sm:p-6 ${CARD}`}>
            <span
              className={`self-start rounded-full px-3 py-1 mb-3 text-[12px] font-bold ${
                c.wait
                  ? 'bg-amber-100 text-amber-900 dark:bg-amber-400/15 dark:text-amber-200'
                  : 'bg-[#513394]/10 text-[#513394] dark:bg-[#A78BFA]/15 dark:text-[#C4B5FD]'
              }`}
            >
              {c.tag}
            </span>
            <h3 className="font-black text-lg text-gray-900 dark:text-white leading-snug mb-1.5">{c.title}</h3>
            <div className={`${BODY} text-[15px] [&_a]:font-bold [&_a]:text-[#513394] dark:[&_a]:text-[#A78BFA] [&_a]:underline [&_a]:underline-offset-4`}>{c.body}</div>
          </li>
        ))}
      </ul>}
      <div className={`grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100 dark:divide-white/[0.08] ${CARD}`}>
        {prep.map((col) => (
          <div key={col.title} className="p-5 sm:p-6">
            <h3 className="font-black text-base text-gray-900 dark:text-white mb-3">{col.title}</h3>
            <ul className="space-y-2">
              {col.items.map((i) => (
                <li key={i} className={`${BODY} text-[15px] flex gap-2.5`}>
                  <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-[#513394] dark:bg-[#A78BFA] shrink-0" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {note && <p className={`${BODY} text-center text-[15px] pt-1 [&_a]:font-bold [&_a]:text-[#513394] dark:[&_a]:text-[#A78BFA] [&_a]:underline [&_a]:underline-offset-4`}>{note}</p>}
    </div>
  )
}

export function Prose({ children }: { children: ReactNode }) {
  return <div className={`${BODY} text-[15px] space-y-4 [&_b]:text-gray-900 dark:[&_b]:text-white [&_a]:font-black [&_a]:text-[#513394] dark:[&_a]:text-[#A78BFA] [&_a]:underline [&_a]:underline-offset-4`}>{children}</div>
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className={`${BODY} list-disc pl-5 space-y-2 text-[15px]`}>
      {items.map((i) => <li key={i}>{i}</li>)}
    </ul>
  )
}
