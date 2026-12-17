import Image from 'next/image'
import Link from 'next/link'
import { Metadata } from 'next'
import {
    ClipboardCheck,
    Scan,
    Hand,
    Crosshair,
    Layers,
    CircleDot,
    Activity,
    Users,
    Target,
    TrendingUp,
    AlertTriangle,
} from 'lucide-react'
import { FAQSection } from '@/components/faq-section'
import ServiceSchema from '@/components/schema/ServiceSchema'
import FAQSchema from '@/components/schema/FAQSchema'
import BreadcrumbSchema from '@/components/schema/BreadcrumbSchema'
import { TeamSectionDemo, type TeamMember } from '@/app/services-demo/contrast-therapy/TeamSectionDemo'
import { CallbackForm } from '@/components/physio/CallbackForm'
import { HeroReviewProof } from '@/components/physio/HeroReviewProof'
import { deepTissueMassageFaqs } from '@/lib/faqs/deep-tissue-massage'
import {
    MASSAGE_PRICE_LABEL,
    MASSAGE_SESSION_MINUTES,
} from '@/lib/massage/pricing'
import { TestimonialsCarousel, type Testimonial } from '@/app/services/physiotherapy/TestimonialsCarousel'
import { LocationSection } from '@/app/services/physiotherapy/LocationSection'
import { PainPointsSection, type PainPoint } from '@/app/services/physiotherapy/PainPointsSection'
import { ComparisonSection, type ComparisonRow } from '@/app/services/physiotherapy/ComparisonSection'

const PAGE_PATH = '/services/sports-massage/deep-tissue-massage'
const PHONE = '+919702368612'
const WA_HREF = `https://wa.me/919702368612?text=${encodeURIComponent(
    'Hi R3BOOT, I would like to book a deep tissue massage.',
)}`
// Title: query first, then the differentiator. 58 characters.
const TITLE = 'Deep Tissue Massage in Mumbai | Clinic, Not a Spa | R3BOOT'
// Description: who it is for, what happens, price, clinic. ~155 chars.
const DESCRIPTION = `Deep tissue massage for desk and commute tightness, not a spa. Assessment first, then slow firm work on 2 to 3 areas. ${MASSAGE_PRICE_LABEL} per session. Dadar.`

const HERO_IMAGE = '/images/hero/sports-massage-hero.png'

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
        title: 'Neck and shoulders locked from screens',
        description:
            'Laptop at chin height and a phone in the hand keep the upper traps and the muscles at the base of the skull holding your head forward for hours. Those two spots plus the upper back are where deep work usually starts. Pain or tingling into the arm needs a physiotherapist first.',
        image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1794348880/01-screen-neck-from-desk-work_z3lfzt.webp',
    },
    {
        title: 'The knot between your shoulder blades',
        description:
            'A burning band under the shoulder blade that stretching never reaches. It is often the mid-back muscles overstretched by rounded shoulders, so pressing the knot alone is not enough. We free the tight chest in front as well.',
        image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1794348414/06_knot-between-the-shoulder-blades_stefk1.webp',
    },
    {
        title: 'Lower back and hips after long sitting or commutes',
        description:
            'A long train or car commute keeps the hip flexors short and the glutes switched off, and the lower back takes the load. We work the hips and lower back together. Pain that shoots down the leg is a different problem and belongs with a physiotherapist.',
        image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1794348409/01_ache-after-desk-work_ectai2.webp',
    },
    {
        title: 'Lifting and carrying at home',
        description:
            'Carrying a child on one hip, or lifting toddlers, buckets and bags, overloads one side of the lower back, shoulder and neck. Tightness on one side only is common. Tell us which side at the start so the work is not spread evenly.',
        image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1794348409/02_back-caught-when-bending_erhkya.webp',
    },
    {
        title: 'Shoulder tight from a heavy bag or driving',
        description:
            'A laptop bag on one shoulder, or hours at the wheel with arms forward, shortens the chest and the front of the shoulder. Deep work can release that. If you cannot lift the arm, or the pain wakes you at night, see a physiotherapist before booking.',
        image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1785856298/image_2_V2_idovyw.webp',
    },
    {
        title: 'A spa massage that felt great and changed nothing',
        description:
            'Pressure set by preference and a standard routine usually relaxes you for a day or two. If the same spot is tight again by Wednesday, it was never assessed or worked on specifically. That gap is what deep tissue in a clinic is for.',
        image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1785856300/image-7_bpblht.webp',
    },
]

const redFlags = [
    'A past or current blood clot or DVT, or a calf that is swollen, warm or painful on one side',
    'Blood thinners or a bleeding disorder, because deep pressure can bruise badly',
    'A recent fracture, surgery or injury in the area',
    'Osteoporosis or a history of fragile bones',
    'Pregnancy: get your doctor\'s clearance and tell us when you book',
    'Varicose veins: we work around the affected area, never over it',
    'A skin infection, open wound, rash or sunburn in the area',
    'Fever or feeling unwell on the day',
    'Numbness, tingling, weakness or pain shooting into an arm or leg: physiotherapy first',
]

const visitSteps = [
    {
        icon: ClipboardCheck,
        number: '01',
        title: 'Your week, not just your pain',
        body: 'Hours you sit, your commute, sleep, where it hurts and what any scan said. Mention blood thinners, clots, surgery or pregnancy now. Women can ask for a female therapist, Vaishali Sonar, when booking.',
    },
    {
        icon: Scan,
        number: '02',
        title: 'Find where it really sits',
        body: 'A quick check of neck turn, shoulder reach, forward bend and hip rotation. A stiff neck is often tied to the upper back, and a tight lower back to the hips, so we pick the 2 to 3 areas that earn the deep work.',
    },
    {
        icon: Hand,
        number: '03',
        title: 'Warm up, then go deep',
        body: 'Light strokes first, then slow sustained pressure on the chosen areas, with trigger point work on knots. We check pressure with you throughout and stay at or below 4 out of 10 unless a plan says otherwise.',
    },
    {
        icon: Target,
        number: '04',
        title: 'Aftercare and a rebooking rhythm',
        body: 'What to expect over the next 48 hours, two or three drills for your desk, and when to come back. If we find nerve symptoms or anything beyond muscle, we say so and send you to physiotherapy.',
    },
]

const pressureLevels = [
    {
        range: '1 to 2',
        title: 'Light',
        body: 'Where every area starts. It warms the tissue and lets the therapist feel what is tight before going deeper.',
        light: '#0369A1',
        dark: '#38BDF8',
    },
    {
        range: '3 to 4',
        title: 'Working zone: good pain',
        body: 'Dull, intense, but you can breathe out slowly and the ache eases as we hold. This is where deep tissue work is done.',
        light: '#513394',
        dark: '#A78BFA',
    },
    {
        range: '5 and up',
        title: 'Too much',
        body: 'You brace, hold your breath or tense the very muscle we want released. The tissue guards and tightens, so we ease off.',
        light: '#B45309',
        dark: '#FBBF24',
    },
    {
        range: 'Stop',
        title: 'Sharp, burning, electric or travelling',
        body: 'Pain that shoots down an arm or leg, or feels like a nerve. Say "stop" and we leave that spot.',
        light: '#B91C1C',
        dark: '#F87171',
    },
]

const afterCare = [
    {
        title: 'Normal for 24 to 48 hours',
        items: [
            'A dull ache, like the day after an unfamiliar workout',
            'Tenderness when you press on the worked areas',
            'Round marks that fade over several days, if cupping was used',
        ],
    },
    {
        title: 'What helps',
        items: [
            'An easy walk and a warm shower',
            'Normal water intake',
            'No heavy training on the same area for a day or two',
        ],
    },
]

const afterCareWarning = [
    'Sharp or worsening pain',
    'Still strongly sore after about 72 hours',
    'Numbness, tingling or swelling',
    'Large or painful bruising',
]

const methods = [
    {
        icon: Hand,
        title: 'Deep tissue',
        short: 'Slow, firm pressure on the areas we chose.',
        body: 'Slow, sustained pressure into the deeper muscle layers of the areas chosen at assessment. Used on long-standing tightness, not as an all-over default.',
        light: '#513394',
        dark: '#A78BFA',
    },
    {
        icon: Crosshair,
        title: 'Trigger point therapy',
        short: 'Sustained pressure on a knot until it softens.',
        body: 'Held pressure on a knot until it softens. A knot in the upper trapezius can send an ache up into the head, and one in the glute can feel like pain down the back of the thigh.',
        light: '#B45309',
        dark: '#FBBF24',
    },
    {
        icon: Layers,
        title: 'Myofascial release',
        short: 'For sheet-like tightness deep pressure does not shift.',
        body: 'A slow held stretch of the fascia around the muscles. Used where tightness feels sheet-like across the upper back or hips and pressing harder does not change it.',
        light: '#0D9488',
        dark: '#2DD4BF',
    },
    {
        icon: CircleDot,
        title: 'Cupping, when indicated',
        short: 'For stubborn upper back areas, not every session.',
        body: 'Suction cups on stubborn areas such as the upper back, by therapists certified in cupping therapy. Used only when it fits, and it can leave round marks for several days.',
        light: '#0369A1',
        dark: '#38BDF8',
    },
    {
        icon: Activity,
        title: 'Mobility and desk changes',
        short: 'So the area is not loaded back into tightness.',
        body: 'Two or three drills and specific desk or commute changes, so the area is not loaded straight back into tightness within days.',
        light: '#BE185D',
        dark: '#F9A8D4',
    },
]

const timeline = [
    {
        label: 'A recent tight spell',
        range: 'Under 6 weeks',
        sessions: 'Often 2 to 4 sessions',
        body: 'A stiff neck after a bad week or a back that tightened after a trip. Usually responds quickly when no nerve symptoms are involved.',
    },
    {
        label: 'Months of desk tightness',
        range: '3 months or more',
        sessions: 'Usually 4 to 6, then every 2 to 4 weeks',
        body: 'Tissue that has been short for months needs a few closely spaced sessions, then maintenance, plus changes to the setup that caused it.',
    },
    {
        label: 'The same spot keeps returning',
        range: 'Back within weeks',
        sessions: 'Reviewed every session',
        body: 'If one spot tightens again each time, the cause is usually somewhere else. We reassess and may move you to physiotherapy for a movement plan.',
    },
]

const comparisonRows: ComparisonRow[] = [
    { icon: Users, label: 'Performed by', standard: 'Spa therapist, varies by shift', r3boot: 'Certified massage therapist in a clinic' },
    { icon: ClipboardCheck, label: 'Starts with', standard: 'A pressure preference form', r3boot: 'Your week, a movement check, safety screen' },
    { icon: Target, label: 'Coverage', standard: 'Same full-body routine for everyone', r3boot: 'Deep work on 2 to 3 chosen areas' },
    { icon: Layers, label: 'Techniques', standard: 'Long strokes with firmer pressure', r3boot: 'Deep tissue, trigger point, release, cupping' },
    { icon: Hand, label: 'Pressure', standard: '"Harder" or "softer"', r3boot: 'Called out on a scale, stopped on sharp pain' },
    { icon: TrendingUp, label: 'Goal', standard: 'Feel relaxed this evening', r3boot: 'The spot is still loose next week' },
]

const relatedReads = [
    { href: '/blog/sports-massage-vs-deep-tissue', tag: 'Compare', title: 'Sports massage vs deep tissue massage' },
    { href: '/blog/sports-massage-vs-spa-massage', tag: 'Compare', title: 'Sports massage vs spa massage: which do you need?' },
    { href: '/blog/how-often-sports-massage', tag: 'Frequency', title: 'How often should you get a massage?' },
    { href: '/blog/how-much-does-sports-massage-cost-in-mumbai', tag: 'Cost', title: 'How much does a massage cost in Mumbai?' },
]

const relatedServices = [
    {
        href: '/services/sports-massage',
        label: 'Sports massage in Mumbai',
        detail: 'Training recovery, gym load, pre and post-event timing',
    },
    {
        href: '/services/physiotherapy/back-pain',
        label: 'Physiotherapy for back pain',
        detail: 'Disc, nerve and pain that shoots into the leg',
    },
    {
        href: '/services/physiotherapy/neck-pain',
        label: 'Physiotherapy for neck pain',
        detail: 'Arm tingling, headaches from the neck, locked neck',
    },
    {
        href: '/back-pain-sports-massage-mumbai',
        label: 'Sports massage for back pain',
        detail: 'Hip flexors, glutes and the lower back chain',
    },
    {
        href: '/neck-shoulder-pain-sports-massage-mumbai',
        label: 'Sports massage for neck and shoulder pain',
        detail: 'Upper traps, shoulder blades and overhead load',
    },
]

const testimonials: Testimonial[] = [
    {
        name: 'Dharmesh Thakkar',
        meta: 'Google User · 8 reviews',
        ago: '3 months ago',
        quote: 'The deep tissue massage, cupping therapy, and ice water treatment helped relieve my body stiffness tremendously, while the sauna session left me feeling completely rejuvenated. Professional and well-equipped.',
    },
    {
        name: 'Namrata Doshi',
        meta: 'Local Guide · 12 reviews',
        ago: '1 month ago',
        avatar: '/images/Customer_Review/Namrata Doshi.png',
        quote: 'The team is highly professional, knowledgeable, and genuinely caring. From the initial assessment to the recovery plan, everything was clearly explained and tailored to my needs. Highly recommend R3BOOT.',
    },
    {
        name: 'Arjun',
        meta: 'Google User · 5 reviews',
        ago: '1 month ago',
        avatar: '/images/Customer_Review/Arjun.png',
        quote: 'Wonderful experience. It is one of those places you actually wait to visit again because the first time was so amazing. Highly recommended!',
    },
    {
        name: 'JugalKishore Shah',
        meta: 'Google User · 3 reviews',
        ago: '5 months ago',
        avatar: '/images/Customer_Review/JugalKishore Shah.png',
        quote: 'Excellent idea brought into reality. People will love to take benefit of it. Very professionally done. Keep it up and maintain high standard of services.',
    },
]

const massageTeam: TeamMember[] = [
    {
        name: 'Ganesh S. Gadhave',
        role: 'Pain Management & Sports Massage Therapist',
        credentials: 'Pain management and injury prevention',
        experience: 'Pain Management Specialist',
        description:
            'Ganesh focuses on injury prevention and recovery. His approach emphasises long-term physical resilience rather than short-term relief.',
        image: '/images/trainer2/Trainers/Dr. Ganesh S. Gadhave.webp',
        profileSlug: 'ganesh-gadhave',
        stats: { years: 'Pain', yearsLabel: 'Management', rating: '5.0 ★' },
    },
    {
        name: 'Akshay Anil Nalawde',
        role: 'Sports Massage Therapist',
        credentials: 'Certified in Cupping Therapy',
        experience: '1,000+ Athletes Treated',
        description:
            'Certified in Cupping Therapy and muscle recovery. He has worked with over 1,000 athletes to reduce muscle stiffness and support faster recovery from training loads.',
        image: '/images/trainer2/Trainers/Akshay Anil Nalawde.webp',
        profileSlug: 'akshay-nalawde',
        stats: { years: '1,000+', yearsLabel: 'Athletes Treated', rating: '5.0 ★' },
    },
    {
        name: 'Vaishali Sonar',
        role: 'Sports Massage Therapist',
        credentials: 'Cupping Therapy Level 1 & 2 Certified',
        experience: "Women's Sports Massage Specialist",
        description:
            'Certified in Cupping Therapy (Level 1 and 2). Treats women who prefer a female therapist, with sessions built around the general population as well as female athletes.',
        image:
            'https://res.cloudinary.com/dj7bot2uc/image/upload/v1771404920/aanya-rao-womens-sports-massage-specialist-mumbai_agreyq.avif',
        profileSlug: 'vaishali-sonar',
        stats: { years: 'L1&2', yearsLabel: 'Cupping Certified', rating: '5.0 ★' },
    },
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

export default function DeepTissueMassagePage() {
    return (
        <main className="ct-page min-h-screen bg-white dark:bg-[#0A0A0A] pb-24 md:pb-0">

            {/* ─── DESKTOP HERO ─── */}
            <section className="hidden md:flex flex-col bg-black overflow-hidden pt-20 lg:pt-24" style={{ minHeight: '88vh' }}>
                <div className="relative flex flex-1 flex-col">
                    {/* Photo sits on the right; text stays on solid black at left. */}
                    <div className="absolute inset-y-0 right-0 w-[58%] xl:w-[54%]">
                        <Image
                            src={HERO_IMAGE}
                            alt="Deep tissue massage on a client's back at R3BOOT Dadar, Mumbai"
                            fill
                            className="object-cover"
                            style={{ objectPosition: '68% center' }}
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
                            <Link href="/services/sports-massage" className="hover:text-white transition-colors">
                                Sports Massage
                            </Link>
                            <span className="mx-2">/</span>
                            <span className="text-white/80">Deep Tissue Massage</span>
                        </nav>
                        <p className="text-[#A78BFA] text-[11px] font-black tracking-[0.25em] uppercase mb-4">
                            Neck&nbsp;&nbsp;•&nbsp;&nbsp;Upper back&nbsp;&nbsp;•&nbsp;&nbsp;Lower back&nbsp;&nbsp;•&nbsp;&nbsp;Hips
                        </p>
                        <h1 className="text-5xl lg:text-6xl xl:text-[4.25rem] font-black text-white tracking-tight leading-[1.04] mb-5">
                            Deep Tissue Massage in <span className="text-[#A78BFA]">Dadar, Mumbai</span>
                        </h1>
                        <p className="text-[17px] text-white/65 max-w-md leading-relaxed mb-6">
                            A stiff neck, a knotted upper back or a lower back that never loosens? Slow, firm work on the exact spot, by a certified therapist.
                        </p>
                        <HeroReviewProof onDark className="mb-7" />
                        <CallbackForm
                            source="deep-tissue-massage-hero"
                            concerns={['Stiff neck and shoulders', 'Upper back knots', 'Lower back tightness', 'Hips and glutes', 'Tightness all over']}
                            whatsappHref={WA_HREF}
                            fixedClinic="Dadar"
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
                            alt="Deep tissue massage on a client's back at R3BOOT Dadar, Mumbai"
                            fill
                            className="object-cover"
                            style={{ objectPosition: 'center 50%' }}
                            sizes="(max-width: 768px) 100vw, 0px"
                            priority
                        />
                    </div>
                    <nav aria-label="Breadcrumb" className="mt-6 mb-3 text-[12px] font-bold text-gray-400 dark:text-white/40">
                        <Link href="/services/sports-massage" className="hover:text-[#513394] dark:hover:text-[#A78BFA]">
                            Sports Massage
                        </Link>
                        <span className="mx-2">/</span>
                        <span className="text-gray-600 dark:text-white/70">Deep Tissue Massage</span>
                    </nav>
                    <h2 className="text-[2rem] font-black text-gray-900 dark:text-white tracking-tight leading-[1.1] mb-4">
                        Deep Tissue Massage in <span className="text-[#513394] dark:text-[#A78BFA]">Dadar, Mumbai</span>
                    </h2>
                    <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-7">
                        A stiff neck, a knotted upper back or a lower back that never loosens? Slow, firm work on the exact spot, by a certified therapist.
                    </p>
                    {/* Form sits on a dark card so its white-on-dark fields stay readable in light mode. */}
                    <div className="rounded-2xl bg-[#120C22] [&>form]:max-w-none [&>form]:border-0 [&>div]:max-w-none">
                        <CallbackForm
                            source="deep-tissue-massage-hero-mobile"
                            concernLabel="Where does it feel tight?"
                            concerns={['Stiff neck and shoulders', 'Upper back knots', 'Lower back tightness', 'Hips and glutes', 'Tightness all over']}
                            whatsappHref={WA_HREF}
                            fixedClinic="Dadar"
                        />
                    </div>
                    <HeroReviewProof className="mt-7 mb-2" />
                </div>
            </section>

            {/* ─── WHO IT HELPS / WHERE IT HURTS (accordion) ─── */}
            <PainPointsSection
                points={painPoints}
                eyebrow="WHO IT HELPS //"
                heading="Is deep tissue massage right for your tightness"
                intro="It suits muscle-driven stiffness that has been there for weeks or months. It does not suit nerve pain, fresh injuries or the days before an event. Find yourself below."
            />

            {/* ─── ROUTE TO SPORTS MASSAGE (different reader, different timing rules) ─── */}
            <section className="bg-[#F8F9FA] dark:bg-[#080808] pb-12 sm:pb-16 -mt-6">
                <div className="container mx-auto px-5 sm:px-6 lg:px-8">
                    <Link
                        href="/services/sports-massage"
                        className="group flex items-center justify-between gap-4 p-5 sm:p-6 rounded-2xl bg-white dark:bg-white/[0.04] border border-gray-100 dark:border-white/[0.08] hover:border-[#513394]/40 transition-colors"
                    >
                        <div>
                            <p className="font-black text-gray-900 dark:text-white">Training for a race, match or heavy gym block?</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                Timing around training changes what depth is right. That is sports massage, and it has its own page.
                            </p>
                        </div>
                        <span className="text-[#513394] dark:text-[#A78BFA] font-black shrink-0 transition-transform group-hover:translate-x-0.5">→</span>
                    </Link>
                </div>
            </section>

            {/* ─── RED FLAGS ─── */}
            <section id="red-flags" className="pt-2 sm:pt-4 pb-12 sm:pb-20 bg-[#F8F9FA] dark:bg-[#080808]">
                <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-7xl">
                    {/* Mobile: collapsed, emergency line always visible */}
                    <details className="md:hidden group rounded-2xl border border-amber-200 dark:border-amber-400/25 bg-amber-50 dark:bg-amber-400/[0.06]">
                        <summary className="flex items-start gap-3 p-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                            <AlertTriangle className="w-5 h-5 text-amber-700 dark:text-amber-300 shrink-0 mt-0.5" strokeWidth={2} />
                            <span className="min-w-0 flex-1">
                                <span className="block font-black text-gray-900 dark:text-white text-[15px] leading-snug">
                                    Who should not have deep tissue massage
                                </span>
                                <span className="block text-[14px] text-gray-600 dark:text-white/60 leading-snug mt-1">
                                    Chest pain with breathlessness, or a swollen one-sided calf, needs a doctor the same day.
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
                                We ask about every one of these at the start, and skip an area, change the pressure or refer you when needed.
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
                                <h3 className="font-black text-gray-900 dark:text-white text-lg mb-2">
                                    Who should not have deep tissue massage, or needs clearance first
                                </h3>
                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 mb-4">
                                    {redFlags.map((f) => (
                                        <li key={f} className="flex gap-2.5 text-sm text-gray-700 dark:text-white/75 leading-relaxed">
                                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" aria-hidden />
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                                <p className="text-sm text-gray-500 dark:text-white/50 leading-relaxed">
                                    Chest pain with breathlessness, or a swollen one-sided calf, needs a doctor the same day. We ask about every
                                    one of these at the start of your session, and skip an area, change the pressure or refer you when needed.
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
                            {MASSAGE_SESSION_MINUTES} minutes, shaped by what we find. You leave knowing where the tightness sits and what to change so it does not return.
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

            {/* ─── PRESSURE AND SORENESS ─── */}
            <section id="pressure" className="py-12 sm:py-20 lg:py-28 bg-white dark:bg-[#0A0A0A]">
                <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-6xl">
                    <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-14">
                        <SectionEyebrow>PRESSURE AND SORENESS //</SectionEyebrow>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-4">
                            Does deep tissue massage <span className="text-[#513394] dark:text-[#8B5CF6]">hurt?</span>
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed">
                            It should feel intense, never alarming. Use three words during the session: &quot;lighter&quot;, &quot;stay here&quot; or &quot;stop&quot;.
                            More pressure is not more treatment. Muscles that brace against pressure tighten, they do not release.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-start">
                        {/* Pressure scale */}
                        <div>
                            <p className="text-[12px] font-black tracking-[0.2em] uppercase text-[#513394] dark:text-[#A78BFA] mb-3">
                                The pressure scale, 0 to 10
                            </p>
                            <div className="flex flex-col gap-3">
                                {pressureLevels.map((lvl) => (
                                    <div
                                        key={lvl.title}
                                        className="flex gap-4 items-start px-4 py-3.5 sm:p-5 rounded-2xl bg-[#F8F9FA] dark:bg-white/[0.04] border border-gray-100 dark:border-white/[0.06]"
                                        style={{ '--pc': lvl.light, '--pcd': lvl.dark } as React.CSSProperties}
                                    >
                                        <span className="shrink-0 min-w-[3.75rem] text-center text-[12px] font-black tracking-wide rounded-full px-2.5 py-1.5 leading-none bg-[color-mix(in_srgb,var(--pc)_10%,transparent)] dark:bg-[color-mix(in_srgb,var(--pcd)_15%,transparent)] text-[var(--pc)] dark:text-[var(--pcd)]">
                                            {lvl.range}
                                        </span>
                                        <div className="min-w-0">
                                            <h3 className="text-[15px] sm:text-base font-bold text-gray-900 dark:text-white mb-0.5 sm:mb-1">{lvl.title}</h3>
                                            <p className="text-gray-600 dark:text-gray-400 text-[14px] sm:text-sm leading-relaxed">{lvl.body}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <p className="text-[14px] text-gray-500 dark:text-gray-400 leading-relaxed mt-4">
                                Our working ceiling is 4 out of 10 unless a rehab plan says otherwise.
                            </p>
                        </div>

                        {/* After the session */}
                        <div>
                            <p className="text-[12px] font-black tracking-[0.2em] uppercase text-[#513394] dark:text-[#A78BFA] mb-3">
                                Soreness after the session
                            </p>
                            <div className="flex flex-col gap-3">
                                {afterCare.map((card) => (
                                    <div
                                        key={card.title}
                                        className="px-4 py-4 sm:p-6 rounded-2xl bg-[#F8F9FA] dark:bg-white/[0.04] border border-gray-100 dark:border-white/[0.06]"
                                    >
                                        <h3 className="text-[15px] sm:text-base font-bold text-gray-900 dark:text-white mb-2">{card.title}</h3>
                                        <ul className="space-y-1.5">
                                            {card.items.map((item) => (
                                                <li key={item} className="flex gap-2.5 text-[14px] sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                                                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#513394] dark:bg-[#A78BFA] shrink-0" aria-hidden />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                                <div className="px-4 py-4 sm:p-6 rounded-2xl border border-amber-200 dark:border-amber-400/25 bg-amber-50 dark:bg-amber-400/[0.06]">
                                    <h3 className="flex items-center gap-2 text-[15px] sm:text-base font-bold text-gray-900 dark:text-white mb-2">
                                        <AlertTriangle className="w-4 h-4 text-amber-700 dark:text-amber-300 shrink-0" strokeWidth={2} />
                                        Not normal: message us
                                    </h3>
                                    <ul className="space-y-1.5">
                                        {afterCareWarning.map((item) => (
                                            <li key={item} className="flex gap-2.5 text-[14px] sm:text-sm text-gray-700 dark:text-white/75 leading-relaxed">
                                                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" aria-hidden />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── METHODS ─── */}
            <section id="techniques" className="py-12 sm:py-24 lg:py-32 bg-[#F8F9FA] dark:bg-[#0D0D0D]">
                <div className="container mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-16">
                        <SectionEyebrow>TECHNIQUES //</SectionEyebrow>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-4 leading-tight">
                            What is in a deep tissue <span className="text-[#513394] dark:text-[#8B5CF6]">session?</span>
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed">
                            Deep tissue is one tool, not the whole hour. A session is built from the techniques below depending on what the
                            assessment finds, so not every client gets every one. For how this differs from a full sports massage, read{' '}
                            <Link href="/blog/sports-massage-vs-deep-tissue" className="font-bold text-[#513394] dark:text-[#A78BFA] hover:underline">
                                sports massage vs deep tissue
                            </Link>
                            .
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 md:gap-10 lg:gap-24 items-start max-w-7xl mx-auto">
                        <div className="relative rounded-2xl sm:rounded-[2.5rem] overflow-hidden aspect-video md:aspect-[4/5] w-full shadow-xl md:shadow-2xl mb-6 md:mb-0 lg:sticky lg:top-28">
                            <Image
                                src="https://res.cloudinary.com/dj7bot2uc/image/upload/v1771404921/womens-sports-massage-session-r3boot-mumbai_pgzvnr.avif"
                                alt="Hands-on massage session in the treatment room at R3BOOT Dadar, Mumbai"
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/25" />
                            <div className="hidden md:block absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8">
                                <p className="text-white text-lg sm:text-xl font-black tracking-tight leading-tight mb-3">
                                    Hands-on deep tissue work at R3BOOT
                                </p>
                                <div className="flex flex-col gap-2">
                                    {['Certified massage therapists, in a clinic', 'Physiotherapy under the same roof if you need it'].map((point) => (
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
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── SESSION RANGES ─── */}
            <section id="timeline" className="py-12 sm:py-20 lg:py-24 bg-white dark:bg-[#0A0A0A]">
                <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-6xl">
                    <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-12">
                        <SectionEyebrow>HOW OFTEN //</SectionEyebrow>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-4">
                            How many sessions <span className="text-[#513394] dark:text-[#8B5CF6]">will I need?</span>
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed">
                            Typical ranges, not a promise. Do not book deep work on the same area more often than every 48 to 72 hours. Your own
                            estimate comes after the first session.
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
                    <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6 leading-relaxed">
                        Desk tightness comes back if the desk does not change. See{' '}
                        <Link href="/services/physiotherapy/back-pain" className="font-bold text-[#513394] dark:text-[#A78BFA] hover:underline">
                            back pain physiotherapy →
                        </Link>
                        <span className="mx-2 text-gray-300 dark:text-white/20">|</span>
                        <Link href="/services/physiotherapy/neck-pain" className="font-bold text-[#513394] dark:text-[#A78BFA] hover:underline">
                            neck pain physiotherapy →
                        </Link>
                        <span className="mx-2 text-gray-300 dark:text-white/20">|</span>
                        <Link href="/services/sports-massage" className="font-bold text-[#513394] dark:text-[#A78BFA] hover:underline">
                            sports massage for training →
                        </Link>
                    </p>
                </div>
            </section>

            {/* ─── COMPARISON (desktop only: the 2-column table is too dense on a phone) ─── */}
            <div className="hidden md:block">
                <ComparisonSection
                    rows={comparisonRows}
                    headingLead="Firm pressure is easy to find."
                    headingAccent="The right spot is the work."
                    intro={`A spa can give you pressure. A clinic session asks where, why and how much first. Full body deep tissue in ${MASSAGE_SESSION_MINUTES} minutes is rushed, so we go deeper on fewer areas. ${MASSAGE_PRICE_LABEL} per session.`}
                />
            </div>

            {/* ─── TEAM ─── */}
            <TeamSectionDemo members={massageTeam} />

            {/* ─── REVIEWS ─── */}
            <section className="py-12 md:py-20 lg:py-28 bg-white dark:bg-[#0A0A0A]">
                <div className="container mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="text-center max-w-xl mx-auto mb-8 sm:mb-14">
                        <SectionEyebrow>CLIENT STORIES //</SectionEyebrow>
                        <h2 className="text-[26px] sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight">What clients say</h2>
                    </div>
                    <TestimonialsCarousel testimonials={testimonials} />
                </div>
            </section>

            {/* ─── LOCATION ─── */}
            <LocationSection />

            {/* ─── FAQ ─── */}
            <FAQSection faqs={deepTissueMassageFaqs} layout="grid" />

            {/* ─── CTA ─── */}
            <section className="py-14 lg:py-20 px-4 bg-white dark:bg-[#0A0A0A]">
                <div
                    className="relative max-w-6xl mx-auto rounded-3xl overflow-hidden px-6 py-10 sm:px-12 sm:py-14 text-center"
                    style={{ background: 'linear-gradient(135deg, #2a0d6e 0%, #1a0850 55%, #110638 100%)' }}
                >
                    <div className="absolute top-0 right-0 w-56 h-56 rounded-full blur-[70px] opacity-30 pointer-events-none" style={{ background: '#7c3aed' }} />
                    <div className="relative">
                        <h2 className="text-[26px] sm:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight mb-3">
                            Tell us where it is tight. <span className="text-[#A78BFA]">We will find why.</span>
                        </h2>
                        <p className="text-white/60 text-[14px] sm:text-lg leading-relaxed mb-7 max-w-xl mx-auto">
                            {MASSAGE_SESSION_MINUTES}-minute session with assessment: {MASSAGE_PRICE_LABEL}. Mention any item from the safety list when you book.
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
                                className="inline-flex items-center justify-center gap-2 border border-white/25 text-white font-bold rounded-full px-8 py-3.5 text-[15px] tracking-wide hover:bg-white/10 transition-colors"
                            >
                                WhatsApp
                            </a>
                        </div>
                        <p className="text-white/35 text-[10px] tracking-[0.2em] uppercase mt-5">Dadar East</p>
                    </div>
                </div>
            </section>

            {/* ─── RELATED ─── */}
            <section aria-labelledby="related-heading" className="py-12 sm:py-20 bg-white dark:bg-[#0A0A0A] border-t border-gray-100 dark:border-white/[0.06]">
                <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-6xl">
                    <h2 id="related-heading" className="text-[24px] sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight mb-7 sm:mb-10">
                        Keep reading
                    </h2>
                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
                        <div>
                            <p className="text-[12px] font-black tracking-[0.2em] uppercase text-[#513394] dark:text-[#A78BFA] mb-3">
                                Deep tissue guides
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
                                Something else going on?
                            </p>
                            <ul className="flex flex-wrap gap-2 lg:grid lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-gray-100 lg:dark:divide-white/[0.08] lg:border-y lg:border-gray-100 lg:dark:border-white/[0.08]">
                                {relatedServices.map((c) => (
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

            <ServiceSchema
                serviceName="Deep Tissue Massage Mumbai"
                description={DESCRIPTION}
                serviceUrl={`https://www.r3boot.in${PAGE_PATH}`}
            />
            <FAQSchema faqs={deepTissueMassageFaqs} />
            <BreadcrumbSchema
                items={[
                    { name: 'Home', url: '/' },
                    { name: 'Services', url: '/services' },
                    { name: 'Sports Massage', url: '/services/sports-massage' },
                    { name: 'Deep Tissue Massage', url: PAGE_PATH },
                ]}
            />
        </main>
    )
}
