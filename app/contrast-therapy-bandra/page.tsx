import type { Metadata } from 'next'
import Link from 'next/link'
import { DoorClosed, HeartPulse, Stethoscope, Wind } from 'lucide-react'
import { Accent } from '@/components/physio/landing'
import { AreaPage } from '@/components/recovery/AreaPage'
import { contrastTherapyBandraFaqs } from '@/lib/faqs/contrast-therapy-bandra'
import { PHOTOS } from '@/lib/recovery-content'
import { reviews } from '@/lib/reviews'

const PATH = '/contrast-therapy-bandra'
const TITLE = 'Sauna and Ice Bath Near Bandra | Private Slots in Dadar'
const DESCRIPTION =
  'A sauna and ice bath in one session, a short ride from Bandra at R3BOOT Dadar. Guided from your first breath, open Sundays. Check slots on WhatsApp.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `https://www.r3boot.in${PATH}`, images: [PHOTOS.both] },
}

export default function ContrastTherapyBandraPage() {
  return (
    <AreaPage
      area="Bandra"
      path={PATH}
      description={DESCRIPTION}
      faqs={contrastTherapyBandraFaqs}
      clinicIds={['dadar', 'lower-parel']}
      hero={{
        image: PHOTOS.dadarRoom,
        imageAlt: 'Man stepping out of the infrared sauna next to the ice bath at R3BOOT Dadar',
        eyebrow: 'One fast train stop away, in Dadar',
        title: <>Contrast Therapy near <Accent>Bandra</Accent></>,
        lead: 'Sauna, ice bath, and someone guiding every round. A short hop from Bandra, in Dadar East.',
      }}
      answer={{
        heading: 'Is there contrast therapy near Bandra?',
        text: 'We do not have a clinic in Bandra. The nearest R3BOOT for most people is Dadar East, about 8 minutes by train or 15 to 20 minutes by road outside peak hours. You get an infrared sauna at 70°C and an ice bath at 6-8°C in one guided session.',
        facts: [
          { label: 'By train', value: 'About 8 minutes, Bandra to Dadar' },
          { label: 'By road', value: '15 to 20 minutes outside peak hours' },
          { label: 'Sauna and ice bath', value: '30 min ₹2,500, 60 min ₹3,500' },
          { label: 'Open Sunday', value: 'Dadar, 1 PM to 9 PM' },
          { label: 'We provide', value: 'Shorts, towels and a shower' },
        ],
      }}
      rooms={{
        eyebrow: 'What you are travelling for',
        heading: <>One hot room, <Accent>one cold tub</Accent></>,
        intro: 'No DJ and no crowd around the tub. Here is what is waiting at the other end of the train ride.',
        sauna: {
          image: PHOTOS.saunaPrivate,
          imageAlt: 'Man sitting with his eyes closed in the private infrared sauna at R3BOOT',
          title: 'A sauna you have to yourself',
          body: 'No strangers on the bench and no small talk. Close the door, sit back and let the heat do the work, or bring one person you actually like.',
          points: ['Infrared panels warm you directly, so the air stays dry, unlike a steam room', 'Keep your phone outside. It does not like 70°C', 'Cleaned after every session'],
        },
        iceBath: {
          image: PHOTOS.dadarGuided,
          imageAlt: 'Woman in the ice bath at R3BOOT with a team member guiding her from the side',
          imagePosition: '50% 62%',
          title: 'An ice bath with a coach beside it',
          body: 'The first 30 seconds are the hard part. One of our team stays next to you, slows your breathing down and counts until it is time to get out.',
          points: ['No need to have done it before', '3-minute rounds, and you can stop sooner', 'Warm up in the sauna straight after'],
        },
      }}
      route={{
        heading: <>Dadar or Lower Parel <Accent>from Bandra?</Accent></>,
        intro: 'Both are on the Western line and the session costs the same. Pick by day and by how you travel.',
        columns: ['', 'Lower Parel clinic', 'Dadar clinic'],
        rows: [
          ['By train', 'Get off at Prabhadevi, one stop after Dadar. Slow trains only', 'Get off at Dadar. Fast and slow trains both stop'],
          ['By car', 'Better if you are already on the Worli side', 'Better from Khar, Bandra East and BKC'],
          ['Sunday', 'Closed', 'Open from 1 PM to 9 PM'],
          ['Early morning', 'Opens at 7:15 AM', 'Opens at 8 AM'],
          ['Also there', 'Physiotherapy and sports massage', 'Physiotherapy, sports massage and aqua therapy'],
        ],
        note: <>Coming by car? Ask us about parking on WhatsApp before you leave. More on each: <Link href="/contrast-therapy-dadar">Dadar</Link> and <Link href="/contrast-therapy-lower-parel">Lower Parel</Link>.</>,
      }}
      why={{
        eyebrow: 'Studio or clinic',
        heading: <>Bandra has studios. <Accent>We are a clinic</Accent></>,
        intro: 'If you want music, friends and a social plunge, a studio will be more fun. Come to us when you want it quiet, private and watched closely.',
        image: PHOTOS.sauna,
        imageAlt: 'Woman relaxing alone in the infrared sauna at R3BOOT Mumbai',
        features: [
          { icon: HeartPulse, title: 'Health before heat', body: 'We ask about your health and check your blood pressure before you go in, every visit.', light: '#513394', dark: '#A78BFA' },
          { icon: DoorClosed, title: 'Just you', body: 'The slot is private. Come alone, or share it with a partner or friend.', light: '#0E7490', dark: '#67E8F9' },
          { icon: Wind, title: 'Help with the breathing', body: 'The first minute in cold water is mostly about breathing out slowly. We do it with you.', light: '#17658F', dark: '#7DD3FC' },
          { icon: Stethoscope, title: 'Care under one roof', body: 'If something hurts rather than aches, you can book a physiotherapist at the same clinic.', light: '#C2410C', dark: '#FB923C' },
        ],
      }}
      plan={{
        heading: <>Make the trip <Accent>count</Accent></>,
        choices: [
          { tag: 'Sunday from 1 PM', title: 'After a Carter Road run', body: 'Long run in the morning, lunch, then Dadar in the afternoon. The easiest day for the journey.' },
          { tag: 'One trip, two things', title: 'Add a sports massage', body: <>Finish in the sauna, then go straight to your massage. See <Link href="/sports-massage-bandra">sports massage near Bandra</Link>.</> },
          { tag: 'BKC workdays', title: 'On the way home', body: 'End warm and skip the worst of the traffic. Dadar is open until 9 PM, Wednesday until 4 PM.' },
          { tag: 'Worth the 60', title: 'If you come rarely', body: 'The 60-minute session has longer sauna rounds and a third ice bath.' },
        ],
      }}
      reviews={reviews.contrast}
      cta={{ heading: 'Worth the trip from Bandra', body: 'Tell us your day and time, and whether Dadar or Lower Parel suits you. We will send you the open slots.' }}
      reads={{
        heading: <>Before you <Accent>make the trip</Accent></>,
        intro: 'Find out what you are choosing between.',
        items: [
          { href: '/blog/ice-bath-vs-contrast-therapy', title: 'Ice bath vs contrast therapy', body: 'They use cold differently. How to pick the right one for your training day.' },
          { href: '/blog/cryotherapy-vs-ice-bath-vs-cold-plunge', title: 'Cryotherapy vs ice bath vs cold plunge', body: 'Which has the stronger evidence, who should skip it, and what to ask before paying.' },
          { href: '/blog/contrast-bath-therapy-dadar-mumbai-benefits-protocol', title: 'Contrast bath therapy: benefits and timing', body: 'What hot and cold rounds do for sore muscles, and when to book a session.' },
        ],
      }}
    />
  )
}
