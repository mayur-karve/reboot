import type { Metadata } from 'next'
import Link from 'next/link'
import { Flame, HeartPulse, Snowflake, Waves } from 'lucide-react'
import { FAQSection } from '@/components/faq-section'
import { LocationSection } from '@/app/contrast-therapy-mumbai/LocationSection'
import { Accent, FeatureSplit, PhysioCta, PhysioReviews, PhysioSection, QuickAnswer, whatsappHref } from '@/components/physio/landing'
import { CompareTable, RecoveryHero, RecoveryReads, RoomPair, VisitPlan } from '@/components/recovery/landing'
import BreadcrumbSchema from '@/components/schema/BreadcrumbSchema'
import FAQSchema from '@/components/schema/FAQSchema'
import ServiceSchema from '@/components/schema/ServiceSchema'
import { contrastTherapyDadarFaqs } from '@/lib/faqs/contrast-therapy-dadar'
import { OFFERS, PHOTOS } from '@/lib/recovery-content'
import { reviews } from '@/lib/reviews'

const PATH = '/contrast-therapy-dadar'
const TITLE = 'Sauna and Ice Bath in Dadar | Contrast Therapy Near Station'
const DESCRIPTION =
  'Sauna and ice bath in one guided session, minutes from Dadar station. Open Sundays, beginners welcome, shorts and towels provided. Check slots on WhatsApp.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `https://www.r3boot.in${PATH}`, images: [PHOTOS.both] },
}

export default function ContrastTherapyDadarPage() {
  return (
    <main className="ct-page min-h-screen bg-white dark:bg-[#0A0A0A]">
      <RecoveryHero
        image={PHOTOS.room}
        imageAlt="Infrared sauna and ice bath side by side at R3BOOT"
        parent={{ href: '/services/contrast-therapy', label: 'Contrast therapy' }}
        crumb="Dadar"
        eyebrow="Palai Plaza, Dadar East"
        title={<>Contrast Therapy in <Accent>Dadar, Mumbai</Accent></>}
        lead="Get off the train tired, go home loose. Sauna and ice bath near Dadar station, open Sundays too."
        initial="half"
        source="contrast-therapy-dadar"
        clinic="Dadar"
      />

      <QuickAnswer
        heading="Sauna and ice bath near Dadar station"
        answer="R3BOOT Dadar is at Palai Plaza on Swami Gyanjivandas Road, Dadar East, a short walk or taxi ride from the station. Book the sauna and ice bath together for 30 or 60 minutes, or either one on its own for 15."
        facts={[
          { label: 'Address', value: 'Palai Plaza, 203, Swami Gyanjivandas Road, 400014' },
          { label: 'Mon, Tue, Thu to Sat', value: '8 AM to 9 PM' },
          { label: 'Wednesday', value: '8 AM to 4 PM' },
          { label: 'Sunday', value: '1 PM to 9 PM' },
          { label: 'Sauna and ice bath', value: '30 min ₹2,500, 60 min ₹3,500' },
          { label: 'Phone and WhatsApp', value: <a href="tel:+919702368612" className="hover:underline">+91 97023 68612</a> },
        ]}
      />

      <RoomPair
        eyebrow="Inside Palai Plaza"
        heading={<>See where <Accent>you will sit</Accent></>}
        intro="You go straight from the heat to the cold and back, with a rest in between."
        sauna={{
          image: PHOTOS.saunaHero,
          imageAlt: 'Woman sitting in the red-lit infrared sauna at R3BOOT Mumbai',
          imagePosition: '78% 40%',
          title: 'Wooden cabin, red light, 70°C',
          body: 'It feels like a small wooden room with a warm red glow. The heat is dry, so there is no steam in your face and your hair does not end up soaked.',
          points: ['Private for your slot, alone or with one friend', 'Main rounds of 8 to 10 minutes in the 30-minute session', 'Cleaned after every session'],
        }}
        iceBath={{
          image: PHOTOS.dadarIceBath,
          imageAlt: 'Man sitting in the ice bath with his arms crossed at R3BOOT Dadar',
          imagePosition: '50% 65%',
          title: 'A deep round tub, not a bathtub',
          body: 'You sit upright with the water at chest height. It is deeper than a hotel bath, so your back and shoulders go under too if you want them to.',
          points: ['Kept at 6-8°C, filtered, and the tub is cleaned after every session', '3 minutes per round, counted with you', 'Booking it alone? You get three rounds in 15 minutes'],
        }}
      />

      <PhysioSection muted eyebrow="Plan your visit" heading={<>When to come <Accent>to Dadar</Accent></>}>
        <VisitPlan
          choices={[
            { tag: 'Night Cycle', title: 'Weekday evening', body: 'Finish in the sauna and go home relaxed. Open until 9 PM, Wednesday until 4 PM.' },
            { tag: 'From 1 PM', title: 'Sunday', body: 'Good after a morning long run at Shivaji Park or Marine Drive.' },
            { tag: 'Same visit', title: 'Add massage or physio', body: <>Book a <Link href="/services/sports-massage">sports massage</Link> after a Night Cycle. <Link href="/physiotherapy-dadar-mumbai">Physiotherapy</Link> and <Link href="/services/aqua-therapy">aqua therapy</Link> are here too.</> },
            { tag: 'Weekdays from 7:15 AM', title: 'Near Worli instead?', body: <>Our <Link href="/contrast-therapy-lower-parel">Lower Parel clinic</Link> is closer to Worli, Prabhadevi and Kamala Mills.</> },
          ]}
        />
      </PhysioSection>

      <FeatureSplit
        eyebrow="At the Dadar clinic"
        heading={<>More than <Accent>a hot room</Accent></>}
        intro="Dadar is where you can do the most in one trip: recovery, massage, physiotherapy and aqua therapy. It is also our only clinic open on Sunday."
        image={PHOTOS.saunaPrivate}
        imageAlt="Man sitting with his eyes closed in the private infrared sauna at R3BOOT"
        features={[
          { icon: HeartPulse, title: 'Checked every visit', body: 'We ask about your health and check your blood pressure before each session.', light: '#513394', dark: '#A78BFA' },
          { icon: Snowflake, title: 'Counted through the cold', body: 'A staff member counts each ice bath with you. You can get out at any point.', light: '#17658F', dark: '#7DD3FC' },
          { icon: Flame, title: 'Travel light', body: 'We provide shorts and towels. Useful when you are coming straight off a train.', light: '#C2410C', dark: '#FB923C' },
          { icon: Waves, title: 'Aqua therapy is here', body: 'Our underwater treadmill is only at Dadar. Ask if it suits your recovery.', light: '#0E7490', dark: '#67E8F9', href: '/services/aqua-therapy' },
        ]}
      />

      <PhysioSection muted eyebrow="Coming from nearby" heading={<>How to reach us from <Accent>around Dadar</Accent></>} intro="We are on the East side of the tracks. Here is the simplest way from each area.">
        <CompareTable
          columns={['Coming from', 'Easiest way', 'Good to know']}
          rows={[
            ['Dadar West and Shivaji Park', 'Cross to the East side at Dadar station, then walk or take a taxi', 'On foot is often easier than driving around the station'],
            ['Matunga', 'Short taxi ride, or one stop to Dadar on the Central line', 'Take a slow train. Fast trains skip Matunga'],
            ['Wadala and Antop Hill', 'Taxi or car. Harbour line trains do not stop at Dadar', <Link key="wadala" href="/contrast-therapy-wadala" className="font-bold text-[#513394] dark:text-[#A78BFA] underline underline-offset-4">Travel tips from Wadala</Link>],
            ['Mahim', 'Two stops to Dadar on the Western line', 'Exit on the East side'],
            ['Sion', 'Two stops to Dadar on the Central line', 'Slow trains only from Sion'],
          ]}
        />
      </PhysioSection>

      <PhysioReviews reviews={reviews.contrast} heading="What clients say" />

      <LocationSection />
      <FAQSection faqs={contrastTherapyDadarFaqs} layout="grid" mobileLimit={5} />

      <PhysioCta
        heading="Book sauna and ice bath in Dadar"
        body="30 minutes of sauna and ice bath. Tell us when you are free and we will send you the open slots."
        footnote="Palai Plaza, 203, Swami Gyanjivandas Road, Dadar East, Mumbai 400014"
        whatsapp={whatsappHref('Hi R3BOOT, I want to book sauna and ice bath at the Dadar clinic (30 min). What slots do you have?')}
      />
      <RecoveryReads
        heading={<>More about <Accent>hot and cold recovery</Accent></>}
        intro="Guides for runners and regulars around Dadar."
        reads={[
          { href: '/blog/shivaji-park-runners-recovery-guide', title: 'Recovery guide for Shivaji Park runners', body: 'A post-run routine that works in Mumbai heat, and when tired legs need help.' },
          { href: '/blog/contrast-bath-therapy-dadar-mumbai-benefits-protocol', title: 'Contrast bath therapy: benefits and timing', body: 'What hot and cold rounds do for sore muscles, and when to book a session.' },
          { href: '/blog/when-to-ice-bath-after-workout', title: 'When to take an ice bath after a workout', body: 'Soon after a race or long run. After heavy lifting, wait or skip it that day.' },
        ]}
      />

      <ServiceSchema
        serviceName="Contrast Therapy in Dadar, Mumbai"
        serviceType="Contrast therapy"
        description={DESCRIPTION}
        serviceUrl={`https://www.r3boot.in${PATH}`}
        areaServed="Dadar, Mumbai"
        image={PHOTOS.both}
        clinics={['dadar']}
        offers={[OFFERS.half, OFFERS.full, OFFERS.sauna, OFFERS.iceBath]}
      />
      <FAQSchema faqs={contrastTherapyDadarFaqs} />
      <BreadcrumbSchema items={[{ name: 'Home', url: '/' }, { name: 'Contrast Therapy Mumbai', url: '/services/contrast-therapy' }, { name: 'Dadar', url: PATH }]} />
    </main>
  )
}
