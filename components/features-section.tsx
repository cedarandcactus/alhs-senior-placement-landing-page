"use client"

import { Wallet, MapPin, Heart, Clock } from "@phosphor-icons/react"
import { useAccessibility } from "@/contexts/accessibility-context"

export function FeaturesSection() {
  const { t } = useAccessibility()

  const features = [
    {
      icon: Wallet,
      titleKey: "features.freeService",
      descKey: "features.freeServiceDesc",
    },
    {
      icon: MapPin,
      titleKey: "features.localExperts",
      descKey: "features.localExpertsDesc",
    },
    {
      icon: Heart,
      titleKey: "features.compassion",
      descKey: "features.compassionDesc",
    },
    {
      icon: Clock,
      titleKey: "features.available247",
      descKey: "features.available247Desc",
    },
  ]

  return (
    <section className="relative bg-[#3a1536] py-20 md:py-28" id="about">
      {/* Curved top edge */}
      <div className="absolute -top-20 left-0 right-0 h-20 overflow-hidden">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute bottom-0 h-20 w-full">
          <path d="M0,0 C300,100 900,100 1200,0 L1200,120 L0,120 Z" fill="#3a1536" />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 md:gap-8">
          {features.map((feature) => (
            <div key={feature.titleKey} className="text-center">
              <div
                className="mx-auto mb-6 flex h-18 w-18 items-center justify-center bg-[#6b2d66]/40 sm:h-16 sm:w-16"
                style={{ borderRadius: "20px 20px 28px 28px" }}
              >
                <feature.icon className="h-9 w-9 text-white sm:h-8 sm:w-8" weight="fill" />
              </div>
              <h3 className="mb-4 font-serif text-xl font-semibold text-white sm:text-xl">{t(feature.titleKey)}</h3>
              <p className="mx-auto max-w-xs font-sans text-base leading-relaxed text-white/90 sm:max-w-none sm:text-sm">
                {t(feature.descKey)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div
            className="mx-auto inline-flex items-center gap-3 bg-[#6b2d66]/30 px-6 py-3"
            style={{ borderRadius: "16px 16px 24px 24px" }}
          >
            <span className="font-serif text-3xl font-bold text-white">1,000+</span>
            <span className="font-sans text-sm text-white/90">{t("features.familiesHelped")}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
