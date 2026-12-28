import Image from 'next/image'
import Link from 'next/link'
import { Metadata } from 'next'
import { FAQSection } from '@/components/faq-section'
import { ContrastSessionOptions } from '@/components/ContrastSessionOptions'
import ServiceSchema from '@/components/schema/ServiceSchema'
import FAQSchema from '@/components/schema/FAQSchema'
import BreadcrumbSchema from '@/components/schema/BreadcrumbSchema'
import { infraredSaunaMumbaiFaqs } from '@/lib/faqs/infrared-sauna-mumbai'

export const metadata: Metadata = {
  title: 'Sauna in Mumbai | Private Infrared, Dadar, ₹1,500 | R3BOOT',
  description:
    'Private infrared sauna at 70°C near Dadar station, with a physiotherapist on hand. 15 min sauna ₹1,500, 30 min with ice bath ₹2,500. WhatsApp to book.',
  alternates: { canonical: '/infrared-sauna-mumbai' },
  keywords: [
    'infrared sauna mumbai',
    'sauna mumbai',
    'sauna near me',
    'infrared sauna dadar',
    'sauna and cold plunge near me',
    'contrast therapy sauna mumbai',
    'recovery sauna mumbai',
  ],
}

const whyInfrared = [
  {
    title: 'Dry, direct heat',
    description:
      'Infrared warms your body directly instead of only heating the air around you. It is dry heat, not a steam room.',
  },
  {
    title: 'Easier cold',
    description:
      'Warming up first widens your blood vessels and loosens tight muscles. Most people find the ice bath easier to face after it.',
  },
  {
    title: 'Set at 70°C',
    description:
      'Traditional Finnish saunas usually run at 80-100°C. Ours is set at 70°C, and we can lower it if you ask.',
  },
  {
    title: 'Someone watching',
    description:
      'Our physiotherapy team times each round, checks how you are doing and tells you when to move to the cold.',
  },
]

export default function InfraredSaunaMumbaiPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-[#0A0A0A]">
      <section className="relative h-[70vh] flex items-end overflow-hidden">
        <Image
          src="/images/contrast-therapy-mumbai_service_page/contrast-therapy-mumbai_sauna.webp"
          alt="Infrared sauna Mumbai, R3BOOT Dadar contrast therapy"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="container mx-auto px-6 lg:px-8 relative z-10 pb-20">
          <Link href="/services/contrast-therapy" className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-all mb-8 group">
            <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-[#513394] transition-all">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </div>
            <span className="font-bold tracking-wider text-sm">CONTRAST THERAPY MUMBAI</span>
          </Link>
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 text-white/70 mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-white/50" />
              <span className="text-[11px] font-black tracking-[0.3em] uppercase">INFRARED SAUNA // MUMBAI</span>
              <div className="w-1.5 h-1.5 rounded-full bg-white/50" />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black text-white mb-2 tracking-tighter leading-[1.05]">
              Private Infrared Sauna in Dadar, Mumbai
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-white/80 max-w-3xl leading-relaxed font-medium mt-4">
              70°C, booked just for you, with a physiotherapist on hand. 15 minutes is ₹1,500, or 30 minutes with ice bath is ₹2,500.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
            <div className="lg:col-span-7">
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-8 tracking-tight">
                A Sauna Session <span className="text-[#513394] dark:text-[#8B5CF6]">Built for Recovery</span>
              </h2>
              <div className="prose prose-xl text-gray-600 dark:text-gray-400 dark:prose-invert max-w-none leading-relaxed space-y-6">
                <p>
                  Most saunas in Mumbai are in gyms, hotels and spas. Ours is in a recovery clinic in Dadar East, a few minutes from
                  Dadar station. You book the slot, a physiotherapist checks that the heat is safe for you, and the room is not shared
                  with strangers.
                </p>
                <p>
                  You can book the sauna on its own: 15 minutes for ₹1,500. Most clients pair it with an ice bath at 6-8°C. This is called contrast therapy: heat opens up your blood
                  vessels, cold narrows them again, and you repeat it in timed rounds. End on cold to stay alert for the day, or end on
                  heat to wind down before bed or a massage.
                </p>
                <p>
                  Related:{' '}
                  <Link href="/services/contrast-therapy" className="text-[#513394] dark:text-[#A78BFA] font-bold hover:underline">
                    contrast therapy Mumbai
                  </Link>
                  ,{' '}
                  <Link href="/ice-bath-mumbai" className="text-[#513394] dark:text-[#A78BFA] font-bold hover:underline">
                    ice bath and cold plunge Mumbai
                  </Link>
                  , and{' '}
                  <Link href="/blog/sauna-vs-steam-room-contrast-therapy" className="text-[#513394] dark:text-[#A78BFA] font-bold hover:underline">
                    sauna vs steam room
                  </Link>
                  .
                </p>
              </div>

              <div className="mt-16">
                <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-10 flex items-center gap-4">
                  <span className="w-12 h-[2px] bg-[#513394] dark:bg-[#8B5CF6]" />
                  WHY INFRARED AT R3BOOT
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {whyInfrared.map((item, idx) => (
                    <div key={idx} className="bg-white dark:bg-white/5 p-8 rounded-[2.5rem] border border-gray-100 dark:border-white/5 shadow-sm">
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-3">{item.title}</h4>
                      <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 lg:sticky lg:top-32">
              <div className="bg-[#1A1A1A] p-10 rounded-[3rem] text-white shadow-2xl">
                <h3 className="text-xl font-black mb-6 tracking-wide flex items-center gap-3">
                  <div className="w-2 h-8 bg-[#513394]" />
                  SESSION PRICING
                </h3>
                <div className="space-y-4 mb-8">
                  <div className="border border-white/10 rounded-2xl p-5">
                    <p className="text-white/50 text-xs font-black tracking-widest uppercase mb-1">Sauna only</p>
                    <p className="text-2xl font-black">₹1,500</p>
                    <p className="text-white/60 text-sm mt-1">15 min · one straight round</p>
                  </div>
                  <div className="border border-white/10 rounded-2xl p-5">
                    <p className="text-white/50 text-xs font-black tracking-widest uppercase mb-1">Half Cycle</p>
                    <p className="text-2xl font-black">₹2,500</p>
                    <p className="text-white/60 text-sm mt-1">30 min · 2 ice baths, 2-3 sauna rounds</p>
                  </div>
                  <div className="border border-[#513394]/50 rounded-2xl p-5 bg-[#513394]/10">
                    <p className="text-[#A78BFA] text-xs font-black tracking-widest uppercase mb-1">Full Cycle</p>
                    <p className="text-2xl font-black">₹3,500</p>
                    <p className="text-white/60 text-sm mt-1">60 min · 3 ice baths, 3-4 sauna rounds</p>
                  </div>
                </div>
                <a href="tel:+919702368612" className="block text-center bg-[#513394] text-white font-black px-8 py-5 rounded-2xl transition-all hover:scale-[1.02] shadow-xl text-lg mb-3">
                  Call to Book
                </a>
                <a href="https://wa.me/919702368612" target="_blank" rel="nofollow noopener noreferrer" className="block text-center bg-[#25D366] text-white font-black px-8 py-4 rounded-2xl transition-all hover:scale-[1.02] text-base">
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#513394]">
        <div className="container mx-auto px-6 lg:px-8 text-center max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight">
            Sauna Only, or Sauna and Ice Bath
          </h2>
          <p className="text-white/70 mb-10 text-lg">
            Dadar East, Mumbai. 15 minutes ₹1,500. With ice bath from ₹2,500.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+919702368612" className="bg-white text-[#513394] font-black px-10 py-5 rounded-full hover:scale-105 transition-all">
              Call to Book
            </a>
            <Link href="/services/contrast-therapy" className="border-2 border-white/30 text-white font-bold px-10 py-5 rounded-full hover:bg-white/10">
              Full Contrast Therapy Guide
            </Link>
          </div>
        </div>
      </section>

      <ContrastSessionOptions focus="sauna" />

      <FAQSection faqs={infraredSaunaMumbaiFaqs} />

      <ServiceSchema
        serviceName="Infrared Sauna Mumbai, Contrast Therapy Heat Phase"
        description="Physiotherapy-supervised infrared sauna in Dadar East, Mumbai. Hot phase of clinical contrast therapy paired with ice bath at R3BOOT."
        serviceUrl="https://www.r3boot.in/infrared-sauna-mumbai"
      />
      <FAQSchema faqs={infraredSaunaMumbaiFaqs} />
      <BreadcrumbSchema items={[
        { name: 'Home', url: '/' },
        { name: 'Contrast Therapy Mumbai', url: '/services/contrast-therapy' },
        { name: 'Infrared Sauna Mumbai', url: '/infrared-sauna-mumbai' },
      ]} />
    </main>
  )
}
