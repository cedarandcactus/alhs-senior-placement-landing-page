import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"

export default function HomeHealthPage() {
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
          <h1 className="font-serif text-3xl font-bold text-white sm:text-4xl md:text-5xl">Home Health</h1>
          <p className="mx-auto mt-4 max-w-2xl font-sans text-lg text-white/90 sm:text-xl">
            Skilled nursing care you need at home brought to you by our reliable partners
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
              We at A Lending Hand Senior Solutions believe that our client's health is our true treasure and so we put
              a great value on our client's health when assessing them and recommending the right home health care
              provider for them. With home health care services, seniors with health issues are provided with medical
              assistance direct from the privacy and comfort of their homes.
            </p>
            <p className="mt-6 font-sans text-base leading-relaxed text-[#4a1d46]/80 sm:text-lg">
              We ensure that caregivers, therapists, home health aides, and other experts in their care team that are
              deployed to our clients' homes are compassionate, competent, and reputable.
            </p>

            <div className="mt-8">
              <h3 className="font-serif text-xl font-bold text-[#3a1536] sm:text-2xl">
                Services from our home health partners:
              </h3>
              <ul className="mt-4 space-y-3">
                {[
                  "Skilled Nursing",
                  "Wound Care",
                  "Medication Management",
                  "Vital Signs Monitoring",
                  "Therapies (Physical, Occupational, Speech)",
                ].map((service, idx) => (
                  <li key={idx} className="flex items-center gap-3 font-sans text-base text-[#4a1d46]/80 sm:text-lg">
                    <span className="h-2 w-2 bg-[#6b2d66]" style={{ borderRadius: "2px 2px 4px 4px" }} />
                    {service}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* CTA Section */}
          <div
            className="mt-12 bg-gradient-to-r from-[#4a1d46] to-[#5d2858] p-8 text-center shadow-xl sm:p-10"
            style={{ borderRadius: "20px 20px 36px 36px" }}
          >
            <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">
              Find the Right Home Health Provider
            </h2>
            <p className="mx-auto mt-3 max-w-lg font-sans text-white/80 sm:text-lg">
              Let us connect you with trusted home health care providers in your area.
            </p>
            <div className="mt-6 flex justify-center">
              <a
                href="tel:6364220402"
                className="inline-flex items-center justify-center gap-2 bg-white px-8 py-3 font-sans text-sm font-semibold text-[#4a1d46] transition-transform hover:scale-105"
                style={{ borderRadius: "10px 10px 18px 18px" }}
              >
                Call Us: 636-422-0402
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
