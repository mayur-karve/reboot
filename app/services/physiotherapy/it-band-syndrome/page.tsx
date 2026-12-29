import Image from 'next/image'
import Link from 'next/link'
import { Metadata } from 'next'
import {
    ClipboardCheck,
    Scan,
    Hand,
    Zap,
    Waves,
    Target,
    Stethoscope,
    Dumbbell,
    TrendingUp,
    AlertTriangle,
    Pill,
    MapPin,
    Footprints,
    Search,
    Activity,
    Timer,
} from 'lucide-react'
import { FAQSection } from '@/components/faq-section'
import ConditionPageSchema from '@/components/schema/ConditionPageSchema'
import FAQSchema from '@/components/schema/FAQSchema'
import BreadcrumbSchema from '@/components/schema/BreadcrumbSchema'
import { TeamSectionDemo } from '@/app/services-demo/contrast-therapy/TeamSectionDemo'
import { PHYSIO_CONDITIONS } from '@/components/physio/PhysioConditionGrid'
import { CallbackForm } from '@/components/physio/CallbackForm'
import { HeroReviewProof } from '@/components/physio/HeroReviewProof'
import { physioTestimonials } from '@/lib/physio/testimonials'
import { PHYSIO_PRICE_LABEL, PHYSIO_SESSION_MINUTES } from '@/lib/physio/pricing'
import { itBandSyndromeFaqs } from '@/lib/faqs/it-band-syndrome-physiotherapy'
import { TestimonialsCarousel } from '../TestimonialsCarousel'
import { LocationSection } from '../LocationSection'
import { PainPointsSection, type PainPoint } from '../PainPointsSection'
import { ComparisonSection, type ComparisonRow } from '../ComparisonSection'

const PAGE_PATH = '/services/physiotherapy/it-band-syndrome'
const PHONE = '+919702368612'
const WA_HREF = `https://wa.me/919702368612?text=${encodeURIComponent(
    'Hi R3BOOT, I would like to book a physiotherapy assessment for IT band pain on the outside of my knee.',
)}`
// TODO image: replace with a real R3BOOT photo of a runner on the treadmill, physio watching the outer knee and hip (16:9, subject right).
// Interim: the knee assessment photo used on the knee pain page (knee and hip being tested on the table).
const HERO_IMAGE = 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1794344044/KNEE_PAIN_MOBILE_nem40t.webp'
const HERO_ALT =
    "R3BOOT physiotherapist holding a patient's raised leg on the treatment table to test movement"
// Cause-card images. Only the first (outer knee) is truly ITBS-specific; see TODO image notes per card.
const ITB_IMAGE = 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1794349671/06-itb-outer-knee-pain_zpwaub.webp'
const HIP_CONTROL_IMAGE = 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1794344384/KNEE_PAIN_2_azmots.webp'
// Title: query first ("it band syndrome" ~6,600/mo India), then treatment + Mumbai intent. 55 characters.
const TITLE = 'IT Band Syndrome Treatment & Physio in Mumbai | R3BOOT'
// Description: symptom hook, same-session treatment, keep training, price, both clinics.
const DESCRIPTION = `Outer knee pain that starts mid-run? A physio finds the cause and treats it in session one, so you can keep training smartly. ${PHYSIO_PRICE_LABEL}. Dadar & Lower Parel.`

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: PAGE_PATH },
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        url: `https://www.r3boot.in${PAGE_PATH}`,
        images: [HERO_IMAGE],
    },
}

// CLINICAL REVIEW: every cause card below (load, hip control, gait, terrain, saddle, downhill trekking).
const painPoints: PainPoint[] = [
    {
        title: 'A sudden jump in mileage (the marathon build-up)',
        description:
            'Pain that shows up in November or December when long runs jump for the Tata Mumbai Marathon. The tissue under the band at the outer knee gets pressed on repeatedly, and it has not had time to adapt to the new volume. Most runners say it starts at about the same distance every run.',
        // TODO image: runner at Marine Drive or Shivaji Park holding the outer side of the knee mid-run.
        image: ITB_IMAGE,
        alt: "Runner holding the outer side of a painful knee",
    },
    {
        title: 'Weak hip abductors and glutes',
        description:
            'When the hip muscles on the side of the pelvis tire, the thigh drifts inward and the knee collapses slightly with every stride. That lateral knee position is what loads the outer knee. A single-leg squat in clinic usually shows it straight away.',
        // TODO image: physio watching a patient do a single-leg squat from the front, knee drifting inward.
        image: HIP_CONTROL_IMAGE,
        alt: "Patient doing a single-leg balance test while an R3BOOT physiotherapist takes notes",
    },
    {
        title: 'Crossover gait, low cadence and overstriding',
        description:
            'Feet landing on or across the midline, long strides and a slow step rate all send more force through the outer knee. Slightly raising your cadence, often 5 to 10 percent, is one of the cheapest changes we make, and it shortens the stride without any equipment.',
        // TODO image: treadmill gait analysis from behind, feet crossing the midline, physio with a tablet.
        image: ITB_IMAGE,
        alt: "Runner holding the outer side of a painful knee",
    },
    {
        title: 'Camber, downhill and always running one way',
        description:
            'A sloped road tilts one leg lower every step, long downhills load the knee at the exact bend where ITBS hurts, and looping a track the same direction every session loads one side far more. Sea-link approaches, flyover ramps and curved paths all do this.',
        // TODO image: runner on a sloped road or flyover ramp, one leg visibly lower.
        image: ITB_IMAGE,
        alt: "Runner holding the outer side of a painful knee",
    },
    {
        title: 'Cyclists: saddle too high, cleats toed in',
        description:
            'A saddle set too high keeps the knee working through the painful bend range for thousands of pedal strokes. Cleats that point the toe inward add twist. If your pain starts at the same point in every ride, bike set-up is a real suspect.',
        // TODO image: cyclist on a trainer, physio checking saddle height and knee angle from the side.
        image: HERO_IMAGE,
        alt: "R3BOOT physiotherapist holding a patient's raised leg on the treatment table to test movement",
    },
    {
        title: 'Sahyadri trekkers: long downhills',
        description:
            'On the way down from Rajmachi, Kalsubai or Harishchandragad, the knee bends under load thousands of times. Outer knee pain that appears on descents, or only on the second day of a trek, is a classic pattern. Poles, shorter steps and step-down strength help.',
        // TODO image: trekker descending a rocky trail with poles, knee flexed.
        image: ITB_IMAGE,
        alt: "Runner holding the outer side of a painful knee",
    },
]

// CLINICAL REVIEW: red flags for lateral knee pain (locking, instability, haemarthrosis, septic joint, neural signs, trauma).
const redFlags = [
    'Your knee locks or catches and you cannot fully straighten it',
    'The knee gives way or buckles under you',
    'Sudden swelling soon after a twist or a pop',
    'You cannot take four steps on the leg',
    'A hot, red, swollen knee with fever or feeling unwell',
    'Numbness, tingling or weakness running down the leg or into the foot',
    'Pain after a fall, a collision or any impact to the knee',
]

const visitSteps = [
    {
        icon: ClipboardCheck,
        number: '01',
        title: 'History and running log',
        body: 'The distance or minute at which it starts, which surfaces and routes, recent mileage jumps, shoes, bike set-up if you cycle, and the race or trek you want to reach. Bring a Strava or watch screenshot of the last few weeks if you have one.',
    },
    {
        icon: Scan,
        number: '02',
        title: 'Outer knee and hip testing',
        body: 'The Noble compression test at about 30 degrees of knee bend, the Ober test, hip abductor strength, a single-leg squat and step-down. This separates ITBS from runner\'s knee, meniscus, LCL, hip bursitis and a back-referred ache.',
    },
    {
        icon: Hand,
        number: '03',
        title: 'First treatment',
        body: 'Soft tissue work to the TFL and glutes, a first set of hip exercises matched to your test results, and a clear running rule for the next two weeks. You leave knowing what to run, what to skip, and what to do at home.',
    },
    {
        icon: Target,
        number: '04',
        title: 'Plan and race or trek level',
        body: 'How many sessions to expect, how weekly distance should look, and whether your target date is realistic. If it is not, we say so early, so you can choose between a shorter race, a later one or a walk-run start.',
    },
]

const methods: {
    icon: typeof Hand
    title: string
    short: string
    body: string
    light: string
    dark: string
    link?: { href: string; label: string }
}[] = [
    {
        icon: Dumbbell,
        title: 'Hip and knee strength, progressed',
        short: 'The core of every ITBS plan.',
        body: 'Side-lying leg raises and side planks, then banded side steps and single-leg bridges, then step-downs and single-leg squats, then single-leg deadlifts. You move up only when the last level is pain-free and controlled, usually every 1 to 2 weeks.',
        light: '#513394',
        dark: '#A78BFA',
    },
    {
        icon: Timer,
        title: 'Load plan, not a rest order',
        short: 'Shorter, flatter, stopped before it bites.',
        body: 'We set a weekly distance and a stop rule, usually "finish before the pain starts or while it stays at 2 or 3 out of 10 and settles by the next morning". Hills, camber and speed work come back last.',
        light: '#B45309',
        dark: '#FBBF24',
    },
    {
        icon: Footprints,
        title: 'Cadence and running form',
        short: 'A small step-rate change that offloads the knee.',
        body: 'We watch you on the treadmill from behind and the side, count your steps per minute, and practise a 5 to 10 percent higher cadence with a metronome or watch. Crossover gait and overstriding get specific cues.',
        light: '#7C3AED',
        dark: '#C4B5FD',
    },
    {
        icon: Hand,
        title: 'Manual therapy and sports massage',
        short: 'Eases the tension so you can train.',
        body: 'Soft tissue work to the TFL, glutes and quads, not to the band itself, to calm pain and reduce tension around the hip while strength work builds. Sports massage between runs is useful in marathon weeks.',
        light: '#0369A1',
        dark: '#38BDF8',
        link: { href: '/services/sports-massage', label: 'Sports massage for runners' },
    },
    {
        icon: Zap,
        title: 'Dry needling and taping as helpers',
        short: 'Short-term pain relief, never the plan.',
        body: 'Dry needling to a tight TFL or glute by a certified physiotherapist, and taping where it helps you feel steadier on the run. Both help you tolerate the exercise; neither replaces strength and load changes.',
        light: '#BE185D',
        dark: '#F9A8D4',
    },
    {
        icon: Waves,
        title: 'Aqua treadmill to keep your fitness',
        short: 'Run-specific work with less weight on the knee.',
        body: 'When land running is flaring the knee, the supervised aqua treadmill lets you keep a running pattern and aerobic work while the knee settles, then you move back to land in steps.',
        light: '#0D9488',
        dark: '#2DD4BF',
        link: { href: '/services/aqua-therapy', label: 'Aqua therapy at R3BOOT' },
    },
]

// CLINICAL REVIEW: three-card running / foam rolling / differential section.
const clinicCards: { icon: typeof Hand; eyebrow: string; title: string; body: string[] }[] = [
    {
        icon: Search,
        eyebrow: 'Is it really ITBS?',
        title: 'How to tell',
        body: [
            'Typical ITBS: sharp or burning pain on the outer knee that starts at the same distance each run, 2 to 3 km for many people, gets worse as you go on, and eases within minutes of stopping. Downhill and stairs can set it off, and the spot just above the joint line is tender.',
            'Think something else if you have front-of-knee pain (runner\'s knee, see our knee pain page), pain on the bony point of the outer hip, a catch or lock, swelling after a twist, or pain that travels down from the back.',
        ],
    },
    {
        icon: Activity,
        eyebrow: 'Can I keep running?',
        title: 'Usually yes, with a rule',
        body: [
            'Cut weekly distance, run flatter routes, shorten your stride and stop before it bites. Replace the long run with an aqua treadmill or bike session if it keeps flaring. Stopping completely is rarely needed, but running through rising pain makes it last longer.',
            'Stop and get assessed if it hurts in the first kilometre, makes you limp afterwards, or keeps you awake. If the marathon is under three weeks away, we will tell you honestly what to expect.',
        ],
    },
    {
        icon: Hand,
        eyebrow: 'Foam rolling the IT band',
        title: 'It will not lengthen the band',
        body: [
            'The IT band is thick, tough tissue. Rolling or stretching does not meaningfully lengthen it. It may feel good for a few minutes, which is fine, but it is not what fixes the problem.',
            'Roll your glutes, quads and the muscle at the top of the hip (TFL) instead, avoid grinding on the sore outer knee, and put the minutes into hip strength. Sore tissue under the band is being compressed, not rubbed.',
        ],
    },
]

// CLINICAL REVIEW: session ranges per group.
const timeline = [
    {
        label: 'Caught early',
        range: 'Starts mid-run, settles after',
        sessions: 'Often 4 to 6 sessions',
        body: 'Within a few weeks of the pain first appearing. Mostly load changes, hip strength and a cadence tweak. Many runners settle in about 4 to 8 weeks.',
    },
    {
        label: 'Run through for months',
        range: 'Longer-standing, repeated flares',
        sessions: 'Usually 6 to 10 sessions',
        body: 'The tissue is more irritable, so the plan is slower and strength work does more of the lifting. Often needs a break from long runs and an aqua treadmill block.',
    },
    {
        label: 'Cyclists and trekkers',
        range: 'Set-up or terrain driven',
        sessions: 'Often 4 to 8 sessions',
        body: 'Includes a position check on the bike or a descent plan for treks. Reviewed every session, since progress depends on fixing the set-up.',
    },
]

const comparisonRows: ComparisonRow[] = [
    { icon: Pill, label: 'First step', standard: 'Rest, ice and a knee strap', r3boot: 'Tests that confirm it is the outer knee' },
    { icon: Stethoscope, label: 'Diagnosis', standard: '"Tight IT band"', r3boot: 'Compression under the band, hip control, running pattern' },
    { icon: Hand, label: 'Treatment', standard: 'Foam rolling and band stretches', r3boot: 'Hip strength, soft tissue to the TFL and glutes' },
    { icon: Dumbbell, label: 'Exercise', standard: 'Clamshells on a sheet', r3boot: 'Side planks, step-downs, single-leg work, progressed' },
    { icon: Footprints, label: 'Running', standard: 'Stop running for weeks', r3boot: 'A weekly distance and stop rule you can follow' },
    { icon: TrendingUp, label: 'Goal', standard: 'Settle the pain', r3boot: 'A knee that finishes the long run' },
]

// All verified to exist as blog slugs in the repo.
const relatedReads = [
    { href: '/blog/pain-on-outside-of-knee', title: "Pain on the outside of the knee" },
    { href: '/blog/runners-knee-before-mumbai-marathon', title: "Runner's knee before the Mumbai Marathon" },
    { href: '/blog/sports-massage-before-after-marathon', title: 'Sports massage before and after a marathon' },
    { href: '/blog/shivaji-park-runners-recovery-guide', title: "Shivaji Park runners' recovery guide" },
    { href: '/blog/hyrox-training-injury-prevention', title: 'HYROX training injury prevention' },
]

// Reviews that mention running or knees first, then the rest of the physio reviews.
const RUN_RE = /knee|running|run\b/i
const testimonials = [
    ...physioTestimonials.filter((t) => RUN_RE.test(t.quote)),
    ...physioTestimonials.filter((t) => !RUN_RE.test(t.quote)),
]

const CONCERNS = ['Outer knee pain when running', 'Outer knee pain when cycling', 'Pain on trek descents', 'Not sure if it is IT band', 'Marathon in the next 8 weeks']

function PhoneIcon({ className }: { className?: string }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
            />
        </svg>
    )
}

function SectionEyebrow({ children }: { children: React.ReactNode }) {
    return (
        <span className="text-[11px] font-black tracking-[0.3em] text-[#513394] dark:text-[#A78BFA] uppercase mb-4 block">
            {children}
        </span>
    )
}

export default function ItBandSyndromePhysiotherapyPage() {
    return (
        <main className="physio-page min-h-screen bg-white dark:bg-[#0A0A0A]">

            {/* ─── DESKTOP HERO ─── */}
            <section className="hidden md:flex flex-col bg-black overflow-hidden pt-20 lg:pt-24" style={{ minHeight: '88vh' }}>
                <div className="relative flex flex-1 flex-col">
                    <div className="absolute inset-y-0 right-0 w-[58%] xl:w-[54%]">
                        {/* TODO image: see HERO_IMAGE. */}
                        <Image
                            src={HERO_IMAGE}
                            alt={HERO_ALT}
                            fill
                            className="object-cover"
                            style={{ objectPosition: '100% center' }}
                            sizes="(min-width: 1280px) 54vw, 58vw"
                            priority
                        />
                    </div>
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            background:
                                'linear-gradient(to right, #000 0%, #000 47%, rgba(0,0,0,0.6) 54%, rgba(0,0,0,0.2) 64%, transparent 74%)',
                        }}
                    />
                    <div
                        className="absolute inset-x-0 bottom-0 h-[34%] pointer-events-none"
                        style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.18) 50%, transparent 100%)' }}
                    />

                    <div className="relative z-10 flex flex-1 flex-col justify-center px-12 lg:px-16 xl:px-20 max-w-[52%]">
                        <nav aria-label="Breadcrumb" className="mb-5 text-[12px] font-bold text-white/50">
                            <Link href="/services/physiotherapy" className="hover:text-white transition-colors">
                                Physiotherapy
                            </Link>
                            <span className="mx-2">/</span>
                            <span className="text-white/80">IT Band Syndrome</span>
                        </nav>
                        <p className="text-[#A78BFA] text-[11px] font-black tracking-[0.25em] uppercase mb-4">
                            Runners&nbsp;&nbsp;•&nbsp;&nbsp;Cyclists&nbsp;&nbsp;•&nbsp;&nbsp;HYROX&nbsp;&nbsp;•&nbsp;&nbsp;Trekkers
                        </p>
                        <h1 className="text-5xl lg:text-6xl xl:text-[4.25rem] font-black text-white tracking-tight leading-[1.04] mb-5">
                            Physiotherapy for <span className="text-[#A78BFA]">IT Band Syndrome</span> in Mumbai
                        </h1>
                        <p className="text-[17px] text-white/65 max-w-md leading-relaxed mb-6">
                            Outer knee pain that starts at the same point every run? Find out what it is, and whether you can still run your race.
                        </p>
                        <HeroReviewProof onDark className="mb-7" />
                        <CallbackForm source="it-band-syndrome-hero" concerns={CONCERNS} whatsappHref={WA_HREF} />
                    </div>
                </div>
            </section>

            {/* ─── MOBILE HERO ─── */}
            <section className="md:hidden pt-20 pb-0 bg-white dark:bg-[#0A0A0A]">
                <div className="container mx-auto px-5">
                    <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-xl">
                        {/* TODO image: see HERO_IMAGE (16:9 crop, outer knee centred). */}
                        <Image
                            src={HERO_IMAGE}
                            alt={HERO_ALT}
                            fill
                            className="object-cover"
                            style={{ objectPosition: '70% center' }}
                            sizes="(max-width: 768px) 100vw, 0px"
                            priority
                        />
                    </div>
                    <nav aria-label="Breadcrumb" className="mt-6 mb-3 text-[12px] font-bold text-gray-400 dark:text-white/40">
                        <Link href="/services/physiotherapy" className="hover:text-[#513394] dark:hover:text-[#A78BFA]">
                            Physiotherapy
                        </Link>
                        <span className="mx-2">/</span>
                        <span className="text-gray-600 dark:text-white/70">IT Band Syndrome</span>
                    </nav>
                    <h2 className="text-[2rem] font-black text-gray-900 dark:text-white tracking-tight leading-[1.1] mb-4">
                        Physiotherapy for <span className="text-[#513394] dark:text-[#A78BFA]">IT Band Syndrome</span> in Mumbai
                    </h2>
                    <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-7">
                        Outer knee pain that starts at the same point every run? Find out what it is, and whether you can still run your race.
                    </p>
                    {/* Form sits on a dark card so its white-on-dark fields stay readable in light mode. */}
                    <div className="rounded-2xl bg-[#120C22] [&>form]:max-w-none [&>form]:border-0 [&>div]:max-w-none">
                        <CallbackForm source="it-band-syndrome-hero-mobile" concernLabel="Type of pain" concerns={CONCERNS} whatsappHref={WA_HREF} />
                    </div>
                    <HeroReviewProof className="mt-7 mb-2" />
                </div>
            </section>

            {/* ─── WHAT IS DRIVING IT (accordion) ─── */}
            <PainPointsSection
                points={painPoints}
                eyebrow="WHAT IS DRIVING IT //"
                heading="What causes IT band syndrome in runners and cyclists"
                intro="IT band syndrome is pain on the outer knee, usually at about 20 to 30 degrees of knee bend, that builds during repeated running or cycling. Current thinking is that the tissue under the band gets compressed, not that a tight band is rubbing. It usually improves with load changes, hip strength and a cadence tweak, not with rolling the band."
            />

            {/* ─── RED FLAGS ─── */}
            <section id="red-flags" className="pt-2 sm:pt-4 pb-12 sm:pb-20 bg-[#F8F9FA] dark:bg-[#080808]">
                <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-7xl">
                    {/* Mobile: collapsed, emergency line always visible */}
                    <details className="md:hidden group rounded-2xl border border-amber-200 dark:border-amber-400/25 bg-amber-50 dark:bg-amber-400/[0.06]">
                        <summary className="flex items-start gap-3 p-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                            <AlertTriangle className="w-5 h-5 text-amber-700 dark:text-amber-300 shrink-0 mt-0.5" strokeWidth={2} />
                            <span className="min-w-0 flex-1">
                                <span className="block font-black text-gray-900 dark:text-white text-[15px] leading-snug">
                                    See a doctor first if you have warning signs
                                </span>
                                <span className="block text-[14px] text-gray-600 dark:text-white/60 leading-snug mt-1">
                                    A hot, red, swollen knee with fever needs a doctor the same day.
                                </span>
                            </span>
                            <span className="text-[12px] font-bold text-amber-700 dark:text-amber-300 shrink-0 mt-0.5 group-open:hidden">See all</span>
                            <span className="text-[12px] font-bold text-amber-700 dark:text-amber-300 shrink-0 mt-0.5 hidden group-open:inline">Hide</span>
                        </summary>
                        <ul className="px-4 pb-4 pl-12 space-y-2">
                            {redFlags.map((f) => (
                                <li key={f} className="flex gap-2.5 text-[14px] text-gray-700 dark:text-white/75 leading-relaxed">
                                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" aria-hidden />
                                    {f}
                                </li>
                            ))}
                            <li className="text-[14px] text-gray-500 dark:text-white/50 leading-relaxed pt-1">
                                We check for all of these in your first assessment and refer you when needed.
                            </li>
                        </ul>
                    </details>

                    {/* Desktop: always open */}
                    <div className="hidden md:block rounded-2xl border border-amber-200 dark:border-amber-400/25 bg-amber-50 dark:bg-amber-400/[0.06] p-5 sm:p-8">
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-400/15 flex items-center justify-center text-amber-700 dark:text-amber-300 shrink-0">
                                <AlertTriangle className="w-5 h-5" strokeWidth={2} />
                            </div>
                            <div className="min-w-0">
                                <h3 className="font-black text-gray-900 dark:text-white text-lg mb-2">See a doctor first if you have any of these</h3>
                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 mb-4">
                                    {redFlags.map((f) => (
                                        <li key={f} className="flex gap-2.5 text-sm text-gray-700 dark:text-white/75 leading-relaxed">
                                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" aria-hidden />
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                                <p className="text-sm text-gray-500 dark:text-white/50 leading-relaxed">
                                    A hot, red, swollen knee with fever, or numbness and weakness spreading down the leg, needs a doctor the same
                                    day. We check for every one of these in your first assessment and refer you to the right specialist when
                                    needed.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── FIRST VISIT ─── */}
            <section id="first-visit" className="py-12 sm:py-20 lg:py-28 bg-[#F8F9FA] dark:bg-[#0D0D0D]">
                <div className="container mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-14">
                        <SectionEyebrow>YOUR FIRST VISIT //</SectionEyebrow>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-4">
                            What happens in your <span className="text-[#513394] dark:text-[#8B5CF6]">first session</span>
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed">
                            Wear running shorts and bring your running shoes. You leave knowing if it is IT band syndrome, what to run this
                            week, and what to do at home.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-5 lg:gap-6 max-w-7xl mx-auto">
                        {visitSteps.map((step) => {
                            const Icon = step.icon
                            return (
                                <div
                                    key={step.number}
                                    className="relative flex flex-col p-4 sm:p-6 lg:p-7 rounded-2xl bg-white dark:bg-white/[0.04] border border-gray-100 dark:border-white/[0.08] group hover:border-[#513394]/30 hover:shadow-lg dark:hover:shadow-none transition-all duration-300 overflow-hidden"
                                >
                                    <div className="hidden sm:block absolute -top-4 -right-2 text-[5.5rem] lg:text-[6rem] font-black text-gray-100 dark:text-white/[0.035] leading-none select-none pointer-events-none">
                                        {step.number}
                                    </div>
                                    <div className="relative z-10 flex flex-col h-full">
                                        <div className="hidden sm:flex w-11 h-11 rounded-xl bg-[#513394]/10 dark:bg-[#8B5CF6]/20 items-center justify-center text-[#513394] dark:text-[#A78BFA] mb-5 group-hover:bg-[#513394] group-hover:text-white transition-all duration-300">
                                            <Icon className="w-5 h-5" strokeWidth={1.75} />
                                        </div>
                                        <h3 className="flex items-center gap-2.5 font-black text-gray-900 dark:text-white text-base lg:text-[17px] mb-1.5 sm:mb-3 leading-snug">
                                            <span className="sm:hidden text-[11px] font-black tabular-nums rounded-full px-2 py-1 leading-none bg-[#513394]/10 dark:bg-[#8B5CF6]/20 text-[#513394] dark:text-[#A78BFA]">
                                                {step.number}
                                            </span>
                                            {step.title}
                                        </h3>
                                        <p className="text-gray-600 dark:text-gray-400 text-[15px] sm:text-sm leading-relaxed">{step.body}</p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>

                </div>
            </section>

            {/* ─── IS IT ITBS / CAN I RUN / FOAM ROLLING (the three questions runners ask first) ─── */}
            <section id="runners-questions" className="py-12 sm:py-20 lg:py-24 bg-white dark:bg-[#0A0A0A]">
                <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-7xl">
                    <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-12">
                        <SectionEyebrow>THE QUESTIONS RUNNERS ASK FIRST //</SectionEyebrow>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-4">
                            Can I keep running with <span className="text-[#513394] dark:text-[#8B5CF6]">IT band pain?</span>
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed">
                            Often yes, at a lower level. Here is how a sports physiotherapist answers the three questions we hear most in the
                            run-up to the Tata Mumbai Marathon.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-5">
                        {clinicCards.map((c) => {
                            const Icon = c.icon
                            return (
                                <div
                                    key={c.eyebrow}
                                    className="p-5 sm:p-7 rounded-2xl bg-[#F8F9FA] dark:bg-white/[0.04] border border-gray-100 dark:border-white/[0.08]"
                                >
                                    <div className="w-11 h-11 rounded-xl bg-[#513394]/10 dark:bg-[#8B5CF6]/20 flex items-center justify-center text-[#513394] dark:text-[#A78BFA] mb-4">
                                        <Icon className="w-5 h-5" strokeWidth={1.75} />
                                    </div>
                                    <p className="text-[11px] font-black tracking-[0.2em] text-gray-400 dark:text-white/40 uppercase mb-2">{c.eyebrow}</p>
                                    <h3 className="text-xl font-black text-gray-900 dark:text-white mb-3">{c.title}</h3>
                                    <div className="space-y-3">
                                        {c.body.map((p) => (
                                            <p key={p} className="text-[15px] sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                                                {p}
                                            </p>
                                        ))}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                    <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
                        Pain at the front of the knee instead?{' '}
                        <Link href="/services/physiotherapy/knee-pain" className="font-bold text-[#513394] dark:text-[#A78BFA] hover:underline">
                            See knee pain physiotherapy →
                        </Link>
                    </p>
                </div>
            </section>

            {/* ─── METHODS ─── */}
            <section id="treatment" className="py-12 sm:py-24 lg:py-32 bg-[#F8F9FA] dark:bg-[#0D0D0D]">
                <div className="container mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-16">
                        <SectionEyebrow>TREATMENT //</SectionEyebrow>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-4 leading-tight">
                            How does physiotherapy <span className="text-[#513394] dark:text-[#8B5CF6]">treat IT band syndrome?</span>
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed">
                            Mostly by changing the load on the outer knee and building the hip muscles that control it. Hands-on work, dry
                            needling and taping help you tolerate that plan, but they are not the plan. Most people do not need a scan or an
                            injection.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 md:gap-10 lg:gap-24 items-start max-w-7xl mx-auto">
                        <div className="relative rounded-2xl sm:rounded-[2.5rem] overflow-hidden aspect-video md:aspect-[4/5] w-full shadow-xl md:shadow-2xl mb-6 md:mb-0 lg:sticky lg:top-28">
                            {/* TODO image: real R3BOOT photo of a single-leg squat or side plank with a physio coaching hip position. Interim: knee balance test photo. */}
                            <Image
                                src={HIP_CONTROL_IMAGE}
                                alt="Patient doing a single-leg balance test for knee control while an R3BOOT physiotherapist records the result"
                                fill
                                className="object-cover"
                                style={{ objectPosition: 'center 45%' }}
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/25" />
                            <div className="hidden md:block absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8">
                                <p className="text-white text-lg sm:text-xl font-black tracking-tight leading-tight mb-3">
                                    Run-specific rehab, coached in person
                                </p>
                                <div className="flex flex-col gap-2">
                                    {['Senior physio Dr. Hiral Parikh, 17 years', 'Dr. Vaishali Rauniyar: sports rehab, marathon support', 'Aqua treadmill in-house'].map((point) => (
                                        <div key={point} className="flex items-center gap-2.5">
                                            <div className="w-5 h-5 rounded-full bg-[#513394]/30 border border-[#A78BFA]/50 flex items-center justify-center shrink-0">
                                                <svg className="w-3 h-3 text-[#C4B5FD]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                            <span className="text-white font-bold text-[15px] sm:text-base">{point}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col">
                            {methods.map((m, idx) => {
                                const Icon = m.icon
                                const isLast = idx === methods.length - 1
                                return (
                                    <div
                                        key={m.title}
                                        className="flex gap-4 sm:gap-6"
                                        style={{ '--pc': m.light, '--pcd': m.dark } as React.CSSProperties}
                                    >
                                        <div className="flex flex-col items-center shrink-0 w-12 sm:w-16">
                                            <span className="hidden sm:inline-block text-[10px] font-black tracking-widest rounded-full px-2 sm:px-2.5 py-1 leading-none mb-2 sm:mb-2.5 bg-[color-mix(in_srgb,var(--pc)_10%,transparent)] dark:bg-[color-mix(in_srgb,var(--pcd)_15%,transparent)] text-[var(--pc)] dark:text-[var(--pcd)]">
                                                {String(idx + 1).padStart(2, '0')}
                                            </span>
                                            <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-full border-[1.5px] flex items-center justify-center shrink-0 border-[color-mix(in_srgb,var(--pc)_35%,transparent)] dark:border-[color-mix(in_srgb,var(--pcd)_45%,transparent)] bg-[color-mix(in_srgb,var(--pc)_8%,transparent)] dark:bg-[color-mix(in_srgb,var(--pcd)_14%,transparent)]">
                                                <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--pc)] dark:text-[var(--pcd)]" strokeWidth={1.75} />
                                            </div>
                                            {!isLast && (
                                                <div className="w-[1.5px] flex-1 min-h-[20px] my-1 [background:repeating-linear-gradient(to_bottom,rgba(0,0,0,0.15)_0px,rgba(0,0,0,0.15)_3px,transparent_3px,transparent_8px)] dark:[background:repeating-linear-gradient(to_bottom,rgba(255,255,255,0.18)_0px,rgba(255,255,255,0.18)_3px,transparent_3px,transparent_8px)]" />
                                            )}
                                        </div>
                                        <div className={`flex-1 min-w-0 ${isLast ? 'pb-0' : 'pb-3 sm:pb-6'}`}>
                                            <div className="px-4 py-3 sm:p-6 rounded-2xl bg-white dark:bg-white/[0.04] border border-gray-100 dark:border-white/[0.06]">
                                                <h3 className="text-[15px] sm:text-base font-bold text-gray-900 dark:text-white mb-0.5 sm:mb-2">{m.title}</h3>
                                                <p className="sm:hidden text-gray-600 dark:text-gray-400 text-[14px] leading-snug">{m.short}</p>
                                                <p className="hidden sm:block text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{m.body}</p>
                                                {m.link && (
                                                    <Link
                                                        href={m.link.href}
                                                        className="inline-block mt-1.5 sm:mt-2 text-[14px] sm:text-sm font-bold text-[var(--pc)] dark:text-[var(--pcd)] hover:underline"
                                                    >
                                                        {m.link.label} →
                                                    </Link>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── RECOVERY TIMELINE ─── */}
            <section id="timeline" className="py-12 sm:py-20 lg:py-24 bg-white dark:bg-[#0A0A0A]">
                <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-6xl">
                    <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-12">
                        <SectionEyebrow>RECOVERY //</SectionEyebrow>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-4">
                            How long does IT band syndrome <span className="text-[#513394] dark:text-[#8B5CF6]">take to heal?</span>
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed">
                            Many runners settle in about 4 to 8 weeks with the right plan, and longer if they keep running through the pain.
                            These are typical ranges, not a promise. Your own estimate comes after the first {PHYSIO_SESSION_MINUTES}-minute
                            assessment and is reviewed as you improve.
                        </p>
                    </div>
                    <div className="flex md:grid md:grid-cols-3 gap-3 sm:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory scrollbar-hide -mx-5 px-5 md:mx-0 md:px-0 pb-1">
                        {timeline.map((t) => (
                            <div
                                key={t.label}
                                className="w-[78%] shrink-0 snap-start md:w-auto p-5 sm:p-6 rounded-2xl bg-[#F8F9FA] dark:bg-white/[0.04] border border-gray-100 dark:border-white/[0.08]"
                            >
                                <p className="text-[11px] font-black tracking-[0.2em] text-gray-400 dark:text-white/40 uppercase mb-2">{t.range}</p>
                                <h3 className="text-xl font-black text-gray-900 dark:text-white mb-1">{t.label}</h3>
                                <p className="text-[15px] font-bold text-[#513394] dark:text-[#A78BFA] mb-3">{t.sessions}</p>
                                <p className="text-[15px] sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{t.body}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
                        Session price: {PHYSIO_PRICE_LABEL} for {PHYSIO_SESSION_MINUTES} minutes. The first session includes your assessment and first treatment.
                    </p>
                </div>
            </section>

            {/* ─── COMPARISON (desktop only: the 2-column table is too dense on a phone) ─── */}
            <div className="hidden md:block">
                <ComparisonSection
                    rows={comparisonRows}
                    headingLead="IT band care that"
                    headingAccent="gets you to the finish line."
                    intro="Rest, ice and a foam roller can quiet an outer knee for a few days. The cause is usually still there on your next long run. This is the difference in how we work."
                />
            </div>

            {/* ─── TEAM ─── */}
            <TeamSectionDemo />

            {/* ─── REVIEWS ─── */}
            <section className="py-12 md:py-20 lg:py-28 bg-white dark:bg-[#0A0A0A]">
                <div className="container mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="text-center max-w-xl mx-auto mb-8 sm:mb-14">
                        <SectionEyebrow>PATIENT STORIES //</SectionEyebrow>
                        <h2 className="text-[26px] sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight">What patients say</h2>
                    </div>
                    <TestimonialsCarousel testimonials={testimonials} />
                </div>
            </section>

            {/* ─── LOCATIONS ─── */}
            <LocationSection />
            <section className="bg-[#F8F9FA] dark:bg-[#09090E] pb-16 sm:pb-20 -mt-6">
                <div className="container mx-auto px-5 sm:px-6 lg:px-8">
                    <Link
                        href="/physiotherapy-lower-parel"
                        className="group flex items-center justify-between gap-4 p-5 sm:p-6 rounded-2xl bg-white dark:bg-white/[0.04] border border-gray-100 dark:border-white/[0.08] hover:border-[#513394]/40 transition-colors"
                    >
                        <div className="flex items-start gap-3">
                            <MapPin className="w-5 h-5 text-[#513394] dark:text-[#A78BFA] shrink-0 mt-0.5" />
                            <div>
                                <p className="font-black text-gray-900 dark:text-white">Running near Worli, BKC or Prabhadevi?</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">IT band physiotherapy is also available at R3BOOT Lodha Signet, Lower Parel.</p>
                            </div>
                        </div>
                        <span className="text-[#513394] dark:text-[#A78BFA] font-black shrink-0 transition-transform group-hover:translate-x-0.5">→</span>
                    </Link>
                </div>
            </section>

            {/* ─── FAQ ─── */}
            <FAQSection faqs={itBandSyndromeFaqs} layout="grid" />

            {/* ─── CTA ─── */}
            <section className="py-14 lg:py-20 px-4 bg-white dark:bg-[#0A0A0A]">
                <div
                    className="relative max-w-6xl mx-auto rounded-3xl overflow-hidden px-6 py-10 sm:px-12 sm:py-14 text-center"
                    style={{ background: 'linear-gradient(135deg, #5F3DAB 0%, #513394 50%, #43297C 100%)' }}
                >
                    <div className="absolute top-0 right-0 w-56 h-56 rounded-full blur-[70px] opacity-30 pointer-events-none" style={{ background: '#7c3aed' }} />
                    <div className="relative">
                        <h2 className="text-[26px] sm:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight mb-3">
                            Do not run through it. <span className="text-[#D6C8FF]">Find out what it needs.</span>
                        </h2>
                        <p className="text-white/80 text-[14px] sm:text-lg leading-relaxed mb-7 max-w-xl mx-auto">
                            Book a {PHYSIO_SESSION_MINUTES}-minute IT band assessment and first treatment. Bring running shoes and your recent
                            weekly mileage. No referral needed.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            <a
                                href={`tel:${PHONE}`}
                                className="inline-flex items-center justify-center gap-2 bg-white text-[#513394] font-black rounded-full px-8 py-3.5 text-[15px] tracking-wide hover:scale-[1.02] transition-transform"
                            >
                                <PhoneIcon className="w-4 h-4" />
                                Call to Book
                            </a>
                            <a
                                href={WA_HREF}
                                target="_blank"
                                rel="nofollow noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 border border-white/50 text-white font-bold rounded-full px-8 py-3.5 text-[15px] tracking-wide hover:bg-white/10 transition-colors"
                            >
                                WhatsApp
                            </a>
                        </div>
                        <p className="text-white/80 text-[10px] tracking-[0.2em] uppercase mt-5">Dadar East · Lower Parel</p>
                    </div>
                </div>
            </section>

            {/* ─── RELATED: one block, two clear jobs. Guides go deeper on running; conditions cover pain elsewhere. ─── */}
            <section aria-labelledby="related-heading" className="py-12 sm:py-20 bg-white dark:bg-[#0A0A0A] border-t border-gray-100 dark:border-white/[0.06]">
                <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-6xl">
                    <h2 id="related-heading" className="text-[24px] sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight mb-7 sm:mb-10">
                        Keep reading
                    </h2>
                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
                        <div>
                            <p className="text-[12px] font-black tracking-[0.2em] uppercase text-[#513394] dark:text-[#A78BFA] mb-3">
                                Running and recovery guides
                            </p>
                            <ul className="divide-y divide-gray-100 dark:divide-white/[0.08] border-y border-gray-100 dark:border-white/[0.08]">
                                {relatedReads.map((r) => (
                                    <li key={r.href}>
                                        <Link href={r.href} className="group flex items-center justify-between gap-4 py-4">
                                            <span className="text-[15px] sm:text-base font-bold text-gray-900 dark:text-white group-hover:text-[#513394] dark:group-hover:text-[#A78BFA] transition-colors">
                                                {r.title}
                                            </span>
                                            <span className="text-[#513394] dark:text-[#A78BFA] shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden>
                                                →
                                            </span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <p className="text-[12px] font-black tracking-[0.2em] uppercase text-[#513394] dark:text-[#A78BFA] mb-3">
                                Pain somewhere else?
                            </p>
                            <ul className="flex flex-wrap gap-2 lg:grid lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-gray-100 lg:dark:divide-white/[0.08] lg:border-y lg:border-gray-100 lg:dark:border-white/[0.08]">
                                {PHYSIO_CONDITIONS.filter((c) => c.href !== PAGE_PATH).map((c) => (
                                    <li key={c.href}>
                                        <Link
                                            href={c.href}
                                            className="group inline-flex lg:flex items-center justify-between gap-4 h-11 px-4 lg:h-auto lg:px-0 lg:py-4 rounded-full lg:rounded-none border border-gray-200 dark:border-white/[0.12] lg:border-0 text-[14px] lg:text-base font-bold text-gray-900 dark:text-white hover:border-[#513394] lg:hover:text-[#513394] dark:lg:hover:text-[#A78BFA] transition-colors"
                                        >
                                            <span>
                                                {c.label}
                                                <span className="hidden lg:block text-[14px] font-normal text-gray-500 dark:text-white/50 mt-0.5">{c.detail}</span>
                                            </span>
                                            <span className="hidden lg:inline text-[#513394] dark:text-[#A78BFA] transition-transform group-hover:translate-x-0.5" aria-hidden>
                                                →
                                            </span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <ConditionPageSchema
                path={PAGE_PATH}
                title={TITLE}
                description={DESCRIPTION}
                condition="IT band syndrome"
                alternateNames={['Iliotibial band syndrome', 'ITBS', 'IT band pain', 'Runner\'s outer knee pain', 'Lateral knee pain']}
                anatomy="Knee joint"
                image={HERO_IMAGE}
            />
            <FAQSchema faqs={itBandSyndromeFaqs} />
            <BreadcrumbSchema
                items={[
                    { name: 'Home', url: '/' },
                    { name: 'Services', url: '/services' },
                    { name: 'Physiotherapy', url: '/services/physiotherapy' },
                    { name: 'IT Band Syndrome', url: PAGE_PATH },
                ]}
            />
        </main>
    )
}
