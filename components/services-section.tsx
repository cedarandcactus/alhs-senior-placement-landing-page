"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, House, Brain, Users, Stethoscope, Bed, FirstAid } from "@phosphor-icons/react"
import Link from "next/link"
import { useAccessibility } from "@/contexts/accessibility-context"

export function ServicesSection() {
  const [expandedCard, setExpandedCard] = useState<string | null>(null)
  const { t } = useAccessibility()

  const serviceCategories = [
    {
      category: t("services.communityLiving"),
      description: t("services.communityLivingDesc"),
      services: [
        {
          title: t("services.assistedLiving"),
          description: t("services.assistedLivingDesc"),
          details: ["Vetted community partners", "Personalized matching", "Tour coordination", "Move-in support"],
          icon: House,
          href: "/services/assisted-living",
        },
        {
          title: t("services.independentLiving"),
          description: t("services.independentLivingDesc"),
          details: ["Lifestyle preference matching", "Community comparisons", "Budget guidance", "Scheduled tours"],
          icon: Users,
          href: "/services/independent-living",
        },
        {
          title: t("services.memoryCare"),
          description: t("services.memoryCareDesc"),
          details: [
            "Specialized facility matching",
            "Care level assessments",
            "Family consultations",
            "Ongoing support resources",
          ],
          icon: Brain,
          href: "/services/memory-care",
        },
        {
          title: t("services.skilledNursing"),
          description: "Rehab to long-term care transition or directly to long-term care.",
          details: [
            "Medical needs assessment",
            "Rehab to long-term care matching",
            "Financial planning",
            "Admission support",
          ],
          icon: FirstAid,
          href: "/services/skilled-nursing",
        },
      ],
    },
    {
      category: t("services.additionalCare"),
      description: t("services.additionalCareDesc"),
      services: [
        {
          title: t("services.homeCare"),
          description: t("services.homeCareDesc"),
          details: ["Provider vetting", "Care plan guidance", "Cost comparisons", "Ongoing check-ins"],
          icon: Bed,
          href: "/services/home-care",
        },
        {
          title: t("services.homeHealth"),
          description: t("services.homeHealthDesc"),
          details: [
            "Medical needs assessment",
            "Provider quality research",
            "Insurance guidance",
            "Transition planning",
          ],
          icon: Stethoscope,
          href: "/services/home-health",
        },
        {
          title: t("services.hospice"),
          description: t("services.hospiceDesc"),
          details: [
            "Compassionate provider matching",
            "Family support resources",
            "Comfort-focused care",
            "End-of-life planning",
          ],
          icon: Heart,
          href: "/services/hospice",
        },
      ],
    },
  ]

  return (
    <section
      className="bg-gradient-to-b from-white to-[#faf5fa] py-20 pb-28 sm:py-24 sm:pb-32 md:py-36 md:pb-44"
      id="services"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center sm:mb-16 md:mb-20">
          <span
            className="mb-4 inline-block border border-[#6b2d66] bg-[#6b2d66]/10 px-4 py-1.5 font-sans text-xs font-medium text-[#5a2555] sm:text-sm"
            style={{ borderRadius: "16px 16px 24px 24px" }}
          >
            {t("services.badge")}
          </span>
          <h2 className="font-serif text-2xl font-bold text-[#3a1536] sm:text-3xl md:text-4xl lg:text-5xl">
            {t("services.title")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-sans text-base text-[#4a1d46]/80 sm:text-lg">
            {t("services.subtitle")}
          </p>
        </div>

        {serviceCategories.map((category, categoryIndex) => (
          <div key={category.category} className={categoryIndex > 0 ? "mt-12 sm:mt-16" : ""}>
            <div className="mb-6 sm:mb-8">
              <h3 className="font-serif text-xl font-bold text-[#3a1536] sm:text-2xl">{category.category}</h3>
              <p className="mt-1 font-sans text-sm text-[#4a1d46]/70 sm:text-base">{category.description}</p>
            </div>

            <div
              className={`grid gap-5 sm:gap-6 lg:gap-8 ${
                category.services.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3"
              }`}
            >
              {category.services.map((service) => {
                const Icon = service.icon
                const isExpanded = expandedCard === service.title

                return (
                  <Card
                    key={service.title}
                    className={`group relative overflow-hidden rounded-2xl border-0 bg-white p-1.5 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#4a1d46]/25 sm:rounded-3xl sm:p-2 ${
                      isExpanded ? "ring-2 ring-[#6b2d66]" : ""
                    }`}
                    style={{ borderRadius: "20px 20px 32px 32px" }}
                  >
                    <div
                      className="flex h-full flex-col bg-gradient-to-br from-[#faf5fa] to-white p-5 sm:p-6"
                      style={{ borderRadius: "16px 16px 28px 28px" }}
                    >
                      <CardHeader className="p-0 pb-3 sm:pb-4">
                        <div
                          className="mb-3 flex h-12 w-12 items-center justify-center bg-[#5a2555]/15 sm:mb-4 sm:h-14 sm:w-14"
                          style={{ borderRadius: "12px 12px 18px 18px" }}
                        >
                          <Icon className="h-6 w-6 text-[#5a2555] sm:h-7 sm:w-7" weight="duotone" />
                        </div>
                        <CardTitle className="font-serif text-lg text-[#3a1536] sm:text-xl">{service.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="flex flex-1 flex-col p-0">
                        <CardDescription className="font-sans text-sm leading-relaxed text-[#4a1d46]/80">
                          {service.description}
                        </CardDescription>

                        <div
                          className={`grid transition-all duration-300 ${
                            isExpanded ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <ul className="space-y-2 border-t border-[#4a1d46]/10 pt-4">
                              {service.details.map((detail, idx) => (
                                <li key={idx} className="flex items-center gap-2 font-sans text-xs text-[#4a1d46]/80">
                                  <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#6b2d66]" />
                                  {detail}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="mt-auto flex flex-col gap-3 pt-5 sm:pt-6">
                          <Link href={service.href}>
                            <Button
                              className="w-full bg-[#5a2555] px-5 py-2.5 font-sans text-sm font-semibold text-white transition-all hover:bg-[#4a1d46]"
                              style={{ borderRadius: "16px 16px 22px 22px" }}
                            >
                              {t("services.learnMore")}
                            </Button>
                          </Link>
                          <button
                            onClick={() => setExpandedCard(isExpanded ? null : service.title)}
                            className="font-sans text-xs font-medium text-[#6b2d66] transition-colors hover:text-[#4a1d46]"
                          >
                            {isExpanded ? t("services.hideDetails") : t("services.quickDetails")} →
                          </button>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                )
              })}
            </div>
          </div>
        ))}

        <div className="mt-10 text-center sm:mt-16">
          <p className="mb-4 font-sans text-sm text-[#4a1d46]/80 sm:mb-6 sm:text-lg">{t("services.cta")}</p>
          <Button
            className="w-full bg-[#5a2555] px-6 py-5 font-sans text-sm font-semibold text-white transition-all hover:bg-[#4a1d46] hover:shadow-lg sm:w-auto sm:px-8 sm:py-6 sm:text-base"
            style={{ borderRadius: "20px 20px 28px 28px" }}
          >
            {t("services.ctaButton")}
          </Button>
        </div>
      </div>
    </section>
  )
}
