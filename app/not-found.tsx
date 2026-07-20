"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { House, Phone, ArrowLeft } from "@phosphor-icons/react"

export default function NotFound() {

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#faf7fa] via-white to-[#f5f0f5]">
      {/* Background decorative elements */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-[#4a1d46]/5 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-[#d68c98]/10 blur-3xl" />
        <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-[#8a4085]/5 blur-3xl" />
      </div>

      <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
        {/* 404 Display */}
        <div className="relative mb-6">
          <span className="font-serif text-[120px] font-bold leading-none text-[#4a1d46]/10 sm:text-[180px]">
            404
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-serif text-4xl font-bold text-[#4a1d46] sm:text-5xl">
              Oops!
            </span>
          </div>
        </div>

        {/* Message */}
        <div className="mb-10 max-w-md text-center">
          <h1 className="mb-4 font-serif text-2xl font-semibold text-[#4a1d46] sm:text-3xl">
            Page Not Found
          </h1>
          <p className="font-sans text-base leading-relaxed text-[#4a1d46]/70 sm:text-lg">
            The page you're looking for seems to have wandered off. Don't worry, we're here to help guide you back.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <Link href="/">
            <Button
              className="group flex items-center gap-2 bg-[#4a1d46] px-6 py-3 font-sans text-sm font-medium text-white transition-all hover:bg-[#3a1636] sm:text-base"
              style={{ borderRadius: "12px 12px 20px 20px" }}
            >
              <House className="h-5 w-5 transition-transform group-hover:scale-110" weight="fill" />
              Back to Home
            </Button>
          </Link>
          <Link href="/contact">
            <Button
              variant="outline"
              className="group flex items-center gap-2 border-2 border-[#4a1d46] bg-transparent px-6 py-3 font-sans text-sm font-medium text-[#4a1d46] transition-all hover:bg-[#4a1d46]/5 sm:text-base"
              style={{ borderRadius: "12px 12px 20px 20px" }}
            >
              <Phone className="h-5 w-5 transition-transform group-hover:scale-110" weight="fill" />
              Contact Us
            </Button>
          </Link>
        </div>

        {/* Quick Links */}
        <div className="mt-12 text-center">
          <p className="mb-4 font-sans text-sm font-medium text-[#4a1d46]/60">
            Popular pages you might be looking for:
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { href: "/our-story", label: "Our Story" },
              { href: "/resources", label: "Resources" },
              { href: "/faq", label: "FAQ" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex items-center gap-1.5 rounded-full border border-[#4a1d46]/20 bg-white px-4 py-2 font-sans text-sm text-[#4a1d46]/80 transition-all hover:border-[#4a1d46]/40 hover:bg-[#faf7fa] hover:text-[#4a1d46]"
              >
                <ArrowLeft className="h-3.5 w-3.5 rotate-180 transition-transform group-hover:translate-x-0.5" />
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Help Text */}
        <div
          className="mt-12 border border-[#4a1d46]/10 bg-white/80 p-6 text-center shadow-sm backdrop-blur-sm"
          style={{ borderRadius: "16px 16px 28px 28px" }}
        >
          <p className="font-sans text-sm text-[#4a1d46]/70">
            Need assistance finding senior living options?{" "}
            <Link
              href="tel:+13146912444"
              className="font-semibold text-[#4a1d46] underline decoration-[#d68c98] underline-offset-2 transition-colors hover:text-[#5a2555]"
            >
              Call us at (314) 691-2444
            </Link>
            {" "}— we're available 24/7.
          </p>
        </div>
      </div>
    </main>
  )
}
