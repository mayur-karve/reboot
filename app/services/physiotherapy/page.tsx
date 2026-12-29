import type { Metadata } from 'next'
import Link from 'next/link'
import { Crosshair, Dumbbell, Hand, Waves } from 'lucide-react'
import { FAQSection } from '@/components/faq-section'
import BreadcrumbSchema from '@/components/schema/BreadcrumbSchema'
import FAQSchema from '@/components/schema/FAQSchema'
import ServiceSchema from '@/components/schema/ServiceSchema'
import { PhysioConditionGrid } from '@/components/physio/PhysioConditionGrid'
import { CostPanel, SessionsPanel } from '@/components/physio/guide-panels'
import { PhysioGuide, type GuideItem } from '@/components/physio/PhysioGuide'
import {
  Accent,
  FeatureSplit,
  PhysioCta,
  PhysioHero,
  PhysioReviews,
  PhysioSection,
  PhysioTeam,
  QuickAnswer,
  RelatedReads,
  whatsappHref,
  type Feature,
} from '@/components/physio/landing'
import { physiotherapyFaqs } from '@/lib/faqs/physiotherapy'
import { PHYSIO_PRICE_LABEL, PHYSIO_SESSION_MINUTES, PHYSIO_SESSION_PRICE } from '@/lib/physio/pricing'
import { allPhysioTeam } from '@/lib/physio/team'
import { reviews } from '@/lib/reviews'

const PATH = '/services/physiotherapy'
const HERO = 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1798582764/Physio_hero_section_yrrdbt.webp'
const SESSION_IMAGE = 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1798582553/R3BOOT_PHYSIO_IMAGE_jsyrhw.webp'
const WHATSAPP = whatsappHref('Hi R3BOOT, I would like to book a physiotherapy session.')
const TITLE = 'Physiotherapy in Mumbai | 1:1 Sessions, Dadar & Lower Parel'
const DESCRIPTION = `See a physiotherapist in Mumbai one to one for ${PHYSIO_SESSION_MINUTES} minutes. Assessment and first treatment in one visit, no referral needed. Clinics in Dadar East and Lower Parel.`

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `https://www.r3boot.in${PATH}`, images: [HERO] },
}

const methods: Feature[] = [
  { icon: Hand, title: 'Manual therapy', body: 'Hands-on joint and soft tissue work to ease stiffness and pain.', light: '#BE185D', dark: '#F9A8D4' },
  { icon: Dumbbell, title: 'Exercise therapy', body: 'Strength and control work that builds up as you improve. This is what keeps pain away.', light: '#7C3AED', dark: '#C4B5FD' },
  { icon: Crosshair, title: 'Dry needling', body: 'Fine needles into tight, painful muscle, used alongside exercise.', href: '/services/physiotherapy/dry-needling', light: '#B45309', dark: '#FCD34D' },
  { icon: Waves, title: 'Aquatic rehab', body: 'Walking and loading in water when land is too painful. Dadar only.', href: '/aqua-therapy-dadar', light: '#0D9488', dark: '#2DD4BF' },
]

const triage = [
  {
    title: 'See a physiotherapist',
    body: 'Pain when you move, stiffness, a recent strain, an old injury that keeps returning, or weakness after surgery.',
    tone: 'border-emerald-500',
  },
  {
    title: 'See a doctor first',
    body: 'Pain with fever or unexplained weight loss, a serious fall, a hot swollen calf, constant night pain, or new bone pain with a history of cancer.',
    tone: 'border-amber-500',
  },
  {
    title: 'Go to hospital now',
    body: 'New loss of bladder or bowel control, numbness around the groin, sudden weakness in a limb, chest pain or trouble breathing.',
    tone: 'border-red-500',
  },
]

const clinics = [
  {
    name: 'Dadar East',
    href: '/physiotherapy-dadar-mumbai',
    cta: 'Physiotherapy in Dadar',
    address: 'Palai Plaza, 5 min from Dadar station',
    hours: 'Mon to Sat 8 AM to 9 PM (Wed to 4 PM), Sun 1 PM to 9 PM',
    best: 'Evenings, Sundays and water-based rehab',
  },
  {
    name: 'Lower Parel',
    href: '/physiotherapy-lower-parel',
    cta: 'Physiotherapy in Lower Parel',
    address: 'Lodha Signet, Prabhadevi West',
    hours: 'Mon to Sat 7:15 AM to 3:30 PM',
    best: 'Appointments before work',
  },
]

const MUTED = 'text-gray-600 dark:text-gray-400'
const STRONG = 'text-gray-900 dark:text-white'

const guide: GuideItem[] = [
  {
    id: 'cost',
    title: 'What does it cost?',
    hint: `${PHYSIO_PRICE_LABEL}, assessment included`,
    content: <CostPanel where="at both clinics" />,
  },
  {
    id: 'sessions',
    title: 'How many sessions?',
    hint: 'Most people need 4 to 12',
    content: <SessionsPanel />,
  },
  {
    id: 'right-step',
    title: 'Is it right for me?',
    hint: 'When to see a doctor instead',
    content: (
      <div className="space-y-4">
        {triage.map((t) => (
          <div key={t.title} className={`border-l-4 pl-4 ${t.tone}`}>
            <h4 className={`font-black text-base ${STRONG}`}>{t.title}</h4>
            <p className={`mt-1 text-[15px] leading-relaxed ${MUTED}`}>{t.body}</p>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 'clinics',
    title: 'Where can I go?',
    hint: 'Dadar East or Lower Parel',
    content: (
      <div className="grid md:grid-cols-2 gap-5 lg:gap-8">
        {clinics.map((c) => (
          <div key={c.name} className="max-md:first:border-b max-md:first:pb-5 border-gray-200 dark:border-white/10">
            <h4 className={`font-black text-lg ${STRONG}`}>{c.name}</h4>
            <p className={`mt-1 text-[15px] ${MUTED}`}>{c.address}</p>
            <p className={`mt-2 text-[15px] ${MUTED}`}>{c.hours}</p>
            <p className={`mt-2 text-[15px] ${MUTED}`}>
              <span className={`font-bold ${STRONG}`}>Best for:</span> {c.best}
            </p>
            <Link href={c.href} className="mt-3 inline-block text-[14px] font-black text-[#513394] dark:text-[#A78BFA] underline underline-offset-4">
              {c.cta}
            </Link>
          </div>
        ))}
      </div>
    ),
  },
]

export default function PhysiotherapyPage() {
  return (
    <main className="physio-page min-h-screen bg-white dark:bg-[#0A0A0A]">
      <PhysioHero
        image={HERO}
        imageAlt="R3BOOT physiotherapist assessing a patient's neck and shoulder"
        fullBleed
        imagePosition="right 30%"
        eyebrow="Dadar East and Lower Parel"
        title={<>Physiotherapy in <span className="text-[#513394] dark:text-[#A78BFA] md:text-[#A78BFA]">Mumbai</span>, one to one</>}
        lead="Find out what is causing your pain and start treating it in the same visit. No referral needed."
        source="physio-hero"
        whatsapp={WHATSAPP}
      />

      <QuickAnswer
        heading="What a physiotherapist does"
        answer="A physiotherapist finds out why a muscle, joint or nerve hurts, then treats it with hands-on work and exercise so you can move normally again. People see one for back, neck, knee and shoulder pain, sports injuries, and recovery after surgery."
        facts={[
          { label: 'Session', value: `${PHYSIO_SESSION_MINUTES} minutes, one to one` },
          { label: 'Price', value: `${PHYSIO_PRICE_LABEL}, first assessment included` },
          { label: 'Dadar East', value: 'Open seven days' },
          { label: 'Lower Parel', value: 'From 7:15 AM, Monday to Saturday' },
          { label: 'Referral', value: 'Not needed' },
          { label: 'Phone and WhatsApp', value: <a href="tel:+919702368612" className="hover:underline">+91 97023 68612</a> },
        ]}
      />

      <PhysioConditionGrid compactMobile className="!bg-[#F8F9FA] dark:!bg-[#0D0D0D] max-sm:!py-9" />

      <FeatureSplit
        eyebrow="Your session"
        heading={<>We ask first, <Accent>then treat</Accent></>}
        intro="Your physiotherapist starts with your history: when the pain began, what sets it off and what you want to get back to. Then they test how you move and pick the treatment that fits."
        image={SESSION_IMAGE}
        imageAlt="R3BOOT physiotherapist taking notes while a patient describes his pain during a first assessment"
        imageCaption="Every first visit starts with a conversation and an assessment."
        features={methods}
      />

      <PhysioSection
        id="guide"
        muted
        eyebrow="Before you book"
        heading={<>Physiotherapy <Accent>cost, sessions and clinics</Accent> in Mumbai</>}
      >
        <PhysioGuide items={guide} />
      </PhysioSection>

      <PhysioSection id="team" eyebrow="Our team" heading={<>Meet your <Accent>physiotherapists</Accent></>}>
        <PhysioTeam members={allPhysioTeam} />
      </PhysioSection>

      <PhysioReviews reviews={reviews.physio} />
      <FAQSection faqs={physiotherapyFaqs} layout="grid" mobileLimit={5} />

      <PhysioCta
        heading="Book a physiotherapist in Mumbai"
        body={`${PHYSIO_SESSION_MINUTES} minutes, one to one, ${PHYSIO_PRICE_LABEL}. Tell us which clinic suits you and we will find a slot.`}
        footnote="Dadar East, open seven days. Lower Parel, Monday to Saturday."
        whatsapp={WHATSAPP}
      />

      <RelatedReads
        reads={[
          { href: '/blog/how-much-physiotherapy-costs-in-mumbai', title: 'How much physiotherapy costs in Mumbai' },
          { href: '/blog/physiotherapist-or-orthopedic-doctor-mumbai', title: 'Physiotherapist or orthopaedic doctor: who to see first' },
          { href: '/blog/is-physiotherapy-good-for-back-pain', title: 'Is physiotherapy good for back pain?' },
          { href: '/blog/what-causes-back-pain-physio-guide', title: 'What causes back pain? A physiotherapist explains' },
          { href: '/blog/sciatica-physiotherapy-nerve-vs-hamstring', title: 'Sciatica or a tight hamstring? How to tell' },
        ]}
      />

      <ServiceSchema
        serviceName="Physiotherapy in Mumbai"
        serviceType="Physiotherapy"
        description={DESCRIPTION}
        serviceUrl={`https://www.r3boot.in${PATH}`}
        areaServed="Mumbai"
        image={HERO}
        clinics={['dadar', 'lower-parel']}
        offers={[{ name: `${PHYSIO_SESSION_MINUTES}-minute one-to-one physiotherapy session`, price: PHYSIO_SESSION_PRICE }]}
      />
      <FAQSchema faqs={physiotherapyFaqs} />
      <BreadcrumbSchema items={[{ name: 'Home', url: '/' }, { name: 'Physiotherapy', url: PATH }]} />
    </main>
  )
}
