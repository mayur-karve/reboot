import type { Metadata } from 'next'
import Link from 'next/link'
import { DoorClosed, Flame, HeartPulse, Timer } from 'lucide-react'
import { Accent } from '@/components/physio/landing'
import { AreaPage } from '@/components/recovery/AreaPage'
import { contrastTherapyWorliFaqs } from '@/lib/faqs/contrast-therapy-worli'
import { PHOTOS } from '@/lib/recovery-content'
import { reviews } from '@/lib/reviews'

const PATH = '/contrast-therapy-worli'
const TITLE = 'Sauna and Ice Bath Near Worli | Lower Parel Clinic'
const DESCRIPTION =
  'Heavy legs after the sea face? Sauna and ice bath at our Lower Parel clinic, close to Worli. Guided throughout, towels provided. Check slots on WhatsApp.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `https://www.r3boot.in${PATH}`, images: [PHOTOS.both] },
}

export default function ContrastTherapyWorliPage() {
  return (
    <AreaPage
      area="Worli"
      path={PATH}
      description={DESCRIPTION}
      faqs={contrastTherapyWorliFaqs}
      clinic="Lower Parel"
      clinicIds={['lower-parel']}
      hero={{
        image: PHOTOS.iceBathHero,
        imageAlt: 'Woman resting with her eyes closed in the stone ice bath at R3BOOT Lower Parel',
        phoneFocus: '75% 100%',
        darkLeft: true,
        eyebrow: 'At our Lower Parel clinic',
        title: <>Contrast Therapy near <Accent>Worli</Accent></>,
        lead: 'Heavy legs from the sea face? Sauna and ice bath one neighbourhood away, on Senapati Bapat Marg.',
      }}
      answer={{
        heading: 'Where to go from Worli',
        text: 'The closest R3BOOT clinic to Worli is in Lower Parel, at Lodha Signet on Senapati Bapat Marg. You move between a 70°C infrared sauna and a 6-8°C ice bath, with our team timing each round. Sessions are by appointment.',
        facts: [
          { label: 'Closest clinic', value: 'Lodha Signet, A-303, Senapati Bapat Marg' },
          { label: 'Open', value: 'Monday to Saturday, 7:15 AM to 9 PM' },
          { label: 'Sauna and ice bath', value: '30 min ₹2,500, 60 min ₹3,500' },
          { label: 'Sunday', value: 'Use Dadar, 1 PM to 9 PM' },
          { label: 'We provide', value: 'Shorts, towels and a shower' },
        ],
      }}
      rooms={{
        eyebrow: 'Inside the Lower Parel clinic',
        heading: <>The two rounds <Accent>your legs feel</Accent></>,
        intro: 'In 30 minutes you go through each one at least twice. This is what you are walking into.',
        sauna: {
          image: PHOTOS.sauna,
          imageAlt: 'Woman sitting in the red-lit infrared sauna at R3BOOT Mumbai',
          title: 'Heat for stiff calves and hips',
          body: 'Hard pavement tightens the same few places every time. The sauna is dry heat, so you sweat without the thick steam that makes a humid Mumbai evening feel worse.',
          points: ['Main rounds of 8 to 10 minutes in a 30-minute session', 'Seated, so tired legs get a rest', 'Water and electrolytes between rounds'],
        },
        iceBath: {
          image: PHOTOS.lowerParelIceBath,
          imageAlt: 'Man resting in the stone ice bath at R3BOOT Lower Parel',
          imagePosition: '88% 60%',
          title: 'Cold for legs that feel heavy',
          body: 'You sit in the water up to your chest, so calves, knees and thighs are all covered. A bag of ice at home only does one spot at a time.',
          points: ['3 minutes at a time, counted out loud', 'Water is filtered, and the tub is cleaned after every session', 'Get out early whenever you want'],
        },
      }}
      route={{
        heading: <>From Worli <Accent>to the clinic</Accent></>,
        intro: 'You do not need a train for this one. The right way in depends on which end of Worli you start from.',
        columns: ['Coming from', 'How to come', 'Good to know'],
        rows: [
          ['Worli Sea Face', 'Taxi or app cab through Worli Naka to Senapati Bapat Marg', 'Autos do not run in this part of the city, so do not wait for one'],
          ['Worli Naka and Dr Annie Besant Road', 'Short cab ride, or walk if you are on the Prabhadevi side', 'Office traffic builds after 6 PM. Leave a little early'],
          ['Kamala Mills and Lower Parel offices', 'Head north on Senapati Bapat Marg', 'Easy to fit in before your first meeting'],
        ],
        note: <>See the <Link href="/contrast-therapy-lower-parel">Lower Parel clinic page</Link> for the map and directions.</>,
      }}
      why={{
        eyebrow: 'Gym plunge or guided',
        heading: <>Your gym has a cold plunge. <Accent>Why come here?</Accent></>,
        intro: 'If you are confident in cold water and your gym tank is clean and cold, use it. People come to us when they want one of these.',
        image: PHOTOS.iceBathSession,
        imageAlt: 'Man sitting calmly in the ice bath at R3BOOT Lower Parel',
        features: [
          { icon: HeartPulse, title: 'A check first', body: 'Your blood pressure is checked before every session, not just the first.', light: '#513394', dark: '#A78BFA' },
          { icon: Timer, title: 'Someone counting', body: 'We count you through each ice bath, so you are not watching a clock on the wall.', light: '#17658F', dark: '#7DD3FC' },
          { icon: Flame, title: 'A sauna next to it', body: 'Heat, then cold, then heat. Most plunge tanks are only half of that.', light: '#C2410C', dark: '#FB923C' },
          { icon: DoorClosed, title: 'No queue', body: 'You book a slot. Nobody is waiting at the edge for you to get out.', light: '#0E7490', dark: '#67E8F9' },
        ],
      }}
      plan={{
        heading: <>A Worli week, <Accent>four ways</Accent></>,
        choices: [
          { tag: 'From 7:15 AM', title: 'After a sea face run', body: 'Run, eat something light, then come in. End cold if you are going to work.' },
          { tag: 'Leave a gap', wait: true, title: 'After heavy lifting', body: 'Wait several hours before the ice bath, or book a rest day.' },
          { tag: 'Until 9 PM', title: 'After a long office day', body: 'End in the sauna and go home warm and loose.' },
          { tag: 'Same clinic', title: 'Add a massage', body: <>Book a <Link href="/sports-massage-lower-parel">sports massage in Lower Parel</Link> straight after a warm finish.</> },
        ],
      }}
      reviews={reviews.contrastLowerParel}
      cta={{ heading: 'Close to Worli. Book a slot', body: '30 minutes of sauna and ice bath at our Lower Parel clinic. Tell us when you are free and we will send you the open slots.' }}
      reads={{
        heading: <>For runners and <Accent>gym regulars</Accent></>,
        intro: 'When cold helps, when it gets in the way, and what to do about sore legs.',
        items: [
          { href: '/blog/when-to-ice-bath-after-workout', title: 'When to take an ice bath after a workout', body: 'Soon after a race or long run. After heavy lifting, wait or skip it that day.' },
          { href: '/blog/ice-bath-tub-home-vs-supervised-session', title: 'Ice bath tub at home vs a supervised session', body: 'Cost, safety and what you actually need before you buy one.' },
          { href: '/blog/sauna-after-workout-sore-muscles', title: 'Is a sauna good for sore muscles?', body: 'How long to stay, when to skip the heat, and when an ice bath is the better call.' },
        ],
      }}
    />
  )
}
