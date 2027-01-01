import type { Metadata } from 'next'
import Link from 'next/link'
import { CalendarCheck, HeartPulse, Repeat, Snowflake } from 'lucide-react'
import { Accent } from '@/components/physio/landing'
import { AreaPage } from '@/components/recovery/AreaPage'
import { contrastTherapyAndheriFaqs } from '@/lib/faqs/contrast-therapy-andheri'
import { PHOTOS } from '@/lib/recovery-content'
import { reviews } from '@/lib/reviews'

const PATH = '/contrast-therapy-andheri'
const TITLE = 'Sauna and Ice Bath Near Andheri | Guided, in Dadar'
const DESCRIPTION =
  'Worth the train ride: sauna and ice bath in one guided session near Dadar station. Open Sundays, beginners welcome. Check slots on WhatsApp.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `https://www.r3boot.in${PATH}`, images: [PHOTOS.both] },
}

export default function ContrastTherapyAndheriPage() {
  return (
    <AreaPage
      area="Andheri"
      path={PATH}
      description={DESCRIPTION}
      faqs={contrastTherapyAndheriFaqs}
      clinicIds={['dadar', 'lower-parel']}
      hero={{
        image: PHOTOS.saunaHero,
        imageAlt: 'Woman sitting in the red-lit infrared sauna at R3BOOT Mumbai',
        imagePosition: '78% 15%',
        darkLeft: true,
        eyebrow: 'One fast train away, in Dadar',
        title: <>Contrast Therapy near <Accent>Andheri</Accent></>,
        lead: 'We are not next door, so here is how to make it an easy trip and when it is worth it.',
      }}
      answer={{
        heading: 'Is it worth coming from Andheri?',
        text: 'We do not have a clinic in Andheri. Our Dadar East clinic is about 20 to 25 minutes away by train, then a short walk or taxi ride. By road allow 30 to 40 minutes, and more at peak time. It makes sense if you want a guided sauna and ice bath together, or plan to add a massage.',
        facts: [
          { label: 'By train', value: '20 to 25 minutes, Andheri to Dadar' },
          { label: 'By road', value: '30 to 40 minutes, longer at peak time' },
          { label: 'Sauna and ice bath', value: '30 min ₹2,500, 60 min ₹3,500' },
          { label: 'Easiest day', value: 'Sunday, Dadar, 1 PM to 9 PM' },
          { label: 'We provide', value: 'Shorts, towels and a shower' },
        ],
      }}
      rooms={{
        eyebrow: 'What the trip gets you',
        heading: <>Two things most <Accent>gyms split up</Accent></>,
        intro: 'Plenty of places near Andheri have a cold tank or a steam room. You are coming for both, next to each other, timed as one session.',
        sauna: {
          image: PHOTOS.sauna,
          imageAlt: 'Woman relaxing in the red light of the infrared sauna at R3BOOT Mumbai',
          title: 'The sauna does most of the minutes',
          body: 'In a 60-minute session you get about 40 minutes of heat, split into rounds. It is the slow, easy part, so bring nothing and plan nothing.',
          points: ['First round of 12 to 15 minutes in the 60-minute session', 'Dry infrared heat, not steam', 'End here if you plan to nap on the train home'],
        },
        iceBath: {
          image: PHOTOS.dadarIceBath,
          imageAlt: 'Man sitting in the ice bath with his arms crossed at R3BOOT Dadar',
          imagePosition: '50% 65%',
          title: 'The ice bath is short on purpose',
          body: 'Three minutes, sometimes five in the longer session. Staying in longer to get your money back from the train ticket is not the idea.',
          points: ['Three ice baths in a 60-minute session, two in 30 minutes', 'Cold enough at 6-8°C that you do not need more time', 'Shower here before you travel back'],
        },
      }}
      route={{
        heading: <>The trip, <Accent>planned for you</Accent></>,
        intro: 'The journey is the main reason people from Andheri hesitate. A little timing fixes most of it.',
        columns: ['When', 'Best way', 'Tip'],
        rows: [
          ['Weekday morning', 'Train, but crowded towards town', 'Book a late morning slot and travel after the rush'],
          ['Weekday evening', 'Train. You travel against the main crowd on the way in', 'Going home is the busy direction. Wait until after 8 PM if you can'],
          ['Saturday', 'Train or car', 'Good for a massage and a session in one visit'],
          ['Sunday', 'Car or train', 'Usually the lightest traffic of the week. Dadar opens at 1 PM. Check for railway mega blocks first'],
        ],
        note: <>From Dadar station it is a short walk or taxi ride on the east side. Map and directions: <Link href="/contrast-therapy-dadar">Dadar clinic page</Link>.</>,
      }}
      why={{
        eyebrow: 'Stay local or travel',
        heading: <>When to stay local, <Accent>when to come to us</Accent></>,
        intro: 'If you only want a quick cold dip after the gym, use something close to home. The trip makes sense for these.',
        image: PHOTOS.iceBathTub,
        imageAlt: 'Man leaning back in the round ice bath tub at R3BOOT Mumbai',
        features: [
          { icon: Repeat, title: 'Hot and cold together', body: 'Timed rounds in a 70°C sauna and a 6-8°C ice bath, not one without the other.', light: '#C2410C', dark: '#FB923C' },
          { icon: HeartPulse, title: 'You are unsure it is safe', body: 'We ask about your health and check your blood pressure first. If it is not right for you today, we say so.', light: '#513394', dark: '#A78BFA' },
          { icon: Snowflake, title: 'You have never done it', body: 'A first ice bath is easier with someone beside you counting and telling you when to breathe.', light: '#17658F', dark: '#7DD3FC' },
          { icon: CalendarCheck, title: 'You want a full recovery visit', body: 'Put a massage or physiotherapy appointment next to your session and make one trip of it.', light: '#0E7490', dark: '#67E8F9' },
        ],
      }}
      plan={{
        heading: <>Good reasons <Accent>to travel</Accent></>,
        choices: [
          { tag: '60 minutes', title: 'After a race', body: 'Longer sauna rounds and a third ice bath. Come the next day, once you have slept and eaten.' },
          { tag: 'Sunday from 1 PM', title: 'After weekend football', body: 'Play in the morning, recover in the afternoon, and start Monday less stiff.' },
          { tag: 'Two bookings, one trip', title: 'With a massage or physio', body: <>Add a <Link href="/services/sports-massage">sports massage</Link> after a warm finish, or see a <Link href="/physiotherapy-dadar-mumbai">physiotherapist in Dadar</Link>.</> },
          { tag: 'Not worth it', wait: true, title: 'For a quick dip', body: 'We would not cross the city for 15 minutes of cold either. Find a good tank near you.' },
        ],
      }}
      reviews={reviews.contrast}
      cta={{ heading: 'Plan your trip from Andheri', body: 'Tell us which day suits you and we will suggest a slot that misses the worst of the rush.' }}
      reads={{
        heading: <>Read this <Accent>on the train</Accent></>,
        intro: 'Three short guides to help you decide before you travel.',
        items: [
          { href: '/blog/contrast-therapy-3-1-protocol-explained', title: 'Day Cycle or Night Cycle?', body: 'End cold to feel alert, or end warm to wind down. How we choose with you.' },
          { href: '/blog/sauna-vs-steam-room-contrast-therapy', title: 'Sauna bath or steam bath: which is better?', body: 'Dry heat, steam and infrared compared for recovery.' },
          { href: '/blog/ice-bath-benefits-risks-blood-pressure', title: 'Ice bath benefits and risks', body: 'What cold water does to your blood pressure, and where the evidence is weak.' },
        ],
      }}
    />
  )
}
