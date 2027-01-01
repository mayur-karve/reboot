import type { ReactNode } from 'react'
import Link from 'next/link'
import { FAQSection } from '@/components/faq-section'
import { FeatureSplit, PhysioCta, PhysioReviews, PhysioSection, QuickAnswer, whatsappHref, type Feature } from '@/components/physio/landing'
import { CompareTable, RecoveryHero, RecoveryReads, RoomPair, TwoClinics, VisitPlan, type Read, type RoomsContent, type VisitChoice } from '@/components/recovery/landing'
import BreadcrumbSchema from '@/components/schema/BreadcrumbSchema'
import FAQSchema from '@/components/schema/FAQSchema'
import ServiceSchema from '@/components/schema/ServiceSchema'
import { OFFERS, PHOTOS, type ClinicName } from '@/lib/recovery-content'
import type { Review } from '@/lib/reviews'

/**
 * Worli, Wadala, Bandra and Andheri. We have no clinic in these areas, so every page must say so and earn its place
 * with its own travel advice and reasons. Do not copy text between them: near-identical area pages are doorway spam.
 */
export type AreaContent = {
  area: string
  path: string
  description: string
  clinic?: ClinicName
  clinicIds: ('dadar' | 'lower-parel')[]
  hero: { image: string; imageAlt: string; imagePosition?: string; phoneFocus?: string; darkLeft?: boolean; eyebrow: string; title: ReactNode; lead: string }
  answer: { heading: string; text: string; facts: { label: string; value: ReactNode }[] }
  rooms: RoomsContent
  route: { heading: ReactNode; intro: string; columns: [string, string, string]; rows: [string, string, string][]; note: ReactNode }
  why: { eyebrow: string; heading: ReactNode; intro: string; image: string; imageAlt: string; features: Feature[] }
  plan: { heading: ReactNode; choices: VisitChoice[] }
  reviews: Review[]
  faqs: { question: string; answer: string }[]
  cta: { heading: string; body: string }
  reads: { heading: ReactNode; intro: string; items: [Read, Read, Read] }
}

export function AreaPage({ area, path, description, clinic, clinicIds, hero, answer, rooms, route, why, plan, reviews, faqs, cta, reads }: AreaContent) {
  return (
    <main className="ct-page min-h-screen bg-white dark:bg-[#0A0A0A]">
      <RecoveryHero
        {...hero}
        parent={{ href: '/services/contrast-therapy', label: 'Contrast therapy' }}
        crumb={`Near ${area}`}
        initial="half"
        source={path.slice(1)}
        clinic={clinic}
      />
      <QuickAnswer
        heading={answer.heading}
        answer={answer.text}
        facts={[...answer.facts, { label: 'Phone and WhatsApp', value: <a href="tel:+919702368612" className="hover:underline">+91 97023 68612</a> }]}
      />
      <RoomPair {...rooms} />
      <PhysioSection id="getting-here" muted eyebrow="Getting here" heading={route.heading} intro={route.intro}>
        <CompareTable columns={route.columns} rows={route.rows} />
        <p className="max-w-3xl mx-auto mt-6 text-center text-[15px] leading-relaxed text-gray-600 dark:text-gray-400 [&_a]:font-bold [&_a]:text-[#513394] dark:[&_a]:text-[#A78BFA] [&_a]:underline [&_a]:underline-offset-4">{route.note}</p>
      </PhysioSection>
      <FeatureSplit {...why} />
      <PhysioSection muted eyebrow="Plan your visit" heading={plan.heading}>
        <VisitPlan
          choices={plan.choices}
          note={<>Not sure which session? <Link href="/services/contrast-therapy#pick-a-session">Answer two questions</Link> and get a plan. Or read about the <Link href="/ice-bath-mumbai">ice bath</Link> and <Link href="/infrared-sauna-mumbai">sauna</Link> on their own.</>}
        />
      </PhysioSection>
      <TwoClinics heading="Our two clinics" />
      <PhysioReviews reviews={reviews} heading="What clients say" />
      <FAQSection faqs={faqs} layout="grid" mobileLimit={5} />
      <PhysioCta
        {...cta}
        footnote="By appointment at Dadar East and Lower Parel"
        whatsapp={whatsappHref(`Hi R3BOOT, I am coming from ${area} and want to book sauna and ice bath (30 min)${clinic ? ` at ${clinic}` : ''}. What slots do you have?`)}
      />
      <RecoveryReads heading={reads.heading} intro={reads.intro} reads={reads.items} />
      <ServiceSchema
        serviceName={`Contrast Therapy near ${area}, Mumbai`}
        serviceType="Contrast therapy"
        description={description}
        serviceUrl={`https://www.r3boot.in${path}`}
        areaServed={`${area}, Mumbai`}
        image={PHOTOS.both}
        clinics={clinicIds}
        offers={[OFFERS.half, OFFERS.full, OFFERS.sauna, OFFERS.iceBath]}
      />
      <FAQSchema faqs={faqs} />
      <BreadcrumbSchema items={[{ name: 'Home', url: '/' }, { name: 'Contrast Therapy Mumbai', url: '/services/contrast-therapy' }, { name: area, url: path }]} />
    </main>
  )
}
