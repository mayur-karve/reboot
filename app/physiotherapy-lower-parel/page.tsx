import type { Metadata } from 'next'
import Link from 'next/link'
import { ClipboardCheck, Dumbbell, Hand, Layers, Scan, Sunrise, Target } from 'lucide-react'
import { FAQSection } from '@/components/faq-section'
import BreadcrumbSchema from '@/components/schema/BreadcrumbSchema'
import FAQSchema from '@/components/schema/FAQSchema'
import ServiceSchema from '@/components/schema/ServiceSchema'
import { CostPanel, SessionsPanel, StepList } from '@/components/physio/guide-panels'
import { PhysioGuide, type GuideItem } from '@/components/physio/PhysioGuide'
import {
  Accent,
  ConditionGroups,
  FeatureSplit,
  PhysioCta,
  PhysioHero,
  PhysioReviews,
  PhysioSection,
  PhysioTeam,
  QuickAnswer,
  RelatedReads,
  whatsappHref,
  type ConditionGroup,
  type Feature,
  type VisitStep,
} from '@/components/physio/landing'
import { LowerParelLocationSection } from '@/components/locations/LowerParelLocationSection'
import { physiotherapyLowerParelFaqs } from '@/lib/faqs/physiotherapy-lower-parel'
import { PHYSIO_PRICE_LABEL, PHYSIO_SESSION_MINUTES, PHYSIO_SESSION_PRICE } from '@/lib/physio/pricing'
import { lowerParelPhysioTeam } from '@/lib/physio/team'
import { reviews } from '@/lib/reviews'

const PATH = '/physiotherapy-lower-parel'
const HERO = 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1798586053/R3BOOT_LP_COVER_IMAGE_afeq03.webp'
const WHATSAPP = whatsappHref('Hi R3BOOT, I would like to book a physiotherapy session at the Lower Parel clinic.')
const TITLE = 'Physiotherapist in Lower Parel & Prabhadevi | From 7:15 AM'
const DESCRIPTION = `Physiotherapy at Lodha Signet, near Worli and Kamala Mills. ${PHYSIO_SESSION_MINUTES} minutes one to one with a senior physiotherapist. Book a slot before work on WhatsApp.`

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `https://www.r3boot.in${PATH}`, images: [HERO] },
}

const conditions: ConditionGroup[] = [
  {
    title: 'Desk and laptop pain',
    items: ['Stiff neck', 'Headaches from the neck', 'Lower back pain', 'Wrist and thumb pain'],
    links: [
      { href: '/services/physiotherapy/neck-pain', label: 'Neck pain' },
      { href: '/services/physiotherapy/back-pain', label: 'Back pain' },
      { href: '/services/physiotherapy/wrist-pain', label: 'Wrist pain' },
    ],
  },
  {
    title: 'Pain down the arm or leg',
    items: ['Sciatica', 'Disc bulge', 'Pinched nerve in the neck', 'Tingling or numbness'],
    links: [{ href: '/services/physiotherapy/sciatica', label: 'Sciatica' }],
  },
  {
    title: 'Gym injuries',
    items: ['Shoulder pain when pressing', 'Rotator cuff strain', 'Elbow pain', 'Back strain from lifting'],
    links: [
      { href: '/services/physiotherapy/shoulder-pain', label: 'Shoulder pain' },
      { href: '/services/physiotherapy/tennis-elbow', label: 'Elbow pain' },
    ],
  },
  {
    title: 'Running injuries',
    items: ["Runner's knee", 'IT band pain', 'Plantar fasciitis', 'Achilles pain'],
    links: [
      { href: '/services/physiotherapy/knee-pain', label: 'Knee pain' },
      { href: '/services/physiotherapy/it-band-syndrome', label: 'IT band' },
      { href: '/services/physiotherapy/heel-pain', label: 'Heel pain' },
    ],
  },
  {
    title: 'After surgery',
    items: ['ACL reconstruction', 'Shoulder repair', 'Joint replacement', 'Fracture recovery'],
    links: [{ href: '/services/physiotherapy/post-surgery', label: 'Post-surgery rehab' }],
  },
  {
    title: 'Vertigo and concussion',
    items: ['Dizziness and balance', 'Sports concussion', 'Post-concussion symptoms'],
    links: [{ href: '/team/hiral-parikh', label: "Dr. Hiral's training" }],
  },
]

const facilities: Feature[] = [
  { icon: Sunrise, title: 'Slots before work', body: 'Physiotherapy starts at 7:15 AM and runs to 3:30 PM, Monday to Saturday.', light: '#B45309', dark: '#FCD34D' },
  { icon: Layers, title: 'Ice bath and sauna', body: 'Contrast therapy at the same clinic, when it suits your recovery.', href: '/contrast-therapy-lower-parel', light: '#0369A1', dark: '#38BDF8' },
  { icon: Hand, title: 'Sports massage', body: 'For muscle tightness from training or long days at a desk.', href: '/sports-massage-lower-parel', light: '#BE185D', dark: '#F9A8D4' },
  { icon: Dumbbell, title: 'Pilates', body: 'Mat and reformer sessions to keep the strength you rebuild.', href: '/pilates-lower-parel', light: '#7C3AED', dark: '#C4B5FD' },
]

const steps: VisitStep[] = [
  { icon: ClipboardCheck, title: 'Your week', body: 'How you sit, train, travel and sleep, and when the pain shows up. It often explains more than a scan does.' },
  { icon: Scan, title: 'Tests', body: 'Movement, strength and nerve checks to find the source, and to rule out anything that needs a doctor.' },
  { icon: Hand, title: 'Treatment', body: 'Manual therapy, dry needling or exercise in the same visit, based on what the tests showed.' },
  { icon: Target, title: 'A plan that fits', body: 'A few exercises you can do around work, how many sessions to expect, and when to review.' },
]

const guide: GuideItem[] = [
  { id: 'cost', title: 'What does it cost?', hint: `${PHYSIO_PRICE_LABEL}, assessment included`, content: <CostPanel where="at R3BOOT Lower Parel" /> },
  {
    id: 'first-visit',
    title: 'What happens first?',
    hint: 'Assessment and treatment in one visit',
    content: (
      <>
        <p className="mb-4 text-[15px] leading-relaxed text-gray-600 dark:text-gray-400">
          Come in clothes you can move in, or bring a change if you are heading to the office.
        </p>
        <StepList steps={steps} />
      </>
    ),
  },
  { id: 'sessions', title: 'How many sessions?', hint: 'Most people need 4 to 12', content: <SessionsPanel /> },
  {
    id: 'which-clinic',
    title: 'Lower Parel or Dadar?',
    hint: 'Mornings here, evenings and Sundays there',
    content: (
      <div className="space-y-4 text-[15px] leading-relaxed text-gray-600 dark:text-gray-400">
        <p><b className="text-gray-900 dark:text-white">Pick Lower Parel</b> for a slot before work, or if you are based around Lower Parel, Prabhadevi, Worli or Kamala Mills.</p>
        <p>
          <b className="text-gray-900 dark:text-white">Pick Dadar</b> for an evening or Sunday appointment, or if your plan includes the aqua treadmill.{' '}
          <Link href="/physiotherapy-dadar-mumbai" className="font-black text-[#513394] dark:text-[#A78BFA] underline underline-offset-4">Physiotherapy in Dadar</Link>
        </p>
        <p>
          <b className="text-gray-900 dark:text-white">Same at both:</b> {PHYSIO_SESSION_MINUTES} minutes one to one, {PHYSIO_PRICE_LABEL}, no referral needed.{' '}
          <Link href="/services/physiotherapy" className="font-black text-[#513394] dark:text-[#A78BFA] underline underline-offset-4">Physiotherapy in Mumbai</Link>
        </p>
      </div>
    ),
  },
]

export default function PhysiotherapyLowerParelPage() {
  return (
    <main className="physio-page min-h-screen bg-white dark:bg-[#0A0A0A]">
      <PhysioHero
        image={HERO}
        imageAlt="R3BOOT physiotherapist treating an office worker's neck"
        imagePosition="50% center"
        crumb="Lower Parel"
        eyebrow="Lodha Signet, Prabhadevi West"
        title={<>Physiotherapy in <span className="text-[#513394] dark:text-[#A78BFA] md:text-[#A78BFA]">Lower Parel</span> and Prabhadevi</>}
        lead="Neck, back or training pain getting in the way of work? See a physiotherapist one to one, from 7:15 AM."
        source="lower-parel-hero"
        clinic="Lower Parel"
        whatsapp={WHATSAPP}
      />

      <QuickAnswer
        heading="Physiotherapy near Prabhadevi, Worli and Kamala Mills"
        answer={`R3BOOT Lower Parel is a physiotherapy clinic at Lodha Signet on Senapati Bapat Marg. Dr. Hiral Parikh, a physiotherapist with 17 years of practice, leads care here. Sessions are ${PHYSIO_SESSION_MINUTES} minutes, one to one, and cost ${PHYSIO_PRICE_LABEL}, including the assessment on your first visit.`}
        facts={[
          { label: 'Address', value: 'Lodha Signet, A-303, Senapati Bapat Marg, Prabhadevi West, 400013' },
          { label: 'Lead physiotherapist', value: 'Dr. Hiral Parikh, 17 years' },
          { label: 'Physiotherapy hours', value: 'Monday to Saturday, 7:15 AM to 3:30 PM' },
          { label: 'Sunday', value: 'Closed here. Dadar is open 1 PM to 9 PM' },
          { label: 'Session', value: `${PHYSIO_SESSION_MINUTES} minutes, ${PHYSIO_PRICE_LABEL}` },
          { label: 'Phone and WhatsApp', value: <a href="tel:+919702368612" className="hover:underline">+91 97023 68612</a> },
        ]}
      />

      <PhysioSection
        id="conditions"
        muted
        eyebrow="What we treat"
        heading={<>From desk pain to <Accent>race-day injuries</Accent></>}
        intro="Pick the closest match, or describe it when you book and we will tell you if physiotherapy can help."
      >
        <ConditionGroups groups={conditions} />
      </PhysioSection>

      <FeatureSplit
        eyebrow="The Lower Parel clinic"
        heading={<>Treated before <Accent>your first meeting</Accent></>}
        intro="Early slots and recovery services in one place on Senapati Bapat Marg."
        image="https://res.cloudinary.com/dj7bot2uc/image/upload/v1794345156/shoulder_image__2_y0ckqb.webp"
        imageAlt="Physiotherapist treating a patient's shoulder at R3BOOT"
        features={facilities}
      />

      <PhysioSection
        id="guide"
        muted
        eyebrow="Before you book"
        heading={<>Physiotherapy in Lower Parel: <Accent>cost, first visit and timings</Accent></>}
      >
        <PhysioGuide items={guide} />
      </PhysioSection>

      <PhysioSection id="team" eyebrow="Our team" heading={<>Meet your <Accent>physiotherapists</Accent></>}>
        <PhysioTeam members={lowerParelPhysioTeam} />
      </PhysioSection>

      <PhysioReviews reviews={reviews.physioLowerParel} heading="What clients say" />
      <LowerParelLocationSection hoursNote="Physiotherapy runs 7:15 AM to 3:30 PM. Massage, contrast therapy and Pilates continue into the evening." />

      <FAQSection faqs={physiotherapyLowerParelFaqs} layout="grid" mobileLimit={5} />

      <PhysioCta
        heading="Book physiotherapy in Lower Parel"
        body={`${PHYSIO_SESSION_MINUTES} minutes with a physiotherapist, ${PHYSIO_PRICE_LABEL}. First slot 7:15 AM.`}
        footnote="Lodha Signet, A-303, Senapati Bapat Marg, Prabhadevi West, Mumbai 400013"
        whatsapp={WHATSAPP}
      />

      <RelatedReads
        reads={[
          { href: '/blog/cervical-spondylosis-desk-neck-pain-physiotherapy', title: 'Cervical spondylosis and desk neck pain' },
          { href: '/blog/sciatica-mumbai-commute-sitting', title: 'Sciatica and the Mumbai commute' },
          { href: '/blog/back-pain-from-sitting-all-day', title: 'Back pain from sitting all day' },
          { href: '/blog/what-causes-back-pain-physio-guide', title: 'What causes back pain? A physiotherapist explains' },
          { href: '/blog/can-physiotherapist-help-back-pain', title: 'Can a physiotherapist help with back pain?' },
        ]}
      />

      <ServiceSchema
        serviceName="Physiotherapy in Lower Parel, Mumbai"
        serviceType="Physiotherapy"
        description={DESCRIPTION}
        serviceUrl={`https://www.r3boot.in${PATH}`}
        areaServed="Lower Parel, Prabhadevi and Worli, Mumbai"
        image={HERO}
        clinics={['lower-parel']}
        offers={[{ name: `${PHYSIO_SESSION_MINUTES}-minute one-to-one physiotherapy session`, price: PHYSIO_SESSION_PRICE }]}
      />
      <FAQSchema faqs={physiotherapyLowerParelFaqs} />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Physiotherapy', url: '/services/physiotherapy' },
          { name: 'Lower Parel', url: PATH },
        ]}
      />
    </main>
  )
}
