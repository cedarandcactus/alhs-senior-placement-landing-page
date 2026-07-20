"use client"

import { useState, useMemo } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MagnifyingGlass, CaretDown, Phone, Question, CurrencyDollar, Path, House } from "@phosphor-icons/react"

const faqs = [
  {
    category: "Getting Started",
    icon: Question,
    description: "Learn about our services and how we can help your family.",
    questions: [
      {
        question: "What is a senior placement service?",
        answer:
          "A senior placement service helps families find the right senior living community for their loved ones. We assess individual needs, preferences, and budget to match seniors with appropriate care options including assisted living, memory care, independent living, and more.",
      },
      {
        question: "How much does your service cost?",
        answer:
          "Our placement services are completely free to families. We are compensated by the senior living communities when a placement is made, so you receive expert guidance at no cost to you.",
      },
      {
        question: "What areas do you serve?",
        answer:
          "We proudly serve families in the St. Louis, Missouri area and surrounding communities including St. Charles, Chesterfield, and the greater metro region. If you're unsure whether we serve your area, please contact us.",
      },
      {
        question: "How do I get started?",
        answer:
          "Simply give us a call or fill out our contact form. We'll schedule a free consultation to understand your family's unique situation, discuss your loved one's needs, and explain how we can help you find the perfect care solution.",
      },
    ],
  },
  {
    category: "The Process",
    icon: Path,
    description: "Understand how we guide you through every step.",
    questions: [
      {
        question: "How long does the placement process take?",
        answer:
          "The timeline varies based on urgency and individual circumstances. Some placements can happen within days for urgent situations, while others may take a few weeks to find the perfect match. We work at your pace while ensuring thorough care.",
      },
      {
        question: "Will you accompany us on community tours?",
        answer:
          "Absolutely. We personally accompany families on tours of recommended communities, helping you ask the right questions and evaluate each option. Our presence ensures you have an advocate by your side throughout the process.",
      },
      {
        question: "What happens after my loved one moves in?",
        answer:
          "Our relationship doesn't end at move-in. We follow up to ensure the transition is smooth and your loved one is adjusting well. We're always available if concerns arise or if circumstances change.",
      },
      {
        question: "How many communities will you recommend?",
        answer:
          "We typically recommend 3-5 carefully selected communities that best match your loved one's needs, preferences, and budget. Quality over quantity is our approach—we won't overwhelm you with options, but we'll ensure you have meaningful choices.",
      },
      {
        question: "Can you help with urgent placements?",
        answer:
          "Yes, we understand that sometimes situations require immediate action—whether due to a hospital discharge, sudden health decline, or caregiver burnout. We have experience handling urgent placements and can expedite the process when needed.",
      },
    ],
  },
  {
    category: "Care Options",
    icon: House,
    description: "Explore the different types of senior care we help families find.",
    questions: [
      {
        question: "What's the difference between assisted living and memory care?",
        answer:
          "Assisted living provides help with daily activities like bathing, dressing, and medication management for seniors who are mostly independent. Memory care is a specialized form of care designed specifically for those with Alzheimer's, dementia, or other memory-related conditions, with enhanced safety features and trained staff.",
      },
      {
        question: "How do I know what level of care my loved one needs?",
        answer:
          "During our initial consultation, we conduct a thorough assessment of your loved one's physical, cognitive, and emotional needs. We'll help you understand the different levels of care and recommend options that best match their current and anticipated future needs.",
      },
      {
        question: "Can my loved one bring personal belongings and furniture?",
        answer:
          "Yes, most communities encourage residents to personalize their living spaces with familiar items. The amount of furniture and belongings depends on the room size and community policies, which we'll help you navigate.",
      },
      {
        question: "What if my loved one's care needs change over time?",
        answer:
          "Many communities offer multiple levels of care, allowing residents to transition as their needs evolve. We consider this when making recommendations, looking for communities that can accommodate changing care requirements so your loved one doesn't have to move again.",
      },
      {
        question: "Are pets allowed in senior living communities?",
        answer:
          "Many communities welcome pets, understanding the important companionship they provide. Pet policies vary by community—some have size or breed restrictions, while others are fully pet-friendly. We'll help you find communities that accommodate your loved one's furry family member.",
      },
    ],
  },
  {
    category: "Financial & Insurance",
    icon: CurrencyDollar,
    description: "Get clarity on costs, coverage, and payment options.",
    questions: [
      {
        question: "Does Medicare or Medicaid cover senior living costs?",
        answer:
          "Medicare generally does not cover long-term senior living costs. Medicaid may cover some nursing home care for those who qualify. Many families use a combination of personal savings, long-term care insurance, and veteran's benefits. We can help connect you with financial planning resources.",
      },
      {
        question: "What is the average cost of senior living?",
        answer:
          "Costs vary significantly based on location, level of care, and amenities. In our service areas, assisted living typically ranges from $3,000 to $6,000+ per month. Memory care is generally higher. We work within your budget to find quality options.",
      },
      {
        question: "Are there any hidden fees I should know about?",
        answer:
          "We help you understand the complete cost structure of each community, including base rates, care level fees, and any additional charges. Transparency is important to us, and we ensure you have a clear picture before making decisions.",
      },
      {
        question: "Does long-term care insurance help with costs?",
        answer:
          "Yes, if your loved one has a long-term care insurance policy, it may cover a portion of senior living costs. Policies vary widely, so we recommend reviewing your policy details. We can help coordinate with communities that work with your insurance provider.",
      },
      {
        question: "Are there financial assistance programs available?",
        answer:
          "Several programs may help offset costs, including Veteran's Aid and Attendance benefits, Medicaid waiver programs, and state-specific assistance programs. We can point you toward resources and professionals who specialize in senior care financing.",
      },
    ],
  },
]

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [openItems, setOpenItems] = useState<string[]>([])

  const filteredFaqs = useMemo(() => {
    if (!searchQuery.trim()) return faqs

    const query = searchQuery.toLowerCase()
    return faqs
      .map((category) => ({
        ...category,
        questions: category.questions.filter(
          (q) => q.question.toLowerCase().includes(query) || q.answer.toLowerCase().includes(query),
        ),
      }))
      .filter((category) => category.questions.length > 0)
  }, [searchQuery])

  const totalResults = useMemo(() => {
    return filteredFaqs.reduce((acc, cat) => acc + cat.questions.length, 0)
  }, [filteredFaqs])

  const toggleItem = (id: string) => {
    setOpenItems((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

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
            Frequently Asked Questions
          </span>
          <h1 className="font-serif text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Answers to Your Questions
          </h1>
          <p className="mx-auto mt-4 max-w-2xl font-sans text-base text-white/80 sm:text-lg">
            We understand this is a big decision. Here are answers to the most common questions families ask us.
          </p>

          <div className="mx-auto mt-8 max-w-xl">
            <div
              className="relative flex items-center overflow-hidden border border-white/20 bg-white/10 backdrop-blur-sm transition-all focus-within:border-white/40 focus-within:bg-white/15"
              style={{ borderRadius: "12px 12px 20px 20px" }}
            >
              <MagnifyingGlass className="ml-4 h-5 w-5 text-white/60" weight="bold" />
              <input
                type="text"
                placeholder="Search questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent px-4 py-4 font-sans text-sm text-white placeholder-white/50 outline-none sm:text-base"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="mr-4 font-sans text-xs text-white/60 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>
            {searchQuery && (
              <p className="mt-3 font-sans text-sm text-white/70">
                {totalResults} result{totalResults !== 1 ? "s" : ""} found
              </p>
            )}
          </div>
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

      {/* FAQ Content */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {filteredFaqs.length === 0 ? (
            <div className="py-12 text-center">
              <MagnifyingGlass className="mx-auto h-12 w-12 text-[#4a1d46]/30" weight="duotone" />
              <h3 className="mt-4 font-serif text-xl font-bold text-[#3a1536]">No results found</h3>
              <p className="mt-2 font-sans text-[#4a1d46]/70">
                Try a different search term or{" "}
                <button onClick={() => setSearchQuery("")} className="font-semibold text-[#4a1d46] underline">
                  view all questions
                </button>
              </p>
            </div>
          ) : (
            filteredFaqs.map((category, categoryIndex) => {
              const IconComponent = category.icon
              return (
                <div key={category.category} className={categoryIndex > 0 ? "mt-12 sm:mt-16" : ""}>
                  <div className="mb-6 flex items-start gap-4 sm:mb-8">
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#4a1d46]/10 sm:h-14 sm:w-14"
                      style={{ borderRadius: "10px 10px 16px 16px" }}
                    >
                      <IconComponent className="h-6 w-6 text-[#4a1d46] sm:h-7 sm:w-7" weight="duotone" />
                    </div>
                    <div>
                      <h2 className="font-serif text-2xl font-bold text-[#3a1536] sm:text-3xl">{category.category}</h2>
                      <p className="mt-1 font-sans text-sm text-[#4a1d46]/60 sm:text-base">{category.description}</p>
                    </div>
                  </div>
                  <div className="space-y-3 sm:space-y-4">
                    {category.questions.map((faq, index) => {
                      const itemId = `${category.category}-${index}`
                      const isOpen = openItems.includes(itemId)
                      return (
                        <div
                          key={index}
                          className="border border-[#4a1d46]/10 bg-white shadow-sm transition-shadow hover:shadow-md"
                          style={{ borderRadius: "12px 12px 20px 20px" }}
                        >
                          <button
                            onClick={() => toggleItem(itemId)}
                            className="flex w-full items-center justify-between p-5 text-left sm:p-6"
                          >
                            <h3 className="pr-4 font-sans text-base font-semibold text-[#4a1d46] sm:text-lg">
                              {faq.question}
                            </h3>
                            <CaretDown
                              className={`h-5 w-5 shrink-0 text-[#4a1d46]/50 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                              weight="bold"
                            />
                          </button>
                          <div
                            className={`overflow-hidden transition-all duration-300 ease-out ${isOpen ? "max-h-96" : "max-h-0"}`}
                          >
                            <p className="border-t border-[#4a1d46]/5 px-5 py-5 font-sans text-sm leading-relaxed text-[#4a1d46]/70 sm:px-6 sm:text-base">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })
          )}

          {/* CTA Section */}
          <div
            className="mt-16 bg-gradient-to-r from-[#4a1d46] to-[#5d2858] p-8 text-center shadow-xl sm:mt-20 sm:p-10"
            style={{ borderRadius: "20px 20px 36px 36px" }}
          >
            <Phone className="mx-auto h-10 w-10 text-white/80 sm:h-12 sm:w-12" weight="duotone" />
            <h2 className="mt-4 font-serif text-2xl font-bold text-white sm:text-3xl">Still Have Questions?</h2>
            <p className="mx-auto mt-3 max-w-lg font-sans text-white/80 sm:text-lg">
              We're here to help. Reach out to our team for personalized guidance.
            </p>
            <div className="mt-6">
              <a
                href="tel:6364220402"
                className="inline-flex items-center justify-center gap-2 bg-white px-8 py-3 font-sans text-sm font-semibold text-[#4a1d46] transition-transform hover:scale-105"
                style={{ borderRadius: "10px 10px 18px 18px" }}
              >
                <Phone className="h-5 w-5" weight="fill" />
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
