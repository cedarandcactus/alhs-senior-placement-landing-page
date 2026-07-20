"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Phone,
  Envelope,
  MapPin,
  Clock,
  InstagramLogo,
  FacebookLogo,
  PaperPlaneTilt,
  CheckCircle,
  CaretLeft,
  ShieldCheck,
} from "@phosphor-icons/react"
import { useAccessibility } from "@/contexts/accessibility-context"

export default function ContactPage() {
  const { t } = useAccessibility()
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    lookingFor: "",
    area: "",
    timeline: "",
  })
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    const timelineLabels: Record<string, string> = {
      immediately: "Immediately",
      "30days": "Within 30 days",
      "1-3months": "1-3 months",
      exploring: "Just starting to explore",
    }

    try {
      const response = await fetch("https://formsubmit.co/ajax/info@alhseniorsolutions.com", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          _subject: "New Consultation Request - A Lending Hand Senior Solutions",
          Name: formData.name,
          Phone: formData.phone,
          Email: formData.email,
          "Looking For": formData.lookingFor,
          "Area": formData.area,
          "Timeline": timelineLabels[formData.timeline] || formData.timeline,
        }),
      })

      if (response.ok) {
        setSubmitted(true)
      }
    } catch (error) {
      console.error("Form submission error:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#faf5fa] to-white">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#4a1d46] via-[#5a2555] to-[#6b2d66] pt-28 pb-20 sm:pt-32 sm:pb-24 md:pt-36 md:pb-28">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 h-40 w-40 rounded-full bg-[#d68c98] blur-3xl" />
          <div className="absolute bottom-10 right-10 h-60 w-60 rounded-full bg-[#8a4085] blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span
            className="mb-4 inline-block bg-white/10 px-4 py-1.5 font-sans text-xs font-medium tracking-wide text-white/90 sm:text-sm"
            style={{ borderRadius: "8px 8px 14px 14px" }}
          >
            {t("nav.contact")}
          </span>
          <h1 className="font-serif text-3xl font-bold text-white sm:text-4xl md:text-5xl">{t("contact.title")}</h1>
          <p className="mx-auto mt-4 max-w-2xl font-sans text-base text-white/80 sm:text-lg">{t("contact.subtitle")}</p>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="h-8 w-full sm:h-12 md:h-16">
            <path d="M0 120 C300 60 600 80 900 60 C1050 50 1150 70 1200 80 L1200 120 Z" fill="#faf5fa" />
          </svg>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            {/* Contact Form */}
            <div
              className="border border-[#4a1d46]/10 bg-white p-6 shadow-lg sm:p-8 md:p-10"
              style={{ borderRadius: "16px 16px 28px 28px" }}
            >
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div
                    className="mb-6 flex h-20 w-20 items-center justify-center bg-green-100"
                    style={{ borderRadius: "20px 20px 32px 32px" }}
                  >
                    <CheckCircle className="h-10 w-10 text-green-600" weight="fill" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#4a1d46]">{t("contact.thankYou")}</h3>
                  <p className="mt-3 max-w-sm font-sans text-[#4a1d46]/70">{t("contact.successMessage")}</p>
                  <Button
                    onClick={() => {
                      setSubmitted(false)
                      setFormData({
                        name: "",
                        phone: "",
                        email: "",
                        lookingFor: "",
                        area: "",
                        timeline: "",
                      })
                    }}
                    className="mt-6 bg-[#4a1d46] px-6 py-3 font-sans font-semibold text-white hover:bg-[#5a2555]"
                    style={{ borderRadius: "10px 10px 18px 18px" }}
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <>
                  <h2 className="font-serif text-xl font-bold text-[#4a1d46] sm:text-2xl">{t("contact.getInTouch")}</h2>
                  <p className="mt-2 font-sans text-sm text-[#4a1d46]/70">{t("contact.getInTouchDesc")}</p>

                  <div
                    className="mt-4 flex items-start gap-3 bg-[#f0e8ef] p-3"
                    style={{ borderRadius: "10px 10px 16px 16px" }}
                  >
                    <ShieldCheck className="h-5 w-5 shrink-0 text-[#5a2555]" weight="fill" />
                    <p className="font-sans text-xs text-[#4a1d46]/80">
                      <strong>Your privacy matters.</strong> Your information is secure and will never be shared with
                      third parties. We only use it to help you find the right care.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    {/* 1. Name */}
                    <div>
                      <label className="mb-1.5 block font-sans text-sm font-medium text-[#4a1d46]">Name *</label>
                      <Input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your full name"
                        className="h-12 border-[#4a1d46]/20 bg-[#faf5fa]/50 px-4 text-[#4a1d46] placeholder:text-[#4a1d46]/40 focus:border-[#4a1d46] focus:ring-[#4a1d46]"
                        style={{ borderRadius: "10px 10px 16px 16px" }}
                      />
                    </div>

                    {/* 2. Phone Number */}
                    <div>
                      <label className="mb-1.5 block font-sans text-sm font-medium text-[#4a1d46]">Phone Number *</label>
                      <Input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="(555) 123-4567"
                        className="h-12 border-[#4a1d46]/20 bg-[#faf5fa]/50 px-4 text-[#4a1d46] placeholder:text-[#4a1d46]/40 focus:border-[#4a1d46] focus:ring-[#4a1d46]"
                        style={{ borderRadius: "10px 10px 16px 16px" }}
                      />
                    </div>

                    {/* 3. Email Address */}
                    <div>
                      <label className="mb-1.5 block font-sans text-sm font-medium text-[#4a1d46]">
                        Email Address *
                      </label>
                      <Input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@email.com"
                        className="h-12 border-[#4a1d46]/20 bg-[#faf5fa]/50 px-4 text-[#4a1d46] placeholder:text-[#4a1d46]/40 focus:border-[#4a1d46] focus:ring-[#4a1d46]"
                        style={{ borderRadius: "10px 10px 16px 16px" }}
                      />
                    </div>

                    {/* 4. Who are you looking placement options for? */}
                    <div>
                      <label className="mb-1.5 block font-sans text-sm font-medium text-[#4a1d46]">
                        Who are you looking for placement options for? *
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {["Myself", "Parent", "Spouse", "Other family member"].map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setFormData({ ...formData, lookingFor: option })}
                            className={`h-11 flex items-center justify-center border font-sans text-sm font-medium transition-all ${
                              formData.lookingFor === option
                                ? "border-[#5a2555] bg-[#5a2555] text-white"
                                : "border-[#4a1d46]/20 bg-[#faf5fa]/50 text-[#4a1d46] hover:border-[#4a1d46]/40"
                            }`}
                            style={{ borderRadius: "8px 8px 14px 14px" }}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 5. What areas are you interested in exploring options? */}
                    <div>
                      <label className="mb-1.5 block font-sans text-sm font-medium text-[#4a1d46]">
                        What areas are you interested in exploring options? *
                      </label>
                      <Input
                        type="text"
                        required
                        value={formData.area}
                        onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                        placeholder="City or ZIP code"
                        className="h-12 border-[#4a1d46]/20 bg-[#faf5fa]/50 px-4 text-[#4a1d46] placeholder:text-[#4a1d46]/40 focus:border-[#4a1d46] focus:ring-[#4a1d46]"
                        style={{ borderRadius: "10px 10px 16px 16px" }}
                      />
                    </div>

                    {/* 6. When are you hoping to make a decision? */}
                    <div>
                      <label className="mb-1.5 block font-sans text-sm font-medium text-[#4a1d46]">
                        When are you hoping to make a decision? *
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { label: "Immediately", value: "immediately" },
                          { label: "Within 30 days", value: "30days" },
                          { label: "1-3 months", value: "1-3months" },
                          { label: "Just starting to explore", value: "exploring" },
                        ].map((option) => (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => setFormData({ ...formData, timeline: option.value })}
                            className={`h-11 flex items-center justify-center border font-sans text-xs sm:text-sm font-medium transition-all px-2 ${
                              formData.timeline === option.value
                                ? "border-[#5a2555] bg-[#5a2555] text-white"
                                : "border-[#4a1d46]/20 bg-[#faf5fa]/50 text-[#4a1d46] hover:border-[#4a1d46]/40"
                            }`}
                            style={{ borderRadius: "8px 8px 14px 14px" }}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <Button
                      type="submit"
                      disabled={
                        isSubmitting ||
                        !formData.name ||
                        !formData.phone ||
                        !formData.email ||
                        !formData.lookingFor ||
                        !formData.area ||
                        !formData.timeline
                      }
                      className="mt-4 flex h-12 w-full items-center justify-center gap-2 bg-[#4a1d46] font-sans font-semibold text-white shadow-lg shadow-[#4a1d46]/20 hover:bg-[#5a2555] hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{ borderRadius: "10px 10px 18px 18px" }}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <PaperPlaneTilt className="h-5 w-5" weight="fill" />
                          Start My Free Consultation
                        </>
                      )}
                    </Button>

                    <p className="text-center font-sans text-xs text-[#4a1d46]/50">
                      Your information is secure and will never be shared.
                    </p>
                  </form>
                </>
              )}
            </div>

            {/* Contact Info - unchanged */}
            <div className="flex flex-col gap-6">
              {/* St. Louis Only */}
              <div
                className="border border-[#4a1d46]/10 bg-white p-5 shadow-md sm:p-6"
                style={{ borderRadius: "16px 16px 24px 24px" }}
              >
                <div className="mb-4 flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 items-center justify-center bg-[#4a1d46]/10"
                    style={{ borderRadius: "10px 10px 14px 14px" }}
                  >
                    <MapPin className="h-5 w-5 text-[#4a1d46]" weight="duotone" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#4a1d46]">St. Louis</h3>
                </div>

                <div className="space-y-3">
                  <Link
                    href="tel:6364220402"
                    className="flex items-center gap-3 font-sans text-sm text-[#4a1d46]/80 transition-colors hover:text-[#4a1d46]"
                  >
                    <Phone className="h-4 w-4 text-[#d68c98]" weight="fill" />
                    <span className="font-semibold">636-422-0402</span>
                  </Link>
                  <Link
                    href="mailto:info@alhseniorsolutions.com"
                    className="flex items-center gap-3 font-sans text-sm text-[#4a1d46]/80 transition-colors hover:text-[#4a1d46]"
                  >
                    <Envelope className="h-4 w-4 text-[#d68c98]" weight="fill" />
                    <span>info@alhseniorsolutions.com</span>
                  </Link>
                  <p className="flex items-start gap-3 font-sans text-xs text-[#4a1d46]/60">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#4a1d46]/40" weight="fill" />
                    Greater St. Louis Metro Area
                  </p>
                </div>

                <div className="mt-4 flex gap-2 border-t border-[#4a1d46]/10 pt-4">
                  <Link
                    href="https://www.instagram.com/alhseniorsolutionsstl/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center bg-[#4a1d46]/10 text-[#4a1d46]/70 transition-all hover:bg-[#4a1d46] hover:text-white"
                    style={{ borderRadius: "8px 8px 12px 12px" }}
                  >
                    <InstagramLogo className="h-4 w-4" weight="bold" />
                  </Link>
                  <Link
                    href="https://www.facebook.com/alhseniorsolutionsstl"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center bg-[#4a1d46]/10 text-[#4a1d46]/70 transition-all hover:bg-[#4a1d46] hover:text-white"
                    style={{ borderRadius: "8px 8px 12px 12px" }}
                  >
                    <FacebookLogo className="h-4 w-4" weight="bold" />
                  </Link>
                </div>
              </div>

              {/* Hours Card */}
              <div
                className="border border-[#4a1d46]/10 bg-white p-5 shadow-md sm:p-6"
                style={{ borderRadius: "16px 16px 24px 24px" }}
              >
                <div className="mb-4 flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 items-center justify-center bg-[#4a1d46]/10"
                    style={{ borderRadius: "10px 10px 14px 14px" }}
                  >
                    <Clock className="h-5 w-5 text-[#4a1d46]" weight="duotone" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#4a1d46]">Office Hours</h3>
                </div>

                <div className="space-y-2 font-sans text-sm">
                  <div className="flex justify-between text-[#4a1d46]/80">
                    <span>Availability</span>
                    <span className="font-semibold text-[#6b2d66]">24/7</span>
                  </div>
                  <div className="flex justify-between text-[#4a1d46]/80">
                    <span>7 Days a Week</span>
                    <span className="font-medium text-[#4a1d46]">Always Here for You</span>
                  </div>
                </div>

                <p className="mt-4 font-sans text-xs text-[#4a1d46]/60">
                  We understand that senior care decisions don't wait for business hours. Reach out anytime.
                </p>
              </div>

              {/* Why Contact Us */}
              <div
                className="bg-gradient-to-br from-[#4a1d46] to-[#5a2555] p-5 text-white shadow-lg sm:p-6"
                style={{ borderRadius: "16px 16px 24px 24px" }}
              >
                <h3 className="font-serif text-lg font-bold">Why Families Choose Us</h3>
                <ul className="mt-4 space-y-3 font-sans text-sm text-white/90">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#d68c98]" weight="fill" />
                    <span>100% free service for families</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#d68c98]" weight="fill" />
                    <span>Personalized community matching</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#d68c98]" weight="fill" />
                    <span>We accompany you on tours</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#d68c98]" weight="fill" />
                    <span>Ongoing support after placement</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#d68c98]" weight="fill" />
                    <span>Your information stays private</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Back Link */}
          <div className="mt-12 text-center sm:mt-16">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-sans text-sm font-medium text-[#4a1d46]/70 transition-colors hover:text-[#4a1d46]"
              style={{ borderRadius: "8px 8px 14px 14px" }}
            >
              <CaretLeft className="h-4 w-4" weight="bold" />
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
