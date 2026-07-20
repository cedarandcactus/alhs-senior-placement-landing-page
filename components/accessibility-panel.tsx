"use client"

import { useState, useEffect, useRef } from "react"
import { Wheelchair, TextAa, LinkSimple, Translate, X, CaretDown } from "@phosphor-icons/react"
import { useAccessibility } from "@/contexts/accessibility-context"

export function AccessibilityPanel() {
  const [isOpen, setIsOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const {
    largeText,
    setLargeText,
    dyslexicFont,
    setDyslexicFont,
    highlightLinks,
    setHighlightLinks,
    language,
    setLanguage,
    t,
  } = useAccessibility()

  // Close panel when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <div ref={panelRef} className="fixed bottom-4 left-4 z-[100] sm:bottom-6 sm:left-6">
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-12 w-12 items-center justify-center bg-[#4a1d46] text-white shadow-lg transition-all hover:bg-[#5a2555] hover:scale-105 sm:h-14 sm:w-14"
        style={{ borderRadius: "12px 12px 20px 20px" }}
        aria-label={t("accessibility.title")}
        aria-expanded={isOpen}
      >
        <Wheelchair className="h-6 w-6 sm:h-7 sm:w-7" weight="bold" />
      </button>

      {/* Panel */}
      <div
        className={`absolute bottom-16 left-0 w-72 bg-white shadow-2xl transition-all duration-300 sm:bottom-[72px] sm:w-80 ${
          isOpen ? "translate-y-0 opacity-100 pointer-events-auto" : "translate-y-4 opacity-0 pointer-events-none"
        }`}
        style={{ borderRadius: "16px 16px 28px 28px" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#4a1d46]/10 p-4">
          <div className="flex items-center gap-2">
            <Wheelchair className="h-5 w-5 text-[#4a1d46]" weight="duotone" />
            <h3 className="font-serif text-lg font-semibold text-[#4a1d46]">{t("accessibility.title")}</h3>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#4a1d46]/60 transition-colors hover:bg-[#4a1d46]/10 hover:text-[#4a1d46]"
            aria-label="Close"
          >
            <X className="h-5 w-5" weight="bold" />
          </button>
        </div>

        {/* Options */}
        <div className="p-4 space-y-5">
          {/* Text Size */}
          <div>
            <label className="mb-2 flex items-center gap-2 font-sans text-sm font-medium text-[#4a1d46]">
              <TextAa className="h-4 w-4" weight="duotone" />
              {t("accessibility.textSize")}
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setLargeText(false)}
                className={`flex-1 py-2 font-sans text-sm font-medium transition-all ${
                  !largeText ? "bg-[#4a1d46] text-white" : "bg-[#4a1d46]/10 text-[#4a1d46] hover:bg-[#4a1d46]/20"
                }`}
                style={{ borderRadius: "8px 8px 14px 14px" }}
              >
                {t("accessibility.default")}
              </button>
              <button
                onClick={() => setLargeText(true)}
                className={`flex-1 py-2 font-sans text-sm font-medium transition-all ${
                  largeText ? "bg-[#4a1d46] text-white" : "bg-[#4a1d46]/10 text-[#4a1d46] hover:bg-[#4a1d46]/20"
                }`}
                style={{ borderRadius: "8px 8px 14px 14px" }}
              >
                {t("accessibility.large")}
              </button>
            </div>
          </div>

          {/* Dyslexic Font Toggle */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 font-sans text-sm font-medium text-[#4a1d46]">
              <span className="font-serif text-base">Aa</span>
              {t("accessibility.dyslexicFont")}
            </label>
            <button
              onClick={() => setDyslexicFont(!dyslexicFont)}
              className={`relative h-7 w-12 rounded-full transition-colors ${
                dyslexicFont ? "bg-[#4a1d46]" : "bg-[#4a1d46]/20"
              }`}
              role="switch"
              aria-checked={dyslexicFont}
            >
              <span
                className={`absolute top-1 left-1 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                  dyslexicFont ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {/* Highlight Links Toggle */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 font-sans text-sm font-medium text-[#4a1d46]">
              <LinkSimple className="h-4 w-4" weight="duotone" />
              {t("accessibility.highlightLinks")}
            </label>
            <button
              onClick={() => setHighlightLinks(!highlightLinks)}
              className={`relative h-7 w-12 rounded-full transition-colors ${
                highlightLinks ? "bg-[#4a1d46]" : "bg-[#4a1d46]/20"
              }`}
              role="switch"
              aria-checked={highlightLinks}
            >
              <span
                className={`absolute top-1 left-1 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                  highlightLinks ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {/* Language Selector */}
          <div>
            <label className="mb-2 flex items-center gap-2 font-sans text-sm font-medium text-[#4a1d46]">
              <Translate className="h-4 w-4" weight="duotone" />
              {t("accessibility.language")}
            </label>
            <div className="relative">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as "en" | "es")}
                className="w-full appearance-none bg-[#4a1d46]/10 py-2.5 pl-4 pr-10 font-sans text-sm text-[#4a1d46] transition-colors hover:bg-[#4a1d46]/15 focus:outline-none focus:ring-2 focus:ring-[#4a1d46]/30"
                style={{ borderRadius: "8px 8px 14px 14px" }}
              >
                <option value="en">English</option>
                <option value="es">Español</option>
              </select>
              <CaretDown
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4a1d46]"
                weight="bold"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
