"use client"

import { useEffect, useRef, useState } from "react"
import { Quotes, Star, X, CaretLeft, CaretRight } from "@phosphor-icons/react"
import { useAccessibility } from "@/contexts/accessibility-context"

export function TestimonialsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedTestimonial, setSelectedTestimonial] = useState<number | null>(null)
  const [currentPage, setCurrentPage] = useState(0)
  const [animationKey, setAnimationKey] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)
  const { t } = useAccessibility()

  const testimonials = [
    {
      name: "Becky",
      quote:
        "Brittney and Kendra are amazing. Our family member had a rough go with a stroke followed by medical problems. We were at a loss and felt like no one was helping us. Several case workers just handed us lists with no guidance. We were then given Brittney's name. From there we were taken care of through every step. We were guided and supported. She also took the time to listen and offer support. Our family highly recommends A Lending Hand. We can't say enough good things about them.",
      shortQuote: "We were taken care of through every step. We were guided and supported.",
    },
    {
      name: "Barry",
      quote:
        "I needed to find a skilled nursing facility for my father with very short notice. He had fallen twice and broke each femur on separate occasions. I was super stressed and looking at a very daunting challenge. I called and received immediate help. After the very first conversation with Kendra, I cried. I cried because the stress load was just taken away. Forty-five minutes after my conversation, she called me back with numerous options. Kendra's recommendation was spot on and accurate. She met me at the facility on a Saturday and went with me on the tour. A Lending Hand is a godsend. Professional, caring, understanding and incredibly responsive. Do not make the mistake of not calling them.",
      shortQuote: "After the very first conversation with Kendra, I cried because the stress load was just taken away.",
    },
    {
      name: "Carol",
      quote:
        "Ms. Kendra was an answer to a prayer helping me find a place for my husband. She took all of my information and worked so many hours, and answered all of my questions, and I had many. She attended all the meetings and knew what questions to ask and understood the answers to remind me. She took a very heavy load off my shoulders. Please use this company and have them help lead the way.",
      shortQuote: "Ms. Kendra was an answer to a prayer. She took a very heavy load off my shoulders.",
    },
    {
      name: "Bob",
      quote:
        "My sister was diagnosed with dementia and after a fall needed a rehab facility and then assisted living. Living 4 hours away I needed help. Brittney from A Lending Hand went to work and within a few days had appointments for me to tour 4 facilities. My sister is now settled in an assisted living facility thanks to her. A Lending Hand is an amazing service.",
      shortQuote: "Within a few days she had appointments for me to tour 4 facilities. An amazing service.",
    },
    {
      name: "Darrin",
      quote:
        "These wonderful people should be your first call. They responded quickly and made sure our mom's care was the priority above everything. We wasted time waiting on call-backs from those nationwide companies. Don't make the same mistake. Get the personalized service that A Lending Hand provides to the STL area.",
      shortQuote: "They should be your first call. They responded quickly and made our mom's care the priority.",
    },
    {
      name: "Vicki",
      quote:
        "As a fellow healthcare professional I can attest to the highest level of integrity, commitment and passion that Brittney, Tina and Kendra bring to their work! They are true advocates for the families in which they serve! Please don't try and navigate the journey through senior care placement without amazing individuals such as them!",
      shortQuote: "True advocates with the highest level of integrity, commitment and passion.",
    },
    {
      name: "Jim",
      quote:
        "You NEED to call A Lending Hand Senior Solutions. Finding the right care and community for a loved one when it is too much to take on by family is a monumental task. My siblings and I couldn't have been happier that the call was made. Everything from the intake of information about my mom to the day she moved in, Brittney and Tina were there to support and guide us through what could have been a VERY difficult and stressful process. I would highly recommend using this service.",
      shortQuote: "Brittney and Tina were there to support and guide us through a VERY difficult process.",
    },
    {
      name: "Joe",
      quote:
        "Within the last two weeks, I had to move my dad from a skilled nursing center to a Memory Care facility. Brittney was there...Every. Step. Of the Way! She answered all my questions, went on tours, spent countless hours counseling me, and comforting my mom and family members. My dad passed away a few days ago, in a beautiful facility with my mom and four siblings there. My mom was so touched by her dedication, she hand-painted one of her favorite Christmas ornaments for Brittney. I cannot recommend her, her mom Tina and A Lending Hand enough. God bless this company.",
      shortQuote: "Brittney was there...Every. Step. Of the Way! God bless this company.",
    },
    {
      name: "Chris",
      quote:
        "We were unexpectedly, and very quickly, faced with needing to move our mom to an assisted living facility. No one in the family had any experience with this and we had no idea where to start. Enter A Lending Hand and Brittney, she made the whole process seamless and quick. Within one week we began the process, took the tours AND moved mom in to an amazing community. Brittney was compassionate, understanding and knowledgeable. She took a stressful situation and made it better and it didn't cost us anything. Do not hesitate to use this service.",
      shortQuote: "Within one week we began the process, took the tours AND moved mom in. It didn't cost us anything.",
    },
    {
      name: "Family Review",
      quote:
        "Brittney has been instrumental in finding my mom the best facility within her budget. She really cares for seniors and works hard to find the best options for them. Thanks to Brittney and Tina my mom is in a wonderful facility where she is cared for and thriving socially. I highly recommend using their service!",
      shortQuote: "Thanks to Brittney and Tina my mom is thriving. I highly recommend their service!",
    },
  ]

  const testimonialsPerPage = 4
  const totalPages = Math.ceil(testimonials.length / testimonialsPerPage)
  const currentTestimonials = testimonials.slice(
    currentPage * testimonialsPerPage,
    (currentPage + 1) * testimonialsPerPage,
  )

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (selectedTestimonial !== null) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [selectedTestimonial])

  useEffect(() => {
    setAnimationKey((prev) => prev + 1)
  }, [currentPage])

  return (
    <>
      <section className="relative overflow-hidden bg-[#f5eef5] py-10 sm:py-16 md:py-24" id="testimonials">
        {/* Floating bubble decorations with different animation delays */}
        <div className="pointer-events-none absolute left-[10%] top-[20%] h-4 w-4 rounded-full bg-[#6b2d66]/10 animate-[float_6s_ease-in-out_infinite]" />
        <div className="pointer-events-none absolute left-[25%] top-[60%] h-6 w-6 rounded-full bg-[#d68c98]/15 animate-[float_8s_ease-in-out_infinite_1s]" />
        <div className="pointer-events-none absolute right-[15%] top-[30%] h-5 w-5 rounded-full bg-[#5a2555]/10 animate-[float_7s_ease-in-out_infinite_0.5s]" />
        <div className="pointer-events-none absolute right-[30%] top-[70%] h-3 w-3 rounded-full bg-[#6b2d66]/15 animate-[float_5s_ease-in-out_infinite_2s]" />
        <div className="pointer-events-none absolute left-[40%] top-[15%] h-8 w-8 rounded-full bg-[#d68c98]/10 animate-[float_9s_ease-in-out_infinite_1.5s]" />
        <div className="pointer-events-none absolute right-[20%] bottom-[20%] h-5 w-5 rounded-full bg-[#5a2555]/10 animate-[float_6s_ease-in-out_infinite_3s]" />
        <div className="pointer-events-none absolute left-[60%] bottom-[30%] h-4 w-4 rounded-full bg-[#6b2d66]/10 animate-[float_7s_ease-in-out_infinite_2.5s]" />

        {/* Background decorations */}
        <div className="pointer-events-none absolute -left-20 top-1/4 h-64 w-64 animate-pulse rounded-full bg-[#6b2d66]/5 blur-3xl" />
        <div
          className="pointer-events-none absolute -right-20 bottom-1/4 h-80 w-80 animate-pulse rounded-full bg-[#4a1d46]/5 blur-3xl"
          style={{ animationDelay: "1s" }}
        />

        {/* Concave wave divider at top */}
        <div className="absolute -top-[19px] left-0 right-0 h-5 overflow-hidden">
          <svg
            viewBox="0 0 1440 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full"
            preserveAspectRatio="none"
          >
            <path d="M0 20H1440V0C1440 0 1080 20 720 20C360 20 0 0 0 0V20Z" fill="#f5eef5" />
          </svg>
        </div>

        <div ref={sectionRef} className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          {/* Header */}
          <div
            className={`mb-6 text-center sm:mb-12 transition-all duration-700 ease-out ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <span
              className="mb-3 inline-block bg-[#5a2555] px-3 py-1 font-sans text-xs font-medium tracking-wide text-white sm:px-4 sm:py-1.5 sm:text-sm"
              style={{ borderRadius: "12px 12px 18px 18px" }}
            >
              {t("testimonials.badge")}
            </span>
            <h2 className="font-serif text-xl font-bold text-[#3a1536] sm:text-2xl md:text-3xl lg:text-4xl">
              {t("testimonials.title")}
            </h2>
            <p className="mx-auto mt-3 max-w-xl font-sans text-sm text-[#4a1d46]/80 sm:text-base">
              {t("testimonials.subtitle")}
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:gap-8">
            {currentTestimonials.map((testimonial, index) => (
              <div
                key={`${animationKey}-${testimonial.name}`}
                className={`group relative cursor-pointer overflow-hidden bg-white shadow-md transition-all hover:shadow-lg hover:-translate-y-1`}
                style={{
                  borderRadius: "16px 16px 24px 24px",
                  animation: isVisible
                    ? `bubbleIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${150 + index * 100}ms both, gentleFloat 4s ease-in-out ${index * 0.5}s infinite`
                    : "none",
                }}
                onClick={() => setSelectedTestimonial(currentPage * testimonialsPerPage + index)}
              >
                <div className="p-5 sm:p-6">
                  {/* Quote icon and stars */}
                  <div className="mb-4 flex items-center justify-between">
                    <Quotes
                      className="h-8 w-8 text-[#d68c98]"
                      weight="fill"
                      style={{
                        animation: isVisible
                          ? `bounceIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${300 + index * 100}ms both`
                          : "none",
                      }}
                    />
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 text-[#6b2d66]"
                          weight="fill"
                          style={{
                            animation: isVisible
                              ? `starPop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) ${400 + index * 100 + i * 50}ms both`
                              : "none",
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Short quote */}
                  <p className="mb-4 font-serif text-base italic leading-relaxed text-[#3a1536] sm:text-lg">
                    "{testimonial.shortQuote}"
                  </p>

                  {/* Name */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-serif text-base font-bold text-[#3a1536] sm:text-lg">— {testimonial.name}</h3>
                      <p className="font-sans text-xs text-[#4a1d46]/60 sm:text-sm">St. Louis Area</p>
                    </div>
                    <span
                      className="bg-[#5a2555] px-3 py-1 text-xs font-medium text-white transition-transform group-hover:scale-110 group-hover:animate-[wiggle_0.3s_ease-in-out]"
                      style={{ borderRadius: "10px 10px 14px 14px" }}
                    >
                      Read More
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(0, prev - 1))}
              disabled={currentPage === 0}
              className="flex h-10 w-10 items-center justify-center bg-white shadow-md transition-all hover:scale-110 active:scale-95 disabled:opacity-50 disabled:hover:scale-100"
              style={{ borderRadius: "10px 10px 14px 14px" }}
              aria-label="Previous testimonials"
            >
              <CaretLeft className="h-5 w-5 text-[#4a1d46]" weight="bold" />
            </button>

            <div className="flex gap-2">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i)}
                  className={`h-3 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                    currentPage === i
                      ? "bg-[#5a2555] w-8 scale-110"
                      : "bg-[#5a2555]/30 w-3 hover:bg-[#5a2555]/50 hover:scale-125"
                  }`}
                  style={{ borderRadius: "6px" }}
                  aria-label={`Go to page ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => setCurrentPage((prev) => Math.min(totalPages - 1, prev + 1))}
              disabled={currentPage === totalPages - 1}
              className="flex h-10 w-10 items-center justify-center bg-white shadow-md transition-all hover:scale-110 active:scale-95 disabled:opacity-50 disabled:hover:scale-100"
              style={{ borderRadius: "10px 10px 14px 14px" }}
              aria-label="Next testimonials"
            >
              <CaretRight className="h-5 w-5 text-[#4a1d46]" weight="bold" />
            </button>
          </div>

          {/* CTA Section */}
          <div
            className={`mt-6 text-center transition-all duration-700 ease-out sm:mt-12 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
            style={{ transitionDelay: isVisible ? "700ms" : "0ms" }}
          >
            <p className="font-sans text-xs leading-relaxed text-[#4a1d46]/70 sm:text-sm md:text-base">
              <span className="block sm:inline">{t("testimonials.cta1")}</span>{" "}
              <a
                href="/our-story"
                className="inline-block font-semibold text-[#5a2555] underline decoration-[#d68c98] underline-offset-2 transition-colors hover:text-[#4a1d46]"
              >
                {t("testimonials.cta2")}
              </a>
            </p>
          </div>
        </div>

        <style jsx>{`
          @keyframes bubbleIn {
            0% {
              opacity: 0;
              transform: scale(0.3) translateY(40px);
            }
            50% {
              transform: scale(1.05) translateY(-5px);
            }
            70% {
              transform: scale(0.95) translateY(2px);
            }
            100% {
              opacity: 1;
              transform: scale(1) translateY(0);
            }
          }
          
          @keyframes gentleFloat {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-6px);
            }
          }
          
          @keyframes bounceIn {
            0% {
              opacity: 0;
              transform: scale(0) rotate(-45deg);
            }
            60% {
              transform: scale(1.2) rotate(10deg);
            }
            100% {
              opacity: 1;
              transform: scale(1) rotate(0);
            }
          }
          
          @keyframes starPop {
            0% {
              opacity: 0;
              transform: scale(0);
            }
            70% {
              transform: scale(1.3);
            }
            100% {
              opacity: 1;
              transform: scale(1);
            }
          }
          
          @keyframes float {
            0%, 100% {
              transform: translateY(0) translateX(0);
            }
            25% {
              transform: translateY(-15px) translateX(5px);
            }
            50% {
              transform: translateY(-5px) translateX(-5px);
            }
            75% {
              transform: translateY(-20px) translateX(3px);
            }
          }
          
          @keyframes wiggle {
            0%, 100% {
              transform: scale(1.1) rotate(0);
            }
            25% {
              transform: scale(1.1) rotate(-3deg);
            }
            75% {
              transform: scale(1.1) rotate(3deg);
            }
          }

          @keyframes modalBubble {
            0% {
              opacity: 0;
              transform: scale(0.5) translateY(50px);
            }
            60% {
              transform: scale(1.03) translateY(-10px);
            }
            100% {
              opacity: 1;
              transform: scale(1) translateY(0);
            }
          }
        `}</style>
      </section>

      {/* Testimonial Detail Modal */}
      {selectedTestimonial !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
          onClick={() => setSelectedTestimonial(null)}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#4a1d46]/95 to-[#2d1229]/95 backdrop-blur-md" />

          <div
            className="relative w-full max-w-lg overflow-hidden bg-white shadow-2xl"
            style={{
              borderRadius: "20px 20px 32px 32px",
              animation: "modalBubble 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedTestimonial(null)}
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center bg-white/20 text-white transition-all hover:bg-white/30 hover:scale-110"
              style={{ borderRadius: "10px 10px 14px 14px" }}
              aria-label="Close"
            >
              <X className="h-5 w-5" weight="bold" />
            </button>

            <div className="bg-gradient-to-br from-[#4a1d46] via-[#5a2555] to-[#6b2d66] px-6 pb-6 pt-8 sm:px-8 sm:pb-8 sm:pt-10">
              <Quotes className="mb-3 h-10 w-10 text-[#c9a0c5]/60 sm:h-12 sm:w-12" weight="fill" />
              <div className="flex items-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-[#c9a0c5]" weight="fill" />
                ))}
              </div>
              <h3 className="font-serif text-2xl font-bold text-white sm:text-3xl">
                {testimonials[selectedTestimonial].name}
              </h3>
              <p className="mt-1 font-sans text-sm text-white/70">St. Louis Area Family</p>
            </div>

            <div className="max-h-[50vh] overflow-y-auto p-6 sm:p-8">
              <p className="font-serif text-base italic leading-relaxed text-[#3a1536] sm:text-lg">
                "{testimonials[selectedTestimonial].quote}"
              </p>
            </div>

            <div className="border-t border-[#4a1d46]/10 bg-[#f5eef5] px-6 py-5 sm:px-8 sm:py-6">
              <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
                <p className="font-sans text-sm text-[#4a1d46]/80 text-center sm:text-left">
                  Ready to start your family's journey?
                </p>
                <a
                  href="tel:636-422-0402"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-[#4a1d46] to-[#6b2d66] px-5 py-2.5 font-sans text-sm font-semibold text-white shadow-md transition-all hover:scale-105 hover:shadow-lg"
                  style={{ borderRadius: "12px 12px 18px 18px" }}
                >
                  Call 636-422-0402
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
