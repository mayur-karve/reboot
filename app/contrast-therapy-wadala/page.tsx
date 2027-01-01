import type { Metadata } from 'next'
import Link from 'next/link'
import { CalendarCheck, Flame, Stethoscope, Waves } from 'lucide-react'
import { Accent } from '@/components/physio/landing'
import { AreaPage } from '@/components/recovery/AreaPage'
import { contrastTherapyWadalaFaqs } from '@/lib/faqs/contrast-therapy-wadala'
import { PHOTOS } from '@/lib/recovery-content'
import { reviews } from '@/lib/reviews'

const PATH = '/contrast-therapy-wadala'
const TITLE = 'Sauna and Ice Bath Near Wadala | 2 km Away in Dadar'
const DESCRIPTION =
  'Sauna and ice bath about 2 km from Wadala Road station, at R3BOOT Dadar East. First-timers guided, shorts and towels provided. Check slots on WhatsApp.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `https://www.r3boot.in${PATH}`, images: [PHOTOS.both] },
}

export default function ContrastTherapyWadalaPage() {
  return (
    <AreaPage
      area="Wadala"
      path={PATH}
      description={DESCRIPTION}
      faqs={contrastTherapyWadalaFaqs}
      clinic="Dadar"
      clinicIds={['dadar']}
      hero={{
        image: PHOTOS.saunaHero,
        imageAlt: 'Woman sitting in the red-lit infrared sauna at R3BOOT Mumbai',
        imagePosition: '78% 15%',
        darkLeft: true,
        eyebrow: 'Next door, in Dadar East',
        title: <>Contrast Therapy near <Accent>Wadala</Accent></>,
        lead: 'Sauna and ice bath, a short taxi ride away. Close enough for a Tuesday, not just a special occasion.',
      }}
      answer={{
        heading: 'The closest sauna and ice bath to Wadala',
        text: 'We have no clinic in Wadala itself. R3BOOT Dadar East is about 2 km from Wadala Road station. You alternate a 70°C infrared sauna with a 6-8°C ice bath while our team times each round.',
        facts: [
          { label: 'From Wadala Road station', value: 'About 2 km by road' },
          { label: 'Clinic', value: 'Palai Plaza, 203, Swami Gyanjivandas Road, Dadar East' },
          { label: 'Sauna and ice bath', value: '30 min ₹2,500, 60 min ₹3,500' },
          { label: 'Open Sunday', value: '1 PM to 9 PM' },
          { label: 'We provide', value: 'Shorts, towels and a shower' },
        ],
      }}
      rooms={{
        eyebrow: 'Pick one or do both',
        heading: <>Hot, cold, <Accent>or a bit of each</Accent></>,
        intro: 'Living this close means you can test them one at a time. Here is how a first visit to each one goes.',
        sauna: {
          image: PHOTOS.sauna,
          imageAlt: 'Woman sitting quietly in the infrared sauna at R3BOOT Mumbai',
          title: 'If you start with the sauna',
          body: 'One straight 15-minute round. You will be sweating before the halfway mark, and many people find this the easier of the two.',
          points: ['Good first choice if cold water puts you off', 'Drink water before you leave home', 'Shower and change here, then a short ride back'],
        },
        iceBath: {
          image: PHOTOS.iceBathTub,
          imageAlt: 'Man resting in the round ice bath tub at R3BOOT',
          imagePosition: '50% 55%',
          title: 'If you start with the ice bath',
          body: 'Three short dips of 3 minutes with 3-minute breaks to warm up. The first one is the shock. After that you know what is coming.',
          points: ['Someone counts every round with you', 'Hands feel the cold most, so keep them out of the water if you like', 'Skip it on days you have a fever or feel unwell'],
        },
      }}
      route={{
        heading: <>Skip the train, <Accent>take a taxi</Accent></>,
        intro: 'Harbour line trains do not stop at Dadar, so the road is simpler. How long it takes depends on your side of Wadala.',
        columns: ['Coming from', 'Distance by road', 'Good to know'],
        rows: [
          ['Wadala West and Five Gardens', 'Under 2 km', 'The shortest trip. Walkable on a cool evening if you are at Five Gardens'],
          ['Wadala Road station', 'About 2 km', 'Show the driver Palai Plaza on the map. The building name alone may not help'],
          ['Antop Hill', 'About 4 km', 'Leave extra time in the evening rush'],
          ['New Cuffe Parade and Bhakti Park', '5 to 6 km', 'Take a weekend slot, or come straight from work instead of going home first'],
        ],
        note: <>Map and full address are on the <Link href="/contrast-therapy-dadar">Dadar clinic page</Link>.</>,
      }}
      why={{
        eyebrow: 'The advantage of living close',
        heading: <>Start small, <Accent>come back if it helps</Accent></>,
        intro: 'When the trip is short, you do not have to make it a big event. Try one thing, see how you feel the next day, then decide.',
        image: PHOTOS.saunaPrivate,
        imageAlt: 'Man sitting with his eyes closed in the private infrared sauna at R3BOOT',
        features: [
          { icon: Flame, title: 'Try 15 minutes', body: 'Book only the sauna or only the ice bath. It is the cheapest way to find out if you like it.', light: '#C2410C', dark: '#FB923C' },
          { icon: CalendarCheck, title: 'No membership', body: 'You pay for each session. Come weekly, once a month or never again.', light: '#513394', dark: '#A78BFA' },
          { icon: Stethoscope, title: 'Pain that stays?', body: 'If it has hurt for weeks, recovery sessions are not the fix. See a physiotherapist at the same clinic.', light: '#0E7490', dark: '#67E8F9', href: '/physiotherapy-dadar-mumbai' },
          { icon: Waves, title: 'Aqua therapy too', body: 'Our underwater treadmill is at Dadar, for people who find walking or running on land too much.', light: '#17658F', dark: '#7DD3FC', href: '/services/aqua-therapy' },
        ],
      }}
      plan={{
        heading: <>When Wadala <Accent>should come over</Accent></>,
        choices: [
          { tag: 'Any weekday but Wednesday', title: 'A free evening', body: 'We are open until 9 PM. End in the sauna, shower here and be home soon after.' },
          { tag: 'Saturday from 8 AM', title: 'After a walk or run at Five Gardens', body: 'Cool down, drink some water, then come over the same morning.' },
          { tag: 'Bring someone', title: 'First time, two of you', body: 'Share the slot with a partner or friend. Say it is for two when you book.' },
          { tag: 'Check first', wait: true, title: 'Blood pressure or heart trouble', body: 'Ask your doctor before booking. We also check your blood pressure before every session.' },
        ],
      }}
      reviews={reviews.contrast}
      cta={{ heading: 'A short trip from Wadala', body: 'Send us a day and a time. We will reply with the open slots at Dadar.' }}
      reads={{
        heading: <>New to <Accent>hot and cold?</Accent></>,
        intro: 'Three short reads before a first session.',
        items: [
          { href: '/blog/contrast-therapy-3-1-protocol-explained', title: 'The 3:1 protocol explained', body: 'Why the sauna rounds are longer than the ice bath rounds.' },
          { href: '/blog/sauna-vs-steam-room-contrast-therapy', title: 'Sauna vs steam room', body: 'Dry heat or wet heat, and which one suits you.' },
          { href: '/blog/ice-bath-benefits-risks-blood-pressure', title: 'Ice bath benefits and risks', body: 'What the cold does to your blood pressure and who should skip it.' },
        ],
      }}
    />
  )
}
