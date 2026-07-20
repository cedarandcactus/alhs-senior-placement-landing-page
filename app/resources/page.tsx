"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { LinkSimple, Phone, Buildings, FirstAidKit, UsersThree, Heart, Stethoscope, House } from "@phosphor-icons/react"
import { useAccessibility } from "@/contexts/accessibility-context"

const resources = [
  {
    name: "St. Louis Area Agency on Aging",
    url: "https://www.stlouis-mo.gov",
    description:
      "City of St. Louis resources for older adults including health services, housing, and community programs.",
    icon: UsersThree,
  },
  {
    name: "Missouri Department of Health & Senior Services",
    url: "https://www.health.mo.gov",
    description:
      "State agency providing health care programs, senior services, and long-term care resources for Missouri residents.",
    icon: FirstAidKit,
  },
  {
    name: "St. Louis County, Missouri",
    url: "https://www.stlouiscountymo.gov",
    description: "County services including senior centers, transportation assistance, and community resources.",
    icon: Buildings,
  },
  {
    name: "Mid-East Area Agency on Aging",
    url: "https://www.mid-eastaaa.org",
    description:
      "Serving 12 counties in Eastern Missouri with aging services, caregiver support, and Medicare assistance.",
    icon: Heart,
  },
  {
    name: "Gateway Regional Medical Center",
    url: "https://www.gatewayregional.net",
    description: "Local health care services including senior wellness programs and rehabilitation services.",
    icon: Stethoscope,
  },
  {
    name: "St. Louis Long-Term Care Ombudsman",
    url: "https://health.mo.gov/seniors/ombudsman",
    description: "Advocacy program protecting the rights of residents in nursing homes and assisted living facilities.",
    icon: House,
  },
]

export default function ResourcesPage() {
  const { t } = useAccessibility()

  return (
    <main className="min-h-screen bg-[#faf7fa]">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#4a1d46] to-[#5d2858] pb-20 pt-28 sm:pb-24 sm:pt-32 md:pb-28 md:pt-36">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span
            className="mb-4 inline-block bg-white/10 px-4 py-2 font-sans text-xs font-medium tracking-wide text-white/90 sm:text-sm"
            style={{ borderRadius: "8px 8px 14px 14px" }}
          >
            {t("nav.resources")}
          </span>
          <h1 className="font-serif text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            St. Louis Senior Resources
          </h1>
          <p className="mx-auto mt-4 max-w-2xl font-sans text-base text-white/80 sm:text-lg">
            Helpful local agencies, government programs, and community organizations serving seniors and families in the
            Greater St. Louis metropolitan area.
          </p>
        </div>
      </section>

      {/* Curved transition */}
      <div className="relative h-8 bg-[#5d2858] sm:h-12">
        <svg
          className="absolute bottom-0 left-0 h-8 w-full sm:h-12"
          viewBox="0 0 1440 48"
          fill="none"
          preserveAspectRatio="none"
        >
          <path d="M0 48h1440V0C1140 32 720 48 0 48Z" fill="#faf7fa" />
        </svg>
      </div>

      {/* Resources Grid */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map((resource) => {
              const IconComponent = resource.icon
              return (
                <a
                  key={resource.name}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col border border-[#4a1d46]/10 bg-white p-6 shadow-sm transition-all hover:shadow-lg hover:border-[#4a1d46]/20"
                  style={{ borderRadius: "16px 16px 28px 28px" }}
                >
                  <div
                    className="mb-4 flex h-12 w-12 items-center justify-center bg-[#4a1d46]/10 transition-colors group-hover:bg-[#4a1d46]/20"
                    style={{ borderRadius: "10px 10px 16px 16px" }}
                  >
                    <IconComponent className="h-6 w-6 text-[#4a1d46]" weight="duotone" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#3a1536] sm:text-xl">{resource.name}</h3>
                  <p className="mt-2 flex-1 font-sans text-sm text-[#4a1d46]/70">{resource.description}</p>
                  <div className="mt-4 flex items-center gap-2 font-sans text-sm font-semibold text-[#6b2d66] transition-colors group-hover:text-[#4a1d46]">
                    <LinkSimple className="h-4 w-4" weight="bold" />
                    <span>{t("resources.visitSite")}</span>
                  </div>
                </a>
              )
            })}
          </div>

          {/* CTA Section */}
          <div
            className="mt-12 bg-gradient-to-r from-[#4a1d46] to-[#5d2858] p-8 text-center shadow-xl sm:mt-16 sm:p-10"
            style={{ borderRadius: "20px 20px 36px 36px" }}
          >
            <Phone className="mx-auto h-10 w-10 text-white/80 sm:h-12 sm:w-12" weight="duotone" />
            <h2 className="mt-4 font-serif text-2xl font-bold text-white sm:text-3xl">{t("resources.ctaTitle")}</h2>
            <p className="mx-auto mt-3 max-w-lg font-sans text-white/80 sm:text-lg">{t("resources.ctaDesc")}</p>
            <a
              href="tel:6364220402"
              className="mt-6 inline-flex items-center justify-center gap-2 bg-white px-8 py-4 font-sans text-sm font-semibold text-[#4a1d46] transition-transform hover:scale-105"
              style={{ borderRadius: "10px 10px 18px 18px" }}
            >
              <Phone className="h-5 w-5" weight="fill" />
              {t("nav.callUs")}: 636-422-0402
            </a>
          </div>
        </div>
      </section>

      <div className="pb-16 sm:pb-20 md:pb-28" />

      <Footer />
    </main>
  )
}
