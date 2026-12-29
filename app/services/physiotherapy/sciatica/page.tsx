import Image from 'next/image'
import Link from 'next/link'
import { Metadata } from 'next'
import {
    ClipboardCheck,
    Scan,
    Hand,
    Zap,
    Activity,
    Waves,
    Armchair,
    Target,
    Stethoscope,
    Dumbbell,
    TrendingUp,
    AlertTriangle,
    Pill,
    MapPin,
} from 'lucide-react'
import { FAQSection } from '@/components/faq-section'
import ConditionPageSchema from '@/components/schema/ConditionPageSchema'
import { PHYSIO_PRICE_LABEL } from '@/lib/physio/pricing'
import FAQSchema from '@/components/schema/FAQSchema'
import BreadcrumbSchema from '@/components/schema/BreadcrumbSchema'
import { TeamSectionDemo } from '@/app/services-demo/contrast-therapy/TeamSectionDemo'
import { PHYSIO_CONDITIONS } from '@/components/physio/PhysioConditionGrid'
import { CallbackForm } from '@/components/physio/CallbackForm'
import { HeroReviewProof } from '@/components/physio/HeroReviewProof'
import { physioTestimonials } from '@/lib/physio/testimonials'
import { sciaticaFaqs } from '@/lib/faqs/sciatica-physiotherapy'
import { TestimonialsCarousel } from '../TestimonialsCarousel'
import { LocationSection } from '../LocationSection'
import { PainPointsSection, type PainPoint } from '../PainPointsSection'
import { ComparisonSection, type ComparisonRow } from '../ComparisonSection'

const PAGE_PATH = '/services/physiotherapy/sciatica'
const PHONE = '+919702368612'
const WA_HREF = `https://wa.me/919702368612?text=${encodeURIComponent(
    'Hi R3BOOT, I would like to book a physiotherapy assessment for sciatica.',
)}`
// Placeholder hero: the sciatica cause-card photo. Swap for a dedicated hero when it is shot.
const HERO_IMAGE = 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1794348410/04_sciatica-pain-down-the-leg_jzbwrg.webp'
// Title: "sciatica treatment" is the biggest single physio query in Mumbai (~1,900/mo). 52 characters.
const TITLE = 'Sciatica Treatment & Physiotherapy in Mumbai | R3BOOT'
// Description: the symptom in the patient's words, what happens in session one, price, both clinics.
const DESCRIPTION =
    `Pain, burning or tingling from your back into your leg? We test the nerve, find what is irritating it and start treatment the same session. ${PHYSIO_PRICE_LABEL}.`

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

// Placeholder cause images reuse the back-pain set where the anatomy matches. Replace with sciatica-specific shots.
const painPoints: PainPoint[] = [
    {
        title: 'Disc bulge pressing on a nerve root',
        description:
            'The most common cause. A lower back disc, usually at L4-L5 or L5-S1, irritates the nerve root next to it. Often worse sitting, bending or coughing, and usually eases with the right positions and graded loading.',
        image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1794348410/03_disc-pain-worse-sitting-or-bending_fenmhh.webp',
        alt: "Person holding their lower back, with the painful spot highlighted in red",
    },
    {
        title: 'Narrowing around the nerve (stenosis)',
        description:
            'More common after 50. Age-related changes narrow the space the nerve runs through. Legs ache or tire when walking or standing and ease when you sit or lean forward. Strength and walking tolerance improve with a structured plan.',
        image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1794348413/05_morning-stiffness_u05v9s.webp',
        alt: "Person sitting on a bed in the morning holding a stiff lower back",
    },
    {
        title: 'Deep buttock muscle irritating the nerve',
        description:
            'Sometimes called piriformis syndrome. Pain sits deep in one buttock and travels down the leg, worse with long sitting or driving. Back tests are often normal. Hip strength work and hands-on treatment of the buttock muscles help.',
        image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1794348410/04_sciatica-pain-down-the-leg_jzbwrg.webp',
        alt: "Person holding the back of the thigh, where sciatica pain often travels",
    },
    {
        title: 'Vertebra slip (spondylolisthesis)',
        description:
            'One vertebra shifts slightly forward on the one below. In young cricketers and dancers it can follow a stress fracture. Pain is often worse arching back. Core and hip control work is the base of treatment.',
        image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1794348409/02_back-caught-when-bending_erhkya.webp',
        alt: "Woman bending forward and holding her lower back in pain",
    },
    {
        title: 'Sitting load and desk work',
        description:
            'Not a separate cause, but the most common thing keeping sciatica going. Eight hours seated plus a long commute keeps pressure on an irritated disc and nerve. Small changes to sitting time and position often decide how fast you recover.',
        image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1794348409/01_ache-after-desk-work_ectai2.webp',
        alt: "Person at a desk pressing both hands into an aching lower back",
    },
    {
        title: 'Pain that looks like sciatica but is not',
        description:
            'A tight or strained hamstring, a hip joint problem or the sacroiliac joint can all send pain down the back of the leg. Treating the wrong one wastes weeks, so the assessment checks the nerve first.',
        image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1794348414/06_knot-between-the-shoulder-blades_stefk1.webp',
        alt: "Person reaching for a sore knot between the shoulder blades",
    },
]

const redFlags = [
    'Loss of bladder or bowel control, or new numbness around the groin, genitals or inner thighs',
    'Leg or foot weakness that is getting worse, or a foot that slaps or drags when you walk',
    'Sciatica in both legs at the same time',
    'Leg pain after a fall, accident or major impact',
    'Fever, unexplained weight loss or a history of cancer alongside the pain',
]

const visitSteps = [
    {
        icon: ClipboardCheck,
        number: '01',
        title: 'Where it travels and when',
        body: 'Exactly where the pain, tingling or numbness goes, what sets it off, how sitting, walking and sleep affect it, and how long it has been there. Bring any MRI or X-ray reports.',
    },
    {
        icon: Scan,
        number: '02',
        title: 'Nerve and back testing',
        body: 'Reflexes, muscle strength, skin sensation and nerve tension tests, plus back and hip movement. This tells a true nerve problem apart from hamstring, hip or joint pain, and screens for anything that needs a doctor.',
    },
    {
        icon: Hand,
        number: '03',
        title: 'First treatment',
        body: 'Positions and movements that take pressure off the nerve, gentle nerve glides and hands-on work, chosen from what we found. Most people leave knowing at least one thing that eases the leg pain.',
    },
    {
        icon: Target,
        number: '04',
        title: 'Plan and what to watch',
        body: 'How to sit, sleep and commute for now, what to do at home, which changes mean you are improving, and which signs mean you should call us or see a doctor sooner.',
    },
]

const methods = [
    {
        icon: Activity,
        title: 'Directional exercises',
        short: 'Movements that pull the pain back up the leg.',
        body: 'Repeated movements in the direction that eases your symptoms. When leg pain moves back towards the spine, that is usually a good sign, and we build the plan around it.',
        light: '#513394',
        dark: '#A78BFA',
    },
    {
        icon: Waves,
        title: 'Nerve mobilisation',
        short: 'Gentle glides so the nerve moves freely again.',
        body: 'Gentle, controlled movements that help an irritated sciatic nerve slide through its path again, dosed so they never flare it up.',
        light: '#0369A1',
        dark: '#38BDF8',
    },
    {
        icon: Hand,
        title: 'Manual therapy',
        short: 'Hands-on work for the back, hip and buttock.',
        body: 'Mobilisation of stiff spinal segments and soft tissue work for the buttock and hip muscles, used to reduce pain enough to move and load.',
        light: '#B45309',
        dark: '#FBBF24',
    },
    {
        icon: Zap,
        title: 'Dry needling, when it fits',
        short: 'For tight buttock and back muscles adding to the pain.',
        body: 'Used by a certified physiotherapist when tight buttock or back muscles are part of the problem. Never on its own, and not for every patient.',
        light: '#BE185D',
        dark: '#F9A8D4',
    },
    {
        icon: TrendingUp,
        title: 'Progressive strength',
        short: 'Back, core and hip strength built step by step.',
        body: 'Once the nerve settles, back, core and hip strength are rebuilt so you can sit, bend, lift and train again without the leg pain returning.',
        light: '#7C3AED',
        dark: '#C4B5FD',
    },
    {
        icon: Armchair,
        title: 'Sitting, commute and sleep plan',
        short: 'Small daily changes that stop re-irritating the nerve.',
        body: 'How long to sit, how to break it up, positions for the train or car, and sleeping positions that ease night pain. Often the difference between slow and fast recovery.',
        light: '#0D9488',
        dark: '#2DD4BF',
    },
]

const timeline = [
    {
        label: 'Recent sciatica',
        range: 'Under 6 weeks',
        sessions: 'Often 4 to 8 sessions',
        body: 'Most new sciatica improves over 6 to 12 weeks. Treatment aims to ease the leg pain faster and keep you working and moving while it settles.',
    },
    {
        label: 'Long-standing sciatica',
        range: '3 months or more',
        sessions: 'Usually 8 to 12 sessions',
        body: 'Pain that keeps coming back or never fully settled. More focus on loading, strength and the daily habits that keep re-irritating the nerve.',
    },
    {
        label: 'Weakness or numbness',
        range: 'Nerve signs present',
        sessions: 'Reviewed every session',
        body: 'Strength and sensation are rechecked each visit. If they worsen, or progress stalls, we refer you to a spine specialist without delay.',
    },
]

const comparisonRows: ComparisonRow[] = [
    { icon: Pill, label: 'First step', standard: 'Painkillers and bed rest', r3boot: 'Nerve testing to find the source' },
    { icon: Stethoscope, label: 'Diagnosis', standard: '"Sciatica" as the whole answer', r3boot: 'Disc, narrowing, buttock or not the nerve at all' },
    { icon: Hand, label: 'Treatment', standard: 'Heat, TENS and traction', r3boot: 'Directional exercises, nerve glides, manual therapy' },
    { icon: Dumbbell, label: 'Activity', standard: 'Stay in bed until it passes', r3boot: 'Stay active within safe limits' },
    { icon: Armchair, label: 'Daily life', standard: 'Not addressed', r3boot: 'Sitting, commute and sleep changes' },
    { icon: TrendingUp, label: 'Goal', standard: 'Get through this episode', r3boot: 'Strength so it does not come back' },
]

const relatedReads = [
    { href: '/blog/sciatica-mumbai-commute-sitting', tag: "Sciatica", title: "Sciatica and the Mumbai commute: sitting without the flare" },
    { href: '/blog/sciatica-physiotherapy-nerve-vs-hamstring', tag: 'Self-check', title: 'Sciatica or a tight hamstring? How to tell' },
    { href: '/blog/slipped-disc-solutions-symptoms-diagnosis-care', tag: 'Disc', title: 'Slipped disc: symptoms, diagnosis and care' },
    { href: '/blog/back-pain-from-sitting-all-day', tag: 'Desk work', title: 'Back pain from sitting all day' },
    { href: '/blog/tight-hamstrings-lower-back-pain-mumbai', tag: 'Hamstrings', title: 'Tight hamstrings and lower back pain' },
]

// Sciatica / leg-pain reviews first, then the rest of the physio reviews.
const testimonials = [
    ...physioTestimonials.filter((t) => /sciatica|leg|back/i.test(t.quote)),
    ...physioTestimonials.filter((t) => !/sciatica|leg|back/i.test(t.quote)),
]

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

export default function SciaticaPhysiotherapyPage() {
    return (
        <main className="physio-page min-h-screen bg-white dark:bg-[#0A0A0A]">

            {/* ─── DESKTOP HERO ─── */}
            <section className="hidden md:flex flex-col bg-black overflow-hidden pt-20 lg:pt-24" style={{ minHeight: '88vh' }}>
                <div className="relative flex flex-1 flex-col">
                    {/* Portrait photo sits on the right; text stays on solid black at left. */}
                    <div className="absolute inset-y-0 right-0 w-[58%] xl:w-[54%]">
                        <Image
                            src={HERO_IMAGE}
                            alt="Person holding the back of the thigh, where sciatica pain often travels"
                            fill
                            className="object-cover"
                            style={{ objectPosition: 'center 50%' }}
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
                            <span className="text-white/80">Sciatica</span>
                        </nav>
                        <p className="text-[#A78BFA] text-[11px] font-black tracking-[0.25em] uppercase mb-4">
                            Leg pain&nbsp;&nbsp;•&nbsp;&nbsp;Tingling&nbsp;&nbsp;•&nbsp;&nbsp;Numbness&nbsp;&nbsp;•&nbsp;&nbsp;Disc
                        </p>
                        <h1 className="text-5xl lg:text-6xl xl:text-[4.25rem] font-black text-white tracking-tight leading-[1.04] mb-5">
                            <span className="text-[#A78BFA]">Sciatica</span> Treatment in Mumbai
                        </h1>
                        <p className="text-[17px] text-white/65 max-w-md leading-relaxed mb-6">
                            Pain, burning or tingling running from your back or buttock down your leg?
                        </p>
                        <HeroReviewProof onDark className="mb-7" />
                        <CallbackForm
                            source="sciatica-hero"
                            concerns={['Pain down one leg', 'Tingling or numbness in the leg', 'Disc bulge on MRI', 'Buttock pain when sitting', 'After spine surgery']}
                            whatsappHref={WA_HREF}
                        />
                    </div>
                </div>
            </section>

            {/* ─── MOBILE HERO ─── */}
            <section className="md:hidden pt-20 pb-0 bg-white dark:bg-[#0A0A0A]">
                <div className="container mx-auto px-5">
                    <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-xl">
                        <Image
                            src={HERO_IMAGE}
                            alt="Person holding the back of the thigh, where sciatica pain often travels"
                            fill
                            className="object-cover"
                            style={{ objectPosition: 'center 50%' }}
                            sizes="(max-width: 768px) 100vw, 0px"
                            priority
                        />
                    </div>
                    <nav aria-label="Breadcrumb" className="mt-6 mb-3 text-[12px] font-bold text-gray-400 dark:text-white/40">
                        <Link href="/services/physiotherapy" className="hover:text-[#513394] dark:hover:text-[#A78BFA]">
                            Physiotherapy
                        </Link>
                        <span className="mx-2">/</span>
                        <span className="text-gray-600 dark:text-white/70">Sciatica</span>
                    </nav>
                    <h2 className="text-[2rem] font-black text-gray-900 dark:text-white tracking-tight leading-[1.1] mb-4">
                        <span className="text-[#513394] dark:text-[#A78BFA]">Sciatica</span> Treatment in Mumbai
                    </h2>
                    <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-7">
                        Pain, burning or tingling running from your back or buttock down your leg?
                    </p>
                    {/* Form sits on a dark card so its white-on-dark fields stay readable in light mode. */}
                    <div className="rounded-2xl bg-[#120C22] [&>form]:max-w-none [&>form]:border-0 [&>div]:max-w-none">
                        <CallbackForm
                            source="sciatica-hero-mobile"
                            concernLabel="What are you feeling?"
                            concerns={['Pain down one leg', 'Tingling or numbness in the leg', 'Disc bulge on MRI', 'Buttock pain when sitting', 'After spine surgery']}
                            whatsappHref={WA_HREF}
                        />
                    </div>
                    <HeroReviewProof className="mt-7 mb-2" />
                </div>
            </section>

            {/* ─── WHAT IS DRIVING IT (accordion) ─── */}
            <PainPointsSection
                points={painPoints}
                eyebrow="WHAT IS DRIVING IT //"
                heading="What causes sciatica"
                intro="Sciatica is a symptom, not a diagnosis. It means the sciatic nerve or one of its roots is irritated, and the reason decides the plan. Most cases settle without surgery, but only once the cause is treated, so every first session starts with nerve testing."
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
                                    Loss of bladder or bowel control, or numbness around the groin, needs emergency care the same day.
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
                                We screen for all of these in your first assessment and refer you when needed.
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
                                    Loss of bladder or bowel control, or numbness around the groin, needs emergency care the same day. We screen for every one of these in your
                                    first assessment and refer you to the right specialist when needed.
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
                            You leave knowing what is irritating the nerve, what eases it, and roughly how long it should take.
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

            {/* ─── METHODS ─── */}
            <section id="treatment" className="py-12 sm:py-24 lg:py-32 bg-white dark:bg-[#0A0A0A]">
                <div className="container mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-16">
                        <SectionEyebrow>TREATMENT //</SectionEyebrow>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-4 leading-tight">
                            How does physiotherapy <span className="text-[#513394] dark:text-[#8B5CF6]">treat sciatica?</span>
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed">
                            By first finding positions that calm the nerve, then rebuilding strength and changing how you sit and move. The
                            methods are chosen from your assessment, so not every patient gets every one.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 md:gap-10 lg:gap-24 items-start max-w-7xl mx-auto">
                        <div className="relative rounded-2xl sm:rounded-[2.5rem] overflow-hidden aspect-video md:aspect-[4/5] w-full shadow-xl md:shadow-2xl mb-6 md:mb-0 lg:sticky lg:top-28">
                            <Image
                                src="https://res.cloudinary.com/dj7bot2uc/image/upload/v1785857717/Physio_Studio_V1_zw15cj.png"
                                alt="R3BOOT physiotherapist using an elbow to release a client's back muscles in Mumbai"
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/25" />
                            <div className="hidden md:block absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8">
                                <p className="text-white text-lg sm:text-xl font-black tracking-tight leading-tight mb-3">
                                    Nerve-first sciatica care at R3BOOT
                                </p>
                                <div className="flex flex-col gap-2">
                                    {['Senior physio Dr. Hiral Parikh, 17 years', 'Dry needling and aquatic rehab in-house'].map((point) => (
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
                                            <div className="px-4 py-3 sm:p-6 rounded-2xl bg-[#F8F9FA] dark:bg-white/[0.04] border border-gray-100 dark:border-white/[0.06]">
                                                <h3 className="text-[15px] sm:text-base font-bold text-gray-900 dark:text-white mb-0.5 sm:mb-2">{m.title}</h3>
                                                <p className="sm:hidden text-gray-600 dark:text-gray-400 text-[14px] leading-snug">{m.short}</p>
                                                <p className="hidden sm:block text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{m.body}</p>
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
            <section id="timeline" className="py-12 sm:py-20 lg:py-24 bg-[#F8F9FA] dark:bg-[#0D0D0D]">
                <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-6xl">
                    <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-12">
                        <SectionEyebrow>RECOVERY //</SectionEyebrow>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-4">
                            How many sessions <span className="text-[#513394] dark:text-[#8B5CF6]">will I need?</span>
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed">
                            Typical ranges, not a promise. Your own estimate comes after the first assessment, and we review it as you improve.
                        </p>
                    </div>
                    <div className="flex md:grid md:grid-cols-3 gap-3 sm:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory scrollbar-hide -mx-5 px-5 md:mx-0 md:px-0 pb-1">
                        {timeline.map((t) => (
                            <div
                                key={t.label}
                                className="w-[78%] shrink-0 snap-start md:w-auto p-5 sm:p-6 rounded-2xl bg-white dark:bg-white/[0.04] border border-gray-100 dark:border-white/[0.08]"
                            >
                                <p className="text-[11px] font-black tracking-[0.2em] text-gray-400 dark:text-white/40 uppercase mb-2">{t.range}</p>
                                <h3 className="text-xl font-black text-gray-900 dark:text-white mb-1">{t.label}</h3>
                                <p className="text-[15px] font-bold text-[#513394] dark:text-[#A78BFA] mb-3">{t.sessions}</p>
                                <p className="text-[15px] sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{t.body}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
                        Pain mainly in the back, not the leg?{' '}
                        <Link href="/services/physiotherapy/back-pain" className="font-bold text-[#513394] dark:text-[#A78BFA] hover:underline">
                            See back pain physiotherapy →
                        </Link>
                    </p>
                </div>
            </section>

            {/* ─── COMPARISON (desktop only: the 2-column table is too dense on a phone) ─── */}
            <div className="hidden md:block">
                <ComparisonSection
                    rows={comparisonRows}
                    headingLead="Sciatica care that"
                    headingAccent="treats the nerve, not just the pain."
                    intro="Bed rest and painkillers can dull the pain. They do not take pressure off the nerve or stop it coming back. This is how we work instead."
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
                                <p className="font-black text-gray-900 dark:text-white">Closer to Lower Parel, Worli or Prabhadevi?</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Sciatica physiotherapy is also available at R3BOOT Lodha Signet.</p>
                            </div>
                        </div>
                        <span className="text-[#513394] dark:text-[#A78BFA] font-black shrink-0 transition-transform group-hover:translate-x-0.5">→</span>
                    </Link>
                </div>
            </section>

            {/* ─── FAQ ─── */}
            <FAQSection faqs={sciaticaFaqs} layout="grid" />

            {/* ─── CTA ─── */}
            <section className="py-14 lg:py-20 px-4 bg-white dark:bg-[#0A0A0A]">
                <div
                    className="relative max-w-6xl mx-auto rounded-3xl overflow-hidden px-6 py-10 sm:px-12 sm:py-14 text-center"
                    style={{ background: 'linear-gradient(135deg, #5F3DAB 0%, #513394 50%, #43297C 100%)' }}
                >
                    <div className="absolute top-0 right-0 w-56 h-56 rounded-full blur-[70px] opacity-30 pointer-events-none" style={{ background: '#7c3aed' }} />
                    <div className="relative">
                        <h2 className="text-[26px] sm:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight mb-3">
                            Find out what is <span className="text-[#D6C8FF]">irritating the nerve.</span>
                        </h2>
                        <p className="text-white/80 text-[14px] sm:text-lg leading-relaxed mb-7 max-w-xl mx-auto">
                            Book a 45-minute assessment and first treatment. Bring any scans you have. No referral needed.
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

            {/* ─── RELATED: one block, two clear jobs. Guides go deeper on back pain; conditions cover pain elsewhere. ─── */}
            <section aria-labelledby="related-heading" className="py-12 sm:py-20 bg-white dark:bg-[#0A0A0A] border-t border-gray-100 dark:border-white/[0.06]">
                <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-6xl">
                    <h2 id="related-heading" className="text-[24px] sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight mb-7 sm:mb-10">
                        Keep reading
                    </h2>
                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
                        <div>
                            <p className="text-[12px] font-black tracking-[0.2em] uppercase text-[#513394] dark:text-[#A78BFA] mb-3">
                                Sciatica guides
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
                condition="Sciatica"
                alternateNames={['Sciatic nerve pain', 'Lumbar radiculopathy', 'Pinched nerve in the lower back', 'Leg pain from the back']}
                anatomy="Sciatic nerve"
                image={HERO_IMAGE}
            />
            <FAQSchema faqs={sciaticaFaqs} />
            <BreadcrumbSchema
                items={[
                    { name: 'Home', url: '/' },
                    { name: 'Physiotherapy', url: '/services/physiotherapy' },
                    { name: 'Sciatica', url: PAGE_PATH },
                ]}
            />
        </main>
    )
}
