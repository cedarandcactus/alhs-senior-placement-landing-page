"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { useAccessibility } from "@/contexts/accessibility-context"
import Link from "next/link"

const heroImages = [
  {
    src: "/hero-advisor-family-consultation.jpg",
    alt: "Senior placement advisor consulting with family and elderly parent",
    captionKey: "hero.caption1",
  },
  {
    src: "/hero-happy-seniors-touring.jpg",
    alt: "Happy senior couple touring a community with their family",
    captionKey: "hero.caption2",
  },
  {
    src: "/hero-advisor-tablet-presentation.jpg",
    alt: "Advisor presenting senior living options on tablet to smiling family",
    captionKey: "hero.caption3",
  },
]

export function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [prevIndex, setPrevIndex] = useState(0)
  const { t } = useAccessibility()

  const goToSlide = useCallback(
    (index: number) => {
      if (isTransitioning) return
      setIsTransitioning(true)
      setPrevIndex(currentIndex)
      setCurrentIndex(index)
      setTimeout(() => setIsTransitioning(false), 700)
    },
    [isTransitioning, currentIndex],
  )

  useEffect(() => {
    const interval = setInterval(() => {
      goToSlide((currentIndex + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [currentIndex, goToSlide])

  const handleDotClick = (index: number) => {
    goToSlide(index)
  }

  const getCardStyle = (index: number) => {
    const isActive = index === currentIndex
    const isPrev = index === prevIndex && isTransitioning
    const offset = (index - currentIndex + heroImages.length) % heroImages.length

    if (isActive) {
      return {
        zIndex: 30,
        transform: "translateX(0) translateY(0) rotate(0deg) scale(1)",
        opacity: 1,
      }
    }

    if (isPrev) {
      return {
        zIndex: 20,
        transform: "translateX(-110%) translateY(5%) rotate(-15deg) scale(0.95)",
        opacity: 0,
      }
    }

    const stackOffset = Math.min(offset, 2)
    return {
      zIndex: 10 - stackOffset,
      transform: `translateX(${stackOffset * 8}px) translateY(${stackOffset * 8}px) rotate(${stackOffset * 2}deg) scale(${1 - stackOffset * 0.03})`,
      opacity: offset <= 2 ? 0.6 - stackOffset * 0.2 : 0,
    }
  }

  return (
    <section className="relative bg-gradient-to-b from-[#f5eef5] via-[#f0e6f0] to-white pt-28 sm:pt-32 md:pt-36">
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6 sm:pb-24 sm:pt-12 md:pb-28 md:pt-16 lg:px-8 lg:pb-32 lg:pt-20">
        <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div className="text-center lg:text-left">
            <div
              className="mb-5 inline-block border-2 border-[#6b2d66] bg-[#6b2d66]/10 px-4 py-2 sm:mb-6 sm:px-5"
              style={{ borderRadius: "16px 16px 24px 24px" }}
            >
              <span className="font-sans text-xs font-semibold tracking-wide text-[#4a1d46] sm:text-sm">
                {t("hero.badge")}
              </span>
            </div>

            <h1 className="font-serif text-3xl font-bold leading-tight text-[#3a1536] sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
              <span className="text-balance">{t("hero.title")}</span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl font-sans text-base leading-relaxed text-[#4a1d46]/80 sm:mt-6 sm:text-lg md:text-xl lg:mx-0">
              {t("hero.description")}
            </p>

            <div className="mt-8 sm:mt-10">
              <Link href="/contact">
                <Button
                  className="h-14 w-full bg-[#5a2555] px-8 font-sans text-base font-semibold text-white shadow-lg transition-all hover:bg-[#4a1d46] hover:shadow-xl sm:h-14 sm:w-auto sm:px-10 sm:text-lg"
                  style={{ borderRadius: "20px 20px 28px 28px" }}
                >
                  {t("hero.cta")}
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[340px] sm:max-w-md md:max-w-lg lg:mx-0 lg:max-w-xl xl:max-w-2xl xl:pl-8">
            <div className="relative">
              <div className="relative" style={{ paddingBottom: "75%" }}>
                {heroImages.map((image, index) => {
                  const style = getCardStyle(index)

                  return (
                    <div
                      key={image.src}
                      className="absolute inset-0 bg-white p-2 shadow-2xl shadow-[#4a1d46]/20 transition-all duration-700 ease-out sm:p-3 md:p-4"
                      style={{
                        zIndex: style.zIndex,
                        transform: style.transform,
                        opacity: style.opacity,
                        borderRadius: "16px 16px 24px 24px",
                      }}
                    >
                      <div
                        className="relative h-full w-full overflow-hidden"
                        style={{ borderRadius: "12px 12px 18px 18px" }}
                      >
                        <img
                          src={image.src || "/placeholder.svg"}
                          alt={image.alt}
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="mt-4 h-6 sm:mt-5 sm:h-7">
                <p className="text-center font-serif text-xs text-[#4a1d46]/80 transition-opacity duration-300 sm:text-sm">
                  {t(heroImages[currentIndex].captionKey)}
                </p>
              </div>

              <div className="mt-4 flex justify-center gap-2 sm:mt-5">
                {heroImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => handleDotClick(index)}
                    disabled={isTransitioning}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex ? "w-6 bg-[#5a2555]" : "w-2 bg-[#4a1d46]/30 hover:bg-[#4a1d46]/50"
                    } ${isTransitioning ? "pointer-events-none" : ""}`}
                    aria-label={`Go to image ${index + 1}`}
                  />
                ))}
              </div>

              <div
                className="absolute -right-1 -top-1 z-[35] bg-white px-2 py-1 shadow-lg shadow-[#4a1d46]/15 sm:-right-4 sm:-top-2 sm:px-3 sm:py-2 md:-right-6 md:px-4 md:py-2.5"
                style={{ borderRadius: "8px 8px 14px 14px" }}
              >
                <div className="flex items-center gap-0.5 text-[#6b2d66]">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-[10px] sm:text-sm md:text-base">
                      ★
                    </span>
                  ))}
                </div>
                <p className="mt-0.5 font-sans text-[8px] font-semibold text-[#4a1d46] sm:text-[10px] md:text-xs">
                  {t("hero.rating")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
