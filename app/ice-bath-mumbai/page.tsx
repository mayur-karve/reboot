import type { Metadata } from 'next'
import Link from 'next/link'
import { Flame, Snowflake, Timer, Wind } from 'lucide-react'
import { FAQSection } from '@/components/faq-section'
import { Accent, FeatureSplit, PhysioCta, PhysioReviews, PhysioSection, QuickAnswer, whatsappHref } from '@/components/physio/landing'
import { CompareTable, FactCards, PICKER_BUTTON, PickerAnswer, RecoveryHero, RecoveryReads, bookButton, SessionTimeline, TwoClinics, VisitPlan } from '@/components/recovery/landing'
import { AnswerPicker } from '@/components/recovery/SessionPicker'
import BreadcrumbSchema from '@/components/schema/BreadcrumbSchema'
import FAQSchema from '@/components/schema/FAQSchema'
import ServiceSchema from '@/components/schema/ServiceSchema'
import { iceBathMumbaiFaqs } from '@/lib/faqs/ice-bath-mumbai'
import { OFFERS, PHOTOS } from '@/lib/recovery-content'
import { reviews } from '@/lib/reviews'

const PATH = '/ice-bath-mumbai'
const TITLE = 'Ice Bath Mumbai | Guided Cold Plunge, Dadar & Lower Parel'
const DESCRIPTION =
  'First ice bath? We coach your breathing and time every round at 6-8°C. Shorts, towels and a shower provided. See prices and check slots on WhatsApp.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `https://www.r3boot.in${PATH}`, images: [PHOTOS.iceBathHero] },
}

const TIMING = [
  {
    value: 'event',
    title: 'Race, match or long run',
    hint: 'Legs are heavy',
    panel: (
      <PickerAnswer verdict="Good time" title="Come today or tomorrow" cta={bookButton('Check slots for today or tomorrow', 'Hi R3BOOT, I just had a race or match and want an ice bath (15 min) today or tomorrow. What slots do you have?')}>
        <p>This is where cold water has the best support. In studies, people were less sore over the next few days than people who only rested, and the effect was larger after running.</p>
        <p>Eat and drink something first, then come in. If you have another match tomorrow, this is the session to book.</p>
        <p><b>Skip it if</b> you still feel dizzy, sick or overheated after the event. Get checked first.</p>
      </PickerAnswer>
    ),
  },
  {
    value: 'lifting',
    title: 'Heavy weights',
    hint: 'Gym or strength day',
    panel: (
      <PickerAnswer wait verdict="Wait a few hours" title="Not straight after lifting" cta={bookButton('Check slots for my rest day', 'Hi R3BOOT, I lift weights and want an ice bath (15 min) on a rest day. What slots do you have?')}>
        <p>Regular cold water right after strength training can slow muscle and strength gains. One <a href="https://pubmed.ncbi.nlm.nih.gov/26174323/" target="_blank" rel="noopener noreferrer">12-week study</a> found exactly that, so we would rather you come at the right time.</p>
        <p>Leave several hours, or use a rest day. One session now and then will not undo your training. The habit is what matters.</p>
        <p><b>Want something today?</b> The <Link href="/infrared-sauna-mumbai">infrared sauna</Link> is the easier choice after weights.</p>
      </PickerAnswer>
    ),
  },
  {
    value: 'rest',
    title: 'Nothing much',
    hint: 'Rest day or desk day',
    panel: (
      <PickerAnswer verdict="Good time" title="A rest day is ideal" cta={bookButton('Check slots for my rest day', 'Hi R3BOOT, I want to book an ice bath (15 min) on a rest day. What slots do you have?')}>
        <p>There is no training to get in the way of, and no rush. It is also the calmest way to try your first one.</p>
        <p>Most people step out wide awake, so a morning or afternoon slot works better than late at night. If you want to wind down in the evening, book <Link href="/services/contrast-therapy">sauna and ice bath</Link> and finish in the warm.</p>
      </PickerAnswer>
    ),
  },
  {
    value: 'hurt',
    title: 'I hurt something',
    hint: 'One spot, sharp or swollen',
    panel: (
      <PickerAnswer wait verdict="Get it checked first" title="An ice bath will not fix an injury" cta={<Link href="/services/physiotherapy" className={PICKER_BUTTON}>See a physiotherapist</Link>}>
        <p>General soreness is spread out and fades in a few days. An injury is different: one spot, sharper, and it hurts when you use it.</p>
        <p>Cold can numb that for an hour or two and hide how bad it is. Find out what it is first, then ask the physiotherapist whether cold fits your recovery.</p>
      </PickerAnswer>
    ),
  },
]

const DOES = [
  {
    title: 'It can ease soreness',
    body: (
      <>
        <p><a href="https://pubmed.ncbi.nlm.nih.gov/22336838/" target="_blank" rel="noopener noreferrer">A Cochrane review of 17 small trials</a> found less muscle soreness from one to four days after exercise, compared with resting.</p>
        <p>The studies were small and low in quality. Think of it as a helpful nudge, not a cure.</p>
      </>
    ),
  },
  {
    title: 'It wakes you up',
    body: (
      <>
        <p>Cold water speeds up your breathing and heart rate. Once that settles, most people feel sharp and clear.</p>
        <p>The feeling fades over a few hours. It does not replace sleep, and an ice bath is not a treatment for stress or low mood.</p>
      </>
    ),
  },
  {
    title: 'It will not do these',
    body: (
      <>
        <p>It will not melt fat, flush out toxins or heal a torn muscle, whatever you have seen online.</p>
        <p>More is not better either. Colder water or longer rounds add risk, and there is no good proof they add results. That is why ours are 3 minutes and counted.</p>
      </>
    ),
  },
]

export default function IceBathMumbaiPage() {
  return (
    <main className="ct-page min-h-screen bg-white dark:bg-[#0A0A0A]">
      <RecoveryHero
        image={PHOTOS.iceBathHero}
        darkLeft
        phoneFocus="75% 100%"
        imageAlt="Woman resting with her eyes closed in the ice bath at R3BOOT Mumbai"
        parent={{ href: '/services/contrast-therapy', label: 'Contrast therapy' }}
        crumb="Ice bath"
        eyebrow="Dadar East and Lower Parel"
        title={<>Ice Bath in <br className="hidden md:inline" /><Accent>Mumbai</Accent>, guided</>}
        lead="The first minute is the hardest. We coach you through every round, and you can get out any time."
        initial="ice-bath"
        source="ice-bath-mumbai"
      />

      <QuickAnswer
        heading="Where to take an ice bath in Mumbai"
        answer="R3BOOT has a supervised ice bath, also called a cold plunge, in Dadar East near the station and at our Lower Parel clinic. A session is 15 minutes. You pay per session, with no membership."
        facts={[
          { label: 'Session', value: '15 minutes, ₹1,500' },
          { label: 'Water', value: '6-8°C, filtered' },
          { label: 'Coming as a couple', value: 'Yes, share a session' },
          { label: 'Open Sunday', value: 'Dadar, 1 PM to 9 PM' },
          { label: 'We provide', value: 'Shorts, towels and a shower' },
          { label: 'Phone and WhatsApp', value: <a href="tel:+919702368612" className="hover:underline">+91 97023 68612</a> },
        ]}
      />

      <PhysioSection id="when-to-go" muted eyebrow="Before you book" heading={<>Should you take one <Accent>today?</Accent></>} intro="Timing matters more with cold than most people think. Tell us about your day and get a straight answer.">
        <AnswerPicker name="ice-bath-timing" legend="What did you do today?" options={TIMING} />
        <p className="max-w-3xl mx-auto mt-5 text-center text-[15px] leading-relaxed text-gray-600 dark:text-gray-400 [&_a]:font-bold [&_a]:text-[#513394] dark:[&_a]:text-[#A78BFA] [&_a]:underline [&_a]:underline-offset-4">
          Want the longer version? Read <Link href="/blog/when-to-ice-bath-after-workout">when to take an ice bath after a workout</Link>.
        </p>
      </PhysioSection>

      <PhysioSection eyebrow="Your session" heading={<>Your <Accent>15 minutes</Accent></>} intro="Three short rounds, with time to warm up between them. Nobody sits in ice for 15 minutes straight.">
        <SessionTimeline
          photo={{ src: PHOTOS.iceBathSession, alt: 'Man leaning back in the ice bath during a 15-minute session at R3BOOT Mumbai' }}
          rounds={[{ kind: 'cold', minutes: 3 }, { kind: 'break', minutes: 3 }, { kind: 'cold', minutes: 3 }, { kind: 'break', minutes: 3 }, { kind: 'cold', minutes: 3 }]}
          steps={[
            { title: 'Before', body: 'We ask about your health and check your blood pressure, every time. Then you shower and change into the shorts we provide, or your own swimwear.' },
            { title: 'In the water', body: 'The water is 6-8°C. A staff member stays with you, guides your breathing and counts you through each round. You can get out at any point.' },
            { title: 'After', body: 'Sip water, take a shower and dry off with a fresh towel. Shivering for a few minutes is normal. Tell us if you feel light-headed.' },
          ]}
        />
      </PhysioSection>

      <FeatureSplit
        eyebrow="First time?"
        heading={<>What your <Accent>first round</Accent> feels like</>}
        intro="Almost everyone is nervous. Knowing what comes next makes it much easier, so here are the three minutes in order."
        image={PHOTOS.iceBathTub}
        imageAlt="Man sitting calmly in a cold plunge tub at R3BOOT Mumbai"
        features={[
          { icon: Snowflake, title: 'First 30 seconds', body: 'The shock. You gasp and want to get out. It is a normal reflex, not a sign that you are bad at this.', light: '#17658F', dark: '#7DD3FC' },
          { icon: Wind, title: 'Up to a minute', body: 'You breathe out slowly, longer than you breathe in. We do it with you until your breathing settles.', light: '#17658F', dark: '#7DD3FC' },
          { icon: Timer, title: 'Minutes two and three', body: 'Your skin goes a little numb and it gets quieter. Keep still. Moving makes the water feel colder.', light: '#513394', dark: '#A78BFA' },
          { icon: Flame, title: 'Getting out', body: 'Stand up slowly and hold the side. Your skin may look pink and tingle as it warms. Then you rest.', light: '#C2410C', dark: '#FB923C' },
        ]}
      />

      <PhysioSection muted eyebrow="What to expect" heading={<>What an ice bath <Accent>does and does not do</Accent></>} intro="There is a lot of hype around cold water. Here is the plain version.">
        <FactCards label="Read what it does" facts={DOES} />
      </PhysioSection>

      <PhysioSection eyebrow="Home or clinic" heading={<>Ice bath at home, <Accent>or with us?</Accent></>} intro="A cold plunge, an ice plunge, an ice tub and a big bucket of ice are all the same idea. What changes is who is watching and how cold it really is.">
        <CompareTable
          highlight={1}
          columns={['', 'At R3BOOT', 'Tub or bucket at home']}
          rows={[
            ['Water', 'Kept at 6-8°C', 'Depends on the ice, and warms up as it melts. Use a thermometer'],
            ['Safety', 'Blood pressure checked before every session, staff with you throughout', 'Never do it alone. Have someone in the room'],
            ['Cleanliness', 'Filtered water, tub cleaned after every session', 'You drain, clean and refill it'],
            ['Effort', 'Walk in, walk out', 'Buy and carry ice each time, or buy a chiller'],
            ['Makes sense when', 'You are new to it, have a health question, or go now and then', 'You already know the cold well and go several times a week'],
          ]}
        />
        <p className="max-w-3xl mx-auto mt-6 text-center text-[15px] leading-relaxed text-gray-600 dark:text-gray-400 [&_a]:font-bold [&_a]:text-[#513394] dark:[&_a]:text-[#A78BFA] [&_a]:underline [&_a]:underline-offset-4">
          Thinking of buying one? Read <Link href="/blog/ice-bath-tub-home-vs-supervised-session">ice bath tub at home vs a supervised session</Link> first.
        </p>
      </PhysioSection>

      <PhysioSection muted eyebrow="Get ready" heading={<>Before <Accent>you come</Accent></>}>
        <VisitPlan
          note={<>Would you rather go in warm? <Link href="/services/contrast-therapy">Sauna and ice bath together</Link> is easier for many first-timers.</>}
        />
      </PhysioSection>

      <TwoClinics nearby heading={<>Two clinics <Accent>in Mumbai</Accent></>} />

      <PhysioReviews reviews={reviews.contrast} heading="What clients say" />
      <FAQSection faqs={iceBathMumbaiFaqs} layout="grid" mobileLimit={5} />

      <PhysioCta
        heading="Ready for the cold?"
        body="15 minutes, guided from your first breath. Tell us when you are free and we will send you the open slots."
        footnote="By appointment at Dadar East and Lower Parel"
        whatsapp={whatsappHref('Hi R3BOOT, I want to book an ice bath (15 min). What slots do you have?')}
      />
      <RecoveryReads
        heading={<>More about <Accent>ice baths</Accent></>}
        intro="Timing, safety and how ice baths compare, before you get in."
        reads={[
          { href: '/blog/when-to-ice-bath-after-workout', title: 'When to take an ice bath after a workout', body: 'Soon after a race or long run. After heavy lifting, wait or skip it that day.' },
          { href: '/blog/ice-bath-benefits-risks-blood-pressure', title: 'Ice bath benefits and risks', body: 'What cold water does to your blood pressure, and where the evidence is weak.' },
          { href: '/blog/cryotherapy-vs-ice-bath-vs-cold-plunge', title: 'Cryotherapy vs ice bath vs cold plunge', body: 'Which has the stronger evidence, who should skip it, and what to ask before paying.' },
        ]}
      />

      <ServiceSchema
        serviceName="Ice Bath in Mumbai"
        serviceType="Ice bath"
        description={DESCRIPTION}
        serviceUrl={`https://www.r3boot.in${PATH}`}
        image={PHOTOS.iceBathHero}
        clinics={['dadar', 'lower-parel']}
        offers={[OFFERS.iceBath, OFFERS.half, OFFERS.full]}
      />
      <FAQSchema faqs={iceBathMumbaiFaqs} />
      <BreadcrumbSchema items={[{ name: 'Home', url: '/' }, { name: 'Contrast Therapy Mumbai', url: '/services/contrast-therapy' }, { name: 'Ice Bath Mumbai', url: PATH }]} />
    </main>
  )
}
