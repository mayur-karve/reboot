import type { Metadata } from 'next'
import Link from 'next/link'
import { ClipboardCheck, Dumbbell, Hand, Layers, Scan, Target, Waves } from 'lucide-react'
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
import { LocationSection } from '@/app/services/physiotherapy/LocationSection'
import { dadarPhysioFaqs } from '@/lib/faqs/physiotherapy-dadar'
import { PHYSIO_PRICE_LABEL, PHYSIO_SESSION_MINUTES, PHYSIO_SESSION_PRICE } from '@/lib/physio/pricing'
import { dadarPhysioTeam } from '@/lib/physio/team'
import { reviews } from '@/lib/reviews'

const PATH = '/physiotherapy-dadar-mumbai'
const HERO = 'https://res.cloudinary.com/dj7bot2uc/image/upload/f_auto,q_auto/v1798584049/Physio_Dadar_Page_p9abiv.png'
const WHATSAPP = whatsappHref('Hi R3BOOT, I would like to book a physiotherapy session at the Dadar clinic.')
// "physiotherapist dadar" is the biggest query for this page. The rest of the title is what the directory
// listings around it cannot say. Price stays out: those listings show lower fees.
const TITLE = 'Physiotherapist in Dadar East | One-to-One, Open Sundays'
const DESCRIPTION = `Physiotherapy 5 min from Dadar station (East). ${PHYSIO_SESSION_MINUTES} minutes one to one for back, neck, knee, shoulder and sports injuries. No referral needed. Book on WhatsApp.`

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `https://www.r3boot.in${PATH}`, images: [HERO] },
}

/** Grouped from the condition queries this page gets impressions for in Search Console. */
const conditions: ConditionGroup[] = [
  {
    title: 'Back and neck',
    items: ['Lower back pain', 'Sciatica', 'Disc bulge', 'Cervical spondylosis', 'Neck stiffness'],
    links: [
      { href: '/services/physiotherapy/back-pain', label: 'Back pain' },
      { href: '/services/physiotherapy/sciatica', label: 'Sciatica' },
      { href: '/services/physiotherapy/neck-pain', label: 'Neck pain' },
    ],
  },
  {
    title: 'Shoulder, elbow and wrist',
    items: ['Frozen shoulder', 'Rotator cuff pain', 'Impingement', 'Tennis elbow', 'Carpal tunnel'],
    links: [
      { href: '/services/physiotherapy/shoulder-pain', label: 'Shoulder pain' },
      { href: '/services/physiotherapy/tennis-elbow', label: 'Tennis elbow' },
      { href: '/services/physiotherapy/wrist-pain', label: 'Wrist pain' },
    ],
  },
  {
    title: 'Knee, hip and foot',
    items: ['Knee arthritis', "Runner's knee", 'Meniscus and ligament injury', 'Ankle sprain', 'Plantar fasciitis'],
    links: [
      { href: '/services/physiotherapy/knee-pain', label: 'Knee pain' },
      { href: '/services/physiotherapy/heel-pain', label: 'Heel pain' },
    ],
  },
  {
    title: 'Sports and gym injuries',
    items: ['Lifting injuries', 'Cricket injuries', 'Hamstring and calf strains', 'Return to sport'],
    links: [
      { href: '/services/physiotherapy/sports-injuries', label: 'Sports injuries' },
      { href: '/services/physiotherapy/dry-needling', label: 'Dry needling' },
    ],
  },
  {
    title: 'After surgery or fracture',
    items: ['ACL reconstruction', 'Knee and hip replacement', 'Shoulder repair', 'Fracture recovery'],
    links: [{ href: '/services/physiotherapy/post-surgery', label: 'Post-surgery rehab' }],
  },
  {
    title: 'Long-standing pain',
    items: ['Chronic pain', 'Posture-related pain', 'Arthritis flare-ups', 'Injuries that keep returning'],
    links: [{ href: '/services/physiotherapy', label: 'How we treat pain' }],
  },
]

const facilities: Feature[] = [
  { icon: Waves, title: 'Aqua treadmill', body: 'Walk and load in water when land is still too painful. Only at our Dadar clinic.', href: '/aqua-therapy-dadar', light: '#0D9488', dark: '#2DD4BF' },
  { icon: Layers, title: 'Ice bath and sauna', body: 'Added when it helps your recovery, left out when it does not.', href: '/contrast-therapy-dadar', light: '#0369A1', dark: '#38BDF8' },
  { icon: Hand, title: 'Sports massage', body: 'Deep tissue work for tightness that is slowing your rehab.', href: '/sports-massage-dadar', light: '#BE185D', dark: '#F9A8D4' },
  { icon: Dumbbell, title: 'Clinical Pilates', body: 'Supervised strength and control work, often the step after physio.', href: '/clinical-pilates-dadar', light: '#7C3AED', dark: '#C4B5FD' },
]

const steps: VisitStep[] = [
  { icon: ClipboardCheck, title: 'History and goals', body: 'When it started, what sets it off, and what you need to get back to. Bring scans or surgical notes if you have them.' },
  { icon: Scan, title: 'Assessment', body: 'Movement, strength, joint and nerve tests to find what is driving the pain, and to spot anything that needs a doctor.' },
  { icon: Hand, title: 'First treatment', body: 'Hands-on work, dry needling or exercise, chosen from what we found, in the same visit.' },
  { icon: Target, title: 'Plan', body: 'How many sessions to expect, what to do at home, and when you can stop coming.' },
]

const guide: GuideItem[] = [
  { id: 'cost', title: 'What does it cost?', hint: `${PHYSIO_PRICE_LABEL}, assessment included`, content: <CostPanel where="at R3BOOT Dadar" /> },
  {
    id: 'first-visit',
    title: 'What happens first?',
    hint: 'Assessment and treatment in one visit',
    content: (
      <StepList steps={steps} />
    ),
  },
  { id: 'sessions', title: 'How many sessions?', hint: 'Most people need 4 to 12', content: <SessionsPanel /> },
  {
    id: 'getting-here',
    title: 'How do I get there?',
    hint: '5 minutes from Dadar station',
    content: (
      <div className="space-y-4 text-[15px] leading-relaxed text-gray-600 dark:text-gray-400">
        <p><b className="text-gray-900 dark:text-white">Central line:</b> take the East exit and walk about 5 minutes.</p>
        <p><b className="text-gray-900 dark:text-white">Western line:</b> cross the foot overbridge to the East side first.</p>
        <p><b className="text-gray-900 dark:text-white">Closest for:</b> Dadar, Matunga, Sion, Wadala, Parel, Shivaji Park and Mahim.</p>
        <p>
          <b className="text-gray-900 dark:text-white">Nearer Worli or Prabhadevi?</b> Our other clinic has physiotherapy from 7:15 AM, Monday to Saturday.{' '}
          <Link href="/physiotherapy-lower-parel" className="font-black text-[#513394] dark:text-[#A78BFA] underline underline-offset-4">Physiotherapy in Lower Parel</Link>
        </p>
      </div>
    ),
  },
]

export default function PhysiotherapyDadarPage() {
  return (
    <main className="physio-page min-h-screen bg-white dark:bg-[#0A0A0A]">
      <PhysioHero
        image={HERO}
        imageAlt="R3BOOT physiotherapist guiding a patient's shoulder exercise at the wall bars"
        imagePosition="48% center"
        crumb="Dadar"
        eyebrow="5 min from Dadar station"
        title={<>Physiotherapy in <span className="text-[#513394] dark:text-[#A78BFA] md:text-[#A78BFA]">Dadar East</span>, Mumbai</>}
        lead="Pain that has not settled, or an injury holding you back? See a physiotherapist one to one, seven days a week."
        source="dadar-hero"
        clinic="Dadar"
        whatsapp={WHATSAPP}
      />

      <QuickAnswer
        heading="Seeing a physiotherapist in Dadar"
        answer={`R3BOOT is a physiotherapy clinic in Dadar East, about 5 minutes from Dadar station. Sessions are ${PHYSIO_SESSION_MINUTES} minutes, one to one, and cost ${PHYSIO_PRICE_LABEL}. The first visit includes the assessment and your first treatment, and you do not need a referral.`}
        facts={[
          { label: 'Address', value: 'Palai Plaza, 203, Swami Gyanjivandas Road, Dadar East, 400014' },
          { label: 'Lead physiotherapist', value: 'Dr. Vaishali Vijay Rauniyar' },
          { label: 'Monday to Saturday', value: '8 AM to 9 PM (Wednesday to 4 PM)' },
          { label: 'Sunday', value: '1 PM to 9 PM' },
          { label: 'Session', value: `${PHYSIO_SESSION_MINUTES} minutes, ${PHYSIO_PRICE_LABEL}` },
          { label: 'Phone and WhatsApp', value: <a href="tel:+919702368612" className="hover:underline">+91 97023 68612</a> },
        ]}
      />

      <PhysioSection
        id="conditions"
        muted
        eyebrow="What we treat"
        heading={<>Conditions we treat <Accent>in Dadar</Accent></>}
        intro="Recent injuries and pain you have had for years. If physiotherapy is not the right step, we will say so."
      >
        <ConditionGroups groups={conditions} />
      </PhysioSection>

      <FeatureSplit
        eyebrow="The Dadar clinic"
        heading={<>Rehab in water, <Accent>then on land</Accent></>}
        intro="Dadar is our larger clinic. Your physiotherapist can add any of these to your plan without sending you across the city."
        image="/images/hero/r3boot-aqua-chamber.png"
        imageAlt="Aqua treadmill chamber used for water-based rehab at R3BOOT Dadar"
        features={facilities}
      />

      <PhysioSection
        id="guide"
        muted
        eyebrow="Before you book"
        heading={<>Physiotherapy in Dadar: <Accent>cost, first visit and directions</Accent></>}
      >
        <PhysioGuide items={guide} />
      </PhysioSection>

      <PhysioSection id="team" eyebrow="Our team" heading={<>Meet your <Accent>physiotherapists</Accent></>}>
        <PhysioTeam members={dadarPhysioTeam} />
      </PhysioSection>

      <PhysioReviews reviews={reviews.physio} />
      <LocationSection />

      <FAQSection faqs={dadarPhysioFaqs} layout="grid" mobileLimit={5} />

      <PhysioCta
        heading="Book physiotherapy in Dadar"
        body={`Assessment and first treatment in one ${PHYSIO_SESSION_MINUTES}-minute visit, ${PHYSIO_PRICE_LABEL}. No referral needed.`}
        footnote="Palai Plaza, 203, Swami Gyanjivandas Road, Dadar East, Mumbai 400014"
        whatsapp={WHATSAPP}
      />

      <RelatedReads
        reads={[
          { href: '/blog/knee-pain-treatment-without-surgery', title: 'Knee pain treatment without surgery' },
          { href: '/blog/frozen-shoulder-stages-dry-needling', title: 'Frozen shoulder stages: what helps at each phase' },
          { href: '/blog/physiotherapist-guide-shoulder-joint-pain-relief', title: "A physiotherapist's guide to shoulder pain" },
          { href: '/blog/slipped-disc-solutions-symptoms-diagnosis-care', title: 'Slipped disc: symptoms, diagnosis and care' },
          { href: '/blog/sciatica-physiotherapy-nerve-vs-hamstring', title: 'Sciatica or a tight hamstring? How to tell' },
        ]}
      />

      <ServiceSchema
        serviceName="Physiotherapy in Dadar East, Mumbai"
        serviceType="Physiotherapy"
        description={DESCRIPTION}
        serviceUrl={`https://www.r3boot.in${PATH}`}
        areaServed="Dadar, Mumbai"
        image={HERO}
        clinics={['dadar']}
        offers={[{ name: `${PHYSIO_SESSION_MINUTES}-minute one-to-one physiotherapy session`, price: PHYSIO_SESSION_PRICE }]}
      />
      <FAQSchema faqs={dadarPhysioFaqs} />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Physiotherapy', url: '/services/physiotherapy' },
          { name: 'Dadar', url: PATH },
        ]}
      />
    </main>
  )
}
