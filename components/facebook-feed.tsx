"use client"

import { useEffect, useRef, useState } from "react"
import { FacebookLogo, ArrowSquareOut } from "@phosphor-icons/react"

export function FacebookFeed() {
  const [isVisible, setIsVisible] = useState(false)
  const [sdkLoaded, setSdkLoaded] = useState(false)
  const [containerWidth, setContainerWidth] = useState(500)
  const sectionRef = useRef<HTMLDivElement>(null)
  const embedContainerRef = useRef<HTMLDivElement>(null)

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
    const updateWidth = () => {
      if (embedContainerRef.current) {
        const width = embedContainerRef.current.offsetWidth - 48 // Account for padding
        // Facebook plugin max width is 500px
        setContainerWidth(Math.min(width, 500))
      }
    }

    updateWidth()
    window.addEventListener("resize", updateWidth)
    return () => window.removeEventListener("resize", updateWidth)
  }, [])

  useEffect(() => {
    if (typeof window !== "undefined" && isVisible && !sdkLoaded) {
      if (!document.getElementById("fb-root")) {
        const fbRoot = document.createElement("div")
        fbRoot.id = "fb-root"
        document.body.prepend(fbRoot)
      }

      const loadFacebookSDK = () => {
        ;(window as any).fbAsyncInit = () => {
          ;(window as any).FB.init({
            xfbml: true,
            version: "v18.0",
          })
          setSdkLoaded(true)
        }

        if (!document.getElementById("facebook-jssdk")) {
          const script = document.createElement("script")
          script.id = "facebook-jssdk"
          script.src = "https://connect.facebook.net/en_US/sdk.js"
          script.async = true
          script.defer = true
          script.crossOrigin = "anonymous"
          document.body.appendChild(script)
        } else if ((window as any).FB) {
          ;(window as any).FB.XFBML.parse()
          setSdkLoaded(true)
        }
      }

      loadFacebookSDK()
    }
  }, [isVisible, sdkLoaded])

  useEffect(() => {
    if (sdkLoaded && (window as any).FB) {
      setTimeout(() => {
        ;(window as any).FB.XFBML.parse()
      }, 100)
    }
  }, [sdkLoaded, containerWidth])

  return (
    <section className="bg-gradient-to-b from-[#faf7fa] to-white py-10 sm:py-16 md:py-20" ref={sectionRef}>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`mb-8 text-center transition-all duration-700 ease-out sm:mb-12 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <span
            className="mb-3 inline-flex items-center gap-2 bg-[#4a1d46]/10 px-4 py-2 font-sans text-xs font-medium tracking-wide text-[#4a1d46] sm:text-sm"
            style={{ borderRadius: "12px 12px 18px 18px" }}
          >
            <FacebookLogo className="h-4 w-4" weight="fill" />
            Follow Us
          </span>
          <h2 className="font-serif text-xl font-bold text-[#3a1536] sm:text-2xl md:text-3xl">Stay Connected</h2>
          <p className="mx-auto mt-3 max-w-xl font-sans text-sm text-[#4a1d46]/80 sm:text-base">
            Follow us on Facebook for updates, tips, and community stories
          </p>
        </div>

        {/* Main Facebook embed container */}
        <div
          className={`mb-8 overflow-hidden border border-[#4a1d46]/10 bg-white shadow-lg transition-all duration-700 ease-out ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          }`}
          style={{
            borderRadius: "20px 20px 36px 36px",
            transitionDelay: isVisible ? "200ms" : "0ms",
          }}
        >
          {/* Header bar */}
          <div className="flex items-center justify-between border-b border-[#4a1d46]/10 bg-[#4a1d46] p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center bg-white/20 sm:h-12 sm:w-12"
                style={{ borderRadius: "10px 10px 14px 14px" }}
              >
                <FacebookLogo className="h-6 w-6 text-white sm:h-7 sm:w-7" weight="fill" />
              </div>
              <div>
                <h3 className="font-serif text-sm font-bold text-white sm:text-lg">A Lending Hand Senior Solutions</h3>
                <p className="font-sans text-xs text-white/70">@alhseniorsolutionsstl</p>
              </div>
            </div>
            <a
              href="https://www.facebook.com/alhseniorsolutionsstl/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden bg-white px-5 py-2.5 font-sans text-sm font-semibold text-[#4a1d46] transition-transform hover:scale-105 sm:inline-flex sm:items-center sm:gap-2"
              style={{ borderRadius: "10px 10px 14px 14px" }}
            >
              <span>Follow Page</span>
              <ArrowSquareOut className="h-4 w-4" weight="bold" />
            </a>
          </div>

          <div
            ref={embedContainerRef}
            className="flex items-center justify-center bg-[#faf7fa] p-4 sm:p-6"
            style={{ minHeight: "400px" }}
          >
            {containerWidth > 0 && (
              <div
                className="fb-page"
                data-href="https://www.facebook.com/alhseniorsolutionsstl/"
                data-tabs="timeline"
                data-width={containerWidth.toString()}
                data-height="450"
                data-small-header="false"
                data-adapt-container-width="true"
                data-hide-cover="false"
                data-show-facepile="true"
              >
                <blockquote cite="https://www.facebook.com/alhseniorsolutionsstl/" className="fb-xfbml-parse-ignore">
                  <a href="https://www.facebook.com/alhseniorsolutionsstl/">A Lending Hand Senior Solutions</a>
                </blockquote>
              </div>
            )}
          </div>

          {/* Footer CTA */}
          <div className="border-t border-[#4a1d46]/10 bg-white px-4 py-4 text-center sm:px-6 sm:py-5">
            <a
              href="https://www.facebook.com/alhseniorsolutionsstl/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-sans text-sm font-medium text-[#4a1d46] transition-colors hover:text-[#6b2d66]"
            >
              <span>View all posts on Facebook</span>
              <ArrowSquareOut className="h-4 w-4" weight="bold" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
