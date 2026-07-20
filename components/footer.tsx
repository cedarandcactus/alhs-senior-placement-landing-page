"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MapPin, InstagramLogo, FacebookLogo } from "@phosphor-icons/react"
import { useAccessibility } from "@/contexts/accessibility-context"

export function Footer() {
  const [formData, setFormData] = useState({ name: "", phone: "", email: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const { t } = useAccessibility()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("https://formsubmit.co/ajax/info@alhseniorsolutions.com", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          _subject: "Callback Request - A Lending Hand Senior Solutions",
          Name: formData.name,
          Phone: formData.phone,
          Email: formData.email,
        }),
      })

      if (response.ok) {
        setSubmitted(true)
        setFormData({ name: "", phone: "", email: "" })
      }
    } catch (error) {
      console.error("Form submission error:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <footer className="relative bg-[#2d1229] text-white" id="contact">
      <div className="absolute -top-20 left-0 right-0 h-20 overflow-hidden">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute bottom-0 h-20 w-full">
          <path d="M0,0 C300,100 900,100 1200,0 L1200,120 L0,120 Z" fill="#2d1229" />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8 xl:max-w-[1400px]">
        <div className="grid gap-10 sm:gap-12 lg:grid-cols-3 lg:gap-8 xl:gap-12">
          {/* Company name and tagline */}
          <div className="text-center sm:text-left">
            <h3 className="font-serif text-2xl font-bold sm:text-3xl">A Lending Hand</h3>
            <p className="mt-1 font-serif text-lg text-[#c9a0c5] sm:text-xl">Senior Solutions</p>
            <p className="mx-auto mt-5 max-w-xs font-sans text-sm leading-relaxed text-white/80 sm:mx-0 sm:mt-6 sm:max-w-none">
              {t("footer.tagline")}
            </p>
            <div className="mt-5 flex flex-col items-center gap-2 sm:mt-6 sm:items-start">
              <p className="font-sans text-xs text-white/60">{t("footer.freeServices")}</p>
              <p className="font-sans text-xs text-white/60">{t("footer.personalizedMatching")}</p>
              <p className="font-sans text-xs text-white/60">{t("footer.ongoingSupport")}</p>
            </div>
          </div>

          {/* St. Louis Location Only */}
          <div className="flex h-full flex-col bg-[#3a1835]/50 p-5" style={{ borderRadius: "16px 16px 24px 24px" }}>
            <div className="mb-4 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-[#c9a0c5]" weight="duotone" />
              <h4 className="font-serif text-sm font-semibold sm:text-base">St. Louis</h4>
            </div>
            <div className="flex-1 space-y-2 font-sans text-xs text-white/80">
              <a href="tel:6364220402" className="block text-sm font-medium text-white hover:text-[#c9a0c5] transition-colors sm:text-base">636-422-0402</a>
              <a href="mailto:info@alhseniorsolutions.com" className="block hover:text-[#c9a0c5] transition-colors">info@alhseniorsolutions.com</a>
              <p className="pt-1 text-[11px] text-white/60">Greater St. Louis Metro Area</p>
            </div>
            <div className="mt-auto flex items-center gap-2 border-t border-white/10 pt-3">
              <Link
                href="https://www.instagram.com/alhseniorsolutionsstl/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-8 w-8 items-center justify-center bg-white/10 text-white/80 transition-all hover:bg-[#8a4085] hover:text-white"
                style={{ borderRadius: "10px 10px 14px 14px" }}
              >
                <InstagramLogo className="h-4 w-4" weight="bold" />
              </Link>
              <Link
                href="https://www.facebook.com/alhseniorsolutionsstl"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-8 w-8 items-center justify-center bg-white/10 text-white/80 transition-all hover:bg-[#8a4085] hover:text-white"
                style={{ borderRadius: "10px 10px 14px 14px" }}
              >
                <FacebookLogo className="h-4 w-4" weight="bold" />
              </Link>
            </div>
          </div>

          {/* Callback form */}
          <div className="bg-[#4a1d46]/50 p-5 sm:p-6" style={{ borderRadius: "20px 20px 32px 32px" }}>
            <h4 className="font-serif text-base font-bold sm:text-lg">{t("footer.requestCallback")}</h4>
            <p className="mt-2 font-sans text-xs text-white/80">{t("footer.callbackDesc")}</p>
            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <Input
                type="text"
                placeholder={t("footer.yourName")}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="h-10 border-white/30 bg-white/15 px-4 text-sm text-white placeholder:text-white/60"
                style={{ borderRadius: "14px 14px 20px 20px" }}
              />
              <Input
                type="tel"
                placeholder={t("footer.phone")}
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                className="h-10 border-white/30 bg-white/15 px-4 text-sm text-white placeholder:text-white/60"
                style={{ borderRadius: "14px 14px 20px 20px" }}
              />
              <Input
                type="email"
                placeholder={t("footer.email")}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="h-10 border-white/30 bg-white/15 px-4 text-sm text-white placeholder:text-white/60"
                style={{ borderRadius: "14px 14px 20px 20px" }}
              />
              {submitted ? (
                <div className="flex h-11 w-full items-center justify-center bg-green-600 font-sans text-sm font-semibold text-white" style={{ borderRadius: "16px 16px 22px 22px" }}>
                  Sent! We&apos;ll call you soon.
                </div>
              ) : (
                <Button
                  type="submit"
                  disabled={isSubmitting || !formData.name || !formData.phone || !formData.email}
                  className="h-11 w-full bg-[#8a4085] font-sans text-sm font-semibold text-white hover:bg-[#9a5095] transition-colors disabled:opacity-50"
                  style={{ borderRadius: "16px 16px 22px 22px" }}
                >
                  {isSubmitting ? "Sending..." : t("footer.submit")}
                </Button>
              )}
            </form>
          </div>
        </div>

        {/* Quick links row */}
        <div className="mt-10 flex flex-wrap justify-center gap-4 border-t border-white/15 pt-6 sm:mt-12 sm:gap-6 sm:pt-8">
          {[
            { labelKey: "nav.home", href: "/" },
            { labelKey: "nav.ourStory", href: "/our-story" },
            { labelKey: "nav.services", href: "/#services" },
            { labelKey: "nav.testimonials", href: "/#testimonials" },
            { labelKey: "nav.resources", href: "/resources" },
            { labelKey: "nav.contact", href: "/contact" },
          ].map((link) => (
            <Link
              key={link.labelKey}
              href={link.href}
              className="font-sans text-xs text-white/80 transition-colors hover:text-white sm:text-sm"
            >
              {t(link.labelKey)}
            </Link>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-6 sm:mt-8 sm:gap-8">
          <a
            href="https://www.bbb.org/us/mo/lake-saint-louis/profile/rest-home-information-and-placement/a-lending-hand-senior-solutions-llc-0734-1000032569/#sealclick"
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="transition-opacity hover:opacity-80"
          >
            <img
              src="https://seal-stlouis.bbb.org/seals/blue-seal-200-42-whitetxt-bbb-1000032569.png"
              alt="A Lending Hand Senior Solutions, LLC BBB Business Review"
              className="h-auto w-[200px]"
            />
          </a>
          <img
            src="/images/npra-member-logo.png"
            alt="NPRA National Placement & Referral Alliance Member"
            className="h-auto w-[120px] rounded-lg bg-white/90 p-2"
          />
        </div>

        {/* Bottom bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/15 py-5 sm:mt-8 sm:flex-row sm:gap-4 sm:py-6">
          <p className="text-center font-sans text-xs text-white/60 sm:text-sm">
            © {new Date().getFullYear()} A Lending Hand Senior Solutions. {t("footer.rights")}
          </p>
          <div className="flex gap-5 sm:gap-6">
            <Link href="/privacy" className="font-sans text-xs text-white/60 hover:text-white sm:text-sm">
              {t("footer.privacy")}
            </Link>
            <Link href="/terms" className="font-sans text-xs text-white/60 hover:text-white sm:text-sm">
              {t("footer.terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
