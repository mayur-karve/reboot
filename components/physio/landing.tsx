import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import { ArrowRight, type LucideIcon } from 'lucide-react'
import { CallbackForm } from '@/components/physio/CallbackForm'
import { HeroReviewProof } from '@/components/physio/HeroReviewProof'
import { TestimonialsCarousel } from '@/app/services/physiotherapy/TestimonialsCarousel'
import type { TeamMember } from '@/app/services-demo/contrast-therapy/TeamSectionDemo'
import type { Review } from '@/lib/reviews'

/** Building blocks shared by the city, Dadar and Lower Parel physiotherapy pages. Copy lives in each page. */

const PHONE = '+919702368612'
export const whatsappHref = (message: string) => `https://wa.me/919702368612?text=${encodeURIComponent(message)}`

const CONCERNS = [
  'Back pain or sciatica',
  'Neck pain or cervical spondylosis',
  'Shoulder pain or frozen shoulder',
  'Knee pain or arthritis',
  'Sports or gym injury',
  'After surgery or fracture',
]

export function Accent({ children }: { children: ReactNode }) {
  return <span className="text-[#513394] dark:text-[#A78BFA]">{children}</span>
}

const CARD = 'rounded-2xl bg-white dark:bg-white/[0.04] border border-gray-100 dark:border-white/[0.08]'
const BODY = 'text-gray-600 dark:text-gray-400 leading-relaxed'
const TEXT_LINK =
  'group inline-flex items-center gap-1.5 text-[13px] font-black text-[#513394] dark:text-[#A78BFA] hover:underline'

export function PhysioSection({
  id,
  eyebrow,
  heading,
  intro,
  muted,
  children,
}: {
  id?: string
  eyebrow: string
  heading: ReactNode
  intro?: ReactNode
  muted?: boolean
  children: ReactNode
}) {
  return (
    <section
      id={id}
      className={`py-10 sm:py-20 lg:py-24 ${muted ? 'bg-[#F8F9FA] dark:bg-[#0D0D0D]' : 'bg-white dark:bg-[#0A0A0A]'}`}
    >
      <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-12">
          <span className="text-[11px] font-black tracking-[0.3em] text-[#513394] dark:text-[#A78BFA] uppercase mb-4 block">
            {eyebrow} {'//'}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-4">
            {heading}
          </h2>
          {intro && <p className={`${BODY} text-base`}>{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}

export function PhysioHero({
  image,
  imageAlt,
  imagePosition = '78% center',
  fullBleed = false,
  darkLeft = false,
  phoneFocus = '96% 12%',
  crumb,
  parent = { href: '/services/physiotherapy', label: 'Physiotherapy' },
  sessions,
  eyebrow,
  title,
  lead,
  source,
  clinic,
  whatsapp,
}: {
  image: string
  imageAlt: string
  imagePosition?: string
  /** For photos that already fade to dark on the left: fills the whole hero on desktop, zooms to the people on phones. */
  fullBleed?: boolean
  /** For full-bleed photos that are bright or busy behind the text. */
  darkLeft?: boolean
  /** Full-bleed photos zoom in on phones. This is the point they zoom towards. */
  phoneFocus?: string
  /** Current page name. Leave out on the hub itself. */
  crumb?: string
  /** Breadcrumb step above the current page. */
  /** Pass null on a hub page that has nothing above it. */
  parent?: { href: string; label: string } | null
  /** Booking pages: session list for the form, with one already chosen. */
  sessions?: { options: string[]; initial: string }
  eyebrow: string
  title: ReactNode
  lead: string
  source: string
  clinic?: string
  whatsapp: string
}) {
  return (
    <section className="relative bg-white dark:bg-[#0A0A0A] md:bg-black md:dark:bg-black pt-24 md:pt-20 lg:pt-24 overflow-hidden md:flex md:flex-col md:min-h-[88vh]">
      <div className="relative md:flex md:flex-1 md:flex-col md:justify-center">
        <div className={`relative mx-5 md:mx-0 aspect-video md:aspect-auto rounded-2xl md:rounded-none overflow-hidden md:absolute md:inset-y-0 md:right-0 ${fullBleed ? 'md:w-[60%] lg:w-full md:-top-6' : 'md:w-[58%] xl:w-[54%]'}`}>
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            className={`object-cover ${fullBleed ? 'max-md:scale-[1.5] max-md:origin-[var(--phone-focus)]' : ''}`}
            style={{ objectPosition: imagePosition, '--phone-focus': phoneFocus } as CSSProperties}
            sizes={fullBleed ? '(min-width: 768px) 100vw, 150vw' : '(min-width: 1280px) 54vw, (min-width: 768px) 58vw, 100vw'}
          />
          {darkLeft && <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 via-35% to-transparent to-65%" />}
          <div className={`hidden md:block absolute inset-0 bg-gradient-to-r ${fullBleed ? 'from-black via-black/25 via-30% to-transparent to-50% lg:from-black/60 lg:via-black/30 lg:via-40% lg:to-60%' : 'from-black via-black/25 via-30% to-transparent to-50%'}`} />
        </div>

        <div className="relative z-10 px-5 md:px-12 lg:px-16 xl:px-20 pt-6 md:py-10 md:max-w-[54%] lg:max-w-[50%]">
          <nav aria-label="Breadcrumb" className="mb-3 md:mb-5 text-[12px] font-bold text-gray-500 dark:text-white/50 md:text-white/60">
            <Link href="/" className="hover:underline">Home</Link>
            <span className="mx-2">/</span>
            {crumb ? (
              <>
                {parent && (
                  <>
                    <Link href={parent.href} className="hover:underline">{parent.label}</Link>
                    <span className="mx-2">/</span>
                  </>
                )}
                <span aria-current="page">{crumb}</span>
              </>
            ) : (
              <span aria-current="page">Physiotherapy</span>
            )}
          </nav>
          <p className="text-[#513394] dark:text-[#A78BFA] md:text-[#A78BFA] text-[11px] font-black tracking-[0.2em] uppercase mb-3 md:mb-4">
            {eyebrow}
          </p>
          <h1 className="text-[2rem] md:text-5xl xl:text-6xl font-black text-gray-900 dark:text-white md:text-white tracking-tight leading-[1.08] mb-4">
            {title}
          </h1>
          <p className="text-base md:text-[17px] text-gray-600 dark:text-gray-400 md:text-white/70 md:dark:text-white/70 max-w-md leading-relaxed mb-6">
            {lead}
          </p>
          <div className="hidden md:block mb-6">
            <HeroReviewProof onDark />
          </div>
          {/* The form is white-on-dark, so it needs a dark card on the light mobile hero. */}
          <div className="rounded-2xl bg-[#120C22] md:bg-transparent max-w-[520px]">
            <CallbackForm
              source={source}
              fixedClinic={clinic}
              hideIntro
              concerns={sessions?.options ?? CONCERNS}
              concernLabel={sessions ? 'Your session' : 'Your concern'}
              defaultSession={sessions?.initial}
              whatsappHref={whatsapp}
            />
          </div>
          <div className="md:hidden mt-7 mb-2">
            <HeroReviewProof />
          </div>
        </div>
      </div>
    </section>
  )
}

/** Plain-language answer plus the facts people search for. Sits right under the hero so it can be quoted as is. */
export function QuickAnswer({ heading, answer, facts }: { heading: string; answer: string; facts: { label: string; value: ReactNode }[] }) {
  return (
    <section id="at-a-glance" className="py-9 sm:py-16 bg-white dark:bg-[#0A0A0A]">
      <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-7xl grid lg:grid-cols-[1fr_1.25fr] gap-8 lg:gap-16 items-start">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight mb-4">{heading}</h2>
          <p className={`${BODY} text-base sm:text-lg`}>{answer}</p>
        </div>
        <dl className="grid grid-cols-2 gap-x-5 sm:gap-x-8 border-t border-gray-200 dark:border-white/10">
          {facts.map((f) => (
            <div key={f.label} className="py-3 sm:py-4 border-b border-gray-200 dark:border-white/10">
              <dt className="text-[13px] text-gray-500 dark:text-gray-400 mb-1">{f.label}</dt>
              <dd className="text-[15px] font-bold text-gray-900 dark:text-white leading-snug">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export type ConditionGroup = { title: string; items: string[]; links: { href: string; label: string }[] }

export function ConditionGroups({ groups }: { groups: ConditionGroup[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
      {groups.map((g) => (
        <div key={g.title} className={`flex flex-col p-4 sm:p-6 ${CARD}`}>
          <h3 className="font-black text-gray-900 dark:text-white text-base sm:text-lg mb-1.5 sm:mb-3">{g.title}</h3>
          <ul className="flex flex-wrap gap-x-1 gap-y-0 sm:gap-2 mb-3 sm:mb-4">
            {g.items.map((item) => (
              <li
                key={item}
                className="text-[13px] font-medium text-gray-600 dark:text-white/70 max-sm:[&:not(:last-child)]:after:content-[','] sm:px-2.5 sm:py-1 sm:rounded-full sm:bg-[#513394]/[0.07] sm:dark:bg-[#8B5CF6]/15"
              >
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap gap-x-4 gap-y-2">
            {g.links.map((l) => (
              <Link key={l.href} href={l.href} className={TEXT_LINK}>
                {l.label}
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export type Feature = { icon: LucideIcon; title: string; body: string; href?: string; light: string; dark: string }

export function FeatureSplit({
  eyebrow,
  heading,
  intro,
  image,
  imageAlt,
  imageCaption,
  secondImage,
  features,
}: {
  eyebrow: string
  heading: ReactNode
  intro: string
  image: string
  imageAlt: string
  imageCaption?: string
  /** Shows two photos: side by side on phones, stacked on desktop. */
  secondImage?: { src: string; alt: string }
  features: Feature[]
}) {
  const cardClass = 'group flex gap-3 sm:block p-4 sm:p-5 rounded-2xl bg-[#F8F9FA] dark:bg-white/[0.04] border border-gray-100 dark:border-white/[0.06]'
  return (
    <section className="py-10 sm:py-20 lg:py-24 bg-white dark:bg-[#0A0A0A]">
      <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-7xl grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        {secondImage ? (
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4">
            {[{ src: image, alt: imageAlt }, secondImage].map((photo) => (
              <div key={photo.src} className="relative rounded-2xl sm:rounded-[2rem] overflow-hidden aspect-[4/5] lg:aspect-[16/11]">
                <Image src={photo.src} alt={photo.alt} fill className="object-cover object-[50%_60%]" sizes="50vw" />
              </div>
            ))}
          </div>
        ) : (
          <figure className="relative rounded-2xl sm:rounded-[2rem] overflow-hidden aspect-[4/3] lg:aspect-[4/5]">
            <Image src={image} alt={imageAlt} fill className="object-cover object-[50%_58%]" sizes="(max-width: 1024px) 100vw, 50vw" />
            {imageCaption && (
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-4 sm:px-6 pb-4 sm:pb-6 pt-14 text-white text-[14px] sm:text-lg font-bold leading-snug">
                {imageCaption}
              </figcaption>
            )}
          </figure>
        )}
        <div>
          <span className="text-[11px] font-black tracking-[0.3em] text-[#513394] dark:text-[#A78BFA] uppercase mb-4 block">
            {eyebrow} {'//'}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-4 leading-tight">
            {heading}
          </h2>
          <p className={`${BODY} text-base mb-6 sm:mb-8`}>{intro}</p>
          <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
            {features.map((f) => {
              const Icon = f.icon
              const inner = (
                <>
                  <div className="w-10 h-10 sm:mb-4 rounded-full border-[1.5px] flex items-center justify-center shrink-0 border-[color-mix(in_srgb,var(--pc)_35%,transparent)] dark:border-[color-mix(in_srgb,var(--pcd)_45%,transparent)] bg-[color-mix(in_srgb,var(--pc)_8%,transparent)] dark:bg-[color-mix(in_srgb,var(--pcd)_14%,transparent)]">
                    <Icon className="w-4 h-4 text-[var(--pc)] dark:text-[var(--pcd)]" strokeWidth={1.75} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-gray-900 dark:text-white text-[15px] mb-1">{f.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-[13px] sm:text-sm leading-relaxed">{f.body}</p>
                  </div>
                </>
              )
              const style = { '--pc': f.light, '--pcd': f.dark } as CSSProperties
              return f.href ? (
                <Link key={f.title} href={f.href} className={`${cardClass} hover:border-[#513394]/40 transition-colors`} style={style}>
                  {inner}
                </Link>
              ) : (
                <div key={f.title} className={cardClass} style={style}>
                  {inner}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export type VisitStep = { icon: LucideIcon; title: string; body: string }

/** Every physiotherapist visible at once: compact rows on phones, cards from md up. */
export function PhysioTeam({ members }: { members: TeamMember[] }) {
  return (
    <ul className="grid md:grid-cols-3 gap-3 sm:gap-5 max-w-6xl mx-auto">
      {members.map((m) => (
        <li key={m.name} className={`flex md:flex-col overflow-hidden ${CARD}`}>
          <div className="relative w-[112px] md:w-full shrink-0 md:aspect-[4/3.6] bg-[#1b0d3a]">
            <Image src={m.image} alt={`${m.name}, ${m.role} at R3BOOT`} fill className="object-cover object-top" sizes="(min-width: 768px) 33vw, 112px" />
          </div>
          <div className="flex flex-1 flex-col p-4 md:p-6">
            <h3 className="font-black text-gray-900 dark:text-white text-base md:text-xl leading-tight">{m.name}</h3>
            <p className="mt-1 text-[13px] md:text-sm font-bold text-[#513394] dark:text-[#A78BFA]">
              {m.role}
              {m.experience && `, ${m.experience}`}
            </p>
            <p className={`${BODY} mt-1.5 md:mt-3 text-[13px] md:text-[15px]`}>{m.description}</p>
            {m.profileSlug && (
              <Link href={`/team/${m.profileSlug}`} className={`${TEXT_LINK} mt-auto pt-2 md:pt-4`}>
                View profile
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}

export function PhysioReviews({ reviews, heading = 'What patients say' }: { reviews: Review[]; heading?: string }) {
  return (
    <PhysioSection eyebrow="Google reviews" heading={heading}>
      <TestimonialsCarousel testimonials={reviews} />
    </PhysioSection>
  )
}

export function PhysioCta({ heading, body, footnote, whatsapp }: { heading: ReactNode; body: string; footnote: string; whatsapp: string }) {
  return (
    <section className="pt-2 pb-12 lg:pb-20 px-4 bg-white dark:bg-[#0A0A0A]">
      <div
        className="max-w-6xl mx-auto rounded-3xl px-6 py-10 sm:px-12 sm:py-14 text-center"
        style={{ background: 'linear-gradient(135deg, #5F3DAB 0%, #513394 50%, #43297C 100%)' }}
      >
        <h2 className="text-[26px] sm:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight mb-3">{heading}</h2>
        <p className="text-white/80 text-[15px] sm:text-lg leading-relaxed mb-7 max-w-xl mx-auto">{body}</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href={`tel:${PHONE}`} className="inline-flex items-center justify-center bg-white text-[#513394] font-black rounded-full px-8 py-3.5 text-[15px]">
            Call +91 97023 68612
          </a>
          <a
            href={whatsapp}
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="inline-flex items-center justify-center border border-white/50 text-white font-bold rounded-full px-8 py-3.5 text-[15px] hover:bg-white/10 transition-colors"
          >
            Book on WhatsApp
          </a>
        </div>
        <p className="text-white/80 text-[13px] mt-5">{footnote}</p>
      </div>
    </section>
  )
}

export function RelatedReads({ reads }: { reads: { href: string; title: string }[] }) {
  return (
    <section className="py-12 sm:py-16 bg-white dark:bg-[#0A0A0A] border-t border-gray-100 dark:border-white/[0.06]">
      <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-6xl">
        <h2 className="text-[24px] sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight mb-6">Keep reading</h2>
        <ul className="divide-y divide-gray-100 dark:divide-white/[0.08] border-y border-gray-100 dark:border-white/[0.08]">
          {reads.map((r) => (
            <li key={r.href}>
              <Link
                href={r.href}
                className="group flex items-center justify-between gap-4 py-4 text-[15px] sm:text-base font-bold text-gray-900 dark:text-white hover:text-[#513394] dark:hover:text-[#A78BFA] transition-colors"
              >
                {r.title}
                <ArrowRight className="w-4 h-4 shrink-0 text-[#513394] dark:text-[#A78BFA]" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
