"use client";

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { services } from '@/lib/services'
import { useTheme } from 'next-themes'
import { Sun, Moon } from 'lucide-react'

const connectLinks = [
  { href: '/contact', label: 'Contact Us' },
  { href: '/partnerships', label: 'Affiliate Partnerships' },
  { href: '/employee-wellness', label: 'Employee Wellness' },
]

type MobileNavItem =
  | { href: string; label: string }
  | { label: string; children: typeof connectLinks }

export default function Navbar() {
  const pathname = usePathname()
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const [isConnectOpen, setIsConnectOpen] = useState(false)
  const [isMobileConnectOpen, setIsMobileConnectOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { theme, resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const isDarkHero =
    pathname === '/' ||
    pathname === '/partnerships' ||
    pathname === '/employee-wellness'
  const shouldBeSolid = !isDarkHero || isScrolled || isServicesOpen || isConnectOpen

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${shouldBeSolid
        ? 'bg-white/95 dark:bg-[#0A0A0A]/95 backdrop-blur-md py-3 shadow-xl'
        : 'bg-gradient-to-b from-black/80 via-black/10 to-transparent py-5'
        }`}>
        <div className="container mx-auto px-6 lg:px-8 transition-all duration-300 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className={`flex items-center transition-all duration-300 ${shouldBeSolid ? 'py-1.5' : 'py-3'}`}>
            {/* CSS picks the logo, not JS, so it is always right for the theme. */}
            {shouldBeSolid && (
              <Image
                src="/images/r3boot-logo-black.png"
                alt="R3BOOT Logo"
                width={406}
                height={132}
                className="h-12 w-auto dark:hidden"
                priority
              />
            )}
            <Image
              src="/images/REBOOT FINAL LOGO_1.png"
              alt="R3BOOT Logo"
              width={406}
              height={132}
              className={`h-12 w-auto ${shouldBeSolid ? 'hidden dark:block' : ''}`}
              priority
            />
          </Link>

          {/* Navigation Links - Centered */}
          <div className={`hidden lg:flex items-center space-x-12 font-bold text-[17px] tracking-wide transition-colors duration-300 ${shouldBeSolid ? 'text-gray-800 dark:text-white' : 'text-white'
            }`}>
            <Link href="/" className="hover:opacity-70 transition-opacity">
              Home
            </Link>
            <Link href="/about" className="hover:opacity-70 transition-opacity">
              About
            </Link>

            {/* Services with Mega Menu */}
            <div
              className="static h-full flex items-center"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <Link href="/services" className="flex items-center gap-1.5 hover:opacity-70 transition-opacity py-2">
                Services <ChevronDownIcon className={`w-4 h-4 transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
              </Link>

              {/* Mega Menu Dropdown - Full Width */}
              {isServicesOpen && (
                <div className="absolute top-full left-0 w-full bg-white dark:bg-[#1A1A1A] border-t border-gray-100 dark:border-white/5 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-300">
                  {/* Extra large Connection Bridge to prevent losing hover */}
                  <div className="absolute -top-12 left-0 w-full h-12 bg-transparent" />

                  <div className="container mx-auto px-6 lg:px-8 py-10">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-x-8 gap-y-4">
                      {services.map((service, idx) => (
                        <div key={idx} className="relative group/service">
                          <Link
                            href={`/services/${service.slug}`}
                            className="flex items-start gap-4 p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 transition-all duration-300 group"
                          >
                            <div className="w-11 h-11 rounded-xl bg-[#513394]/10 text-[#513394] dark:text-[#A78BFA] flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-[#513394] group-hover:text-white transition-all duration-300">
                              {getServiceIcon(service.title)}
                            </div>
                            <div className="pt-1 flex-1">
                              <h4 className="text-[15px] font-bold text-gray-900 dark:text-white mb-1 group-hover:text-[#513394] dark:group-hover:text-[#A78BFA] transition-colors">{service.title}</h4>
                              <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-tight line-clamp-2">{service.description}</p>
                            </div>
                          </Link>
                        </div>
                      ))}
                    </div>

                    {/* Footer Action */}
                    <div className="mt-8 pt-6 border-t border-gray-100 dark:border-white/5 flex items-center justify-between">
                      <p className="text-sm text-gray-500 dark:text-gray-400 font-medium italic">
                        Can&apos;t find what you&apos;re looking for? Explore our recovery services.
                      </p>
                      <Link
                        href="/services"
                        onClick={() => setIsServicesOpen(false)}
                        className="bg-[#513394] text-white px-8 py-2.5 rounded-full text-sm font-bold hover:bg-[#412975] transition-all flex items-center gap-2 shadow-lg shadow-[#513394]/20 hover:scale-105 active:scale-95"
                      >
                        Explore All Solutions
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => setIsConnectOpen(true)}
              onMouseLeave={() => setIsConnectOpen(false)}
            >
              <button
                type="button"
                onClick={() => setIsConnectOpen(true)}
                className="flex items-center gap-1.5 hover:opacity-70 transition-opacity py-2"
                aria-expanded={isConnectOpen}
                aria-haspopup="menu"
              >
                Connect <ChevronDownIcon className={`w-4 h-4 transition-transform duration-300 ${isConnectOpen ? 'rotate-180' : ''}`} />
              </button>

              {isConnectOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 z-50">
                  <div className="min-w-[260px] rounded-2xl bg-white dark:bg-[#1A1A1A] border border-gray-100 dark:border-white/10 shadow-2xl p-2 animate-in fade-in slide-in-from-top-2 duration-200">
                    {connectLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="block px-4 py-3 rounded-xl text-[15px] font-semibold text-gray-800 dark:text-white hover:bg-gray-50 dark:hover:bg-white/5 hover:text-[#513394] dark:hover:text-[#A78BFA] transition-colors"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <Link href="/blog" className="hover:opacity-70 transition-opacity">
              Blog
            </Link>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-6">
            {/* Theme Toggle */}
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className={`hidden lg:flex p-3 rounded-full transition-all duration-300 ${shouldBeSolid ? 'text-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-white/10' : 'text-white hover:bg-white/10'}`}
                aria-label="Toggle Theme"
              >
                {theme === 'dark' ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
              </button>
            )}

            {/* CTA Button */}
            <Link href="/contact" aria-label="Join us today">
              <button
                className="hidden sm:block text-white font-semibold px-5 py-3 text-sm rounded-full transition-all hover:opacity-90 shadow-lg shadow-[#513394]/20"
                style={{ backgroundColor: '#513394' }}
              >
                Join us today
              </button>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
              className={`lg:hidden focus:outline-none transition-colors duration-300 ${shouldBeSolid ? 'text-gray-800 dark:text-white' : 'text-white'}`}>
              <MenuIcon className="h-7 w-7" />
            </button>
          </div>
        </div>
      </nav>

      {/* Full-Screen Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[200] bg-[#0A0A0A] lg:hidden flex flex-col animate-in slide-in-from-right duration-300">

          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5">
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
              <Image
                src="/images/REBOOT FINAL LOGO_1.png"
                alt="R3BOOT Logo"
                width={150}
                height={49}
                className="h-12 w-auto"
              />
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close menu"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white active:scale-90 transition-transform"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="mx-6 h-px bg-white/[0.07]" />

          {/* Nav Links */}
          <nav className="flex-1 flex flex-col justify-center px-6">
            {([
              { href: '/', label: 'Home' },
              { href: '/about', label: 'About' },
              { href: '/services', label: 'Services' },
              { label: 'Connect', children: connectLinks },
              { href: '/blog', label: 'Blog' },
            ] as MobileNavItem[]).map((item, i) =>
              'children' in item ? (
                <div key={item.label} className="border-b border-white/[0.06]">
                  <button
                    type="button"
                    onClick={() => setIsMobileConnectOpen((open) => !open)}
                    className="group flex items-center gap-4 py-[18px] w-full text-left animate-in fade-in slide-in-from-left-4 fill-mode-both"
                    style={{ animationDelay: `${i * 55}ms`, animationDuration: '350ms' }}
                    aria-expanded={isMobileConnectOpen}
                  >
                    <span className="text-[#513394] text-[10px] font-black tracking-widest w-5 shrink-0">0{i + 1}</span>
                    <span className="text-white text-[1.75rem] font-black tracking-tight leading-none group-active:text-[#A78BFA] transition-colors duration-150">
                      {item.label}
                    </span>
                    <ChevronDownIcon className={`w-4 h-4 text-white/15 ml-auto shrink-0 transition-transform duration-200 ${isMobileConnectOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isMobileConnectOpen && (
                    <div className="pb-4 pl-9 flex flex-col gap-1 animate-in fade-in slide-in-from-top-1 duration-200">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="py-2.5 text-white/70 text-[17px] font-semibold hover:text-[#A78BFA] transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="group flex items-center gap-4 py-[18px] border-b border-white/[0.06] last:border-0 animate-in fade-in slide-in-from-left-4 fill-mode-both"
                  style={{ animationDelay: `${i * 55}ms`, animationDuration: '350ms' }}
                >
                  <span className="text-[#513394] text-[10px] font-black tracking-widest w-5 shrink-0">0{i + 1}</span>
                  <span className="text-white text-[1.75rem] font-black tracking-tight leading-none group-active:text-[#A78BFA] transition-colors duration-150">
                    {item.label}
                  </span>
                  <svg
                    className="w-4 h-4 text-white/15 ml-auto shrink-0"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              )
            )}
          </nav>

          {/* Bottom CTAs */}
          <div className="px-6 pb-10 pt-4 space-y-3 animate-in fade-in slide-in-from-bottom-4 fill-mode-both" style={{ animationDelay: '320ms', animationDuration: '350ms' }}>
            <div className="h-px bg-white/[0.07] mb-5" />
            <a
              href="tel:+919702368612"
              className="flex items-center justify-center gap-2.5 w-full py-4 rounded-2xl text-white font-bold text-[17px] active:scale-95 transition-transform"
              style={{ backgroundColor: '#513394' }}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call to Book
            </a>
            <a
              href="https://wa.me/919702368612"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="flex items-center justify-center gap-2.5 w-full py-4 rounded-2xl bg-white/[0.07] border border-white/10 text-white font-bold text-[15px] active:scale-95 transition-transform"
            >
              <WhatsAppIcon className="w-5 h-5 text-green-400" />
              WhatsApp Us
            </a>
          </div>

        </div>
      )}
    </>
  )
}

// Helper to get icons for the mega menu
function getServiceIcon(title: string) {
  switch (title) {
    case "Aqua Therapy": return <WaterIcon />;
    case "Pilates": return <PilatesIcon />;
    case "Contrast Therapy": return <ContrastIcon />;
    case "Compression Therapy": return <CompressionIcon />;
    case "Sports Massage": return <MassageIcon />;
    case "Mental Training": return <BrainIcon />;
    case "Sports Psychology": return <BrainIcon />;
    case "Sports Psychology & Counselling": return <BrainIcon />;
    case "Counselling & Mental Training": return <MentalIcon />;
    case "Physiotherapy": return <PathologyIcon />;
    default: return <PathologyIcon />;
  }
}

// Service Icons
function PathologyIcon() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M19 14c1.49 0 2-1 2-2V7l-9-5-9 5v5c0 1 1 2 2 2" />
      <path d="M12 22v-9" />
      <path d="M5 14v7c0 1 1 1 1 1h12c1 0 1-1 1-1v-7" />
    </svg>
  )
}

function WaterIcon() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5L12 2 8l-4 7.5C2.1 11.1 2 13 2 15a7 7 0 0 0 7 7z" />
    </svg>
  )
}

function PilatesIcon() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="5" r="3" />
      <path d="M6 22l6-5 6 5M12 11v6l-5 4M12 17l5 4" />
    </svg>
  )
}

function ContrastIcon() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2v20M12 2a10 10 0 0 0-10 10c0 5.5 4.5 10 10 10M12 2a10 10 0 0 1 10 10c0 5.5-4.5 10-10 10" />
    </svg>
  )
}

function CompressionIcon() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 8h16M4 12h16M4 16h16" />
      <path d="M8 5v14M16 5v14" />
    </svg>
  )
}

function MassageIcon() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M7 7a2 2 0 1 1 4 0 2 2 0 0 1-4 0zM17 17a2 2 0 1 1 4 0 2 2 0 0 1-4 0z" />
      <path d="M3 21c3-3 7-3 10 0M11 13c3-3 7-3 10 0" />
    </svg>
  )
}

function DeepMassageIcon() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="7" width="20" height="15" rx="2" />
      <path d="M17 2v5M7 2v5M2 12h20" />
    </svg>
  )
}

function BrainIcon() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9.5 2A5 5 0 0 1 12 7c0 5-2.5 7-2.5 10a2.5 2.5 0 0 1-5 0c0-3 2.5-5 2.5-10A5 5 0 0 1 9.5 2z" />
      <path d="M14.5 2A5 5 0 0 0 12 7c0 5 2.5 7 2.5 10a2.5 2.5 0 0 0 5 0c0-3-2.5-5-2.5-10A5 5 0 0 0 14.5 2z" />
    </svg>
  )
}

function MentalIcon() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  )
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  )
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )
}
