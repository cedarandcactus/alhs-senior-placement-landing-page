"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Phone, List, X } from "@phosphor-icons/react"
import { useAccessibility } from "@/contexts/accessibility-context"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { t } = useAccessibility()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileMenuOpen])

  const navLinks = [
    { nameKey: "nav.home", href: "/" },
    { nameKey: "nav.ourStory", href: "/our-story" },
    { nameKey: "nav.services", href: "/#services" },
    { nameKey: "nav.testimonials", href: "/#testimonials" },
    { nameKey: "nav.resources", href: "/resources" },
    { nameKey: "nav.faq", href: "/faq" },
    { nameKey: "nav.contact", href: "/contact" },
  ]

  return (
    <>
      <header
        className={`fixed top-3 left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-6xl -translate-x-1/2 transition-all duration-500 sm:top-4 sm:w-[calc(100%-2rem)]`}
      >
        <div
          className={`relative overflow-hidden transition-all duration-500 ${
            scrolled ? "shadow-lg shadow-[#4a1d46]/10" : "shadow-xl shadow-[#4a1d46]/5"
          }`}
          style={{
            borderRadius: "24px 24px 40px 40px",
          }}
        >
          <div
            className={`absolute inset-0 transition-all duration-500 ${
              scrolled
                ? "bg-white/70 backdrop-blur-2xl backdrop-saturate-150"
                : "bg-white/50 backdrop-blur-xl backdrop-saturate-125"
            }`}
            style={{
              WebkitBackdropFilter: scrolled ? "blur(24px) saturate(1.5)" : "blur(16px) saturate(1.25)",
            }}
          />

          <div className="absolute bottom-0 left-0 right-0 h-1">
            <svg viewBox="0 0 400 8" preserveAspectRatio="none" className="h-full w-full">
              <path d="M0 8 Q100 0 200 4 Q300 8 400 0 L400 8 Z" fill="rgba(74, 29, 70, 0.1)" />
            </svg>
          </div>

          <div
            className={`absolute inset-0 rounded-[inherit] border transition-colors duration-500 ${
              scrolled ? "border-white/20" : "border-[#4a1d46]/5"
            }`}
            style={{
              borderRadius: "24px 24px 40px 40px",
            }}
          />

          <div className="relative px-5 sm:px-6 lg:px-8">
            <div className="flex h-14 items-center justify-between sm:h-16 md:h-18">
              <Link href="/" className="flex items-center gap-2 pl-1 sm:gap-3">
                <Image
                  src="/images/alhss-logo-hq.png"
                  alt="A Lending Hand Senior Solutions Logo"
                  width={44}
                  height={44}
                  className="h-10 w-10 sm:h-11 sm:w-11 md:h-12 md:w-12"
                />
              </Link>

              <nav className="hidden lg:flex lg:items-center lg:gap-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.nameKey}
                    href={link.href}
                    className={`group relative font-sans text-sm font-medium transition-colors ${
                      scrolled ? "text-[#4a1d46]/80 hover:text-[#4a1d46]" : "text-[#4a1d46]/70 hover:text-[#4a1d46]"
                    }`}
                  >
                    {t(link.nameKey)}
                    <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-[#d68c98] transition-all duration-300 group-hover:w-full" />
                  </Link>
                ))}
              </nav>

              <div className="hidden lg:flex lg:items-center">
                <Link
                  href="tel:6364220402"
                  className={`flex items-center gap-2 rounded-full px-5 py-2.5 font-sans text-sm font-semibold transition-all duration-300 ${
                    scrolled
                      ? "bg-[#4a1d46] text-white shadow-lg shadow-[#4a1d46]/20 hover:shadow-xl hover:shadow-[#4a1d46]/30"
                      : "bg-[#4a1d46]/90 text-white shadow-md shadow-[#4a1d46]/15 hover:bg-[#4a1d46] hover:shadow-lg"
                  }`}
                >
                  <Phone weight="fill" className="h-4 w-4" />
                  <span>636-422-0402</span>
                </Link>
              </div>

              <button
                className={`relative z-[60] flex h-10 w-12 items-center justify-center rounded-xl transition-all sm:h-12 sm:w-14 lg:hidden ${
                  scrolled ? "bg-[#4a1d46]/10 hover:bg-[#4a1d46]/20" : "bg-white/30 backdrop-blur-sm hover:bg-white/50"
                }`}
                style={{
                  borderRadius: "12px 12px 20px 20px",
                }}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
              >
                <div className="relative h-6 w-6 sm:h-7 sm:w-7">
                  <List
                    weight="bold"
                    className={`absolute inset-0 h-full w-full text-[#4a1d46] transition-all duration-300 ${
                      mobileMenuOpen ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
                    }`}
                  />
                  <X
                    weight="bold"
                    className={`absolute inset-0 h-full w-full text-[#4a1d46] transition-all duration-300 ${
                      mobileMenuOpen ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
                    }`}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 lg:hidden transition-opacity duration-500 ${
          mobileMenuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div
          className="absolute inset-0 h-[120vh] bg-[#4a1d46]"
          style={{
            clipPath: mobileMenuOpen ? "ellipse(150% 120% at 50% 0%)" : "ellipse(150% 0% at 50% 0%)",
            transition: "clip-path 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        />
        <div className="relative z-10 flex h-full flex-col overflow-y-auto pt-24 px-6 pb-10 sm:pt-28 sm:px-10">
          <nav className="flex flex-col">
            {navLinks.map((link, index) => (
              <Link
                key={link.nameKey}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`border-b border-white/10 py-5 transition-all duration-300 ${
                  mobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
                style={{
                  transitionDelay: mobileMenuOpen ? `${80 + index * 50}ms` : "0ms",
                }}
              >
                <span className="font-serif text-2xl font-bold text-white sm:text-3xl">{t(link.nameKey)}</span>
              </Link>
            ))}
          </nav>

          <div
            className={`mt-auto pt-10 transition-all duration-300 ${
              mobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: mobileMenuOpen ? "450ms" : "0ms" }}
          >
            <Link
              href="tel:6364220402"
              onClick={() => setMobileMenuOpen(false)}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-white py-4 font-sans font-bold text-[#4a1d46] transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Phone weight="fill" className="h-5 w-5" />
              <span className="text-sm">{t("nav.callUs")}: 636-422-0402</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
