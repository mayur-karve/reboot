import { ReviewAvatar } from '@/components/ReviewAvatar'
import { reviews } from '@/lib/reviews'
import Image from 'next/image'
import Link from 'next/link'
import { Metadata } from 'next'
import { FAQSection } from '@/components/faq-section'
import ServiceSchema from '@/components/schema/ServiceSchema'
import FAQSchema from '@/components/schema/FAQSchema'
import BreadcrumbSchema from '@/components/schema/BreadcrumbSchema'
import { shoulderPainPhysiotherapyFaqs } from '@/lib/faqs/physiotherapy-shoulder-pain-mumbai'
import { HeroTrustBadge, serviceTrustBadges } from '@/components/HeroTrustBadge'
import { MobileHeroTrust } from '@/components/MobileHeroTrust'
import { HeroSlider } from '@/app/services-demo/contrast-therapy/HeroSlider'
import { TeamSectionDemo } from '@/app/services-demo/contrast-therapy/TeamSectionDemo'
import { TestimonialsCarousel } from '@/app/services/physiotherapy/TestimonialsCarousel'
import { LocationSection } from '@/app/services/physiotherapy/LocationSection'
import {
  ClipboardCheck,
  Hand,
  Target,
  Activity,
  Zap,
  Waves,
  Scan,
  Stethoscope,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Physiotherapy for Shoulder Pain Mumbai | Frozen Shoulder & Cuff | R3BOOT',
  description:
    'Clinical physiotherapy for shoulder pain in Mumbai at R3BOOT Dadar. Frozen shoulder, rotator cuff, impingement, gym & desk overload. Dry needling available. 5.0 ★ Google. WhatsApp to book.',
  alternates: { canonical: '/services/physiotherapy/shoulder-pain' },
  keywords: [
    'physiotherapy for shoulder pain mumbai',
    'shoulder pain physiotherapy mumbai',
    'frozen shoulder physiotherapy mumbai',
    'rotator cuff physiotherapy mumbai',
    'shoulder impingement physiotherapy mumbai',
    'physiotherapy for shoulder pain dadar',
    'shoulder pain clinic dadar',
    'shoulder pain physiotherapy near me',
    'frozen shoulder treatment mumbai',
    'shoulder pain after gym physiotherapy',
  ],
}

const heroSlides = [
  {
    src: '/images/service/Services_image/Physiotherapy_1.webp',
    alt: 'Physiotherapy for shoulder pain at R3BOOT Dadar, Mumbai',
  },
  {
    src: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1771760500/Physiotherepy_Image_jz7ubj.webp',
    alt: 'Manual therapy for shoulder pain at R3BOOT Mumbai',
  },
  {
    src: '/images/hero/r3boot-physiotherapy.png',
    alt: 'Clinical shoulder physiotherapy care at R3BOOT',
  },
]

const testimonials = reviews.shoulder

const shoulderPainCauses = [
  {
    title: 'Rotator cuff overload',
    body: 'Pain with lifting, reaching, or pressing after gym volume, cricket, swimming, or desk days that leave the cuff under-prepared. Night pain and side-sleeping intolerance are common.',
  },
  {
    title: 'Frozen shoulder',
    body: 'Progressive global stiffness, limited external rotation, and night pain. Stages matter. Aggressive stretching into a hot capsule often worsens symptoms.',
  },
  {
    title: 'Impingement pattern',
    body: 'A painful arc through mid-range elevation or catch when reaching overhead. Usually cuff weakness and scapular timing, not always a bone spur.',
  },
  {
    title: 'AC joint irritation',
    body: 'Pinpoint pain on top of the shoulder, worse with cross-body reach, press-ups, or carrying a bag on that side.',
  },
  {
    title: 'Desk posture & neck referral',
    body: 'Rounded upper back and cervical stiffness that sit in the shoulder blade without a true joint finding. Neck movement often reproduces the symptom.',
  },
  {
    title: 'Gym & overhead sport load',
    body: 'Bench press, push-ups, bowling, and badminton spike volume faster than the cuff can adapt. Pain after workout is a load problem until proven otherwise.',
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

export default function PhysiotherapyShoulderPainMumbaiPage() {
  return (
    <main className="physio-page min-h-screen bg-white dark:bg-[#0A0A0A]">

      {/* ─── DESKTOP HERO ─── */}
      <section
        className="hidden md:flex flex-col bg-black overflow-hidden pt-20 lg:pt-24"
        style={{ minHeight: '92vh' }}
      >
        <div className="relative flex flex-1 flex-col">
          <div className="absolute inset-0">
            <Image
              src="/images/service/Services_image/Physiotherapy_1.webp"
              alt="Physiotherapy for shoulder pain Mumbai, clinical care at R3BOOT Dadar"
              fill
              className="object-cover"
              style={{ objectPosition: '40% center' }}
              priority
            />
          </div>

          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(to right, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.78) 18%, rgba(0,0,0,0.45) 38%, rgba(0,0,0,0.15) 55%, transparent 68%)',
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-[34%] pointer-events-none"
            style={{
              background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.18) 50%, transparent 100%)',
            }}
          />

          <div className="relative z-10 flex flex-1 flex-col justify-center px-12 lg:px-16 xl:px-20 max-w-[54%]">
            <Link
              href="/physiotherapy-dadar-mumbai"
              className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-all mb-5 group w-fit"
            >
              <div className="w-7 h-7 rounded-full border border-white/25 flex items-center justify-center group-hover:bg-white group-hover:text-[#513394] transition-all">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </div>
              <span className="font-bold tracking-wider text-[11px] uppercase">Physiotherapy Dadar</span>
            </Link>

            <p className="text-[#A78BFA] text-[11px] font-black tracking-[0.25em] uppercase mb-4">
              Frozen Shoulder&nbsp;&nbsp;•&nbsp;&nbsp;Rotator Cuff&nbsp;&nbsp;•&nbsp;&nbsp;Clinical Care
            </p>

            <h1 className="text-5xl lg:text-6xl xl:text-[4.1rem] font-black text-white tracking-tight leading-[1.04] mb-4">
              Physiotherapy for
              <br />
              Shoulder Pain in <span className="text-[#A78BFA]">Mumbai</span>
            </h1>

            <p className="text-[16px] text-white/55 max-w-md leading-relaxed mb-7">
              Assessment-led care for cuff overload, frozen shoulder, impingement, and desk or gym pain at R3BOOT Dadar.
            </p>

            <div className="flex items-center gap-4">
              <a
                href="tel:+919702368612"
                className="inline-flex items-center gap-2.5 bg-[#513394] hover:bg-[#603eb0] text-white font-black px-7 py-3.5 rounded-full transition-all hover:scale-[1.02] text-[14px] tracking-wide shadow-lg shadow-[#513394]/30"
              >
                <PhoneIcon className="w-4 h-4" />
                Book Your Session
              </a>
              <a
                href="https://wa.me/919702368612"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-white/20 text-white hover:bg-white/[0.07] font-bold px-7 py-3.5 rounded-full transition-all text-[14px] tracking-wide"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.554 4.118 1.524 5.855L0 24l6.335-1.502A11.942 11.942 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.013-1.38l-.36-.214-3.732.885.916-3.629-.235-.373A9.818 9.818 0 1112 21.818z" />
                </svg>
                WhatsApp Us
              </a>
            </div>
          </div>

          <HeroTrustBadge items={serviceTrustBadges.physiotherapy} />
        </div>
      </section>

      {/* ─── MOBILE HERO ─── */}
      <section className="md:hidden pt-20 pb-0 bg-white dark:bg-[#0A0A0A]">
        <div className="container mx-auto px-5">
          <HeroSlider slides={heroSlides} />

          <div className="inline-flex items-center gap-2 bg-[#513394]/10 dark:bg-[#513394]/20 rounded-full px-4 py-2 mt-5 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-[#513394] dark:bg-[#A78BFA]" />
            <span className="text-[#513394] dark:text-[#A78BFA] text-[11px] font-black tracking-[0.3em] uppercase">
              Shoulder // Clinical Care
            </span>
          </div>

          <h2 className="text-[2rem] font-black text-gray-900 dark:text-white tracking-tight leading-[1.1] mb-3">
            Physiotherapy for Shoulder Pain in{' '}
            <span className="text-[#513394] dark:text-[#A78BFA]">Mumbai</span>
          </h2>

          <p className="text-base text-gray-500 dark:text-gray-400 leading-relaxed mb-6">
            Frozen shoulder, rotator cuff, impingement, desk and gym overload at R3BOOT Dadar.
          </p>

          <MobileHeroTrust items={serviceTrustBadges.physiotherapy} />
        </div>
      </section>

      {/* ─── INTRO ─── */}
      <section className="py-14 sm:py-20 lg:py-24 bg-white dark:bg-[#0A0A0A]">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
            <span className="text-[11px] font-black tracking-[0.3em] text-[#513394] dark:text-[#A78BFA] uppercase mb-4 block">
              THE PROBLEM //
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-5 leading-tight">
              Shoulder pain is rarely one problem.{' '}
              <span className="text-[#513394] dark:text-[#8B5CF6]">We find the driver.</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-base sm:text-lg leading-relaxed">
              Desk posture, gym pressing, and overhead sport can all look like the same sore shoulder until someone
              tests the cuff, capsule, AC joint, and neck. Stretching harder into a painful arc usually keeps it alive.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 max-w-7xl mx-auto">
            {shoulderPainCauses.map((item, idx) => (
              <div
                key={idx}
                className="relative p-5 sm:p-6 rounded-2xl bg-[#F8F9FA] dark:bg-white/[0.04] border border-gray-100 dark:border-white/[0.08] group hover:border-[#513394]/30 hover:shadow-lg dark:hover:shadow-none transition-all duration-300 overflow-hidden"
              >
                <div className="absolute -top-3 -right-1 text-[4.5rem] font-black text-gray-100 dark:text-white/[0.035] leading-none select-none pointer-events-none">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-xl bg-[#513394]/10 dark:bg-[#8B5CF6]/20 flex items-center justify-center text-[#513394] dark:text-[#A78BFA] font-black mb-4 text-xs group-hover:bg-[#513394] group-hover:text-white transition-all">
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                  <h3 className="font-black text-gray-900 dark:text-white text-base mb-2">{item.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHAT TO EXPECT ─── */}
      <section className="py-16 sm:py-20 lg:py-28 bg-[#F8F9FA] dark:bg-[#0D0D0D]">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <span className="text-[11px] font-black tracking-[0.3em] text-[#513394] dark:text-[#A78BFA] uppercase mb-4 block">
              YOUR SESSION //
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-4">
              What to expect at{' '}
              <span className="text-[#513394] dark:text-[#8B5CF6]">R3BOOT</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed">
              First session is 60 minutes. Wear clothing that lets us see the shoulder and upper back. Bring imaging if you have it.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 lg:gap-6 max-w-6xl mx-auto">
            {[
              {
                icon: ClipboardCheck,
                number: '01',
                title: 'Full shoulder assessment',
                body: 'Painful arcs, cuff strength, scapular control, cervical screening, and a clear history of sleep, desk, and training load.',
              },
              {
                icon: Hand,
                number: '02',
                title: 'Hands-on treatment',
                body: 'Manual therapy, mobilisation, soft tissue release, and dry needling when indicated. Matched to the structure found in assessment.',
              },
              {
                icon: Target,
                number: '03',
                title: 'Load and home plan',
                body: 'What to pause, what to keep, and the first exercises that match your presentation. Desk and gym shoulders get different plans.',
              },
            ].map((step, i) => {
              const Icon = step.icon
              return (
                <div
                  key={i}
                  className="relative flex flex-col p-5 sm:p-6 lg:p-7 rounded-2xl bg-white dark:bg-white/[0.04] border border-gray-100 dark:border-white/[0.08] group hover:border-[#513394]/30 hover:shadow-lg dark:hover:shadow-none transition-all duration-300 overflow-hidden"
                >
                  <div className="absolute -top-4 -right-2 text-[5.5rem] font-black text-gray-100 dark:text-white/[0.035] leading-none select-none pointer-events-none">
                    {step.number}
                  </div>
                  <div className="relative z-10 flex flex-col h-full">
                    <div className="w-11 h-11 rounded-xl bg-[#513394]/10 dark:bg-[#8B5CF6]/20 flex items-center justify-center text-[#513394] dark:text-[#A78BFA] mb-5 group-hover:bg-[#513394] group-hover:text-white transition-all duration-300">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <h3 className="font-black text-gray-900 dark:text-white text-base lg:text-[17px] mb-3 leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{step.body}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── METHODOLOGY ─── */}
      <section className="py-16 sm:py-24 lg:py-32 bg-white dark:bg-[#0A0A0A]">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#513394]/40 dark:bg-[#A78BFA]/40" />
              <span className="text-[11px] font-black tracking-[0.3em] text-[#513394] dark:text-[#A78BFA] uppercase">
                METHODOLOGY
              </span>
              <span className="w-8 h-px bg-[#513394]/40 dark:bg-[#A78BFA]/40" />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-4 leading-tight">
              How we treat{' '}
              <span className="text-[#513394] dark:text-[#8B5CF6]">shoulder pain</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed">
              Techniques are selected from your assessment findings, not a default shoulder protocol for every patient.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-24 items-start max-w-7xl mx-auto">
            <div className="relative rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden aspect-[4/5] w-full shadow-2xl lg:sticky lg:top-28">
              <Image
                src="https://res.cloudinary.com/dj7bot2uc/image/upload/v1785857717/Physio_Studio_V1_zw15cj.png"
                alt="Shoulder physiotherapy and manual therapy at R3BOOT Dadar Mumbai"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/25" />

              <div className="absolute top-5 left-5 sm:top-6 sm:left-6 flex items-center gap-3 bg-white/95 backdrop-blur-sm rounded-2xl pl-3 pr-4 py-2.5 shadow-lg">
                <div className="w-9 h-9 rounded-xl bg-[#513394]/10 flex items-center justify-center text-[#513394] shrink-0">
                  <Stethoscope className="w-4 h-4" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-[9px] font-black tracking-[0.2em] text-[#513394] uppercase leading-none mb-1">
                    Clinical Care
                  </p>
                  <p className="text-gray-900 font-bold text-[13px] leading-none">Physio Studio</p>
                </div>
              </div>

              <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8">
                <p className="text-white text-lg sm:text-xl font-black tracking-tight leading-tight mb-3">
                  Dr. Vaishali Rauniyar · Dry Needling & Aquatic Rehab
                </p>
                <div className="flex flex-col gap-2">
                  {['Cuff, capsule & neck assessed together', 'Dry needling available on-site'].map((point, i) => (
                    <div key={i} className="flex items-center gap-2.5">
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
              {[
                {
                  icon: Hand,
                  title: 'Manual Therapy',
                  body: 'Glenohumeral and scapular mobilisation, soft tissue release, and joint work matched to cuff, capsule, or AC joint findings.',
                  light: '#513394',
                  dark: '#A78BFA',
                  bgLight: 'rgba(81,51,148,0.08)',
                  bgDark: 'rgba(167,139,250,0.14)',
                  borderLight: 'rgba(81,51,148,0.35)',
                  borderDark: 'rgba(167,139,250,0.45)',
                },
                {
                  icon: Zap,
                  title: 'Dry Needling',
                  body: 'Trigger-point needling for deep cuff and scapular spasm when muscle tension is driving secondary pain around the joint.',
                  light: '#B45309',
                  dark: '#FBBF24',
                  bgLight: 'rgba(180,83,9,0.08)',
                  bgDark: 'rgba(251,191,36,0.14)',
                  borderLight: 'rgba(180,83,9,0.35)',
                  borderDark: 'rgba(251,191,36,0.45)',
                },
                {
                  icon: Waves,
                  title: 'Aquatic Rehabilitation',
                  body: 'Water-based loading when land elevation still spikes pain, including early post-surgical shoulder movement when cleared.',
                  light: '#0D9488',
                  dark: '#2DD4BF',
                  bgLight: 'rgba(13,148,136,0.08)',
                  bgDark: 'rgba(45,212,191,0.14)',
                  borderLight: 'rgba(13,148,136,0.35)',
                  borderDark: 'rgba(45,212,191,0.45)',
                },
                {
                  icon: Activity,
                  title: 'Progressive Strengthening',
                  body: 'Cuff and scapular capacity rebuilt to match your desk, gym, or sport demands. Not generic home exercise sheets.',
                  light: '#0369A1',
                  dark: '#38BDF8',
                  bgLight: 'rgba(3,105,161,0.08)',
                  bgDark: 'rgba(56,189,248,0.14)',
                  borderLight: 'rgba(3,105,161,0.35)',
                  borderDark: 'rgba(56,189,248,0.45)',
                },
                {
                  icon: Scan,
                  title: 'Load & Movement Assessment',
                  body: 'Pressing volume, sleep position, and cervical contribution mapped so the plan removes what keeps restarting the pain.',
                  light: '#7C3AED',
                  dark: '#C4B5FD',
                  bgLight: 'rgba(124,58,237,0.08)',
                  bgDark: 'rgba(196,181,253,0.14)',
                  borderLight: 'rgba(124,58,237,0.35)',
                  borderDark: 'rgba(196,181,253,0.45)',
                },
              ].map((phase, idx, arr) => {
                const Icon = phase.icon
                const isLast = idx === arr.length - 1
                return (
                  <div
                    key={idx}
                    className="flex gap-4 sm:gap-6"
                    style={
                      {
                        '--pc': phase.light,
                        '--pcd': phase.dark,
                        '--pbg': phase.bgLight,
                        '--pbgd': phase.bgDark,
                        '--pbd': phase.borderLight,
                        '--pbdd': phase.borderDark,
                      } as React.CSSProperties
                    }
                  >
                    <div className="flex flex-col items-center shrink-0 w-12 sm:w-16">
                      <span className="text-[10px] font-black tracking-widest rounded-full px-2 sm:px-2.5 py-1 leading-none mb-2 sm:mb-2.5 bg-[var(--pbg)] dark:bg-[var(--pbgd)] text-[var(--pc)] dark:text-[var(--pcd)]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-full border-[1.5px] flex items-center justify-center shrink-0 border-[var(--pbd)] dark:border-[var(--pbdd)] bg-[var(--pbg)] dark:bg-[var(--pbgd)]">
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--pc)] dark:text-[var(--pcd)]" strokeWidth={1.75} />
                      </div>
                      {!isLast && (
                        <div className="w-[1.5px] flex-1 min-h-[20px] my-1 [background:repeating-linear-gradient(to_bottom,rgba(0,0,0,0.15)_0px,rgba(0,0,0,0.15)_3px,transparent_3px,transparent_8px)] dark:[background:repeating-linear-gradient(to_bottom,rgba(255,255,255,0.18)_0px,rgba(255,255,255,0.18)_3px,transparent_3px,transparent_8px)]" />
                      )}
                    </div>

                    <div className={`flex-1 min-w-0 ${isLast ? 'pb-0' : 'pb-5 sm:pb-6'}`}>
                      <div className="p-4 sm:p-6 rounded-2xl bg-[#F8F9FA] dark:bg-white/[0.04] border border-gray-100 dark:border-white/[0.06] hover:border-[var(--pbd)] dark:hover:border-[var(--pbdd)] transition-all duration-300">
                        <h3 className="text-[15px] sm:text-base font-bold text-gray-900 dark:text-white mb-1.5 sm:mb-2">
                          {phase.title}
                        </h3>
                        <p className="text-gray-500 dark:text-gray-400 text-[13px] sm:text-sm leading-relaxed">
                          {phase.body}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── WHO IT IS FOR ─── */}
      <section className="py-12 sm:py-24 lg:py-32 bg-[#F8F9FA] dark:bg-[#0D0D0D]">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-16">
            <span className="text-[11px] font-black tracking-[0.3em] text-[#513394] dark:text-[#A78BFA] uppercase mb-4 block">
              PATIENT-SPECIFIC //
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-gray-900 dark:text-white tracking-tight">
              Built for Your <span className="text-[#513394] dark:text-[#8B5CF6]">Shoulder Load</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6">
            {[
              {
                label: 'Desk & Tech Neck',
                tag: 'DESK //',
                description:
                  'Rounded upper back, trap spasm, and blade pain after long screen days. Often overlaps with neck referral.',
                image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1790225458/Desk_ak3rgp.webp',
                points: ['Neck referral', 'Trap spasm', 'Sleeping pain'],
              },
              {
                label: 'Gym & Pressing',
                tag: 'GYM //',
                description:
                  'Bench press, push-ups, and overhead volume that outruns cuff capacity. Painful arc and post-workout flare.',
                image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1790225459/Gym_cxocai.webp',
                points: ['Impingement', 'Bench pain', 'Load management'],
              },
              {
                label: 'Frozen Shoulder',
                tag: 'STIFFNESS //',
                description:
                  'Progressive loss of external rotation and night pain. Stage-matched care, not aggressive stretching into a hot capsule.',
                image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1790225458/Frozen_kra6cm.webp',
                points: ['Night pain', 'Limited rotation', 'Phased rehab'],
              },
              {
                label: 'Sport & Post-Surgery',
                tag: 'SPORT //',
                description:
                  'Cricket, badminton, swimming overload, and surgeon-cleared shoulder surgery rehab with clear milestones.',
                image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1790225467/Sport_gsxfwg.webp',
                points: ['Rotator cuff', 'Throwing load', 'Return to sport'],
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="group relative rounded-[1.5rem] sm:rounded-[2.5rem] overflow-hidden aspect-square sm:aspect-[16/10] shadow-xl hover:shadow-2xl transition-all duration-500"
              >
                <Image
                  src={item.image}
                  alt={item.label}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/10 sm:from-black/90 sm:via-black/40" />
                <div className="absolute inset-0 bg-[#513394]/0 group-hover:bg-[#513394]/30 transition-all duration-500" />
                <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-8 md:p-10">
                  <span className="hidden sm:block text-[10px] font-black tracking-[0.3em] text-white/50 uppercase mb-2">
                    {item.tag}
                  </span>
                  <h3 className="text-xl sm:text-3xl md:text-4xl font-black text-white mb-1.5 sm:mb-3 tracking-tight leading-tight">
                    {item.label}
                  </h3>
                  <p className="text-white/70 text-[13px] sm:text-sm leading-relaxed mb-3 sm:mb-5 max-w-lg line-clamp-2 sm:line-clamp-none">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {item.points.map((pt, i) => (
                      <span
                        key={i}
                        className="bg-white/15 backdrop-blur-sm text-white text-[11px] sm:text-xs font-bold px-3 py-1 sm:px-4 sm:py-1.5 rounded-full border border-white/20"
                      >
                        {pt}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── RED FLAGS ─── */}
      <section className="py-14 sm:py-20 bg-white dark:bg-[#0A0A0A]">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-5xl">
          <div className="text-center mb-10">
            <span className="text-[11px] font-black tracking-[0.3em] text-[#513394] dark:text-[#A78BFA] uppercase mb-4 block">
              KNOW THE DIFFERENCE //
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight">
              Urgent care vs{' '}
              <span className="text-[#513394] dark:text-[#8B5CF6]">physiotherapy</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#F8F9FA] dark:bg-white/[0.04] border border-gray-100 dark:border-white/[0.08]">
              <h3 className="text-lg font-black text-gray-900 dark:text-white mb-4">Seek urgent medical care if</h3>
              <ul className="space-y-3 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                {[
                  'Chest pressure, shortness of breath, sweating, or jaw/arm heaviness with shoulder pain',
                  'Fever, systemic illness, or a deformed joint after a fall',
                  'Sudden inability to move the arm after trauma or dislocation',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-[#513394] dark:text-[#A78BFA] font-black shrink-0">!</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-6 sm:p-8 rounded-2xl bg-[#F8F9FA] dark:bg-white/[0.04] border border-gray-100 dark:border-white/[0.08]">
              <h3 className="text-lg font-black text-gray-900 dark:text-white mb-4">Book physiotherapy when</h3>
              <ul className="space-y-3 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                {[
                  'Pain lifting the arm, sleeping on that side, or reaching behind your back',
                  'Stiffness getting worse over weeks (possible frozen shoulder)',
                  'Gym, cricket, or swimming pain that returns after rest',
                  'Neck and shoulder pain together after long desk days',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-[#513394] dark:text-[#A78BFA] font-black shrink-0">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TEAM ─── */}
      <TeamSectionDemo />

      {/* ─── TESTIMONIALS ─── */}
      <section className="hidden md:block py-16 sm:py-20 lg:py-28 bg-white dark:bg-[#0A0A0A]">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 mb-10 text-center">
          <span className="text-[11px] font-black tracking-[0.3em] text-[#513394] dark:text-[#A78BFA] uppercase block mb-3">
            PATIENT STORIES //
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
            What clients say
          </h2>
        </div>
        <TestimonialsCarousel testimonials={testimonials} />
      </section>

      <section className="md:hidden py-10 bg-white dark:bg-[#0A0A0A]">
        <div className="px-5 mb-6">
          <span className="text-[11px] font-black tracking-[0.3em] text-[#513394] dark:text-[#A78BFA] uppercase block mb-2">
            Patient Stories
          </span>
          <h2 className="text-[26px] font-extrabold text-gray-900 dark:text-white leading-tight">What clients say</h2>
        </div>
        <div className="flex gap-4 overflow-x-auto px-5 pb-2 snap-x snap-mandatory scrollbar-hide">
          {testimonials.map((r, i) => (
            <figure
              key={i}
              className="flex-shrink-0 w-[85vw] snap-start bg-white dark:bg-[#161616] border border-gray-100 dark:border-white/[0.07] shadow-sm dark:shadow-none rounded-3xl p-5 flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <svg className="w-7 h-7 flex-shrink-0" viewBox="0 0 48 48">
                    <path fill="#4285F4" d="M44.5 20H24v8.5h11.8C34.7 33.9 30 37 24 37c-7.2 0-13-5.8-13-13s5.8-13 13-13c3.1 0 5.9 1.1 8.1 2.9l6.4-6.4C34.6 4.1 29.6 2 24 2 11.8 2 2 11.8 2 24s9.8 22 22 22c11 0 21-8 21-22 0-1.3-.2-2.7-.5-4z" />
                    <path fill="#34A853" d="M6.3 14.7l7 5.1C15 16.1 19.1 13 24 13c3.1 0 5.9 1.1 8.1 2.9l6.4-6.4C34.6 4.1 29.6 2 24 2 16.3 2 9.6 7.3 6.3 14.7z" />
                    <path fill="#FBBC05" d="M24 46c5.6 0 10.5-1.9 14.4-5l-6.7-5.5C29.6 37 26.9 38 24 38c-5.9 0-10.9-4-12.7-9.5l-7 5.4C7.5 41.8 15.2 46 24 46z" />
                    <path fill="#EA4335" d="M44.5 20H24v8.5h11.8c-.8 2.4-2.3 4.4-4.3 5.8l6.7 5.5C42.1 36.4 45 30.7 45 24c0-1.3-.2-2.7-.5-4z" />
                  </svg>
                  <span className="text-gray-900 dark:text-white font-bold text-[15px]">Google Review</span>
                </div>
                <div className="flex items-center gap-1.5 bg-gray-100 dark:bg-[#222] rounded-full px-3 py-1.5">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-3.5 h-3.5 fill-yellow-400" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="text-gray-900 dark:text-white font-bold text-[13px] ml-0.5">5.0</span>
                </div>
              </div>
              <div className="h-px bg-gray-100 dark:bg-white/[0.07] mb-4" />
              <blockquote className="text-gray-600 dark:text-gray-300 text-[15px] leading-relaxed mb-5 flex-1">
                “{r.quote}”
              </blockquote>
              <div className="flex items-center gap-3 mt-auto">
                <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0">
                  <ReviewAvatar name={r.name} src={r.avatar} />
                </div>
                <div>
                  <p className="text-gray-900 dark:text-white font-bold text-sm leading-tight">{r.name}</p>
                  <p className="text-gray-400 text-xs">{r.meta}</p>
                </div>
              </div>
            </figure>
          ))}
        </div>
      </section>

      {/* ─── LOCATION ─── */}
      <LocationSection />

      {/* ─── GUIDES ─── */}
      <section className="py-10 sm:py-14 bg-[#F8F9FA] dark:bg-[#0D0D0D]">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-5xl">
          <p className="text-xs font-black tracking-[0.3em] text-[#513394] dark:text-[#A78BFA] uppercase mb-5 sm:mb-6">
            GUIDES //
          </p>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight mb-6 sm:mb-8">
            Shoulder pain decisions,{' '}
            <span className="text-[#513394] dark:text-[#8B5CF6]">explained</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {[
              {
                href: '/blog/shoulder-pain-sleeping-left-side-frozen-gym-faq',
                label: 'Shoulder Pain FAQ',
                desc: 'Sleeping pain, left-side pain, frozen shoulder, and gym overload — answered.',
              },
              {
                href: '/blog/physiotherapist-guide-shoulder-joint-pain-relief',
                label: 'Physiotherapist Guide to Shoulder Relief',
                desc: 'How clinical physio assesses and treats shoulder joint pain, step by step.',
              },
              {
                href: '/blog/frozen-shoulder-stages-dry-needling',
                label: 'Frozen Shoulder Stages & Dry Needling',
                desc: 'Freezing, frozen, thawing: what helps at each phase, and when needling helps.',
              },
              {
                href: '/blog/ipl-cricket-elbow-shoulder-pain-recovery',
                label: 'IPL Cricket Elbow & Shoulder Recovery',
                desc: 'Throwing load, tennis elbow, and shoulder pain in cricket. How physio at R3BOOT treats it.',
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group p-5 sm:p-6 rounded-2xl bg-white dark:bg-white/[0.04] border border-gray-100 dark:border-white/[0.08] hover:border-[#513394]/40 hover:shadow-lg dark:hover:shadow-none transition-all"
              >
                <p className="font-black text-gray-900 dark:text-white text-base mb-2 group-hover:text-[#513394] dark:group-hover:text-[#A78BFA] transition-colors">
                  {item.label} →
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── RELATED LINKS ─── */}
      <section className="py-10 sm:py-14 bg-white dark:bg-[#0A0A0A]">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-5xl">
          <p className="text-xs font-black tracking-[0.3em] text-[#513394] dark:text-[#A78BFA] uppercase mb-5 sm:mb-6">
            ALSO AT R3BOOT //
          </p>
          <div className="flex flex-wrap gap-3 sm:gap-4">
            {[
              { label: 'Physiotherapy Dadar Mumbai', href: '/physiotherapy-dadar-mumbai' },
              { label: 'Physiotherapy Lower Parel', href: '/physiotherapy-lower-parel' },
              { label: 'Physiotherapy for Neck Pain', href: '/services/physiotherapy/neck-pain' },
              { label: 'Sports Injury Physiotherapy', href: '/services/physiotherapy/sports-injuries' },
              { label: 'Post-Surgery Physiotherapy', href: '/services/physiotherapy/post-surgery' },
              { label: 'Neck & Shoulder Sports Massage', href: '/neck-shoulder-pain-sports-massage-mumbai' },
              { label: 'Physiotherapy Mumbai', href: '/services/physiotherapy' },
              { label: 'Shoulder Pain FAQ Blog', href: '/blog/shoulder-pain-sleeping-left-side-frozen-gym-faq' },
              { label: 'Shoulder Joint Pain Guide', href: '/blog/physiotherapist-guide-shoulder-joint-pain-relief' },
              { label: 'Frozen Shoulder Stages', href: '/blog/frozen-shoulder-stages-dry-needling' },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="bg-[#F8F9FA] dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 font-bold px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm hover:bg-[#513394] hover:text-white hover:border-transparent transition-all"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <FAQSection faqs={shoulderPainPhysiotherapyFaqs} />

      {/* ─── CTA BANNER ─── */}
      <section className="py-16 sm:py-24 lg:py-32 bg-[#513394] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-white mb-6 sm:mb-8 tracking-tight leading-tight">
              Move better.{' '}
              <span className="text-white/50">Recover properly.</span>
            </h2>
            <p className="text-lg sm:text-xl text-white/70 mb-4 leading-relaxed font-medium max-w-3xl mx-auto">
              Clinical physiotherapy for shoulder pain at R3BOOT Dadar. Assessment first, then a plan for cuff,
              frozen shoulder, or gym overload.
            </p>
            <p className="text-white/40 mb-8 sm:mb-12 text-sm font-bold tracking-widest">
              Palai Plaza, 203, Dadar East, Mumbai 400014
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
              <a
                href="tel:+919702368612"
                className="w-full sm:w-auto bg-white text-[#513394] font-black px-8 sm:px-10 py-4 sm:py-5 rounded-full transition-all hover:scale-105 shadow-2xl text-base sm:text-lg tracking-wide inline-flex items-center justify-center gap-2"
              >
                <PhoneIcon className="w-4 h-4" />
                Call to Book
              </a>
              <a
                href="https://wa.me/919702368612"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="w-full sm:w-auto border-2 border-white/30 text-white font-black px-8 sm:px-10 py-4 sm:py-5 rounded-full transition-all hover:bg-white/10 text-base sm:text-lg tracking-wide"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <ServiceSchema
        serviceName="Physiotherapy for Shoulder Pain in Mumbai"
        description="Clinical physiotherapy for shoulder pain in Mumbai at R3BOOT, Dadar East. Assessment, manual therapy, dry needling, and progressive rehabilitation for frozen shoulder, rotator cuff overload, shoulder impingement, AC joint pain, desk posture, and gym or sport overload. Led by Dr. Hiral Parikh (17 years, BPT) and Dr. Vaishali Vijay Rauniyar (4+ years)."
        serviceUrl="https://www.r3boot.in/services/physiotherapy/shoulder-pain"
      />
      <FAQSchema faqs={shoulderPainPhysiotherapyFaqs} />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Physiotherapy', url: '/services/physiotherapy' },
          { name: 'Shoulder Pain', url: '/services/physiotherapy/shoulder-pain' },
        ]}
      />
    </main>
  )
}
