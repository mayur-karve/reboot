import type { Metadata } from 'next'
import Link from 'next/link'
import { Clock, HeartPulse, Shirt, Snowflake } from 'lucide-react'
import { FAQSection } from '@/components/faq-section'
import { LowerParelLocationSection } from '@/components/locations/LowerParelLocationSection'
import { Accent, FeatureSplit, PhysioCta, PhysioReviews, PhysioSection, QuickAnswer, whatsappHref } from '@/components/physio/landing'
import { RecoveryHero, RecoveryReads, RoomPair, VisitPlan } from '@/components/recovery/landing'
import BreadcrumbSchema from '@/components/schema/BreadcrumbSchema'
import FAQSchema from '@/components/schema/FAQSchema'
import ServiceSchema from '@/components/schema/ServiceSchema'
import { contrastTherapyLowerParelFaqs } from '@/lib/faqs/contrast-therapy-lower-parel'
import { OFFERS, PHOTOS } from '@/lib/recovery-content'
import { reviews } from '@/lib/reviews'

const PATH = '/contrast-therapy-lower-parel'
const TITLE = 'Sauna and Ice Bath in Lower Parel | Contrast Therapy'
const DESCRIPTION =
  'Sauna and ice bath at Lodha Signet, close to Worli and Kamala Mills. Before work or after the gym, Monday to Saturday. Check slots on WhatsApp.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `https://www.r3boot.in${PATH}`, images: [PHOTOS.lowerParelIceBath] },
}

export default function ContrastTherapyLowerParelPage() {
  return (
    <main className="ct-page min-h-screen bg-white dark:bg-[#0A0A0A]">
      <RecoveryHero
        image={PHOTOS.lowerParelIceBath}
        imagePosition="70% 60%"
        phoneFocus="82% 100%"
        darkLeft
        imageAlt="Man resting in the ice bath at R3BOOT Lower Parel"
        parent={{ href: '/services/contrast-therapy', label: 'Contrast therapy' }}
        crumb="Lower Parel"
        eyebrow="Lodha Signet, Prabhadevi West"
        title={<>Contrast Therapy in <Accent>Lower Parel</Accent></>}
        lead="Shake off the desk or the leg day. Sauna and ice bath on Senapati Bapat Marg, guided from your first breath."
        initial="half"
        source="contrast-therapy-lower-parel"
        clinic="Lower Parel"
      />

      <QuickAnswer
        heading="Sauna and ice bath near Worli, Prabhadevi and Kamala Mills"
        answer="R3BOOT Lower Parel is at Lodha Signet on Senapati Bapat Marg. Book the sauna and ice bath together for 30 or 60 minutes, or either one on its own for 15. All sessions are by appointment."
        facts={[
          { label: 'Address', value: 'Lodha Signet, A-303, Senapati Bapat Marg, 400013' },
          { label: 'Clinic hours', value: 'Monday to Saturday, 7:15 AM to 9 PM' },
          { label: 'Sunday', value: 'Closed here. Dadar is open 1 PM to 9 PM' },
          { label: 'Sauna and ice bath', value: '30 min ₹2,500, 60 min ₹3,500' },
          { label: 'Just one', value: 'Sauna or ice bath, 15 minutes' },
          { label: 'Phone and WhatsApp', value: <a href="tel:+919702368612" className="hover:underline">+91 97023 68612</a> },
        ]}
      />

      <RoomPair
        eyebrow="Inside Lodha Signet"
        heading={<>Step away <Accent>from the desk</Accent></>}
        intro="Half an hour where nobody can reach you. This is what your half hour looks like between meetings."
        sauna={{
          image: PHOTOS.saunaPrivate,
          imageAlt: 'Man sitting with his eyes closed in the private infrared sauna at R3BOOT',
          title: 'The sauna switches work off',
          body: 'Nobody can hand you a laptop at 70°C. Sit with your back against the warm panels and let your shoulders drop.',
          points: ['Two rounds of 10 minutes if you end cold', 'Three shorter rounds if you end warm', 'Private for your slot'],
        }}
        iceBath={{
          image: PHOTOS.iceBathSession,
          imageAlt: 'Man leaning back in the stone ice bath at R3BOOT Lower Parel',
          imagePosition: '50% 75%',
          title: 'The stone ice bath wakes you up',
          body: 'A built-in stone tub with soft blue light and a cushion for your head. Three minutes is short, but you step out wide awake.',
          points: ['6-8°C, filtered, and the tub is cleaned after every session', 'Rest and water between rounds', 'Shower after, then back to your day'],
        }}
      />

      <PhysioSection muted eyebrow="Plan your visit" heading={<>Fit it <Accent>around work</Accent></>}>
        <VisitPlan
          choices={[
            { tag: 'Day Cycle', title: 'Before work', body: 'Ends in the ice bath, so you reach your desk awake.' },
            { tag: 'Night Cycle', title: 'After work', body: 'Ends in the sauna, so you go home relaxed.' },
            { tag: 'Gym has a cold plunge?', title: 'Why come here', body: 'For the sauna as well, someone timing your rounds, or help with your first few times.' },
            { tag: 'Closed here', wait: true, title: 'Sunday', body: <>Our <Link href="/contrast-therapy-dadar">Dadar clinic</Link> is open from 1 PM to 9 PM.</> },
          ]}
        />
      </PhysioSection>

      <FeatureSplit
        eyebrow="At the Lower Parel clinic"
        heading={<>Made for a <Accent>busy weekday</Accent></>}
        intro="Most people fit a session between work and something else. Allow about an hour in total for 30 minutes of sauna and ice bath."
        image={PHOTOS.sauna}
        imageAlt="Woman relaxing in the infrared sauna at R3BOOT"
        features={[
          { icon: Clock, title: 'Doors open 7:15 AM', body: 'Finish cold, shower and be at your desk awake.', light: '#513394', dark: '#A78BFA' },
          { icon: Shirt, title: 'Come in office clothes', body: 'We provide shorts, towels and a shower. Nothing to pack.', light: '#C2410C', dark: '#FB923C' },
          { icon: HeartPulse, title: 'Blood pressure first', body: 'Long hours and stress can push it up. We check it before every session.', light: '#0E7490', dark: '#67E8F9' },
          { icon: Snowflake, title: 'Counted, not guessed', body: 'We count you through each ice bath, so you can switch your head off.', light: '#17658F', dark: '#7DD3FC' },
        ]}
      />

      <PhysioReviews reviews={reviews.contrastLowerParel} heading="What clients say" />

      <LowerParelLocationSection hoursNote="Sauna and ice bath by appointment. Say Lower Parel when you book." />
      <FAQSection faqs={contrastTherapyLowerParelFaqs} layout="grid" mobileLimit={5} />

      <PhysioCta
        heading="Book sauna and ice bath in Lower Parel"
        body="30 minutes of sauna and ice bath. Tell us when you are free and we will send you the open slots."
        footnote="Lodha Signet, A-303, Senapati Bapat Marg, Prabhadevi West, Mumbai 400013"
        whatsapp={whatsappHref('Hi R3BOOT, I want to book sauna and ice bath at the Lower Parel clinic (30 min). What slots do you have?')}
      />
      <RecoveryReads
        heading={<>More on recovery <Accent>around work</Accent></>}
        intro="Short guides for gym days and desk days."
        reads={[
          { href: '/blog/when-to-ice-bath-after-workout', title: 'When to take an ice bath after a workout', body: 'Soon after a race or long run. After heavy lifting, wait or skip it that day.' },
          { href: '/blog/ice-bath-vs-contrast-therapy', title: 'Ice bath vs contrast therapy', body: 'They use cold differently. How to pick the right one for your training day.' },
          { href: '/blog/back-pain-from-sitting-all-day', title: 'Back pain from sitting all day', body: 'Why desk work hurts your lower back, and how it is treated.' },
        ]}
      />

      <ServiceSchema
        serviceName="Contrast Therapy in Lower Parel, Mumbai"
        serviceType="Contrast therapy"
        description={DESCRIPTION}
        serviceUrl={`https://www.r3boot.in${PATH}`}
        areaServed="Lower Parel, Prabhadevi and Worli, Mumbai"
        image={PHOTOS.both}
        clinics={['lower-parel']}
        offers={[OFFERS.half, OFFERS.full, OFFERS.sauna, OFFERS.iceBath]}
      />
      <FAQSchema faqs={contrastTherapyLowerParelFaqs} />
      <BreadcrumbSchema items={[{ name: 'Home', url: '/' }, { name: 'Contrast Therapy Mumbai', url: '/services/contrast-therapy' }, { name: 'Lower Parel', url: PATH }]} />
    </main>
  )
}
