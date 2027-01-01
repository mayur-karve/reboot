import type { Metadata } from 'next'
import Link from 'next/link'
import { DoorClosed, Droplets, Flame, HeartPulse, Sparkles, Thermometer, Timer, Users, Waves } from 'lucide-react'
import { FAQSection } from '@/components/faq-section'
import { Accent, FeatureSplit, PhysioCta, PhysioReviews, PhysioSection, QuickAnswer, whatsappHref } from '@/components/physio/landing'
import { CompareTable, FactCards, PICKER_BUTTON, PickerAnswer, RecoveryHero, RecoveryReads, TwoClinics, VisitPlan, bookButton } from '@/components/recovery/landing'
import { AnswerPicker } from '@/components/recovery/SessionPicker'
import BreadcrumbSchema from '@/components/schema/BreadcrumbSchema'
import FAQSchema from '@/components/schema/FAQSchema'
import ServiceSchema from '@/components/schema/ServiceSchema'
import { infraredSaunaMumbaiFaqs } from '@/lib/faqs/infrared-sauna-mumbai'
import { OFFERS, PHOTOS } from '@/lib/recovery-content'
import { reviews } from '@/lib/reviews'

const PATH = '/infrared-sauna-mumbai'
const TITLE = 'Sauna in Mumbai | Private Infrared, Dadar & Lower Parel'
const DESCRIPTION =
  'A 70°C infrared sauna bath with the cabin to yourself. Dry heat, not steam. No membership, shorts and towels provided. Check slots on WhatsApp.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `https://www.r3boot.in${PATH}`, images: [PHOTOS.saunaHero] },
}

const REASONS = [
  {
    value: 'sore',
    title: 'I am sore from training',
    hint: 'Gym, run or sport',
    panel: (
      <PickerAnswer verdict="Good fit" title="Book the sauna on its own" cta={bookButton('Check sauna slots', 'Hi R3BOOT, I am sore from training and want to book the infrared sauna (15 min). What slots do you have?')}>
        <p>Heat loosens tight muscles and makes it easier to move. If you lift weights it is a good choice, because it avoids the muscle-gain question that comes with cold water straight after strength work.</p>
        <p>Cool off and drink water for a few minutes between training and the sauna. Going in while you are still overheated is how people end up dizzy.</p>
        <p><b>One exception:</b> after a race or a long run, when everything aches, <Link href="/services/contrast-therapy">sauna and ice bath together</Link> is worth a look.</p>
      </PickerAnswer>
    ),
  },
  {
    value: 'relax',
    title: 'I want to switch off',
    hint: 'Long day, tight neck',
    panel: (
      <PickerAnswer verdict="Good fit" title="Sauna first, massage after" cta={bookButton('Ask for sauna and massage slots', 'Hi R3BOOT, I want to book the infrared sauna (15 min) with a sports massage after it. What slots do you have?')}>
        <p>Fifteen minutes with no phone, no talking and nobody else in the cabin does a lot on its own.</p>
        <p>If your neck, back or shoulders are tight, book a <Link href="/services/sports-massage">sports massage</Link> straight after. Warm muscles are more comfortable to work on. Tell us when you book so we can line up both slots.</p>
        <p>An evening slot works well for this. Give yourself time to cool down before bed.</p>
      </PickerAnswer>
    ),
  },
  {
    value: 'cold',
    title: 'I want hot and cold',
    hint: 'Sauna plus ice bath',
    panel: (
      <PickerAnswer verdict="Better as a pair" title="Book contrast therapy instead" cta={<Link href="/services/contrast-therapy#pick-a-session" className={PICKER_BUTTON}>Pick a hot and cold session</Link>}>
        <p>You move between this sauna and a 6-8°C ice bath in timed rounds, for 30 or 60 minutes. Our team tells you when to switch.</p>
        <p>You can finish cold to feel awake, or finish warm to wind down. Going into the ice bath already warm is also the easier way to try cold for the first time.</p>
      </PickerAnswer>
    ),
  },
  {
    value: 'steam',
    title: 'I want steam',
    hint: 'Steam bath or steam room',
    panel: (
      <PickerAnswer wait verdict="Not us" title="We do not have a steam room" cta={bookButton('Try the dry sauna instead', 'Hi R3BOOT, I usually use steam rooms and want to try the dry infrared sauna (15 min). What slots do you have?')}>
        <p>Ours is dry heat, with no wet air and no steam. If humid air is the part you love, a spa or gym with a steam room will suit you better, and we would rather say so before you travel.</p>
        <p>If you find steam rooms stuffy, try this one. You still sweat, but the air is easier to breathe.</p>
      </PickerAnswer>
    ),
  },
]

const HEAT = [
  {
    title: 'Sore, tired muscles',
    body: (
      <>
        <p><a href="https://pubmed.ncbi.nlm.nih.gov/37398966/" target="_blank" rel="noopener noreferrer">In one study of 16 basketball players</a>, a single infrared sauna after hard strength work meant less soreness and better jumping the next day than sitting still.</p>
        <p>It is one small study, with a cooler and slightly longer session than ours. Promising, not proven.</p>
      </>
    ),
  },
  {
    title: 'Winding down',
    body: (
      <>
        <p>Your heart beats faster, the vessels near your skin open up and you sweat. When you step out and cool off, most people feel loose and calm.</p>
        <p>That is a good start to an evening. It is not a treatment for poor sleep, stress or high blood pressure.</p>
      </>
    ),
  },
  {
    title: 'What it will not do',
    body: (
      <>
        <p>It will not burn fat. You may weigh a little less afterwards, but that is water, and it comes back when you drink.</p>
        <p>It will not flush out toxins either. Your liver and kidneys do that job. And it will not fix an injury, so get a pain that stays <Link href="/services/physiotherapy">checked</Link>.</p>
      </>
    ),
  },
]

export default function InfraredSaunaMumbaiPage() {
  return (
    <main className="ct-page min-h-screen bg-white dark:bg-[#0A0A0A]">
      <RecoveryHero
        image={PHOTOS.saunaHero}
        imagePosition="78% 15%"
        darkLeft
        imageAlt="Woman sitting in the red-lit infrared sauna at R3BOOT Mumbai"
        parent={{ href: '/services/contrast-therapy', label: 'Contrast therapy' }}
        crumb="Infrared sauna"
        eyebrow="Dadar East and Lower Parel"
        title={<>Infrared Sauna in <br className="hidden md:inline" /><Accent>Mumbai</Accent>, private</>}
        lead="Fifteen quiet minutes of dry heat in a sauna that is yours alone. No strangers, no membership."
        initial="sauna"
        source="infrared-sauna-mumbai"
      />

      <QuickAnswer
        heading="Looking for a Sauna Near You in Mumbai?"
        answer="Yes. You can book a private infrared sauna bath at R3BOOT in Dadar East, a few minutes from Dadar station, and at our Lower Parel clinic. It is dry heat at 70°C. Book the sauna on its own for 15 minutes, or with an ice bath for 30 or 60."
        facts={[
          { label: 'Sauna only', value: '15 minutes, ₹1,500' },
          { label: 'With ice bath', value: '30 min ₹2,500, 60 min ₹3,500' },
          { label: 'Heat', value: '70°C, dry. We can lower it' },
          { label: 'Open Sunday', value: 'Dadar, 1 PM to 9 PM' },
          { label: 'Steam room?', value: 'No, we only have dry heat' },
          { label: 'Phone and WhatsApp', value: <a href="tel:+919702368612" className="hover:underline">+91 97023 68612</a> },
        ]}
      />

      <PhysioSection id="is-it-right" muted eyebrow="Before you book" heading={<>Is this the <Accent>right sauna for you?</Accent></>} intro="People come for different reasons. Tell us yours and get a straight answer, even if the answer is not us.">
        <AnswerPicker name="sauna-reason" legend="Why do you want a sauna?" options={REASONS} />
      </PhysioSection>

      <FeatureSplit
        eyebrow="Private sauna"
        heading={<>A sauna that is <Accent>yours for the slot</Accent></>}
        intro="Most saunas in Mumbai are in gyms, hotels and spas, and you share them. Ours is in a recovery clinic, and we check the heat is safe for you first."
        image={PHOTOS.saunaPrivate}
        imageAlt="Man sitting alone with his eyes closed in the private infrared sauna at R3BOOT"
        features={[
          { icon: Flame, title: 'Dry, direct heat', body: 'Infrared warms your body directly, not only the air around you.', light: '#BE185D', dark: '#F9A8D4' },
          { icon: Thermometer, title: 'Set at 70°C', body: 'Traditional Finnish saunas usually run at 80-100°C. We can lower ours.', light: '#6D28D9', dark: '#C4B5FD' },
          { icon: DoorClosed, title: 'Private slot', body: 'You book a time and do not share it with strangers.', light: '#B45309', dark: '#FCD34D' },
          { icon: Sparkles, title: 'Cleaned each time', body: 'After every session, not only at the end of the day.', light: '#0E7490', dark: '#67E8F9' },
          { icon: Users, title: 'Room for two', body: 'Come with your partner and the slot stays private to the two of you.', light: '#BE185D', dark: '#F9A8D4' },
          { icon: Waves, title: 'Shorts and towels', body: 'We provide them, with a shower for before and after.', light: '#6D28D9', dark: '#C4B5FD' },
        ]}
      />

      <PhysioSection
        muted
        eyebrow="Compare"
        heading={<>Infrared, steam <Accent>or the gym sauna?</Accent></>}
        intro="Sauna bath, steam bath and steam room get used for the same thing. They are not the same."
      >
        <CompareTable
          highlight={1}
          columns={['', 'Our infrared sauna', 'Steam room', 'Gym or spa sauna']}
          rows={[
            ['Air', 'Dry', 'Hot and wet', 'Usually dry'],
            ['Temperature', '70°C, and we can lower it', 'Lower, but feels heavier', 'Often 80-100°C in a traditional sauna'],
            ['Who is inside', 'Only you, or you and your partner', 'Usually shared', 'Usually shared'],
            ['How you pay', 'Per session, no membership', 'Depends on the place', 'Often needs a membership or day pass'],
            ['Health check', 'Blood pressure checked before every session', 'Ask before you go in', 'Ask before you go in'],
            ['Pick it if', 'You want quiet, dry heat for tired muscles', 'You love humid air', 'You already train there and like it hotter'],
          ]}
        />
        <p className="text-center mt-6 text-[15px] text-gray-600 dark:text-gray-400">
          Full comparison: <Link href="/blog/sauna-vs-steam-room-contrast-therapy" className="font-bold text-[#513394] dark:text-[#A78BFA] underline underline-offset-4">sauna vs steam room</Link>
        </p>
      </PhysioSection>

      <FeatureSplit
        eyebrow="Your session"
        heading={<>Your 15 minutes, <Accent>start to finish</Accent></>}
        intro="One straight round of heat. You sit, you sweat and nothing else is asked of you. Here is how it goes."
        image={PHOTOS.sauna}
        imageAlt="Woman relaxing on the bench during a 15-minute red light sauna session at R3BOOT Mumbai"
        features={[
          { icon: HeartPulse, title: '1. A quick check', body: 'We ask about your health and check your blood pressure before every session.', light: '#513394', dark: '#A78BFA' },
          { icon: Waves, title: '2. Shower and change', body: 'Use the shorts we provide, or your own swimwear. Drink some water.', light: '#513394', dark: '#A78BFA' },
          { icon: Thermometer, title: '3. First five minutes', body: 'It feels pleasantly warm. Your skin heats up before you really start to sweat.', light: '#B45309', dark: '#FCD34D' },
          { icon: Flame, title: '4. The middle', body: 'The sweat starts. Sit back, breathe normally and let your shoulders drop.', light: '#C2410C', dark: '#FB923C' },
          { icon: Timer, title: '5. Last five minutes', body: 'The hardest part. If it gets too much or you feel dizzy, step out. There is no prize for staying.', light: '#BE185D', dark: '#F9A8D4' },
          { icon: Droplets, title: '6. Cool off slowly', body: 'Stand up slowly, sit for a few minutes, drink water and shower. Do not rush to your car.', light: '#17658F', dark: '#7DD3FC' },
        ]}
      />

      <PhysioSection muted eyebrow="What to expect" heading={<>What a sauna <Accent>does and does not do</Accent></>} intro="Saunas get sold with big promises. Here is what to expect from fifteen minutes.">
        <FactCards label="Read what heat does" facts={HEAT} />
      </PhysioSection>

      <PhysioSection eyebrow="Get ready" heading={<>Before <Accent>you come</Accent></>}>
        <VisitPlan
          prep={[
            { title: 'What to bring', items: ['We provide shorts, towels and a shower', 'Bring your own swimwear if you prefer it', 'Take off jewellery and watches. Metal gets hot'] },
            { title: 'On the day', items: ['Drink water or electrolytes', 'Skip caffeine before the session', 'No heavy meal in the 90 minutes before'] },
            { title: 'Skip it or ask us first if you have', items: ['A heart condition or high blood pressure that is not under control', 'Pregnancy', 'A fever, or you feel unwell or dizzy', 'A fresh injury that is hot and swollen'] },
          ]}
          note={<>New to heat? Ask us to lower the temperature. Read <Link href="/blog/sauna-after-workout-sore-muscles">what a sauna does for sore muscles</Link>.</>}
        />
      </PhysioSection>

      <TwoClinics nearby heading={<>Find the sauna <Accent>closest to you</Accent></>} />

      <PhysioReviews reviews={reviews.contrast} heading="What clients say" />
      <FAQSection faqs={infraredSaunaMumbaiFaqs} layout="grid" mobileLimit={5} />

      <PhysioCta
        heading="Book your 15 minutes"
        body="15 minutes of heat, or add the ice bath. Tell us when you are free and we will send you the open slots."
        footnote="By appointment at Dadar East and Lower Parel"
        whatsapp={whatsappHref('Hi R3BOOT, I want to book the infrared sauna (15 min). What slots do you have?')}
      />
      <RecoveryReads
        heading={<>More about <Accent>sauna</Accent></>}
        intro="What heat can and cannot do, before you book."
        reads={[
          { href: '/blog/sauna-vs-steam-room-contrast-therapy', title: 'Sauna bath or steam bath: which is better?', body: 'Dry heat, steam and infrared compared for recovery.' },
          { href: '/blog/sauna-after-workout-sore-muscles', title: 'Is a sauna good for sore muscles?', body: 'How long to stay, when to skip the heat, and when an ice bath is the better call.' },
          { href: '/blog/red-light-sauna-benefits-mumbai', title: 'Red light sauna: what it does', body: 'How heat supports recovery, how long to stay, and who should use it.' },
        ]}
      />

      <ServiceSchema
        serviceName="Infrared Sauna in Mumbai"
        serviceType="Infrared sauna"
        description={DESCRIPTION}
        serviceUrl={`https://www.r3boot.in${PATH}`}
        image={PHOTOS.sauna}
        clinics={['dadar', 'lower-parel']}
        offers={[OFFERS.sauna, OFFERS.half, OFFERS.full]}
      />
      <FAQSchema faqs={infraredSaunaMumbaiFaqs} />
      <BreadcrumbSchema items={[{ name: 'Home', url: '/' }, { name: 'Contrast Therapy Mumbai', url: '/services/contrast-therapy' }, { name: 'Infrared Sauna Mumbai', url: PATH }]} />
    </main>
  )
}
