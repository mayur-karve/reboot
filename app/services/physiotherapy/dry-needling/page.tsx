import Image from 'next/image'
import Link from 'next/link'
import { Metadata } from 'next'
import {
    ClipboardCheck,
    Scan,
    Hand,
    Zap,
    Target,
    Stethoscope,
    Dumbbell,
    TrendingUp,
    AlertTriangle,
    ShieldCheck,
    Home,
    MapPin,
} from 'lucide-react'
import { FAQSection } from '@/components/faq-section'
import ConditionPageSchema from '@/components/schema/ConditionPageSchema'
import { PHYSIO_PRICE_LABEL, PHYSIO_SESSION_MINUTES } from '@/lib/physio/pricing'
import FAQSchema from '@/components/schema/FAQSchema'
import BreadcrumbSchema from '@/components/schema/BreadcrumbSchema'
import { TeamSectionDemo } from '@/app/services-demo/contrast-therapy/TeamSectionDemo'
import { PHYSIO_CONDITIONS } from '@/components/physio/PhysioConditionGrid'
import { CallbackForm } from '@/components/physio/CallbackForm'
import { HeroReviewProof } from '@/components/physio/HeroReviewProof'
import { physioTestimonials } from '@/lib/physio/testimonials'
import { dryNeedlingFaqs } from '@/lib/faqs/dry-needling'
import { TestimonialsCarousel } from '../TestimonialsCarousel'
import { LocationSection } from '../LocationSection'
import { PainPointsSection, type PainPoint } from '../PainPointsSection'
import { ComparisonSection, type ComparisonRow } from '../ComparisonSection'

const PAGE_PATH = '/services/physiotherapy/dry-needling'
const PHONE = '+919702368612'
const WA_HREF = `https://wa.me/919702368612?text=${encodeURIComponent(
    'Hi R3BOOT, I would like to book a physiotherapy assessment and ask about dry needling.',
)}`
const HERO_IMAGE = 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1798220619/services_physiotherapy_dry-needling_jflgbu.png'
// Title: "dry needling" ~260/mo in Mumbai. Singular "a Certified Physio": llms.txt lists one physio certified in dry needling. 53 characters.
const TITLE = 'Dry Needling in Mumbai by a Certified Physio | R3BOOT'
// Description: the problem in the patient's words, who does it, that it sits inside a normal session, price, both clinics.
const DESCRIPTION =
    `Tight, knotted muscles holding back your rehab? Dry needling by a certified physio, inside a ${PHYSIO_SESSION_MINUTES}-minute ${PHYSIO_PRICE_LABEL} physio session. Dadar & Lower Parel.`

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

// Placeholder images reuse the condition-page cause cards where the area matches. Replace with dry needling shots.
const painPoints: PainPoint[] = [
    {
        title: 'Neck and upper back pain from tight muscles',
        description:
            'Desk work and long phone use load the muscles between the neck and shoulder blades until they stay tight and tender. Dry needling can ease that tension for a few days, which makes posture and strength work easier to do. On its own it rarely holds.',
        image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1794348414/06_knot-between-the-shoulder-blades_stefk1.webp',
        alt: "Person reaching for a sore knot between the shoulder blades",
    },
    {
        title: 'Shoulder pain with trigger points',
        description:
            'Tender spots in the shoulder blade and rotator cuff muscles often add to shoulder pain, including in frozen shoulder and rotator cuff problems. Needling these can reduce pain short-term so you can move and strengthen the shoulder. It does not replace treating the joint or tendon itself.',
        image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1794349051/02-rotator-cuff-tendon-pain_odhthp.webp',
        alt: "Person holding a painful shoulder",
    },
    {
        title: 'Lower back and buttock pain',
        description:
            'When guarded, overworked back or buttock muscles are part of the pain, dry needling can help them relax. It is used alongside movement and strength work, after we have checked the disc, joints and nerve. It is not a treatment for the disc or nerve on its own.',
        image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1794348409/02_back-caught-when-bending_erhkya.webp',
        alt: "Woman bending forward and holding her lower back in pain",
    },
    {
        title: 'Tennis elbow and forearm pain',
        description:
            'Gripping, typing and racquet sports overload the forearm muscles that attach at the elbow. Needling the tight forearm muscles can ease pain for a while. Tendon loading exercises are what change tennis elbow over time, so they stay the main treatment.',
        image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1794349421/06-racquet-and-bowling-overuse_mluqmw.webp',
        alt: "Badminton player holding a sore elbow",
    },
    {
        title: 'Calf, heel and running tightness',
        description:
            'Runners often carry tight, tender calves that feed into Achilles and heel pain. Dry needling can reduce that tightness so calf strengthening and a sensible running plan feel easier. We also look at training load and footwear, since the tightness is usually a result, not the cause.',
        image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1794349418/04-running-overuse-shin-achilles_cxdkam.webp',
        alt: "Runner holding a sore calf on the road",
    },
    {
        title: 'Sports muscle tightness slowing your rehab',
        description:
            'After a strain or during a heavy training block, a muscle can stay guarded and painful enough to hold back your exercises. Short-term relief from needling can help you get through the rehab work that rebuilds the muscle. It is a helper for the plan, not the plan.',
        image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1794349419/05-gym-and-lifting-strains_tllryi.webp',
        alt: "Lifter holding his lower back beside a loaded barbell",
    },
]

// Situations where we do not needle, or only after discussion. Checked before every first needling session.
const redFlags = [
    'Pregnancy, especially the first trimester, unless your doctor and physiotherapist agree it is appropriate',
    'Blood-thinning medicine or a bleeding disorder: we discuss it with you first and may choose another approach',
    'A strong fear of needles: we will not push it, and other treatment can do the same job',
    'A skin infection, wound or broken skin over the area we would treat',
    'New or unexplained symptoms, such as fever, weight loss, night pain or spreading numbness, that need a doctor first',
    'Over the chest wall and upper back: the technique uses safe angles and depths away from the lungs, and some areas are not needled at all',
]

const visitSteps = [
    {
        icon: ClipboardCheck,
        number: '01',
        title: 'Your pain and your health',
        body: 'Where it hurts, what sets it off, how long it has been there and what you want to get back to. We also ask about medicines, pregnancy, bleeding risk and how you feel about needles.',
    },
    {
        icon: Scan,
        number: '02',
        title: 'Assessment first',
        body: 'Movement, strength and joint tests, plus checking the muscles for tight, tender spots. This tells us whether muscles are really part of the problem, or whether the joint, tendon or nerve needs the focus.',
    },
    {
        icon: Zap,
        number: '03',
        title: 'Needling, if it fits',
        body: 'If dry needling suits your problem, we explain it and ask for your consent first. A few thin, single-use needles go into the target muscles for a short time, then we move straight into hands-on work and exercise.',
    },
    {
        icon: Target,
        number: '04',
        title: 'Aftercare and plan',
        body: 'What soreness to expect over the next 24 to 48 hours, how to train in the meantime, your home exercises, and how dry needling fits into the rest of your sessions.',
    },
]

// Only what we really combine with dry needling. It is never used on its own.
const methods = [
    {
        icon: Zap,
        title: 'Dry needling',
        short: 'Thin needles into tight, tender muscle to ease pain and tension.',
        body: 'Used by a physiotherapist certified in dry needling, on the muscles your assessment points to. It reduces pain and muscle tension in the short term so the rest of the plan works better.',
        light: '#BE185D',
        dark: '#F9A8D4',
    },
    {
        icon: Hand,
        title: 'Manual therapy',
        short: 'Hands-on work for stiff joints and tight soft tissue.',
        body: 'Joint mobilisation and soft tissue work in the same session, so the area moves more freely while it is less painful.',
        light: '#B45309',
        dark: '#FBBF24',
    },
    {
        icon: TrendingUp,
        title: 'Exercise and progressive loading',
        short: 'Strength built step by step while pain is lower.',
        body: 'The part that changes things long-term. We use the window of lower pain to load the muscle, tendon or joint so it copes with work, training and daily life again.',
        light: '#7C3AED',
        dark: '#C4B5FD',
    },
    {
        icon: Home,
        title: 'Home plan',
        short: 'A short routine and daily changes between sessions.',
        body: 'A few exercises to do between visits, plus changes to sitting, training load or sleep where they keep the muscle overworked. This is what keeps the benefit going.',
        light: '#0D9488',
        dark: '#2DD4BF',
    },
]

const timeline = [
    {
        label: 'Recent muscle pain',
        range: 'Under 6 weeks',
        sessions: 'Often 3 to 6 sessions',
        body: 'Dry needling may be used in one to three of them. The aim is to settle the pain quickly and get you moving and loading normally again.',
    },
    {
        label: 'Long-standing pain',
        range: '3 months or more',
        sessions: 'Usually 6 to 10 sessions',
        body: 'Needling is used now and then to keep pain down, while most of the work goes into strength and the daily habits that keep the muscles overworked.',
    },
    {
        label: 'Sports and training',
        range: 'During rehab or a training block',
        sessions: 'Reviewed every session',
        body: 'Used around your training when a muscle is holding back your rehab. We plan it so soreness does not land on a key session or race.',
    },
]

const comparisonRows: ComparisonRow[] = [
    { icon: Scan, label: 'First step', standard: 'Needling as the whole treatment', r3boot: 'Full assessment before any needle' },
    { icon: Stethoscope, label: 'Diagnosis', standard: '"Knots" as the whole answer', r3boot: 'Muscle, joint, tendon or nerve' },
    { icon: ShieldCheck, label: 'Safety', standard: 'Screening not always explained', r3boot: 'Medicines, pregnancy and bleeding risk checked' },
    { icon: Zap, label: 'Treatment', standard: 'Needling on its own', r3boot: 'Needling with manual therapy and exercise' },
    { icon: Dumbbell, label: 'Between sessions', standard: 'Not addressed', r3boot: 'Home exercise and load plan' },
    { icon: TrendingUp, label: 'Goal', standard: 'Short-term relief', r3boot: 'Strength so the pain does not keep returning' },
]

const relatedReads = [
    { href: '/blog/is-dry-needling-safe', tag: "Safety", title: "Is dry needling safe?" },
    { href: '/blog/frozen-shoulder-stages-dry-needling', tag: 'Shoulder', title: 'Frozen shoulder stages and where dry needling fits' },
    { href: '/blog/pickleball-elbow-treatment', tag: 'Elbow', title: 'Pickleball elbow: what it is and how it is treated' },
    { href: '/blog/physiotherapist-guide-shoulder-joint-pain-relief', tag: 'Shoulder', title: 'A physiotherapist guide to shoulder joint pain' },
    { href: '/blog/what-causes-back-pain-physio-guide', tag: 'Back', title: 'What actually causes back pain' },
]

// The condition pages where dry needling is most often part of the plan.
const NEEDLING_CONDITION_HREFS = [
    '/services/physiotherapy/back-pain',
    '/services/physiotherapy/neck-pain',
    '/services/physiotherapy/shoulder-pain',
    '/services/physiotherapy/sports-injuries',
]

// Needling / muscle-tightness reviews first, then the rest of the physio reviews.
const testimonials = [
    ...physioTestimonials.filter((t) => /needl|muscle|tight|knot/i.test(t.quote)),
    ...physioTestimonials.filter((t) => !/needl|muscle|tight|knot/i.test(t.quote)),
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

export default function DryNeedlingPage() {
    return (
        <main className="physio-page min-h-screen bg-white dark:bg-[#0A0A0A]">

            {/* ─── DESKTOP HERO ─── */}
            <section className="hidden md:flex flex-col bg-black overflow-hidden pt-20 lg:pt-24" style={{ minHeight: '88vh' }}>
                <div className="relative flex flex-1 flex-col">
                    {/* Photo sits on the right; text stays on solid black at left. */}
                    <div className="absolute inset-y-0 right-0 w-[58%] xl:w-[54%]">
                        <Image
                            src={HERO_IMAGE}
                            alt="Dry needling at R3BOOT Mumbai: gloved hands guiding a fine needle into a forearm"
                            fill
                            className="object-cover"
                            style={{ objectPosition: '92% 50%' }}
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
                            <span className="text-white/80">Dry Needling</span>
                        </nav>
                        <p className="text-[#A78BFA] text-[11px] font-black tracking-[0.25em] uppercase mb-4">
                            Trigger points&nbsp;&nbsp;•&nbsp;&nbsp;Muscle tension&nbsp;&nbsp;•&nbsp;&nbsp;Sports rehab
                        </p>
                        <h1 className="text-5xl lg:text-6xl xl:text-[4.25rem] font-black text-white tracking-tight leading-[1.04] mb-5">
                            <span className="text-[#A78BFA]">Dry Needling</span> in Mumbai
                        </h1>
                        <p className="text-[17px] text-white/65 max-w-md leading-relaxed mb-6">
                            Tight, knotted muscles keeping your pain going or holding back your rehab?
                        </p>
                        <HeroReviewProof onDark className="mb-7" />
                        <CallbackForm
                            source="dry-needling-hero"
                            concerns={['Neck or upper back tightness', 'Shoulder pain', 'Lower back or buttock pain', 'Tennis elbow or forearm pain', 'Calf or running tightness']}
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
                            alt="Dry needling at R3BOOT Mumbai: gloved hands guiding a fine needle into a forearm"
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
                        <span className="text-gray-600 dark:text-white/70">Dry Needling</span>
                    </nav>
                    <h2 className="text-[2rem] font-black text-gray-900 dark:text-white tracking-tight leading-[1.1] mb-4">
                        <span className="text-[#513394] dark:text-[#A78BFA]">Dry Needling</span> in Mumbai
                    </h2>
                    <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-7">
                        Tight, knotted muscles keeping your pain going or holding back your rehab?
                    </p>
                    {/* Form sits on a dark card so its white-on-dark fields stay readable in light mode. */}
                    <div className="rounded-2xl bg-[#120C22] [&>form]:max-w-none [&>form]:border-0 [&>div]:max-w-none">
                        <CallbackForm
                            source="dry-needling-hero-mobile"
                            concernLabel="Where is it tight or painful?"
                            concerns={['Neck or upper back tightness', 'Shoulder pain', 'Lower back or buttock pain', 'Tennis elbow or forearm pain', 'Calf or running tightness']}
                            whatsappHref={WA_HREF}
                        />
                    </div>
                    <HeroReviewProof className="mt-7 mb-2" />
                </div>
            </section>

            {/* ─── WHAT IT CAN HELP WITH (accordion) ─── */}
            <PainPointsSection
                points={painPoints}
                eyebrow="WHERE IT HELPS //"
                heading="What dry needling can help with"
                intro="Dry needling uses thin, solid needles in tight, tender spots in a muscle. It can reduce pain and muscle tension in the short term, so exercise and movement work better. The evidence is strongest when it is part of a broader physiotherapy plan, which is the only way we use it."
            />

            {/* ─── WHEN WE WILL NOT USE IT ─── */}
            <section id="red-flags" className="pt-2 sm:pt-4 pb-12 sm:pb-20 bg-[#F8F9FA] dark:bg-[#080808]">
                <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-7xl">
                    {/* Mobile: collapsed, emergency line always visible */}
                    <details className="md:hidden group rounded-2xl border border-amber-200 dark:border-amber-400/25 bg-amber-50 dark:bg-amber-400/[0.06]">
                        <summary className="flex items-start gap-3 p-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                            <AlertTriangle className="w-5 h-5 text-amber-700 dark:text-amber-300 shrink-0 mt-0.5" strokeWidth={2} />
                            <span className="min-w-0 flex-1">
                                <span className="block font-black text-gray-900 dark:text-white text-[15px] leading-snug">
                                    When we will not use dry needling
                                </span>
                                <span className="block text-[14px] text-gray-600 dark:text-white/60 leading-snug mt-1">
                                    We check your medicines, pregnancy and health before any needle, and use other treatment when needling is not right.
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
                                If any of these apply, you still get a full physiotherapy plan without needling, and we refer you to a doctor when needed.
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
                                <h3 className="font-black text-gray-900 dark:text-white text-lg mb-2">Who should not have dry needling, or only after discussion</h3>
                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 mb-4">
                                    {redFlags.map((f) => (
                                        <li key={f} className="flex gap-2.5 text-sm text-gray-700 dark:text-white/75 leading-relaxed">
                                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" aria-hidden />
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                                <p className="text-sm text-gray-500 dark:text-white/50 leading-relaxed">
                                    We check for every one of these before your first needling session. If any apply, you still get a full physiotherapy plan without needling,
                                    and we refer you to a doctor when symptoms need one.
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
                            You leave knowing what is driving the pain, whether dry needling suits you, and roughly how long it should take.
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

            {/* ─── METHODS: how dry needling fits into the plan ─── */}
            <section id="treatment" className="py-12 sm:py-24 lg:py-32 bg-white dark:bg-[#0A0A0A]">
                <div className="container mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-16">
                        <SectionEyebrow>TREATMENT //</SectionEyebrow>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-4 leading-tight">
                            How dry needling <span className="text-[#513394] dark:text-[#8B5CF6]">fits into your plan</span>
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed">
                            Dry needling is never used on its own. It is done by a{' '}
                            <Link href="/team/vaishali-vijay-rauniyar" className="font-bold text-[#513394] dark:text-[#A78BFA] hover:underline">
                                physiotherapist certified in dry needling
                            </Link>{' '}
                            and always combined with hands-on treatment, exercise and a home plan.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 md:gap-10 lg:gap-24 items-start max-w-7xl mx-auto">
                        <div className="relative rounded-2xl sm:rounded-[2.5rem] overflow-hidden aspect-video md:aspect-[4/5] w-full shadow-xl md:shadow-2xl mb-6 md:mb-0 lg:sticky lg:top-28">
                            <Image
                                src="https://res.cloudinary.com/dj7bot2uc/image/upload/v1798220288/_services_physiotherapy_dry-needling_ejwr90.webp"
                                alt="Physiotherapist in gloves placing a dry needle into a client's forearm at R3BOOT Mumbai"
                                fill
                                className="object-cover object-[center_20%] md:object-center"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/25" />
                            <div className="hidden md:block absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8">
                                <p className="text-white text-lg sm:text-xl font-black tracking-tight leading-tight mb-3">
                                    Dry needling as part of physiotherapy
                                </p>
                                <div className="flex flex-col gap-2">
                                    {['Performed by a physiotherapist certified in dry needling', 'Always combined with exercise and hands-on work'].map((point) => (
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
                        Not sure what is causing your pain?{' '}
                        <Link href="/services/physiotherapy" className="font-bold text-[#513394] dark:text-[#A78BFA] hover:underline">
                            See physiotherapy at R3BOOT →
                        </Link>
                    </p>
                </div>
            </section>

            {/* ─── COMPARISON (desktop only: the 2-column table is too dense on a phone) ─── */}
            <div className="hidden md:block">
                <ComparisonSection
                    rows={comparisonRows}
                    headingLead="Dry needling that"
                    headingAccent="is part of a plan, not the plan."
                    intro="Needling on its own can ease tight muscles for a few days. It does not rebuild strength or change what overloaded them. This is how we use it instead."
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
                                <p className="text-sm text-gray-500 dark:text-gray-400">Physiotherapy with dry needling is also available at R3BOOT Lodha Signet.</p>
                            </div>
                        </div>
                        <span className="text-[#513394] dark:text-[#A78BFA] font-black shrink-0 transition-transform group-hover:translate-x-0.5">→</span>
                    </Link>
                </div>
            </section>

            {/* ─── FAQ ─── */}
            <FAQSection faqs={dryNeedlingFaqs} layout="grid" />

            {/* ─── CTA ─── */}
            <section className="py-14 lg:py-20 px-4 bg-white dark:bg-[#0A0A0A]">
                <div
                    className="relative max-w-6xl mx-auto rounded-3xl overflow-hidden px-6 py-10 sm:px-12 sm:py-14 text-center"
                    style={{ background: 'linear-gradient(135deg, #5F3DAB 0%, #513394 50%, #43297C 100%)' }}
                >
                    <div className="absolute top-0 right-0 w-56 h-56 rounded-full blur-[70px] opacity-30 pointer-events-none" style={{ background: '#7c3aed' }} />
                    <div className="relative">
                        <h2 className="text-[26px] sm:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight mb-3">
                            Find out if <span className="text-[#D6C8FF]">dry needling suits you.</span>
                        </h2>
                        <p className="text-white/80 text-[14px] sm:text-lg leading-relaxed mb-7 max-w-xl mx-auto">
                            Book a {PHYSIO_SESSION_MINUTES}-minute assessment and first treatment. Dry needling is included when it fits, at no extra fee. No referral needed.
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

            {/* ─── RELATED: guides on the areas we needle most; condition pages where dry needling is part of the plan. ─── */}
            <section aria-labelledby="related-heading" className="py-12 sm:py-20 bg-white dark:bg-[#0A0A0A] border-t border-gray-100 dark:border-white/[0.06]">
                <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-6xl">
                    <h2 id="related-heading" className="text-[24px] sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight mb-7 sm:mb-10">
                        Keep reading
                    </h2>
                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
                        <div>
                            <p className="text-[12px] font-black tracking-[0.2em] uppercase text-[#513394] dark:text-[#A78BFA] mb-3">
                                Dry needling guides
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
                                Conditions we use it for
                            </p>
                            <ul className="flex flex-wrap gap-2 lg:grid lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-gray-100 lg:dark:divide-white/[0.08] lg:border-y lg:border-gray-100 lg:dark:border-white/[0.08]">
                                {PHYSIO_CONDITIONS.filter((c) => NEEDLING_CONDITION_HREFS.includes(c.href)).map((c) => (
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

            {/* ConditionPageSchema is condition-shaped. A dedicated MedicalTherapy schema could replace this later. */}
            <ConditionPageSchema
                path={PAGE_PATH}
                title={TITLE}
                description={DESCRIPTION}
                condition="Myofascial pain"
                alternateNames={['Trigger points', 'Muscle knots', 'Myofascial trigger point pain']}
                anatomy="Skeletal muscle"
                image={HERO_IMAGE}
            />
            <FAQSchema faqs={dryNeedlingFaqs} />
            <BreadcrumbSchema
                items={[
                    { name: 'Home', url: '/' },
                    { name: 'Physiotherapy', url: '/services/physiotherapy' },
                    { name: 'Dry Needling', url: PAGE_PATH },
                ]}
            />
        </main>
    )
}
