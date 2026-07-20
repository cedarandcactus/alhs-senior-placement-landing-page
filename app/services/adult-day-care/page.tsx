import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"

export default function AdultDayCarePage() {
  return (
    <main className="min-h-screen bg-[#faf7fa]">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#4a1d46] to-[#5d2858] pb-16 pt-28 sm:pb-20 sm:pt-32 md:pb-24 md:pt-36">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span
            className="mb-4 inline-block bg-white/10 px-4 py-1.5 font-sans text-xs font-medium tracking-wide text-white/90 sm:text-sm"
            style={{ borderRadius: "8px 8px 14px 14px" }}
          >
            Senior Placement Service
          </span>
          <h1 className="font-serif text-3xl font-bold text-white sm:text-4xl md:text-5xl">Adult Day Care</h1>
          <p className="mx-auto mt-4 max-w-2xl font-sans text-lg text-white/90 sm:text-xl">
            Engaging daytime programs for seniors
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

      {/* Content */}
      <section className="pb-20 pt-12 sm:pb-28 sm:pt-16 md:pb-36 md:pt-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div
            className="border border-[#4a1d46]/10 bg-white p-6 shadow-lg sm:p-8 md:p-10"
            style={{ borderRadius: "16px 16px 28px 28px" }}
          >
            <p className="font-sans text-base leading-relaxed text-[#4a1d46]/80 sm:text-lg">
              Adult day care programs offer seniors structured daytime activities, social interaction, and supervised
              care while allowing them to return home each evening. These programs are ideal for seniors who benefit
              from social engagement and activity but don't require full-time residential care.
            </p>
            <p className="mt-6 font-sans text-base leading-relaxed text-[#4a1d46]/80 sm:text-lg">
              A Lending Hand Senior Solutions helps families find adult day care centers that provide stimulating
              activities, nutritious meals, health monitoring, and companionship. Our advisors evaluate each program's
              offerings—from arts and crafts to exercise classes and cognitive therapies—to match your loved one with a
              center that keeps them active, engaged, and happy during the day.
            </p>
          </div>

          {/* CTA Section */}
          <div
            className="mt-12 bg-gradient-to-r from-[#4a1d46] to-[#5d2858] p-8 text-center shadow-xl sm:p-10"
            style={{ borderRadius: "20px 20px 36px 36px" }}
          >
            <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">
              Find the Right Adult Day Care Program
            </h2>
            <p className="mx-auto mt-3 max-w-lg font-sans text-white/80 sm:text-lg">
              Let us help you find engaging daytime activities for your loved one.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <a
                href="tel:6364220402"
                className="inline-flex w-full items-center justify-center gap-2 bg-white px-6 py-3 font-sans text-sm font-semibold text-[#4a1d46] transition-transform hover:scale-105 sm:w-auto"
                style={{ borderRadius: "10px 10px 18px 18px" }}
              >
                <span className="font-bold text-[#d68c98]">STL</span>
                636-422-0402
              </a>
              <a
                href="tel:8177866087"
                className="inline-flex w-full items-center justify-center gap-2 bg-white px-6 py-3 font-sans text-sm font-semibold text-[#4a1d46] transition-transform hover:scale-105 sm:w-auto"
                style={{ borderRadius: "10px 10px 18px 18px" }}
              >
                <span className="font-bold text-[#d68c98]">DFW</span>
                817-786-6087
              </a>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/#services"
              className="inline-block bg-[#4a1d46]/5 px-4 py-2 font-sans text-sm font-semibold text-[#5a2555] transition-colors hover:bg-[#4a1d46]/10 hover:text-[#4a1d46]"
              style={{ borderRadius: "8px 8px 14px 14px" }}
            >
              ← Back to All Services
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
