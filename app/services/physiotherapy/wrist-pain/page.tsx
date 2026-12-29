import Image from 'next/image'
import Link from 'next/link'
import { Metadata } from 'next'
import {
    ClipboardCheck,
    Scan,
    Hand,
    Zap,
    Waves,
    Smartphone,
    Bandage,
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
import { PHYSIO_PRICE_LABEL, PHYSIO_SESSION_MINUTES } from '@/lib/physio/pricing'
import FAQSchema from '@/components/schema/FAQSchema'
import BreadcrumbSchema from '@/components/schema/BreadcrumbSchema'
import { TeamSectionDemo } from '@/app/services-demo/contrast-therapy/TeamSectionDemo'
import { PHYSIO_CONDITIONS } from '@/components/physio/PhysioConditionGrid'
import { CallbackForm } from '@/components/physio/CallbackForm'
import { HeroReviewProof } from '@/components/physio/HeroReviewProof'
import { physioTestimonials } from '@/lib/physio/testimonials'
import { wristPainFaqs } from '@/lib/faqs/wrist-pain-physiotherapy'
import { TestimonialsCarousel } from '../TestimonialsCarousel'
import { LocationSection } from '../LocationSection'
import { PainPointsSection, type PainPoint } from '../PainPointsSection'
import { ComparisonSection, type ComparisonRow } from '../ComparisonSection'

// Typed as string: this page is not in PHYSIO_CONDITIONS yet (shared file), so the as-const href union would not include it.
const PAGE_PATH: string = '/services/physiotherapy/wrist-pain'
const PHONE = '+919702368612'
const WA_HREF = `https://wa.me/919702368612?text=${encodeURIComponent(
    'Hi R3BOOT, I would like to book a physiotherapy assessment for wrist or thumb pain.',
)}`
const HERO_IMAGE = 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1798221258/services_physiotherapy_wrist-pain_nkuz5c.png'
const CAUSE_IMAGE_BASE = 'https://res.cloudinary.com/dj7bot2uc/image/upload'
// Title: "de quervain tenosynovitis treatment" (~1,000/mo, low competition) leads; "carpal tunnel syndrome treatment" (~590/mo) is covered in body, FAQ and schema. 55 characters.
const TITLE = "De Quervain's & Wrist Pain Treatment in Mumbai | R3BOOT"
// Description: the symptom in the patient's words, what happens in session one, price, both clinics. 144 characters.
const DESCRIPTION =
    `Thumb-side wrist pain or tingling fingers? We test the tendons, nerves and neck and start treatment in session one. ${PHYSIO_PRICE_LABEL}. Dadar & Lower Parel.`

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

const painPoints: PainPoint[] = [
    {
        title: "De Quervain's tenosynovitis",
        description:
            "Two tendons that move the thumb run through a narrow tunnel on the thumb side of the wrist. When they are overloaded, gripping, pinching and lifting with the thumb spread hurt, and the area can swell. Common in new parents lifting a baby and in heavy phone users, and it usually settles with load changes, splint advice and graded tendon work.",
        image: `${CAUSE_IMAGE_BASE}/v1798222376/De_Quervain_s_tenosynovitis_d4yo2i.webp`,
        alt: "Illustration of De Quervain's tenosynovitis: thumb tendons squeezed in a tunnel on the thumb side of the wrist",
        portrait: true,
    },
    {
        title: 'Carpal tunnel syndrome',
        description:
            'The median nerve is squeezed where it passes through the wrist. It brings tingling, numbness or pins and needles in the thumb, index and middle fingers, often worse at night, when driving or when holding a phone. Mild to moderate cases often improve with night splint advice, nerve gliding and changes to wrist position.',
        image: `${CAUSE_IMAGE_BASE}/v1798222347/Carpal_tunnel_syndrome_igno8k.webp`,
        alt: 'Illustration of carpal tunnel syndrome: the median nerve compressed under a band at the wrist',
        portrait: true,
    },
    {
        title: 'Tendon overload from typing or lifting',
        description:
            'Long hours on a keyboard and mouse, or heavy pressing and gripping in the gym, can load the wrist tendons faster than they adapt. Pain builds during or after the activity and eases with rest. Adjusting the setup and building tendon capacity step by step is the base of treatment.',
        image: `${CAUSE_IMAGE_BASE}/v1798222357/Tendon_overload_from_typing_or_lifting_ef4pbm.webp`,
        alt: 'Illustration of irritated wrist tendons, with insets of typing and lifting a dumbbell',
        portrait: true,
    },
    {
        title: 'Thumb base (CMC) arthritis',
        description:
            'Wear in the joint where the thumb meets the wrist, more common after 50. Opening jars, turning keys and pinching ache at the base of the thumb. Physiotherapy does not reverse joint changes, but strength, joint protection habits and splint advice often reduce pain and keep the hand working.',
        image: `${CAUSE_IMAGE_BASE}/f_webp,q_auto/v1798222460/Thumb_base_CMC_arthritis_gyorth.png`,
        alt: 'Illustration of arthritis at the CMC joint, where the base of the thumb meets the wrist',
        portrait: true,
    },
    {
        title: 'A nerve in the neck mimicking wrist pain',
        description:
            'An irritated nerve root in the neck can send tingling or pain into the hand and look like carpal tunnel. Clues are neck stiffness, symptoms that change when you move your neck, or tingling that runs above the wrist into the forearm. The assessment checks the neck before blaming the wrist.',
        image: `${CAUSE_IMAGE_BASE}/v1798222340/A_nerve_in_the_neck_mimicking_wrist_pain_tf8oaj.webp`,
        alt: 'Illustration of an irritated neck nerve sending pain down the arm into the wrist',
        portrait: true,
    },
    {
        title: 'Not a tendon problem at all',
        description:
            'A ganglion cyst, a ligament injury or a bone injury after a fall can all cause wrist pain. A fall onto an outstretched hand with pain at the base of the thumb needs an X-ray, as a scaphoid fracture is easy to miss. We screen for these and refer you when imaging or a doctor is needed.',
        image: `${CAUSE_IMAGE_BASE}/v1798222365/Not_a_tendon_problem_at_all_rqspdw.webp`,
        alt: 'Illustration of other causes of wrist pain: a ganglion cyst, a ligament injury and a fracture on X-ray',
        portrait: true,
    },
]

const redFlags = [
    'Wrist pain after a fall onto your hand, especially at the base of the thumb (a possible scaphoid fracture that needs an X-ray)',
    'Constant numbness in the fingers, or visible muscle wasting at the base of the thumb',
    'Hand weakness or dropping things, and it is getting worse',
    'A hot, red, swollen wrist or finger joint, especially with fever',
    'Symptoms in both hands together with swelling in other joints',
]

const visitSteps = [
    {
        icon: ClipboardCheck,
        number: '01',
        title: 'What sets it off',
        body: 'Where the pain or tingling sits, which fingers are involved, what triggers it (phone, typing, lifting a baby, the gym), night symptoms and any fall. Bring any X-ray, scan or nerve test reports.',
    },
    {
        icon: Scan,
        number: '02',
        title: 'Tendon, nerve and neck tests',
        body: "Thumb tendon tests, grip and pinch strength, sensation in each finger, nerve provocation tests at the wrist and a neck screen. This separates De Quervain's from carpal tunnel, arthritis or a problem starting in the neck.",
    },
    {
        icon: Hand,
        number: '03',
        title: 'First treatment',
        body: 'Hands-on work for the wrist, thumb and forearm, nerve glides if a nerve is involved, and a first set of tendon or grip exercises dosed so they do not flare the pain.',
    },
    {
        icon: Target,
        number: '04',
        title: 'Plan for daily use',
        body: 'How to hold your phone, set up your desk, lift your baby or grip in the gym for now, whether a splint or tape could help and when to wear it, and which signs mean you should call us or see a doctor sooner.',
    },
]

const methods = [
    {
        icon: Hand,
        title: 'Manual therapy',
        short: 'Hands-on work for the wrist, thumb and forearm.',
        body: 'Joint mobilisation of the wrist and thumb and soft tissue work for the forearm muscles, used to ease pain and stiffness enough to start loading.',
        light: '#513394',
        dark: '#A78BFA',
    },
    {
        icon: Zap,
        title: 'Dry needling, when it fits',
        short: 'For tight forearm and thumb muscles adding to the pain.',
        body: 'Used by a certified physiotherapist when tight forearm or thumb muscles are part of the problem. Never on its own, and not for every patient.',
        light: '#0369A1',
        dark: '#38BDF8',
    },
    {
        icon: Waves,
        title: 'Nerve gliding',
        short: 'Gentle glides for an irritated median nerve.',
        body: 'Controlled wrist, elbow and neck movements that help the median nerve slide through the carpal tunnel again, dosed so they do not stir up the tingling.',
        light: '#B45309',
        dark: '#FBBF24',
    },
    {
        icon: TrendingUp,
        title: 'Tendon loading and grip strength',
        short: 'Thumb, wrist and grip strength rebuilt step by step.',
        body: 'Graded exercises for the thumb tendons, wrist and grip, increased only as the pain allows, so the hand can handle lifting, typing and training again.',
        light: '#BE185D',
        dark: '#F9A8D4',
    },
    {
        icon: Smartphone,
        title: 'Phone, desk and lifting changes',
        short: 'Small daily changes that stop re-irritating it.',
        body: 'Phone grip and scrolling habits, keyboard and mouse position, how to pick up a baby with less thumb strain, and grip changes in the gym. Often the difference between slow and fast recovery.',
        light: '#7C3AED',
        dark: '#C4B5FD',
    },
    {
        icon: Bandage,
        title: 'Taping and splint advice',
        short: 'Whether a splint or tape helps, and how to use it.',
        body: 'Advice on whether a ready-made thumb or wrist splint, or taping, suits your problem, when to wear it (for example at night for carpal tunnel) and how to wean off it. We advise on splints; we do not make custom ones.',
        light: '#0D9488',
        dark: '#2DD4BF',
    },
]

const timeline = [
    {
        label: 'Recent pain',
        range: 'Under 6 weeks',
        sessions: 'Often 4 to 6 sessions',
        body: "Recent De Quervain's or tendon overload often settles over 4 to 8 weeks once the load is changed. Treatment aims to ease the pain faster and keep you working, lifting and training.",
    },
    {
        label: 'Long-standing pain',
        range: '3 months or more',
        sessions: 'Usually 6 to 10 sessions',
        body: 'Pain that keeps returning, thumb base arthritis, or carpal tunnel that has built up over months. More focus on strength, joint protection and the daily habits that keep it going.',
    },
    {
        label: 'Numbness or weakness',
        range: 'Nerve signs present',
        sessions: 'Reviewed every session',
        body: 'Sensation and grip strength are rechecked each visit. If they worsen, or progress stalls, we refer you to a hand specialist or for nerve tests without delay.',
    },
]

const comparisonRows: ComparisonRow[] = [
    { icon: Pill, label: 'First step', standard: 'Painkillers and a wrist band', r3boot: 'Tendon, nerve and neck testing' },
    { icon: Stethoscope, label: 'Diagnosis', standard: '"Wrist sprain" as the whole answer', r3boot: "De Quervain's, carpal tunnel, arthritis or the neck" },
    { icon: Hand, label: 'Treatment', standard: 'Rest and pain gel', r3boot: 'Manual therapy, nerve glides, tendon loading' },
    { icon: Dumbbell, label: 'Activity', standard: 'Stop using the hand', r3boot: 'Keep using it within safe limits' },
    { icon: Smartphone, label: 'Daily life', standard: 'Not addressed', r3boot: 'Phone, desk, baby lifting and gym grip' },
    { icon: TrendingUp, label: 'Goal', standard: 'Get through this flare', r3boot: 'Grip strength so it does not come back' },
]

// No wrist, thumb or carpal tunnel blogs exist yet (checked against the live sitemap).
// These are the closest real posts: forearm tendon pain, desk posture, who to see, and cost.
const relatedReads = [
    { href: '/blog/mothers-thumb-de-quervains-after-baby', tag: "New mothers", title: "Mother's thumb: De Quervain's after a baby" },
    { href: '/blog/pickleball-elbow-treatment', tag: 'Tendons', title: 'Pickleball elbow: forearm tendon pain and treatment' },
    { href: '/blog/pilates-for-desk-posture-office-workers-mumbai', tag: 'Desk work', title: 'Pilates for desk posture and office workers' },
    { href: '/blog/physiotherapist-or-orthopedic-doctor-mumbai', tag: 'Who to see', title: 'Physiotherapist or orthopaedic doctor: who to see first' },
    { href: '/blog/how-much-physiotherapy-costs-in-mumbai', tag: 'Cost', title: 'How much physiotherapy costs in Mumbai' },
]

// Wrist / thumb / hand reviews first, then the rest of the physio reviews.
const testimonials = [
    ...physioTestimonials.filter((t) => /wrist|thumb|hand|carpal/i.test(t.quote)),
    ...physioTestimonials.filter((t) => !/wrist|thumb|hand|carpal/i.test(t.quote)),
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

export default function WristPainPhysiotherapyPage() {
    return (
        <main className="physio-page min-h-screen bg-white dark:bg-[#0A0A0A]">

            {/* ─── DESKTOP HERO ─── */}
            <section className="hidden md:flex flex-col bg-black overflow-hidden pt-20 lg:pt-24" style={{ minHeight: '88vh' }}>
                <div className="relative flex flex-1 flex-col">
                    {/* Portrait photo sits on the right; text stays on solid black at left. */}
                    <div className="absolute inset-y-0 right-0 w-[58%] xl:w-[54%]">
                        <Image
                            src={HERO_IMAGE}
                            alt="Physiotherapist assessing a client's wrist and hand at R3BOOT Mumbai"
                            fill
                            className="object-cover"
                            style={{ objectPosition: '100% 50%' }}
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
                            <span className="text-white/80">Wrist &amp; Thumb Pain</span>
                        </nav>
                        <p className="text-[#A78BFA] text-[11px] font-black tracking-[0.25em] uppercase mb-4">
                            Thumb pain&nbsp;&nbsp;•&nbsp;&nbsp;Wrist pain&nbsp;&nbsp;•&nbsp;&nbsp;Tingling&nbsp;&nbsp;•&nbsp;&nbsp;Grip
                        </p>
                        <h1 className="text-5xl lg:text-6xl xl:text-[4.25rem] font-black text-white tracking-tight leading-[1.04] mb-5">
                            <span className="text-[#A78BFA]">Wrist &amp; Thumb Pain</span> Treatment in Mumbai
                        </h1>
                        <p className="text-[17px] text-white/65 max-w-md leading-relaxed mb-6">
                            Pain on the thumb side of your wrist, or tingling fingers when you type, scroll or lift?
                        </p>
                        <HeroReviewProof onDark className="mb-7" />
                        <CallbackForm
                            source="wrist-pain-hero"
                            concerns={['Pain at the base of the thumb', 'Tingling or numb fingers', 'Pain after lifting my baby', 'Wrist pain from typing or phone use', 'Wrist pain in the gym']}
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
                            alt="Physiotherapist assessing a client's wrist and hand at R3BOOT Mumbai"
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
                        <span className="text-gray-600 dark:text-white/70">Wrist &amp; Thumb Pain</span>
                    </nav>
                    <h2 className="text-[2rem] font-black text-gray-900 dark:text-white tracking-tight leading-[1.1] mb-4">
                        <span className="text-[#513394] dark:text-[#A78BFA]">Wrist &amp; Thumb Pain</span> Treatment in Mumbai
                    </h2>
                    <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-7">
                        Pain on the thumb side of your wrist, or tingling fingers when you type, scroll or lift?
                    </p>
                    {/* Form sits on a dark card so its white-on-dark fields stay readable in light mode. */}
                    <div className="rounded-2xl bg-[#120C22] [&>form]:max-w-none [&>form]:border-0 [&>div]:max-w-none">
                        <CallbackForm
                            source="wrist-pain-hero-mobile"
                            concernLabel="What are you feeling?"
                            concerns={['Pain at the base of the thumb', 'Tingling or numb fingers', 'Pain after lifting my baby', 'Wrist pain from typing or phone use', 'Wrist pain in the gym']}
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
                heading="What causes wrist and thumb pain"
                intro="Wrist and thumb pain usually comes from an overloaded tendon or a squeezed nerve, and the two need different treatment. De Quervain's tenosynovitis and carpal tunnel syndrome are the most common causes, but the neck, the thumb joint or an injury can be behind it too, so every first session starts with testing."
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
                                    A hot, swollen joint with fever needs a doctor the same day. Pain after a fall needs an X-ray first.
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
                                    A hot, swollen joint with fever needs a doctor the same day, and wrist pain after a fall needs an X-ray first. We screen for every one of these in your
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
                            You leave knowing whether it is a tendon, a nerve or something else, what eases it, and roughly how long it should take.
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
                            How does physiotherapy <span className="text-[#513394] dark:text-[#8B5CF6]">treat wrist and thumb pain?</span>
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed">
                            By first calming the irritated tendon or nerve, then rebuilding thumb, wrist and grip strength and changing how you use
                            your phone, keyboard and hands. The methods are chosen from your assessment, so not every patient gets every one.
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
                                    Tendon and nerve testing before treatment
                                </p>
                                <div className="flex flex-col gap-2">
                                    {['Senior physio Dr. Hiral Parikh, 17 years', 'Certified dry needling physiotherapist on the team'].map((point) => (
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
                        Pain starts in the neck?{' '}
                        <Link href="/services/physiotherapy/neck-pain" className="font-bold text-[#513394] dark:text-[#A78BFA] hover:underline">
                            See neck pain physiotherapy →
                        </Link>
                    </p>
                </div>
            </section>

            {/* ─── COMPARISON (desktop only: the 2-column table is too dense on a phone) ─── */}
            <div className="hidden md:block">
                <ComparisonSection
                    rows={comparisonRows}
                    headingLead="Wrist and thumb care that"
                    headingAccent="finds the cause, not just the sore spot."
                    intro="A wrist band and painkillers can dull the pain. They do not tell a tendon problem from a nerve problem or change what keeps flaring it. This is how we work instead."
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
                                <p className="text-sm text-gray-500 dark:text-gray-400">Wrist and thumb physiotherapy is also available at R3BOOT Lodha Signet.</p>
                            </div>
                        </div>
                        <span className="text-[#513394] dark:text-[#A78BFA] font-black shrink-0 transition-transform group-hover:translate-x-0.5">→</span>
                    </Link>
                </div>
            </section>

            {/* ─── FAQ ─── */}
            <FAQSection faqs={wristPainFaqs} layout="grid" />

            {/* ─── CTA ─── */}
            <section className="py-14 lg:py-20 px-4 bg-white dark:bg-[#0A0A0A]">
                <div
                    className="relative max-w-6xl mx-auto rounded-3xl overflow-hidden px-6 py-10 sm:px-12 sm:py-14 text-center"
                    style={{ background: 'linear-gradient(135deg, #5F3DAB 0%, #513394 50%, #43297C 100%)' }}
                >
                    <div className="absolute top-0 right-0 w-56 h-56 rounded-full blur-[70px] opacity-30 pointer-events-none" style={{ background: '#7c3aed' }} />
                    <div className="relative">
                        <h2 className="text-[26px] sm:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight mb-3">
                            Find out what is <span className="text-[#D6C8FF]">behind the pain.</span>
                        </h2>
                        <p className="text-white/80 text-[14px] sm:text-lg leading-relaxed mb-7 max-w-xl mx-auto">
                            Book a {PHYSIO_SESSION_MINUTES}-minute assessment and first treatment. Bring any X-ray or nerve test reports you have. No referral needed.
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

            {/* ─── RELATED: one block, two clear jobs. Guides cover related problems; conditions cover pain elsewhere. ─── */}
            <section aria-labelledby="related-heading" className="py-12 sm:py-20 bg-white dark:bg-[#0A0A0A] border-t border-gray-100 dark:border-white/[0.06]">
                <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-6xl">
                    <h2 id="related-heading" className="text-[24px] sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight mb-7 sm:mb-10">
                        Keep reading
                    </h2>
                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
                        <div>
                            <p className="text-[12px] font-black tracking-[0.2em] uppercase text-[#513394] dark:text-[#A78BFA] mb-3">
                                Related guides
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
                condition="De Quervain's tenosynovitis"
                alternateNames={['Carpal tunnel syndrome', 'Wrist pain', 'Thumb pain', 'Mommy thumb', 'De Quervain syndrome']}
                anatomy="Wrist and hand"
                image={HERO_IMAGE}
            />
            <FAQSchema faqs={wristPainFaqs} />
            <BreadcrumbSchema
                items={[
                    { name: 'Home', url: '/' },
                    { name: 'Physiotherapy', url: '/services/physiotherapy' },
                    { name: 'Wrist & Thumb Pain', url: PAGE_PATH },
                ]}
            />
        </main>
    )
}
