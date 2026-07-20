"use client"

import { Coffee, Users, Handshake, FileText, HeartHalf } from "@phosphor-icons/react"
import { useAccessibility } from "@/contexts/accessibility-context"
import Link from "next/link"
import Image from "next/image"

export function ProcessSection() {
  const { t } = useAccessibility()

  const steps = [
    {
      number: 1,
      titleKey: "process.step1.title",
      subtitleKey: "process.step1.subtitle",
      descKey: "process.step1.desc",
      icon: Coffee,
    },
    {
      number: 2,
      titleKey: "process.step2.title",
      subtitleKey: "process.step2.subtitle",
      descKey: "process.step2.desc",
      icon: Users,
    },
    {
      number: 3,
      titleKey: "process.step3.title",
      subtitleKey: "process.step3.subtitle",
      descKey: "process.step3.desc",
      icon: Handshake,
    },
    {
      number: 4,
      titleKey: "process.step4.title",
      subtitleKey: "process.step4.subtitle",
      descKey: "process.step4.desc",
      icon: FileText,
    },
    {
      number: 5,
      titleKey: "process.step5.title",
      subtitleKey: "process.step5.subtitle",
      descKey: "process.step5.desc",
      icon: HeartHalf,
    },
  ]

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#f8f0f7] to-[#f0e4ef] py-20 sm:py-24 md:py-32">
      <div className="absolute left-0 top-0 h-64 w-64 rounded-full bg-[#6b2d66]/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#4a1d46]/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 sm:mb-20">
          <div className="flex flex-col items-center gap-8 lg:flex-row lg:gap-12">
            {/* Text content */}
            <div className="flex-1 text-center lg:text-left">
              <span
                className="inline-block bg-[#5a2555] px-4 py-2 font-sans text-xs font-medium tracking-wide text-white sm:text-sm"
                style={{ borderRadius: "16px 16px 24px 24px" }}
              >
                {t("process.badge")}
              </span>
              <h2 className="mt-5 font-serif text-3xl font-bold text-[#3a1536] sm:mt-6 sm:text-4xl md:text-5xl lg:text-6xl">
                {t("process.title")}
              </h2>
              <p className="mx-auto mt-5 max-w-2xl font-sans text-base leading-relaxed text-[#4a1d46]/80 sm:mt-6 sm:text-lg lg:mx-0">
                {t("process.subtitle")}
              </p>
            </div>

            {/* Team photo */}
            <div className="relative w-full max-w-sm lg:max-w-md">
              <div className="absolute -inset-4 rounded-[28px] bg-gradient-to-br from-[#6b2d66]/20 to-[#4a1d46]/10 blur-2xl" />
              <div
                className="relative overflow-hidden border-2 border-[#6b2d66]/20 shadow-xl"
                style={{ borderRadius: "20px 20px 32px 32px" }}
              >
                <Image
                  src="/images/all-203-20of-20us-20-281-29.jpg"
                  alt="The A Lending Hand Senior Solutions team - Kendra, Brittney, and Tina"
                  width={400}
                  height={500}
                  className="h-auto w-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#3a1536]/80 to-transparent px-4 py-4">
                  <p className="text-center font-sans text-sm font-medium text-white">Meet Your Dedicated Team</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* End team photo section */}

        <div className="relative">
          <svg
            className="absolute left-1/2 top-0 hidden h-full w-32 -translate-x-1/2 md:block"
            viewBox="0 0 100 1125"
            fill="none"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="pathGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#6b2d66" />
                <stop offset="50%" stopColor="#3a1536" />
                <stop offset="100%" stopColor="#6b2d66" />
              </linearGradient>
            </defs>
            <path
              d="M 50 0 Q 10 112 50 225 Q 90 337 50 450 Q 10 562 50 675 Q 90 787 50 900 Q 10 1012 50 1125"
              stroke="url(#pathGradient)"
              strokeWidth="4"
              strokeDasharray="12 10"
              fill="none"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative space-y-10 sm:space-y-12 md:space-y-0">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div
                  key={step.number}
                  className={`relative flex flex-col items-center gap-5 sm:gap-6 md:min-h-[225px] md:flex-row md:gap-16 ${
                    index % 2 === 1 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className="relative z-10 md:absolute md:left-1/2 md:-translate-x-1/2">
                    <div className="absolute inset-0 rounded-full bg-[#6b2d66] blur-xl opacity-40" />
                    <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#6b2d66] to-[#4a1d46] shadow-xl ring-4 ring-white sm:h-24 sm:w-24">
                      <Icon weight="duotone" className="h-9 w-9 text-white sm:h-10 sm:w-10" />
                    </div>
                  </div>

                  <div
                    className={`w-full flex-1 border border-[#6b2d66]/20 bg-white p-6 shadow-sm sm:p-8 md:max-w-[42%] ${
                      index % 2 === 0 ? "md:mr-auto" : "md:ml-auto"
                    }`}
                    style={{ borderRadius: "20px 20px 32px 32px" }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-1 w-6 rounded-full bg-gradient-to-r from-[#6b2d66] to-[#4a1d46] sm:w-8" />
                      <span className="font-sans text-xs font-semibold uppercase tracking-widest text-[#6b2d66]">
                        {t("process.step")} {step.number}
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-xl font-bold text-[#3a1536] sm:text-2xl">{t(step.titleKey)}</h3>
                    <p className="mt-2 font-sans text-sm font-semibold text-[#4a1d46]/90 sm:text-base">
                      {t(step.subtitleKey)}
                    </p>
                    <p className="mt-3 font-sans text-sm leading-relaxed text-[#4a1d46]/70 sm:text-base">
                      {t(step.descKey)}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="mt-14 text-center sm:mt-20">
          <p className="font-sans text-base text-[#4a1d46]/80 sm:text-lg">{t("process.ready")}</p>
          <Link
            href="/contact"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 bg-[#5a2555] px-8 py-4 font-sans font-semibold text-white shadow-lg transition-all hover:bg-[#4a1d46] hover:shadow-xl sm:mt-4 sm:w-auto"
            style={{ borderRadius: "20px 20px 28px 28px" }}
          >
            {t("process.cta")}
          </Link>
        </div>
      </div>
    </section>
  )
}
