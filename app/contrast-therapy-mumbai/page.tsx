import type { Metadata } from 'next'
import Link from 'next/link'
import { Droplets, Flame, HeartPulse, Snowflake, Timer, Waves } from 'lucide-react'
import { FAQSection } from '@/components/faq-section'
import { Accent, FeatureSplit, PhysioCta, PhysioReviews, PhysioSection, QuickAnswer, whatsappHref } from '@/components/physio/landing'
import { PhysioGuide, type GuideItem } from '@/components/physio/PhysioGuide'
import { CompareTable, FactCards, Prose, RecoveryHero, RecoveryReads, SessionPanel, TwoClinics, VisitPlan, type Round } from '@/components/recovery/landing'
import { SessionPicker } from '@/components/recovery/SessionPicker'
import BreadcrumbSchema from '@/components/schema/BreadcrumbSchema'
import FAQSchema from '@/components/schema/FAQSchema'
import ServiceSchema from '@/components/schema/ServiceSchema'
import { contrastTherapyMumbaiFaqs } from '@/lib/faqs/contrast-therapy-mumbai'
import { OFFERS, PHOTOS } from '@/lib/recovery-content'
import { reviews } from '@/lib/reviews'

const PATH = '/services/contrast-therapy'
const TITLE = 'Contrast Therapy Mumbai | Guided Sauna + Ice Bath | R3BOOT'
const DESCRIPTION =
  'Sore, stiff or drained? Go from a 70°C sauna to a 6-8°C ice bath, guided throughout. Beginners welcome, shorts and towels provided. Check slots on WhatsApp.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `https://www.r3boot.in${PATH}`, images: [PHOTOS.both] },
}

const heat = (minutes: number): Round => ({ kind: 'heat', minutes })
const cold = (minutes: number): Round => ({ kind: 'cold', minutes })
const rest = (minutes: number): Round => ({ kind: 'break', minutes })

/** Rounds follow lib/contrast-therapy/protocol.ts. */
const PANELS = {
  'half-cold': (
    <SessionPanel
      name="30 minutes, ending cold"
      why="The usual first session. Two sauna rounds, two short ice baths, and you are back to your day feeling awake. We call it the Day Cycle."
      rounds={[heat(10), cold(3), rest(3), heat(10), cold(3)]}
      sequence="sauna 10 minutes, ice bath 3, break 3, sauna 10, ice bath 3. Then rest, water and a shower."
      finish="in the ice bath, so you leave alert. Good before work, a meeting or a light training session."
      message="Hi R3BOOT, I want to book sauna and ice bath, 30 min ending cold (Day Cycle). What slots do you have?"
    />
  ),
  'half-warm': (
    <SessionPanel
      name="30 minutes, ending warm"
      why="The same two ice baths, with a short third sauna round to finish. Pick this in the evening or before a massage. We call it the Night Cycle."
      rounds={[heat(8), cold(3), rest(3), heat(8), cold(3), rest(1), heat(4)]}
      sequence="sauna 8 minutes, ice bath 3, break 3, sauna 8, ice bath 3, break 1, sauna 4."
      finish="in the sauna, so you leave warm and loose. Your muscles are ready if a massage comes next."
      message="Hi R3BOOT, I want to book sauna and ice bath, 30 min ending warm (Night Cycle). What slots do you have?"
    />
  ),
  'full-cold': (
    <SessionPanel
      name="60 minutes, ending cold"
      why="Longer sauna rounds and a third ice bath. Made for the day after a race, a tournament or a hard training block, when you still have things to do."
      rounds={[heat(15), cold(3), rest(3), heat(15), cold(5), rest(3), heat(12), cold(3), rest(1)]}
      sequence="sauna 15 minutes, ice bath 3, break 3, sauna 15, ice bath 5, break 3, sauna 12, ice bath 3, break 1."
      finish="in the ice bath, so you leave alert. The middle ice bath is the long one, at 5 minutes."
      message="Hi R3BOOT, I want to book sauna and ice bath, 60 min ending cold (Day Cycle). What slots do you have?"
    />
  ),
  'full-warm': (
    <SessionPanel
      name="60 minutes, ending warm"
      why="Our longest wind-down: four sauna rounds and three ice baths. Book it for the evening after a big event, when nothing is left on your list."
      rounds={[heat(12), cold(3), rest(3), heat(12), cold(5), rest(3), heat(10), cold(3), rest(3), heat(6)]}
      sequence="sauna 12 minutes, ice bath 3, break 3, sauna 12, ice bath 5, break 3, sauna 10, ice bath 3, break 3, sauna 6."
      finish="in the sauna, so you leave warm and slow. Plan a quiet evening after it."
      message="Hi R3BOOT, I want to book sauna and ice bath, 60 min ending warm (Night Cycle). What slots do you have?"
    />
  ),
}

const EFFECTS = [
  {
    title: 'The heat',
    image: PHOTOS.saunaPrivate,
    body: (
      <>
        <p>Infrared warms you directly, rather than only heating the air around you. Your heart beats faster, the blood vessels near your skin widen and you sweat.</p>
        <p>What you notice is simple: tight muscles feel looser and it is easier to move. That is also why a massage is more comfortable straight after heat.</p>
      </>
    ),
  },
  {
    title: 'The cold',
    image: PHOTOS.iceBathTub,
    body: (
      <>
        <p>In cold water those vessels narrow and your skin cools quickly. That dulls soreness for a while. Your breathing speeds up first, then slows as you get used to it.</p>
        <p>The jolt is also why most people step out feeling awake. It raises blood pressure for a short time, so we ask about your heart and check your pressure first.</p>
      </>
    ),
  },
  {
    title: 'What the research says',
    image: PHOTOS.both,
    body: (
      <>
        <p><a href="https://pubmed.ncbi.nlm.nih.gov/23626806/" target="_blank" rel="noopener noreferrer">A review that pooled 13 studies</a> found people were less sore after hot and cold water than after resting, for up to four days. They lost less strength too.</p>
        <p>Two limits. Those studies used hot water, not a sauna, and their quality was low. It also did not clearly beat other recovery methods, so choose the one you will enjoy and repeat.</p>
      </>
    ),
  },
]

const WHO: GuideItem[] = [
  {
    id: 'runners',
    title: 'Runners and cyclists',
    hint: 'After a race or long run',
    content: (
      <Prose>
        <p><b>When to come:</b> later the same day or the day after a race or long run. That is when legs feel heaviest, and when feeling fresh again matters more than any training effect.</p>
        <p><b>What to book:</b> 60 minutes after a half or full marathon, 30 minutes after a normal long run. End warm if you are going home to sleep.</p>
        <p><b>When to hold off:</b> do not try your first ice bath in the last day or two before a race. Test it in a training week, so race week holds no surprises. If one spot hurts when you press it or makes you limp, skip the session and see a <Link href="/services/physiotherapy">physiotherapist</Link>.</p>
      </Prose>
    ),
  },
  {
    id: 'lifters',
    title: 'People who lift',
    hint: 'Keep cold away from heavy days',
    content: (
      <Prose>
        <p><b>The honest part:</b> regular cold straight after strength training can slow muscle gain. In <a href="https://pubmed.ncbi.nlm.nih.gov/26174323/" target="_blank" rel="noopener noreferrer">a 12-week study of 21 men</a>, those who sat in cold water after lifting built less muscle than those who did light exercise instead.</p>
        <p><b>When to come:</b> on a rest day, or several hours after you lift. If you only care about being fresh for a competition tomorrow, the trade-off is different and sooner is fine.</p>
        <p><b>Want heat only?</b> The <Link href="/infrared-sauna-mumbai">infrared sauna</Link> on its own is 15 minutes and avoids the question completely.</p>
      </Prose>
    ),
  },
  {
    id: 'team-sport',
    title: 'Cricket, football, padel, Hyrox',
    hint: 'Between matches or sessions',
    content: (
      <Prose>
        <p><b>When to come:</b> between tournament days, or after a weekend of back-to-back matches. The aim is to feel less stiff for the next one.</p>
        <p><b>What to book:</b> 30 minutes ending cold if you play again the same day. 60 minutes ending warm once the last match is done.</p>
        <p><b>Coming as a team?</b> Message us first. We will tell you how many can go through in one slot, and which clinic suits you.</p>
      </Prose>
    ),
  },
  {
    id: 'desk',
    title: 'Desk and travel stiffness',
    hint: 'No training needed',
    content: (
      <Prose>
        <p><b>You do not have to be an athlete.</b> Plenty of people book after a long flight, a week of meetings or too many hours in Mumbai traffic.</p>
        <p><b>What to book:</b> 30 minutes. End cold before work, or end warm on the way home. A Night Cycle followed by a <Link href="/services/sports-massage">sports massage</Link> is a good pair for a tight neck and back.</p>
        <p><b>What it will not do:</b> fix the cause. If the same stiffness is back every week, it is worth finding out why with an assessment.</p>
      </Prose>
    ),
  },
  {
    id: 'first-timers',
    title: 'Nervous first-timers',
    hint: 'Most people are',
    content: (
      <Prose>
        <p><b>The first 30 seconds are the hard part.</b> Cold water makes you gasp and breathe fast. It is a normal reflex, and it settles. We coach you to breathe out slowly until it does.</p>
        <p><b>Why both is easier than ice alone:</b> you go into the cold already warm from the sauna, and you know another warm round is coming.</p>
        <p><b>You are in charge.</b> Get out whenever you want. Nobody is timing you to prove a point, and a shorter first round is still a good first round.</p>
      </Prose>
    ),
  },
]

export default function ContrastTherapyMumbaiPage() {
  return (
    <main className="ct-page min-h-screen bg-white dark:bg-[#0A0A0A]">
      <RecoveryHero
        image={PHOTOS.room}
        imageAlt="Infrared sauna and ice bath side by side at R3BOOT"
        crumb="Contrast therapy"
        eyebrow="Dadar East and Lower Parel"
        title={<>Contrast Therapy in <Accent>Mumbai</Accent></>}
        lead="Walk in heavy-legged, walk out lighter. Heat, cold, repeat, with someone guiding you through every round."
        initial="half"
        source="contrast-therapy-mumbai"
      />

      <QuickAnswer
        heading="What is contrast therapy?"
        answer="Contrast therapy means switching between heat and cold in timed rounds. At R3BOOT that is an infrared sauna at 70°C and an ice bath at 6-8°C. You can book 30 or 60 minutes at our Dadar East and Lower Parel clinics."
        facts={[
          { label: '30 minutes', value: '₹2,500, sauna and ice bath' },
          { label: '60 minutes', value: '₹3,500, longer rounds' },
          { label: 'First time?', value: 'Welcome. We coach your breathing' },
          { label: 'Open Sunday', value: 'Dadar, 1 PM to 9 PM' },
          { label: 'We provide', value: 'Shorts, towels and a shower' },
          { label: 'Phone and WhatsApp', value: <a href="tel:+919702368612" className="hover:underline">+91 97023 68612</a> },
        ]}
      />

      <PhysioSection id="pick-a-session" muted eyebrow="Before you book" heading={<>Pick the <Accent>right session</Accent></>} intro="Answer two questions. You get the right session and every round, minute by minute.">
        <SessionPicker panels={PANELS} />
        <VisitPlan
          note={<>Only want one? The <Link href="/infrared-sauna-mumbai">sauna</Link> or <Link href="/ice-bath-mumbai">ice bath</Link> alone is 15 minutes. Add a <Link href="/services/sports-massage">sports massage</Link> straight after a session that ends warm.</>}
        />
      </PhysioSection>

      <FeatureSplit
        eyebrow="On the day"
        heading={<>What happens <Accent>in your session</Accent></>}
        intro="You do not need to know anything before you arrive. Someone from our team tells you when to get in, when to get out and how to breathe in between."
        image={PHOTOS.sauna}
        imageAlt="Woman relaxing in the infrared sauna at R3BOOT Mumbai"
        secondImage={{ src: PHOTOS.iceBathSession, alt: 'Man leaning back in the ice bath between sauna rounds at R3BOOT Mumbai' }}
        features={[
          { icon: HeartPulse, title: '1. A quick check', body: 'We ask about your health, check your blood pressure and agree on the session with you.', light: '#513394', dark: '#A78BFA' },
          { icon: Waves, title: '2. Shower and change', body: 'Everyone showers before they start. It keeps the water clean for you and for the next person.', light: '#513394', dark: '#A78BFA' },
          { icon: Flame, title: '3. Sauna first', body: 'You sit in the infrared sauna at 70°C until you are warm through and starting to sweat.', light: '#C2410C', dark: '#FB923C' },
          { icon: Snowflake, title: '4. Then the ice bath', body: 'You step into 6-8°C water, usually for 3 minutes. We count you through it and watch how you are doing.', light: '#17658F', dark: '#7DD3FC' },
          { icon: Timer, title: '5. Break, then repeat', body: 'Sit, sip water and let your breathing settle. Then back to the heat for the next round.', light: '#513394', dark: '#A78BFA' },
          { icon: Droplets, title: '6. Finish slowly', body: 'Rest and drink some water before you leave. If you feel light-headed, tell us and stay seated.', light: '#513394', dark: '#A78BFA' },
        ]}
      />

      <PhysioSection muted eyebrow="What it does" heading={<>What heat and cold <Accent>really do</Accent></>} intro="Expect less soreness for a day or two. Here is why, and how good the research is.">
        <FactCards label="Read how it works" facts={EFFECTS} />
      </PhysioSection>

      <PhysioSection eyebrow="Compare" heading={<>Sauna, ice bath <Accent>or both?</Accent></>} intro="All three are at both clinics, and you pay per session.">
        <CompareTable
          highlight={1}
          columns={['', 'Both together', 'Sauna only', 'Ice bath only']}
          rows={[
            ['Time', '30 or 60 minutes', '15 minutes', '15 minutes'],
            ['What you do', 'Two to four sauna rounds and two or three ice baths', 'One 15-minute round at 70°C', 'Three 3-minute baths at 6-8°C, with breaks'],
            ['Pick it when', 'You are sore all over, or it is your first ice bath', 'You feel tight, or you lift and want to avoid cold', 'You know the cold already and want it quick'],
            ['You leave', 'Your choice: alert or relaxed', 'Warm and loose', 'Wide awake'],
            ['Hardest part', 'The first ice bath. The second is easier for most people', 'The last few minutes of heat', 'The first 30 seconds'],
          ]}
        />
        <p className="max-w-3xl mx-auto mt-6 text-center text-[15px] leading-relaxed text-gray-600 dark:text-gray-400 [&_a]:font-bold [&_a]:text-[#513394] dark:[&_a]:text-[#A78BFA] [&_a]:underline [&_a]:underline-offset-4">
          Searching for a cold plunge? It is the same thing as our ice bath. See <Link href="/ice-bath-mumbai">ice bath in Mumbai</Link> or <Link href="/infrared-sauna-mumbai">infrared sauna in Mumbai</Link> for each one on its own.
        </p>
      </PhysioSection>

      <PhysioSection muted eyebrow="Who it suits" heading={<>Is it <Accent>right for you?</Accent></>} intro="Find yourself below. Each one says when to come, what to book and when to skip it.">
        <PhysioGuide items={WHO} />
      </PhysioSection>

      <TwoClinics nearby heading={<>Sauna and ice bath <Accent>at both clinics</Accent></>} />

      <PhysioReviews reviews={reviews.contrast} heading="What clients say" />
      <FAQSection faqs={contrastTherapyMumbaiFaqs} layout="grid" mobileLimit={5} />

      <PhysioCta
        heading="Your legs will thank you"
        body="30 minutes of sauna and ice bath. Tell us when you are free and we will send you the open slots."
        footnote="By appointment at Dadar East and Lower Parel"
        whatsapp={whatsappHref('Hi R3BOOT, I want to book contrast therapy, sauna and ice bath (30 min). What slots do you have?')}
      />
      <RecoveryReads
        heading={<>More about <Accent>contrast therapy</Accent></>}
        intro="How hot and cold work together, and how to choose your session."
        reads={[
          { href: '/blog/contrast-bath-therapy-dadar-mumbai-benefits-protocol', title: 'Contrast bath therapy: benefits and timing', body: 'What hot and cold rounds do for sore muscles, and when to book a session.' },
          { href: '/blog/ice-bath-vs-contrast-therapy', title: 'Ice bath vs contrast therapy', body: 'They use cold differently. How to pick the right one for your training day.' },
          { href: '/blog/contrast-therapy-3-1-protocol-explained', title: 'Day Cycle or Night Cycle?', body: 'End cold to feel alert, or end warm to wind down. How we choose with you.' },
        ]}
      />

      <ServiceSchema
        serviceName="Contrast Therapy in Mumbai"
        serviceType="Contrast therapy"
        description={DESCRIPTION}
        serviceUrl={`https://www.r3boot.in${PATH}`}
        image={PHOTOS.both}
        clinics={['dadar', 'lower-parel']}
        offers={[OFFERS.half, OFFERS.full, OFFERS.sauna, OFFERS.iceBath]}
      />
      <FAQSchema faqs={contrastTherapyMumbaiFaqs} />
      <BreadcrumbSchema items={[{ name: 'Home', url: '/' }, { name: 'Contrast Therapy Mumbai', url: PATH }]} />
    </main>
  )
}
