"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Image from "next/image"
import { useAccessibility } from "@/contexts/accessibility-context"
import { Television, Newspaper } from "@phosphor-icons/react"

export default function OurStoryPage() {
  const { t } = useAccessibility()

  return (
    <main className="min-h-screen bg-[#faf7fa]">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#4a1d46] to-[#5d2858] pb-16 pt-28 sm:pb-20 sm:pt-32 md:pb-24 md:pt-36">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span
            className="mb-4 inline-block bg-white/10 px-4 py-2 font-sans text-xs font-medium tracking-wide text-white/90 sm:text-sm"
            style={{ borderRadius: "8px 8px 14px 14px" }}
          >
            {t("story.aboutUs")}
          </span>
          <h1 className="font-serif text-3xl font-bold text-white sm:text-4xl md:text-5xl">{t("story.pageTitle")}</h1>
          <p className="mx-auto mt-4 max-w-2xl font-sans text-base text-white/80 sm:text-lg">
            {t("story.pageSubtitle")}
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

      {/* About Section */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div
            className="border border-[#4a1d46]/10 bg-white p-6 shadow-lg sm:p-8 md:p-10"
            style={{ borderRadius: "16px 16px 28px 28px" }}
          >
            <h2 className="mb-6 font-serif text-2xl font-bold text-[#3a1536] sm:text-3xl">{t("story.whoWeAre")}</h2>
            <p className="font-sans text-base leading-relaxed text-[#4a1d46]/80 sm:text-lg">
              {t("story.whoWeAreContent")}
            </p>
            <p className="mt-4 font-sans text-base leading-relaxed text-[#4a1d46]/80 sm:text-lg">
              {t("story.whoWeAreContent2")}
            </p>
          </div>

          <div
            className="mt-8 bg-gradient-to-r from-[#4a1d46] to-[#5d2858] p-6 shadow-xl sm:p-8 md:p-10"
            style={{ borderRadius: "16px 16px 28px 28px" }}
          >
            <h2 className="mb-4 font-serif text-2xl font-bold text-white sm:text-3xl">{t("story.mission")}</h2>
            <p className="font-sans text-base leading-relaxed text-white/90 sm:text-lg">
              Our mission at A Lending Hand Senior Solutions is to go above and beyond for seniors and their families by
              providing personalized, hands-on support in choosing the right living community. We guide families through
              the senior living landscape with clarity and care to ensure every client receives the quality care and
              comfort they deserve.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-white py-12 sm:py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span
              className="mb-3 inline-block bg-[#4a1d46]/10 px-4 py-2 font-sans text-xs font-medium tracking-wide text-[#4a1d46] sm:text-sm"
              style={{ borderRadius: "8px 8px 14px 14px" }}
            >
              {t("story.team")}
            </span>
            <h2 className="font-serif text-2xl font-bold text-[#3a1536] sm:text-3xl md:text-4xl">
              {t("story.meetTeam")}
            </h2>
          </div>

          {/* Brittney Moore - Founder */}
          <div
            className="mb-10 overflow-hidden border border-[#4a1d46]/10 bg-[#faf7fa] shadow-lg"
            style={{ borderRadius: "16px 16px 28px 28px" }}
          >
            <div className="flex flex-col md:flex-row">
              <div className="flex items-center justify-center bg-gradient-to-br from-[#4a1d46] to-[#6b2d66] p-8 md:w-1/3">
                <div className="relative">
                  <div
                    className="h-40 w-40 overflow-hidden border-4 border-white/20 shadow-xl sm:h-48 sm:w-48"
                    style={{ borderRadius: "60px 60px 80px 80px" }}
                  >
                    <Image
                      src="/images/brittney-moore-headshot.jpg"
                      alt="Brittney Moore"
                      width={192}
                      height={192}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white px-4 py-1 shadow-lg"
                    style={{ borderRadius: "6px 6px 10px 10px" }}
                  >
                    <span className="font-sans text-xs font-bold text-[#4a1d46]">{t("story.founder")}</span>
                  </div>
                </div>
              </div>
              <div className="p-6 sm:p-8 md:w-2/3">
                <h3 className="font-serif text-xl font-bold text-[#3a1536] sm:text-2xl">Brittney Moore</h3>
                <p className="mt-1 font-sans text-sm font-medium text-[#6b2d66] sm:text-base">
                  Founder, Certified Dementia Practitioner (CDP)
                </p>
                <div className="mt-4 space-y-3 font-sans text-sm leading-relaxed text-[#4a1d46]/80 sm:text-base">
                  <p>
                    Brittney found her passion for helping and building relationships with seniors at a very young age.
                    The bond she had with her belated grandmother was nothing short of precious.
                  </p>
                  <p>
                    Brittney started her career in the senior living industry at the age of 16. Quickly, she worked her
                    way up from an entry-level position to a mid-level manager within one of the largest and most
                    recognized senior living companies in the US.
                  </p>
                  <p>
                    Brittney earned her Bachelor's Degree in Hospitality Management from the University of Central
                    Missouri in 2018. After earning her degree, she excelled in the sales and marketing industry.
                  </p>
                  <p>
                    Brittney founded A Lending Hand Senior Solutions to pursue her passion and make a difference in her
                    community. Combining her passion for seniors, senior living, and sales experience, Brittney is the
                    perfect partner to find your seniors the best place to call home.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Kendra Corr - Certified Senior Advisor */}
          <div
            className="mb-10 overflow-hidden border border-[#4a1d46]/10 bg-[#faf7fa] shadow-lg"
            style={{ borderRadius: "16px 16px 28px 28px" }}
          >
            <div className="flex flex-col md:flex-row">
              <div className="flex items-center justify-center bg-gradient-to-br from-[#5d2858] to-[#7a3575] p-8 md:w-1/3">
                <div className="relative">
                  <div
                    className="h-40 w-40 overflow-hidden border-4 border-white/20 shadow-xl sm:h-48 sm:w-48"
                    style={{ borderRadius: "60px 60px 80px 80px" }}
                  >
                    <Image
                      src="/images/kendra-corr-headshot.jpg"
                      alt="Kendra Corr"
                      width={192}
                      height={192}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white px-4 py-1 shadow-lg"
                    style={{ borderRadius: "6px 6px 10px 10px" }}
                  >
                    <span className="font-sans text-xs font-bold text-[#4a1d46]">CSA®</span>
                  </div>
                </div>
              </div>
              <div className="p-6 sm:p-8 md:w-2/3">
                <h3 className="font-serif text-xl font-bold text-[#3a1536] sm:text-2xl">Kendra Corr</h3>
                <p className="mt-1 font-sans text-sm font-medium text-[#6b2d66] sm:text-base">
                  Certified Senior Advisor (CSA)®
                </p>
                <div className="mt-4 space-y-3 font-sans text-sm leading-relaxed text-[#4a1d46]/80 sm:text-base">
                  <p>
                    Kendra discovered her passion for seniors while working as a Realtor. Real estate is a fast-paced,
                    emotional, and often chaotic business that can be confusing and overwhelming for clients. This is
                    why, to her, real estate is a helping profession, not a sales job. Taking the extra one-on-one time
                    with her senior clients to guide them through the process, she learned how underserved that
                    population is.
                  </p>
                  <p>
                    She became a Certified Senior Advisor® in 2020 to learn as much as she could about aging, health,
                    emotional housing, and social and financial issues important to older adults. It was one of the best
                    decisions she ever made, as this experience changed everything about how she communicates with and
                    works with seniors. In short, being a trusted member of a senior's circle of support is her "why."
                  </p>
                  <p>
                    Kendra grew up in Creve Coeur and has lived in St. Charles County since 1991. She has a beautiful
                    family. She and her husband, Shane, have been married since 1998. They have two children and a big
                    dopey Labrador named Winston. In her spare time, she enjoys spending time with friends, traveling,
                    golf, crocheting, and pickleball.
                  </p>
                  <p>
                    Kendra is here to help ease the burden and make a real difference during what is often a difficult
                    time.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Tina Voss - Lead Senior Advisor */}
          <div
            className="overflow-hidden border border-[#4a1d46]/10 bg-[#faf7fa] shadow-lg"
            style={{ borderRadius: "16px 16px 28px 28px" }}
          >
            <div className="flex flex-col md:flex-row">
              <div className="flex items-center justify-center bg-gradient-to-br from-[#6b2d66] to-[#8a4085] p-8 md:w-1/3">
                <div className="relative">
                  <div
                    className="h-40 w-40 overflow-hidden border-4 border-white/20 shadow-xl sm:h-48 sm:w-48"
                    style={{ borderRadius: "60px 60px 80px 80px" }}
                  >
                    <Image
                      src="/images/tina-voss-headshot.jpg"
                      alt="Tina Voss"
                      width={192}
                      height={192}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white px-4 py-1 shadow-lg"
                    style={{ borderRadius: "6px 6px 10px 10px" }}
                  >
                    <span className="font-sans text-xs font-bold text-[#4a1d46]">Lead Advisor</span>
                  </div>
                </div>
              </div>
              <div className="p-6 sm:p-8 md:w-2/3">
                <h3 className="font-serif text-xl font-bold text-[#3a1536] sm:text-2xl">Tina Voss</h3>
                <p className="mt-1 font-sans text-sm font-medium text-[#6b2d66] sm:text-base">Lead Senior Advisor</p>
                <div className="mt-4 space-y-3 font-sans text-sm leading-relaxed text-[#4a1d46]/80 sm:text-base">
                  <p>
                    Tina is our lead senior advisor for the St. Louis and St. Charles areas, bringing over 30 years of
                    experience working with seniors.
                  </p>
                  <p>
                    Tina has a huge heart and a true passion for helping seniors and their families navigate the senior
                    living journey. You'll often find her out in the community, meeting with families and attending
                    tours—she's truly our boots-on-the-ground expert.
                  </p>
                  <p>
                    We're incredibly grateful to have Tina on our team—her dedication and expertise are a big part of
                    our success!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* In The News Section */}
      <section className="bg-white py-12 sm:py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span
              className="mb-3 inline-block bg-[#4a1d46]/10 px-4 py-2 font-sans text-xs font-medium tracking-wide text-[#4a1d46] sm:text-sm"
              style={{ borderRadius: "8px 8px 14px 14px" }}
            >
              <Television className="mr-1 inline h-4 w-4" weight="duotone" />
              In The News
            </span>
            <h2 className="font-serif text-2xl font-bold text-[#3a1536] sm:text-3xl md:text-4xl">
              Featured on Great Day St. Louis
            </h2>
            <p className="mx-auto mt-4 max-w-2xl font-sans text-[#4a1d46]/70 sm:text-lg">
              Our team was honored to share our mission on KMOV's Great Day St. Louis
            </p>
          </div>

          <div
            className="overflow-hidden border border-[#4a1d46]/10 bg-[#faf7fa] shadow-lg"
            style={{ borderRadius: "16px 16px 28px 28px" }}
          >
            {/* Video embed */}
            <div className="relative aspect-video w-full overflow-hidden bg-[#2d1229]">
              <video
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/a-lending-hand-senior-solutions-stl-hd%20%281%29-zS1qxLiACdbR9jUjfvG4iKuAgZRUw3.mp4"
                controls
                poster="/images/523108600-10163346690187210-6347003193648603437-n-20-281-29.jpg"
                className="h-full w-full object-contain"
              >
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Photos grid */}
            <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-6">
              <div className="relative aspect-[4/3] overflow-hidden" style={{ borderRadius: "12px 12px 18px 18px" }}>
                <img
                  src="/images/523108600-10163346690187210-6347003193648603437-n-20-281-29.jpg"
                  alt="Brittney and Kendra on the Live Well set at Great Day St. Louis"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden" style={{ borderRadius: "12px 12px 18px 18px" }}>
                <img
                  src="/images/523404409-10163346690202210-6265688175328994379-n-20-281-29.jpg"
                  alt="Brittney and Kendra in the Green Room at KMOV"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="border-t border-[#4a1d46]/10 p-4 sm:p-6">
              <div className="flex items-center gap-2 mb-2">
                <Newspaper className="h-5 w-5 text-[#6b2d66]" weight="duotone" />
                <h3 className="font-serif text-lg font-bold text-[#3a1536] sm:text-xl">
                  Great Day St. Louis - Live Well
                </h3>
              </div>
              <p className="font-sans text-sm text-[#4a1d46]/70 sm:text-base">
                Brittney and Kendra had the pleasure of appearing on KMOV's Great Day St. Louis to discuss how A Lending
                Hand Senior Solutions helps families navigate the often overwhelming process of finding the right senior
                living community for their loved ones.
              </p>
              <a
                href="https://www.firstalert4.com/video/2025/07/22/lending-hand-senior-solutions-stl/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 bg-[#4a1d46] px-4 py-2 font-sans text-sm font-medium text-white transition-transform hover:scale-105"
                style={{ borderRadius: "10px 10px 16px 16px" }}
              >
                View Article
                <Newspaper className="h-4 w-4" weight="fill" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Community Involvement Section */}
      <section className="bg-[#faf7fa] py-12 sm:py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span
              className="mb-3 inline-block bg-[#4a1d46]/10 px-4 py-2 font-sans text-xs font-medium tracking-wide text-[#4a1d46] sm:text-sm"
              style={{ borderRadius: "8px 8px 14px 14px" }}
            >
              Community
            </span>
            <h2 className="font-serif text-2xl font-bold text-[#3a1536] sm:text-3xl md:text-4xl">
              Making a Difference Together
            </h2>
            <p className="mx-auto mt-4 max-w-2xl font-sans text-[#4a1d46]/70 sm:text-lg">
              We're proud to support causes close to our hearts and stay active in our community
            </p>
          </div>

          <div
            className="mb-8 overflow-hidden border border-[#4a1d46]/10 bg-white shadow-lg"
            style={{ borderRadius: "16px 16px 28px 28px" }}
          >
            <div className="grid grid-cols-2 gap-2 p-3 sm:gap-3 sm:p-4 md:grid-cols-4">
              <div className="relative aspect-square overflow-hidden" style={{ borderRadius: "10px 10px 14px 14px" }}>
                <Image
                  src="/images/495569860-1163007715871173-1032672115243871968-n.jpg"
                  alt="Team at community health fair booth"
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="relative aspect-square overflow-hidden" style={{ borderRadius: "10px 10px 14px 14px" }}>
                <Image
                  src="/images/493326276-1152410646930880-8961203592443137604-n-20-281-29.jpg"
                  alt="Brittney with Walk to End Alzheimer's sponsor sign"
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="relative aspect-square overflow-hidden" style={{ borderRadius: "10px 10px 14px 14px" }}>
                <Image
                  src="/images/490889291-1141485004690111-2515349642616136161-n-20-281-29.jpg"
                  alt="Team at senior living community event"
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="relative aspect-square overflow-hidden" style={{ borderRadius: "10px 10px 14px 14px" }}>
                <Image
                  src="/images/484961313-1114940087344603-3913932146978534847-n-20-281-29.jpg"
                  alt="Holiday gift giving at senior care facility"
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
            </div>
            <div className="border-t border-[#4a1d46]/10 px-4 py-3 sm:px-6 sm:py-4">
              <p className="text-center font-sans text-sm text-[#4a1d46]/70 sm:text-base">
                From health fairs to holiday giving, we're proud to be active members of our community
              </p>
            </div>
          </div>

          <div
            className="overflow-hidden border border-[#4a1d46]/10 bg-white shadow-lg"
            style={{ borderRadius: "16px 16px 28px 28px" }}
          >
            <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-6">
              <div className="relative aspect-[4/3] overflow-hidden" style={{ borderRadius: "12px 12px 18px 18px" }}>
                <Image
                  src="/images/alz-20walk-202025.webp"
                  alt="A Lending Hand team at Walk to End Alzheimer's booth"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden" style={{ borderRadius: "12px 12px 18px 18px" }}>
                <Image
                  src="/images/alz-20walk-202.webp"
                  alt="A Lending Hand team and supporters at Walk to End Alzheimer's"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="border-t border-[#4a1d46]/10 p-4 sm:p-6">
              <h3 className="font-serif text-lg font-bold text-[#3a1536] sm:text-xl">Walk to End Alzheimer's</h3>
              <p className="mt-2 font-sans text-sm text-[#4a1d46]/70 sm:text-base">
                Our team proudly participates in the Walk to End Alzheimer's each year, raising awareness and supporting
                families affected by dementia. Joined by friends, family, and community members—together we walk to
                fight Alzheimer's and support those on the journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div
            className="bg-gradient-to-r from-[#4a1d46] to-[#5d2858] p-8 text-center shadow-xl sm:p-10"
            style={{ borderRadius: "20px 20px 36px 36px" }}
          >
            <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">{t("story.readyStart")}</h2>
            <p className="mx-auto mt-3 max-w-lg font-sans text-white/80 sm:text-lg">{t("story.moreDetails")}</p>
            <div className="mt-6">
              <a
                href="tel:6364220402"
                className="inline-flex items-center justify-center gap-2 bg-white px-8 py-3 font-sans text-sm font-semibold text-[#4a1d46] transition-transform hover:scale-105"
                style={{ borderRadius: "10px 10px 18px 18px" }}
              >
                636-422-0402
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
