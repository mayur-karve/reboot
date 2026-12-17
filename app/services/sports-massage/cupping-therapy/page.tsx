import Image from 'next/image'
import Link from 'next/link'
import { Metadata } from 'next'
import {
    ClipboardCheck,
    Hand,
    CircleDot,
    Move,
    Activity,
    Zap,
    Dumbbell,
    AlertTriangle,
    Check,
    X,
    Stethoscope,
    ShieldCheck,
    UserCheck,
    Layers,
    Clock,
    Target,
} from 'lucide-react'
import { FAQSection } from '@/components/faq-section'
import ServiceSchema from '@/components/schema/ServiceSchema'
import FAQSchema from '@/components/schema/FAQSchema'
import BreadcrumbSchema from '@/components/schema/BreadcrumbSchema'
import { TeamSectionDemo, type TeamMember } from '@/app/services-demo/contrast-therapy/TeamSectionDemo'
import { CallbackForm } from '@/components/physio/CallbackForm'
import { HeroReviewProof } from '@/components/physio/HeroReviewProof'
import { cuppingTherapyFaqs } from '@/lib/faqs/cupping-therapy'
import {
    MASSAGE_PRICE_LABEL,
    MASSAGE_SESSION_MINUTES,
} from '@/lib/massage/pricing'
import { TestimonialsCarousel } from '@/app/services/physiotherapy/TestimonialsCarousel'
import { LocationSection } from '@/app/services/sports-massage/LocationSection'
import { PainPointsSection, type PainPoint } from '@/app/services/physiotherapy/PainPointsSection'
import { ComparisonSection, type ComparisonRow } from '@/app/services/physiotherapy/ComparisonSection'

const PAGE_PATH = '/services/sports-massage/cupping-therapy'
const PHONE = '+919702368612'
const WA_HREF = `https://wa.me/919702368612?text=${encodeURIComponent(
    'Hi R3BOOT, I would like to book a sports massage with cupping at Dadar.',
)}`

// Image still to be shot: a real R3BOOT cupping session. Until then this is the shared
// cupping photo already used on /sports-massage-runners-mumbai.
const HERO_IMAGE =
    'https://res.cloudinary.com/dj7bot2uc/image/upload/v1771404921/cupping-therapy-sports-massage-mumbai_poqr2z.avif'

// Title: query first, then the differentiator searchers are really asking about.
const TITLE = 'Cupping Therapy in Mumbai | Dry Cupping, Not Hijama | R3BOOT'
// Description: hook, what happens, price, clinic.
const DESCRIPTION = `Dry cupping, not Hijama: no cuts, no blood. Used inside a ${MASSAGE_SESSION_MINUTES}-minute sports massage by certified therapists, no separate fee. ${MASSAGE_PRICE_LABEL} per session. Dadar East.`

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

const CONCERNS = [
    'Tight upper back or lats',
    'Neck and shoulders',
    'Calves or hamstrings',
    'Lower back or hips',
    'Not sure, want advice',
]

// PLACEHOLDER images are flagged in comments. Swap for real shots when available.
const painPoints: PainPoint[] = [
    {
        title: 'Tight lats and traps after heavy pulling days',
        description:
            'Rows, pull-ups and deadlifts leave the lats and upper traps locked, and a foam roller only reaches the surface. Cups lift the tissue instead of pressing into it, which is why lifters often feel it let go where hands alone struggle.',
        // PLACEHOLDER: shows the shoulder. Better: a lifter holding the upper back or lat after a pull session.
        image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1785856298/image_2_V2_idovyw.webp',
    },
    {
        title: 'A knot between the shoulder blades',
        description:
            'The classic laptop-week knot, worse after a long Mumbai commute. Cupping over the upper back is one of the most common places we use it, usually after hands-on work has found the tightest spot.',
        image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1794348414/06_knot-between-the-shoulder-blades_stefk1.webp',
    },
    {
        title: 'Neck and shoulders stuck after a desk day',
        description:
            'Neck and shoulder pain is where the research on cupping is strongest, and still only for short-term relief. We use it to make the area easier to move, then work on why it keeps tightening.',
        image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1785856299/image-4_q31xrd.webp',
    },
    {
        title: 'Heavy legs from running or cricket',
        description:
            'Tight calves and hamstrings after Marine Drive long runs, marathon blocks or a weekend of nets at Shivaji Park. Cups can be left on or glided along the muscle, and we can move your ankle or knee with cups on.',
        // PLACEHOLDER: shows the cupping photo. Better: a runner or cricketer with cups on the calf or hamstring.
        image: HERO_IMAGE,
    },
    {
        title: 'Tight lower back and outer hips',
        description:
            'After long runs, squats or hours of sitting, the glutes, outer hip and lower back can feel like one block. We only use cups here once the spine is cleared for massage, and not if the pain is sharp or travels down the leg.',
        // PLACEHOLDER: shows hand on lower back. Better: lifter or runner with a cupped glute or outer thigh.
        image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1785856300/image-7_bpblht.webp',
    },
    {
        title: 'You saw the marks on Phelps and wondered',
        description:
            'Round marks became famous at the 2016 Rio Olympics. Curiosity is a fair reason to ask, and so is asking what it can and cannot do. We will tell you honestly, and we will also tell you when it is not worth doing.',
        // PLACEHOLDER: same cupping photo as above. Better: close-up of faded cupping marks on a back, no face.
        image: HERO_IMAGE,
    },
]

const hijamaVsSports = {
    hijama: {
        title: 'Hijama (wet cupping)',
        sub: 'A traditional practice, mainly Unani and Islamic medicine',
        points: [
            'Small cuts are made in the skin, then cups draw blood',
            'Usually done on a schedule, which is where "every 3 months" comes from',
            'Done by Hijama practitioners at dedicated centres',
            'Right if you want the tradition itself',
        ],
    },
    sports: {
        title: 'Sports cupping at R3BOOT',
        sub: 'Dry cupping on intact skin, inside a sports massage',
        points: [
            'No cuts, no blood, no fire. Skin stays closed',
            'Used when your assessment supports it, not by default',
            'Static cups for a few minutes, or moving cups with oil',
            'Aimed at tight muscle and short-term pain relief',
        ],
    },
}

const redFlags = [
    'You take blood thinners or have a bleeding disorder',
    'You have had a DVT, or a calf that is hot, swollen and painful (see a doctor the same day)',
    'Varicose veins in the area, or a recent fracture or injury over it',
    'A skin infection, eczema, sunburn or fragile skin in the area',
    'A fever, or you feel unwell',
    'Diabetes with slow skin healing',
    'Pregnancy: we do not cup the abdomen or lower back',
    'Sharp, radiating pain, numbness or tingling: physiotherapy first',
]

const visitSteps = [
    {
        icon: ClipboardCheck,
        number: '01',
        title: 'Screen and decide',
        body: 'Training week, where it is tight, any medicines or skin conditions, and a quick check of how you move. If cups are not right for you, we say so and do massage only.',
    },
    {
        icon: Hand,
        number: '02',
        title: 'Hands-on first',
        body: 'Warm-up and targeted deep tissue or trigger point work on what the assessment found. Cups come after this, on the area that is still stuck.',
    },
    {
        icon: CircleDot,
        number: '03',
        title: 'Cups on, you steer the suction',
        body: 'Expect a firm pull and tightness under each cup. Suction is adjustable, so tell us "less" or "more". Static cups stay a few minutes. Moving cups glide with oil, and we can have you move the joint.',
    },
    {
        icon: Target,
        number: '04',
        title: 'Marks and aftercare plan',
        body: 'We tell you what the marks will look like and how long they last. You leave knowing what to avoid today, and whether to book again or see physio.',
    },
]

const methods = [
    {
        icon: CircleDot,
        title: 'Static cupping',
        short: 'Cups stay put for a few minutes on a tight area.',
        body: 'Cups are placed and left for a few minutes over a tight area such as the upper back or outer thigh. Suction is set to what you tolerate, and lighter if marks matter to you this week.',
        light: '#513394',
        dark: '#A78BFA',
    },
    {
        icon: Move,
        title: 'Moving cupping',
        short: 'Cups glide along the muscle with oil.',
        body: 'Cups are glided along the muscle over oil. It feels like a deep drag rather than a hold, and it usually leaves lighter marks, which is why we pick it before weddings, shoots and events.',
        light: '#0369A1',
        dark: '#38BDF8',
    },
    {
        icon: Activity,
        title: 'Cups with joint movement',
        short: 'Cups stay on while you move the joint.',
        body: 'With cups left on a calf, hamstring or shoulder, we guide the joint through its range. Useful when a muscle feels fine lying down and tight only when you move.',
        light: '#0D9488',
        dark: '#2DD4BF',
    },
    {
        icon: Hand,
        title: 'Sports massage first, cups second',
        short: 'Hands find the problem, cups are the add-on.',
        body: `Every cupping session is a ${MASSAGE_SESSION_MINUTES}-minute sports massage. Hands find the tightest spot, and cups are added only if they will help. If they will not, you still get a full massage.`,
        light: '#B45309',
        dark: '#FBBF24',
    },
    {
        icon: Zap,
        title: 'Dry needling or physio instead',
        short: 'When the pain is a specific knot or an injury.',
        body: 'For one stubborn trigger point, dry needling by a physiotherapist is often the sharper tool. For pain that came from an injury or travels down a limb, a physiotherapy assessment comes before cups.',
        light: '#BE185D',
        dark: '#F9A8D4',
    },
    {
        icon: Dumbbell,
        title: 'Foam rolling between visits',
        short: 'The thing you do yourself on non-massage days.',
        body: 'Foam rolling presses into the muscle and costs nothing, so it is what you do between visits. Cups lift the tissue instead. They are not rivals, and neither replaces strength work.',
        light: '#7C3AED',
        dark: '#C4B5FD',
    },
]

const timeline = [
    {
        label: 'One-off or event week',
        range: 'Tight week, race, match',
        sessions: 'Often one session',
        body: 'Cups on the tightest area inside a normal sports massage. We plan marks around your event, and skip heavy cupping close to a race or match.',
    },
    {
        label: 'During a training block',
        range: 'Marathon, HYROX, strength phase',
        sessions: 'Spaced by how marks fade',
        body: 'Fits on lighter training days. We wait for marks to fade before cupping the same patch again, so it is not a weekly habit on one spot.',
    },
    {
        label: 'Same spot keeps tightening',
        range: 'Returns every few weeks',
        sessions: 'Reviewed every visit',
        body: 'Cups settle the tissue for a few days. If the area keeps tightening, we look at why it is overloaded, and bring in physiotherapy and strength work.',
    },
]

const comparisonRows: ComparisonRow[] = [
    { icon: Layers, label: 'Type of cupping', standard: 'Dry, wet and fire cupping often mixed on one menu', r3boot: 'Dry cupping only: static and moving' },
    { icon: ShieldCheck, label: 'Skin', standard: 'May involve cuts or heat', r3boot: 'No cuts, no blood, no fire' },
    { icon: Stethoscope, label: 'Assessment', standard: 'Cups applied to everyone', r3boot: 'Screened first, used only when it helps' },
    { icon: UserCheck, label: 'Therapist', standard: 'Not always a named, certified person', r3boot: 'Akshay or Vaishali, both cupping certified' },
    { icon: Clock, label: 'Marks', standard: 'Not usually planned around your week', r3boot: 'Lighter suction or moving cups before events' },
    { icon: Target, label: 'Price', standard: 'Often a separate add-on fee', r3boot: 'Included in the massage session price' },
]

const cuppingTeam: TeamMember[] = [
    {
        name: 'Akshay Anil Nalawde',
        role: 'Sports Massage Therapist',
        credentials: 'Certified in Cupping Therapy',
        experience: '1000+ Athletes Treated',
        description:
            'Certified in Cupping Therapy and muscle recovery. He has worked with over 1,000 athletes to reduce muscle stiffness and support faster recovery from training loads.',
        image: '/images/trainer2/Trainers/Akshay Anil Nalawde.webp',
        profileSlug: 'akshay-nalawde',
        stats: { years: '1000+', yearsLabel: 'Athletes Treated', rating: '5.0 ★' },
    },
    {
        name: 'Vaishali Sonar',
        role: 'Sports Massage Therapist',
        credentials: 'Cupping Therapy Level 1 & 2 Certified',
        experience: "Women's Sports Massage Specialist",
        description:
            'Certified in Cupping Therapy (Level 1 and 2). Specialises in sports massage for female athletes and the general population. Women who prefer a female therapist can ask for her when booking.',
        image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1771404920/aanya-rao-womens-sports-massage-specialist-mumbai_agreyq.avif',
        profileSlug: 'vaishali-sonar',
        stats: { years: 'L1&2', yearsLabel: 'Cupping Certified', rating: '5.0 ★' },
    },
]

const relatedReads = [
    { href: '/blog/cupping-therapy-sports-massage-mumbai', tag: 'Research', title: 'Cupping therapy with sports massage: what the research shows' },
    { href: '/blog/how-much-does-sports-massage-cost-in-mumbai', tag: 'Cost', title: 'How much does a sports massage cost in Mumbai?' },
    { href: '/blog/sports-massage-techniques-mumbai', tag: 'Techniques', title: '5 sports massage techniques: which one do you need?' },
    { href: '/blog/womens-sports-massage-mumbai-female-therapist', tag: 'Women', title: 'Sports massage for women: booking a female therapist' },
]

// Real Google reviews already used on /services/sports-massage. The cupping one comes first.
// Avatars are left out where the repo avatar does not belong to the reviewer.
const testimonials = [
    {
        name: 'Dharmesh Thakkar',
        meta: 'Google User · 8 reviews',
        ago: '3 months ago',
        quote:
            'The deep tissue massage, cupping therapy, and ice water treatment helped relieve my body stiffness tremendously, while the sauna session left me feeling completely rejuvenated. Professional and well-equipped.',
    },
    {
        name: 'Namrata Doshi',
        meta: 'Local Guide · 12 reviews',
        ago: '1 month ago',
        avatar: '/images/Customer_Review/Namrata Doshi.png',
        quote:
            'The team is highly professional, knowledgeable, and genuinely caring. From the initial assessment to the recovery plan, everything was clearly explained and tailored to my needs. Highly recommend R3BOOT.',
    },
    {
        name: 'Chandrakant Chande',
        meta: 'Local Guide · 24 reviews',
        ago: '2 months ago',
        quote:
            'Reboot team was wonderful. Navigated me through the entire contrast therapy experience with great insights. My body also feels lighter and better. Would definitely recommend this place for someone looking for good recovery.',
    },
    {
        name: 'Arjun',
        meta: 'Google User · 5 reviews',
        ago: '1 month ago',
        avatar: '/images/Customer_Review/Arjun.png',
        quote:
            'Wonderful experience. It is one of those places you actually wait to visit again because the first time was so amazing. Highly recommended!',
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

export default function CuppingTherapyPage() {
    return (
        <main className="ct-page min-h-screen bg-white dark:bg-[#0A0A0A]">

            {/* ─── DESKTOP HERO ─── */}
            <section className="hidden md:flex flex-col bg-black overflow-hidden pt-20 lg:pt-24" style={{ minHeight: '88vh' }}>
                <div className="relative flex flex-1 flex-col">
                    {/* Photo sits on the right; text stays on solid black at left. */}
                    <div className="absolute inset-y-0 right-0 w-[58%] xl:w-[54%]">
                        <Image
                            src={HERO_IMAGE}
                            alt="Dry cupping cups on a client's upper back during a sports massage at R3BOOT Dadar, Mumbai"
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
                            <Link href="/services/sports-massage" className="hover:text-white transition-colors">
                                Sports Massage
                            </Link>
                            <span className="mx-2">/</span>
                            <span className="text-white/80">Cupping Therapy</span>
                        </nav>
                        <p className="text-[#A78BFA] text-[11px] font-black tracking-[0.25em] uppercase mb-4">
                            Dry cupping&nbsp;&nbsp;•&nbsp;&nbsp;Not Hijama&nbsp;&nbsp;•&nbsp;&nbsp;Dadar East
                        </p>
                        <h1 className="text-5xl lg:text-6xl xl:text-[4.25rem] font-black text-white tracking-tight leading-[1.04] mb-5">
                            <span className="text-[#A78BFA]">Cupping Therapy</span> in Dadar, Mumbai
                        </h1>
                        <p className="text-[17px] text-white/65 max-w-md leading-relaxed mb-6">
                            Tight lats, traps, calves or hamstrings? Dry cupping inside a sports massage. No cuts, no blood. {MASSAGE_PRICE_LABEL} per session, no separate cupping fee.
                        </p>
                        <HeroReviewProof onDark className="mb-7" />
                        <CallbackForm
                            source="cupping-therapy-hero"
                            concerns={CONCERNS}
                            concernLabel="Where is it tight?"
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
                            alt="Dry cupping cups on a client's upper back during a sports massage at R3BOOT Dadar, Mumbai"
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
                        <span className="text-gray-600 dark:text-white/70">Cupping Therapy</span>
                    </nav>
                    <h2 className="text-[2rem] font-black text-gray-900 dark:text-white tracking-tight leading-[1.1] mb-4">
                        <span className="text-[#513394] dark:text-[#A78BFA]">Cupping Therapy</span> in Dadar, Mumbai
                    </h2>
                    <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-7">
                        Tight lats, traps, calves or hamstrings? Dry cupping inside a sports massage. No cuts, no blood. {MASSAGE_PRICE_LABEL} per session, no separate cupping fee.
                    </p>
                    {/* Form sits on a dark card so its white-on-dark fields stay readable in light mode. */}
                    <div className="rounded-2xl bg-[#120C22] [&>form]:max-w-none [&>form]:border-0 [&>div]:max-w-none">
                        <CallbackForm
                            source="cupping-therapy-hero-mobile"
                            concernLabel="Where is it tight?"
                            concerns={CONCERNS}
                            whatsappHref={WA_HREF}
                            fixedClinic="Dadar"
                        />
                    </div>
                    <HeroReviewProof className="mt-7 mb-2" />
                </div>
            </section>

            {/* ─── WHO IT HELPS (accordion) ─── */}
            <PainPointsSection
                points={painPoints}
                eyebrow="WHO USES CUPPING //"
                heading="Is cupping right for you"
                intro="Cupping works best on tight, overworked muscle, as a short-term pain reliever and an add-on to massage. It will not fix everything, and we only use it when your assessment says it will help. Here is who comes to us for it."
            />

            {/* ─── IS THIS HIJAMA? ─── */}
            <section id="hijama" className="py-12 sm:py-20 lg:py-24 bg-white dark:bg-[#0A0A0A]">
                <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-6xl">
                    <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-12">
                        <SectionEyebrow>THE QUESTION EVERYONE ASKS //</SectionEyebrow>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-4">
                            Is this <span className="text-[#513394] dark:text-[#8B5CF6]">Hijama?</span>
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed">
                            No. Search for cupping in Mumbai and most results are Hijama centres. Both use cups, but they are different
                            practices for different reasons. Hijama is a respected tradition for people who want it. What we do is sports
                            cupping on intact skin.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                        <div className="p-5 sm:p-7 rounded-2xl bg-[#F8F9FA] dark:bg-white/[0.04] border border-gray-100 dark:border-white/[0.08]">
                            <p className="text-[11px] font-black tracking-[0.2em] text-gray-400 dark:text-white/40 uppercase mb-2">
                                {hijamaVsSports.hijama.sub}
                            </p>
                            <h3 className="text-xl font-black text-gray-900 dark:text-white mb-4">{hijamaVsSports.hijama.title}</h3>
                            <ul className="space-y-3">
                                {hijamaVsSports.hijama.points.map((p) => (
                                    <li key={p} className="flex gap-3 text-[15px] sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                                        <X className="w-4 h-4 mt-0.5 shrink-0 text-gray-400 dark:text-white/40" strokeWidth={2.5} aria-hidden />
                                        {p}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="p-5 sm:p-7 rounded-2xl bg-[#513394]/[0.06] dark:bg-[#8B5CF6]/[0.10] border border-[#513394]/25 dark:border-[#A78BFA]/30">
                            <p className="text-[11px] font-black tracking-[0.2em] text-[#513394] dark:text-[#A78BFA] uppercase mb-2">
                                {hijamaVsSports.sports.sub}
                            </p>
                            <h3 className="text-xl font-black text-gray-900 dark:text-white mb-4">{hijamaVsSports.sports.title}</h3>
                            <ul className="space-y-3">
                                {hijamaVsSports.sports.points.map((p) => (
                                    <li key={p} className="flex gap-3 text-[15px] sm:text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                                        <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#513394] dark:text-[#A78BFA]" strokeWidth={3} aria-hidden />
                                        {p}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6 max-w-2xl mx-auto leading-relaxed">
                        We do not offer Hijama and we do not claim cupping replaces medical care. If Hijama is what you are looking for,
                        a practitioner trained in it is the right person.
                    </p>
                </div>
            </section>

            {/* ─── WHO SHOULD NOT HAVE CUPPING ─── */}
            <section id="red-flags" className="pt-2 sm:pt-4 pb-12 sm:pb-20 bg-[#F8F9FA] dark:bg-[#080808]">
                <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-7xl">
                    {/* Mobile: collapsed, urgent line always visible */}
                    <details className="md:hidden group rounded-2xl border border-amber-200 dark:border-amber-400/25 bg-amber-50 dark:bg-amber-400/[0.06]">
                        <summary className="flex items-start gap-3 p-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                            <AlertTriangle className="w-5 h-5 text-amber-700 dark:text-amber-300 shrink-0 mt-0.5" strokeWidth={2} />
                            <span className="min-w-0 flex-1">
                                <span className="block font-black text-gray-900 dark:text-white text-[15px] leading-snug">
                                    Who should not have cupping
                                </span>
                                <span className="block text-[14px] text-gray-600 dark:text-white/60 leading-snug mt-1">
                                    Blood thinners, bleeding disorders, DVT, skin problems, fever. A hot, swollen, painful calf needs a doctor today.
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
                                We screen for all of these before cups go on. If any apply, you still get a full sports massage without them.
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
                                <h3 className="font-black text-gray-900 dark:text-white text-lg mb-2">Who should not have cupping, and when we skip it</h3>
                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 mb-4">
                                    {redFlags.map((f) => (
                                        <li key={f} className="flex gap-2.5 text-sm text-gray-700 dark:text-white/75 leading-relaxed">
                                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" aria-hidden />
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                                <p className="text-sm text-gray-500 dark:text-white/50 leading-relaxed">
                                    We screen for every one of these before cups go on, and skip cupping on any area that is not suitable.
                                    You still get a full sports massage, and we point you to a doctor or physiotherapist when that is the
                                    better first step.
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
                        <SectionEyebrow>YOUR FIRST SESSION //</SectionEyebrow>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-4">
                            What does <span className="text-[#513394] dark:text-[#8B5CF6]">cupping feel like?</span>
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed">
                            A strong pull, not a stab. You control the suction, and you know what the marks will look like before you leave.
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

                    {/* Marks and aftercare: the two questions people ask most after "is it Hijama" */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-5 max-w-7xl mx-auto mt-4 sm:mt-6">
                        <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-white/[0.04] border border-gray-100 dark:border-white/[0.08]">
                            <h3 className="font-black text-gray-900 dark:text-white text-base lg:text-[17px] mb-2">Marks: how long, and what about events?</h3>
                            <p className="text-gray-600 dark:text-gray-400 text-[15px] sm:text-sm leading-relaxed">
                                Round, bruise-like marks are normal and usually fade in a few days to about two weeks. Darker does not mean tighter.
                                Have a wedding, photoshoot or swim meet? Tell us at booking. We can use lighter suction, moving cups, or leave
                                visible areas alone.
                            </p>
                        </div>
                        <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-white/[0.04] border border-gray-100 dark:border-white/[0.08]">
                            <h3 className="font-black text-gray-900 dark:text-white text-base lg:text-[17px] mb-2">What to avoid afterwards</h3>
                            <p className="text-gray-600 dark:text-gray-400 text-[15px] sm:text-sm leading-relaxed">
                                No hard training of the cupped muscle the same day, and a lighter session the next day if it was deep. Drink water,
                                move gently, do not scratch the marks. Call us about blisters, spreading redness, warmth or pain that is getting worse.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── METHODS ─── */}
            <section id="treatment" className="py-12 sm:py-24 lg:py-32 bg-white dark:bg-[#0A0A0A]">
                <div className="container mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-16">
                        <SectionEyebrow>HOW WE USE IT //</SectionEyebrow>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-4 leading-tight">
                            Cupping vs massage, <span className="text-[#513394] dark:text-[#8B5CF6]">needling and foam rolling</span>
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed">
                            Cupping is one tool, not the plan. Hands come first and cups are added when they help. This is how it fits with the
                            rest, and what we reach for instead when cups are not the answer.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 md:gap-10 lg:gap-24 items-start max-w-7xl mx-auto">
                        <div className="relative rounded-2xl sm:rounded-[2.5rem] overflow-hidden aspect-video md:aspect-[4/5] w-full shadow-xl md:shadow-2xl mb-6 md:mb-0 lg:sticky lg:top-28">
                            {/* PLACEHOLDER: shared sports massage hero. Better: a real R3BOOT treatment-room shot with cups on a calf or back. */}
                            <Image
                                src="/images/hero/r3boot-sports-massage.png"
                                alt="Sports massage treatment room at R3BOOT Dadar, Mumbai"
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/25" />
                            <div className="hidden md:block absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8">
                                <p className="text-white text-lg sm:text-xl font-black tracking-tight leading-tight mb-3">
                                    Dry cupping inside a sports massage
                                </p>
                                <div className="flex flex-col gap-2">
                                    {['Akshay and Vaishali, both cupping certified', 'No cuts, no blood, no fire cupping'].map((point) => (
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

            {/* ─── HOW OFTEN + COST ─── */}
            <section id="timeline" className="py-12 sm:py-20 lg:py-24 bg-[#F8F9FA] dark:bg-[#0D0D0D]">
                <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-6xl">
                    <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-12">
                        <SectionEyebrow>HOW OFTEN //</SectionEyebrow>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-4">
                            How often <span className="text-[#513394] dark:text-[#8B5CF6]">should I get it?</span>
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed">
                            Typical patterns, not a promise. There is no fixed schedule for sports cupping. The &quot;every 3 months&quot; you may
                            have read is a Hijama habit. Cupping is part of the session price: {MASSAGE_PRICE_LABEL} for {MASSAGE_SESSION_MINUTES} minutes.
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
                        Pain from an injury, or running down a limb?{' '}
                        <Link href="/services/physiotherapy" className="font-bold text-[#513394] dark:text-[#A78BFA] hover:underline">
                            See physiotherapy →
                        </Link>
                        <span className="mx-2 text-gray-300 dark:text-white/20">|</span>
                        Just want the massage?{' '}
                        <Link href="/services/sports-massage" className="font-bold text-[#513394] dark:text-[#A78BFA] hover:underline">
                            See sports massage →
                        </Link>
                    </p>
                </div>
            </section>

            {/* ─── COMPARISON (desktop only: the 2-column table is too dense on a phone) ─── */}
            <div className="hidden md:block">
                <ComparisonSection
                    rows={comparisonRows}
                    headingLead="Cupping that is"
                    headingAccent="screened, not sold to everyone."
                    intro="Cups can be useful, and they can also be oversold. This is how our approach differs from a cupping add-on on a menu."
                />
            </div>

            {/* ─── TEAM ─── */}
            <TeamSectionDemo members={cuppingTeam} />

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

            {/* ─── LOCATION (sports massage is offered at Dadar only) ─── */}
            <LocationSection />

            {/* ─── FAQ ─── */}
            <FAQSection faqs={cuppingTherapyFaqs} layout="grid" />

            {/* ─── CTA ─── */}
            <section className="py-14 lg:py-20 px-4 bg-white dark:bg-[#0A0A0A]">
                <div
                    className="relative max-w-6xl mx-auto rounded-3xl overflow-hidden px-6 py-10 sm:px-12 sm:py-14 text-center"
                    style={{ background: 'linear-gradient(135deg, #2a0d6e 0%, #1a0850 55%, #110638 100%)' }}
                >
                    <div className="absolute top-0 right-0 w-56 h-56 rounded-full blur-[70px] opacity-30 pointer-events-none" style={{ background: '#7c3aed' }} />
                    <div className="relative">
                        <h2 className="text-[26px] sm:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight mb-3">
                            Book the massage. <span className="text-[#A78BFA]">Cups if it helps.</span>
                        </h2>
                        <p className="text-white/60 text-[14px] sm:text-lg leading-relaxed mb-7 max-w-xl mx-auto">
                            {MASSAGE_SESSION_MINUTES}-minute sports massage, {MASSAGE_PRICE_LABEL}. Tell us about any event
                            where marks would show, and ask for a female therapist if you prefer one.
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
                                Cupping and sports massage guides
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
                                Other services
                            </p>
                            <ul className="divide-y divide-gray-100 dark:divide-white/[0.08] border-y border-gray-100 dark:border-white/[0.08]">
                                {[
                                    { href: '/services/sports-massage', label: 'Sports massage in Mumbai', detail: 'The full session that cupping sits inside.' },
                                    { href: '/services/physiotherapy', label: 'Physiotherapy in Mumbai', detail: 'When pain comes from an injury, start here.' },
                                ].map((c) => (
                                    <li key={c.href}>
                                        <Link href={c.href} className="group flex items-center justify-between gap-4 py-4">
                                            <span>
                                                <span className="block text-[15px] sm:text-base font-bold text-gray-900 dark:text-white group-hover:text-[#513394] dark:group-hover:text-[#A78BFA] transition-colors">
                                                    {c.label}
                                                </span>
                                                <span className="block text-[14px] font-normal text-gray-500 dark:text-white/50 mt-0.5">{c.detail}</span>
                                            </span>
                                            <span className="text-[#513394] dark:text-[#A78BFA] shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden>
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
                serviceName="Cupping Therapy (dry cupping with sports massage)"
                description={DESCRIPTION}
                serviceUrl={`https://www.r3boot.in${PAGE_PATH}`}
                areaServed="Mumbai"
            />
            <FAQSchema faqs={cuppingTherapyFaqs} />
            <BreadcrumbSchema
                items={[
                    { name: 'Home', url: '/' },
                    { name: 'Services', url: '/services' },
                    { name: 'Sports Massage', url: '/services/sports-massage' },
                    { name: 'Cupping Therapy', url: PAGE_PATH },
                ]}
            />
        </main>
    )
}
