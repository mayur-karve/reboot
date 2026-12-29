import Image from 'next/image'
import Link from 'next/link'
import { Metadata } from 'next'
import {
    ClipboardCheck,
    Scan,
    Hand,
    Zap,
    Activity,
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
import { tennisElbowFaqs } from '@/lib/faqs/tennis-elbow-physiotherapy'
import { TestimonialsCarousel } from '../TestimonialsCarousel'
import { LocationSection } from '../LocationSection'
import { PainPointsSection, type PainPoint } from '../PainPointsSection'
import { ComparisonSection, type ComparisonRow } from '../ComparisonSection'

const PAGE_PATH = '/services/physiotherapy/tennis-elbow'
const PHONE = '+919702368612'
const WA_HREF = `https://wa.me/919702368612?text=${encodeURIComponent(
    'Hi R3BOOT, I would like to book a physiotherapy assessment for tennis elbow.',
)}`
// Placeholder hero: generic R3BOOT physio studio photo. Swap for a dedicated elbow hero when it is shot.
const HERO_IMAGE = 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1785857717/Physio_Studio_V1_zw15cj.png'
// Title: "tennis elbow treatment" (~480/mo in Mumbai) leads, "physiotherapy" (~170/mo) second. 57 characters.
const TITLE = 'Tennis Elbow Treatment & Physiotherapy in Mumbai | R3BOOT'
// Description: the symptom in the patient's words, what happens in session one, price.
const DESCRIPTION =
    `Pain on the outside of your elbow when you grip, type or lift a cup? We test the tendon, neck and grip and start treatment the same session. ${PHYSIO_PRICE_LABEL}.`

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

// Placeholder cause images: all use the generic physio studio photo. Replace with elbow-specific shots.
const painPoints: PainPoint[] = [
    {
        title: 'Tendon overload from gripping and racket sports',
        description:
            'The classic cause. The tendon that lifts the wrist attaches to the outside of the elbow, and repeated gripping or backhands overload it faster than it can adapt. Common in badminton, pickleball and tennis players, and in anyone who suddenly does more gripping than usual.',
        image: HERO_IMAGE,
        alt: "R3BOOT physiotherapist using an elbow to release a client's back muscles in Mumbai",
    },
    {
        title: 'Mouse and keyboard load at the desk',
        description:
            'Hours of mouse work keep the wrist lifted and the forearm muscles switched on with little rest. Over weeks this can be enough to irritate the tendon, especially with a high desk or a mouse set far from the body. Workstation changes often matter as much as the exercises.',
        image: HERO_IMAGE,
        alt: "R3BOOT physiotherapist using an elbow to release a client's back muscles in Mumbai",
    },
    {
        title: 'Gym pulling and grip work',
        description:
            'Rows, pull-ups, deadlifts and heavy carries all ask a lot of the forearm. A jump in volume, a new grip or thick handles can tip the tendon over. Most lifters can keep training with changed grips and loads while the tendon is rebuilt.',
        image: HERO_IMAGE,
        alt: "R3BOOT physiotherapist using an elbow to release a client's back muscles in Mumbai",
    },
    {
        title: 'Golfer\'s elbow on the inside',
        description:
            'The same overload problem in the tendons on the inside of the elbow, which bend the wrist and grip. Seen in cricketers, golfers, climbers and lifters. It is treated with a similar loading approach aimed at a different muscle group.',
        image: HERO_IMAGE,
        alt: "R3BOOT physiotherapist using an elbow to release a client's back muscles in Mumbai",
    },
    {
        title: 'Nerve irritation from the neck or forearm',
        description:
            'An irritated nerve root in the neck, or the radial nerve where it passes through the forearm (radial tunnel), can cause pain that feels like tennis elbow. Clues include tingling, aching that spreads, or pain that changes with neck movement. The assessment checks the neck and nerve before treating the tendon.',
        image: HERO_IMAGE,
        alt: "R3BOOT physiotherapist using an elbow to release a client's back muscles in Mumbai",
    },
    {
        title: 'Elbow pain that is not tendon pain',
        description:
            'A joint or ligament injury after a fall, an elbow that clicks or locks, or arthritis in the joint can all hurt in the same area. These need a different plan, and sometimes a doctor and a scan first, so we rule them out early.',
        image: HERO_IMAGE,
        alt: "R3BOOT physiotherapist using an elbow to release a client's back muscles in Mumbai",
    },
]

const redFlags = [
    'Elbow pain after a fall or impact, with swelling, bruising or a visible change in shape',
    'A hot, red, swollen elbow, especially with fever or feeling unwell',
    'Numbness or tingling into the hand with weakness in the hand or fingers',
    'An elbow that locks, catches or will not fully straighten',
    'Constant pain at night that does not ease with rest or changing position',
]

const visitSteps = [
    {
        icon: ClipboardCheck,
        number: '01',
        title: 'Where it hurts and what sets it off',
        body: 'Outside or inside of the elbow, which tasks trigger it (gripping, typing, lifting, your sport), your training and work load, and how long it has been there. Bring any scan reports.',
    },
    {
        icon: Scan,
        number: '02',
        title: 'Tendon, neck and nerve testing',
        body: 'Grip strength, resisted wrist and finger tests, elbow joint and ligament checks, plus a neck and nerve screen. This tells tendon pain apart from nerve, joint or ligament problems, and screens for anything that needs a doctor.',
    },
    {
        icon: Hand,
        number: '03',
        title: 'First treatment',
        body: 'Hands-on work for the forearm and elbow, a first tendon exercise dosed to your pain, and a check of whether a strap or taping eases your grip pain.',
    },
    {
        icon: Target,
        number: '04',
        title: 'Load plan and what to watch',
        body: 'What to change at the desk, in the gym or in your sport for now, what to do at home, which signs mean you are improving, and which mean you should call us or see a doctor sooner.',
    },
]

const methods = [
    {
        icon: Hand,
        title: 'Manual therapy',
        short: 'Hands-on work for the forearm, elbow and neck.',
        body: 'Soft tissue work for the forearm muscles and joint mobilisation of the elbow and, where it is involved, the neck. Used to reduce pain enough to load the tendon, not as the main treatment.',
        light: '#B45309',
        dark: '#FBBF24',
    },
    {
        icon: Zap,
        title: 'Dry needling, when it fits',
        short: 'For tight, sore forearm muscles adding to the pain.',
        body: 'Used by a certified physiotherapist when tight forearm muscles are part of the problem. Never on its own, and not for every patient.',
        light: '#BE185D',
        dark: '#F9A8D4',
    },
    {
        icon: TrendingUp,
        title: 'Progressive tendon loading',
        short: 'From holds to heavy, slow strength work.',
        body: 'Starts with isometric holds that a sore tendon tolerates, then moves to slow lowering and heavy slow resistance as it settles. This step-by-step loading is the core of tendon rehab.',
        light: '#7C3AED',
        dark: '#C4B5FD',
    },
    {
        icon: Dumbbell,
        title: 'Grip, shoulder and upper-back strength',
        short: 'So the elbow is not doing all the work.',
        body: 'Grip and forearm strength alongside shoulder and upper-back work, so force is shared along the arm when you lift, swing or play.',
        light: '#513394',
        dark: '#A78BFA',
    },
    {
        icon: Armchair,
        title: 'Load, technique and workstation advice',
        short: 'Desk, gym and racket changes that stop the flare-ups.',
        body: 'Mouse and desk set-up, grip and exercise swaps in the gym, and technique or volume changes for racket sports and cricket. Often the difference between slow and fast recovery.',
        light: '#0D9488',
        dark: '#2DD4BF',
    },
    {
        icon: Activity,
        title: 'Taping and strap advice',
        short: 'Short-term pain relief while the tendon rebuilds.',
        body: 'Whether a counterforce strap or taping helps you, where to place it, and when to stop using it. A short-term aid alongside loading, not a fix on its own.',
        light: '#0369A1',
        dark: '#38BDF8',
    },
]

const timeline = [
    {
        label: 'Recent tennis elbow',
        range: 'Under 6 weeks',
        sessions: 'Often 4 to 8 sessions',
        body: 'With the right loading, tennis elbow often improves over 6 to 12 weeks. Treatment aims to ease the pain and keep you working, training and playing while the tendon adapts.',
    },
    {
        label: 'Long-standing tennis elbow',
        range: '3 months or more',
        sessions: 'Usually 8 to 12 sessions',
        body: 'Pain that keeps flaring or never fully settled can take several months. More focus on heavy, slow loading, grip strength and the desk, gym or sport habits that keep overloading the tendon.',
    },
    {
        label: 'Nerve signs or not improving',
        range: 'Tingling, weakness or stalled',
        sessions: 'Reviewed every session',
        body: 'Grip strength and nerve signs are rechecked each visit. If they worsen, or progress stalls, we refer you to an orthopaedic or sports medicine doctor without delay.',
    },
]

const comparisonRows: ComparisonRow[] = [
    { icon: Pill, label: 'First step', standard: 'Painkillers, gel and rest', r3boot: 'Tendon, neck and grip testing' },
    { icon: Stethoscope, label: 'Diagnosis', standard: '"Tennis elbow" as the whole answer', r3boot: 'Tendon, nerve, joint or ligament' },
    { icon: Hand, label: 'Treatment', standard: 'Strap, rest and wait', r3boot: 'Progressive tendon loading with manual therapy' },
    { icon: Dumbbell, label: 'Activity', standard: 'Stop the gym or sport', r3boot: 'Keep training with changed load' },
    { icon: Armchair, label: 'Daily life', standard: 'Not addressed', r3boot: 'Desk, mouse and grip changes' },
    { icon: TrendingUp, label: 'Goal', standard: 'Get through this flare-up', r3boot: 'A stronger tendon so it does not come back' },
]

// Only real blogs (checked against the live sitemap). Pickleball elbow is the one direct match;
// the other three are the closest real topics until dedicated tennis elbow guides exist.
const relatedReads = [
    { href: '/blog/tennis-elbow-gym-lifting', tag: "Gym", title: "Tennis elbow from gym lifting" },
    { href: '/blog/pickleball-elbow-treatment', tag: 'Racket sports', title: 'Pickleball elbow: causes and treatment' },
    { href: '/blog/physiotherapist-guide-shoulder-joint-pain-relief', tag: 'Shoulder', title: 'A physiotherapist\'s guide to shoulder joint pain relief' },
    { href: '/blog/pilates-for-desk-posture-office-workers-mumbai', tag: 'Desk work', title: 'Pilates for desk posture and office workers' },
    { href: '/blog/frozen-shoulder-stages-dry-needling', tag: 'Dry needling', title: 'Frozen shoulder stages and dry needling' },
]

// Elbow / arm / grip reviews first, then the rest of the physio reviews.
const testimonials = [
    ...physioTestimonials.filter((t) => /elbow|arm|grip/i.test(t.quote)),
    ...physioTestimonials.filter((t) => !/elbow|arm|grip/i.test(t.quote)),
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

export default function TennisElbowPhysiotherapyPage() {
    return (
        <main className="physio-page min-h-screen bg-white dark:bg-[#0A0A0A]">

            {/* ─── DESKTOP HERO ─── */}
            <section className="hidden md:flex flex-col bg-black overflow-hidden pt-20 lg:pt-24" style={{ minHeight: '88vh' }}>
                <div className="relative flex flex-1 flex-col">
                    {/* Portrait photo sits on the right; text stays on solid black at left. */}
                    <div className="absolute inset-y-0 right-0 w-[58%] xl:w-[54%]">
                        <Image
                            src={HERO_IMAGE}
                            alt="R3BOOT physiotherapist using an elbow to release a client's back muscles in Mumbai"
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
                            <span className="text-white/80">Tennis Elbow</span>
                        </nav>
                        <p className="text-[#A78BFA] text-[11px] font-black tracking-[0.25em] uppercase mb-4">
                            Grip pain&nbsp;&nbsp;•&nbsp;&nbsp;Desk work&nbsp;&nbsp;•&nbsp;&nbsp;Gym&nbsp;&nbsp;•&nbsp;&nbsp;Racket sports
                        </p>
                        <h1 className="text-5xl lg:text-6xl xl:text-[4.25rem] font-black text-white tracking-tight leading-[1.04] mb-5">
                            <span className="text-[#A78BFA]">Tennis Elbow</span> Treatment in Mumbai
                        </h1>
                        <p className="text-[17px] text-white/65 max-w-md leading-relaxed mb-6">
                            Pain on the outside of your elbow when you grip, type or lift a cup?
                        </p>
                        <HeroReviewProof onDark className="mb-7" />
                        <CallbackForm
                            source="tennis-elbow-hero"
                            concerns={['Pain on the outside of the elbow', 'Pain on the inside of the elbow', 'Pain when gripping or lifting', 'Elbow pain from gym or sport', 'Tingling into the hand']}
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
                            alt="R3BOOT physiotherapist using an elbow to release a client's back muscles in Mumbai"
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
                        <span className="text-gray-600 dark:text-white/70">Tennis Elbow</span>
                    </nav>
                    <h2 className="text-[2rem] font-black text-gray-900 dark:text-white tracking-tight leading-[1.1] mb-4">
                        <span className="text-[#513394] dark:text-[#A78BFA]">Tennis Elbow</span> Treatment in Mumbai
                    </h2>
                    <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-7">
                        Pain on the outside of your elbow when you grip, type or lift a cup?
                    </p>
                    {/* Form sits on a dark card so its white-on-dark fields stay readable in light mode. */}
                    <div className="rounded-2xl bg-[#120C22] [&>form]:max-w-none [&>form]:border-0 [&>div]:max-w-none">
                        <CallbackForm
                            source="tennis-elbow-hero-mobile"
                            concernLabel="What are you feeling?"
                            concerns={['Pain on the outside of the elbow', 'Pain on the inside of the elbow', 'Pain when gripping or lifting', 'Elbow pain from gym or sport', 'Tingling into the hand']}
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
                heading="What causes tennis elbow"
                intro="Tennis elbow is an overload problem of the tendon on the outside of the elbow, and most people who get it never play tennis. Desk work, gym training and racket sports can all cause it, and some pain that feels like it comes from the neck, a nerve or the joint. Every first session checks which one it is before treatment starts."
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
                            You leave knowing what is causing the elbow pain, what eases it, and roughly how long it should take.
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
                            How does physiotherapy <span className="text-[#513394] dark:text-[#8B5CF6]">treat tennis elbow?</span>
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed">
                            By calming the pain enough to load the tendon, then building tendon and grip strength step by step and changing the load that set it off. The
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
                                    Load-based tennis elbow care at R3BOOT
                                </p>
                                <div className="flex flex-col gap-2">
                                    {['Senior physio Dr. Hiral Parikh, 17 years', 'Certified dry needling in-house'].map((point) => (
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
                        Pain mainly in the shoulder?{' '}
                        <Link href="/services/physiotherapy/shoulder-pain" className="font-bold text-[#513394] dark:text-[#A78BFA] hover:underline">
                            See shoulder pain physiotherapy →
                        </Link>
                    </p>
                </div>
            </section>

            {/* ─── COMPARISON (desktop only: the 2-column table is too dense on a phone) ─── */}
            <div className="hidden md:block">
                <ComparisonSection
                    rows={comparisonRows}
                    headingLead="Tennis elbow care that"
                    headingAccent="builds the tendon, not just rests it."
                    intro="Rest, gels and a strap can dull the pain. They do not make the tendon stronger or stop it coming back. This is how we work instead."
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
                                <p className="text-sm text-gray-500 dark:text-gray-400">Tennis elbow physiotherapy is also available at R3BOOT Lodha Signet.</p>
                            </div>
                        </div>
                        <span className="text-[#513394] dark:text-[#A78BFA] font-black shrink-0 transition-transform group-hover:translate-x-0.5">→</span>
                    </Link>
                </div>
            </section>

            {/* ─── FAQ ─── */}
            <FAQSection faqs={tennisElbowFaqs} layout="grid" />

            {/* ─── CTA ─── */}
            <section className="py-14 lg:py-20 px-4 bg-white dark:bg-[#0A0A0A]">
                <div
                    className="relative max-w-6xl mx-auto rounded-3xl overflow-hidden px-6 py-10 sm:px-12 sm:py-14 text-center"
                    style={{ background: 'linear-gradient(135deg, #5F3DAB 0%, #513394 50%, #43297C 100%)' }}
                >
                    <div className="absolute top-0 right-0 w-56 h-56 rounded-full blur-[70px] opacity-30 pointer-events-none" style={{ background: '#7c3aed' }} />
                    <div className="relative">
                        <h2 className="text-[26px] sm:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight mb-3">
                            Find out what is <span className="text-[#D6C8FF]">behind your elbow pain.</span>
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

            {/* ─── RELATED: one block, two clear jobs. Guides go deeper on elbow and arm pain; conditions cover pain elsewhere. ─── */}
            <section aria-labelledby="related-heading" className="py-12 sm:py-20 bg-white dark:bg-[#0A0A0A] border-t border-gray-100 dark:border-white/[0.06]">
                <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-6xl">
                    <h2 id="related-heading" className="text-[24px] sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight mb-7 sm:mb-10">
                        Keep reading
                    </h2>
                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
                        <div>
                            <p className="text-[12px] font-black tracking-[0.2em] uppercase text-[#513394] dark:text-[#A78BFA] mb-3">
                                Elbow and arm guides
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
                                {PHYSIO_CONDITIONS.filter((c) => (c.href as string) !== PAGE_PATH).map((c) => (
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
                condition="Tennis elbow"
                alternateNames={['Lateral epicondylitis', 'Lateral epicondylalgia', "Golfer's elbow", 'Elbow pain']}
                anatomy="Elbow"
                image={HERO_IMAGE}
            />
            <FAQSchema faqs={tennisElbowFaqs} />
            <BreadcrumbSchema
                items={[
                    { name: 'Home', url: '/' },
                    { name: 'Physiotherapy', url: '/services/physiotherapy' },
                    { name: 'Tennis Elbow', url: PAGE_PATH },
                ]}
            />
        </main>
    )
}
