"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Copy, Check, Phone, Envelope, MapPin, Palette, TextT, Link as LinkIcon } from "@phosphor-icons/react"

export default function AdminPage() {
  const [activeSection, setActiveSection] = useState("contact")
  const [copied, setCopied] = useState(false)
  
  // Editable content state
  const [content, setContent] = useState({
    // Contact Info
    phone: "636-422-0402",
    email: "info@alhseniorsolutions.com",
    serviceArea: "Greater St. Louis Metro Area",
    officeHours: "24/7, 7 Days a Week",
    
    // Hero Section
    heroTitle: "Relief is Just One Call Away",
    heroSubtitle: "Guiding families to the perfect senior living solutions with compassion, expertise, and personalized care.",
    heroBadge: "Free Senior Placement Services | St. Louis, St. Charles & Surrounding Areas",
    
    // Colors
    primaryColor: "#4a1d46",
    secondaryColor: "#5a2555",
    accentColor: "#d68c98",
    
    // Links
    facebookUrl: "https://www.facebook.com/ALHSeniorSolutions",
    bbbUrl: "https://www.bbb.org/us/mo/lake-saint-louis/profile/rest-home-information-and-placement/a-lending-hand-senior-solutions-llc-0734-1000032569",
  })

  const sections = [
    { id: "contact", label: "Contact Info", icon: Phone },
    { id: "text", label: "Text & Copy", icon: TextT },
    { id: "colors", label: "Colors", icon: Palette },
    { id: "links", label: "Links", icon: LinkIcon },
  ]

  const generateChangeRequest = () => {
    const changes = `
Please update the following on my site:

CONTACT INFO:
- Phone: ${content.phone}
- Email: ${content.email}
- Service Area: ${content.serviceArea}
- Office Hours: ${content.officeHours}

HERO SECTION:
- Title: ${content.heroTitle}
- Subtitle: ${content.heroSubtitle}
- Badge: ${content.heroBadge}

COLORS:
- Primary: ${content.primaryColor}
- Secondary: ${content.secondaryColor}
- Accent: ${content.accentColor}

LINKS:
- Facebook: ${content.facebookUrl}
- BBB: ${content.bbbUrl}
`.trim()
    
    navigator.clipboard.writeText(changes)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-[#4a1d46] text-white shadow-lg">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
                <ArrowLeft className="h-5 w-5" />
                <span className="text-sm">Back to Site</span>
              </Link>
              <div className="h-6 w-px bg-white/30" />
              <h1 className="text-xl font-semibold">Site Editor</h1>
            </div>
            <button
              onClick={generateChangeRequest}
              className="flex items-center gap-2 rounded-lg bg-white/20 px-4 py-2 text-sm font-medium hover:bg-white/30 transition-colors"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied!" : "Copy Changes for v0"}
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 rounded-lg bg-blue-50 border border-blue-200 p-4">
          <p className="text-sm text-blue-800">
            <strong>How to use:</strong> Edit the fields below, then click "Copy Changes for v0" and paste it into the v0 chat. The changes will be applied to your site.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[200px_1fr]">
          <nav className="space-y-2">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition-colors ${
                  activeSection === section.id
                    ? "bg-[#4a1d46] text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                <section.icon className="h-5 w-5" />
                {section.label}
              </button>
            ))}
          </nav>

          <main className="rounded-xl bg-white p-6 shadow-sm">
            {activeSection === "contact" && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900">Contact Information</h2>
                
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Phone Number</label>
                    <div className="flex items-center gap-2">
                      <Phone className="h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        value={content.phone}
                        onChange={(e) => setContent({ ...content, phone: e.target.value })}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-[#4a1d46] focus:outline-none focus:ring-1 focus:ring-[#4a1d46]"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Email Address</label>
                    <div className="flex items-center gap-2">
                      <Envelope className="h-5 w-5 text-gray-400" />
                      <input
                        type="email"
                        value={content.email}
                        onChange={(e) => setContent({ ...content, email: e.target.value })}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-[#4a1d46] focus:outline-none focus:ring-1 focus:ring-[#4a1d46]"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Service Area</label>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        value={content.serviceArea}
                        onChange={(e) => setContent({ ...content, serviceArea: e.target.value })}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-[#4a1d46] focus:outline-none focus:ring-1 focus:ring-[#4a1d46]"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Office Hours</label>
                    <input
                      type="text"
                      value={content.officeHours}
                      onChange={(e) => setContent({ ...content, officeHours: e.target.value })}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-[#4a1d46] focus:outline-none focus:ring-1 focus:ring-[#4a1d46]"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeSection === "text" && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900">Text & Copy</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Hero Title</label>
                    <input
                      type="text"
                      value={content.heroTitle}
                      onChange={(e) => setContent({ ...content, heroTitle: e.target.value })}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-[#4a1d46] focus:outline-none focus:ring-1 focus:ring-[#4a1d46]"
                    />
                  </div>
                  
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Hero Subtitle</label>
                    <textarea
                      value={content.heroSubtitle}
                      onChange={(e) => setContent({ ...content, heroSubtitle: e.target.value })}
                      rows={3}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-[#4a1d46] focus:outline-none focus:ring-1 focus:ring-[#4a1d46]"
                    />
                  </div>
                  
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Hero Badge Text</label>
                    <input
                      type="text"
                      value={content.heroBadge}
                      onChange={(e) => setContent({ ...content, heroBadge: e.target.value })}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-[#4a1d46] focus:outline-none focus:ring-1 focus:ring-[#4a1d46]"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeSection === "colors" && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900">Brand Colors</h2>
                
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Primary Color</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={content.primaryColor}
                        onChange={(e) => setContent({ ...content, primaryColor: e.target.value })}
                        className="h-10 w-14 cursor-pointer rounded border border-gray-300"
                      />
                      <input
                        type="text"
                        value={content.primaryColor}
                        onChange={(e) => setContent({ ...content, primaryColor: e.target.value })}
                        className="flex-1 rounded-lg border border-gray-300 px-3 py-2 font-mono text-sm focus:border-[#4a1d46] focus:outline-none focus:ring-1 focus:ring-[#4a1d46]"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Secondary Color</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={content.secondaryColor}
                        onChange={(e) => setContent({ ...content, secondaryColor: e.target.value })}
                        className="h-10 w-14 cursor-pointer rounded border border-gray-300"
                      />
                      <input
                        type="text"
                        value={content.secondaryColor}
                        onChange={(e) => setContent({ ...content, secondaryColor: e.target.value })}
                        className="flex-1 rounded-lg border border-gray-300 px-3 py-2 font-mono text-sm focus:border-[#4a1d46] focus:outline-none focus:ring-1 focus:ring-[#4a1d46]"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Accent Color</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={content.accentColor}
                        onChange={(e) => setContent({ ...content, accentColor: e.target.value })}
                        className="h-10 w-14 cursor-pointer rounded border border-gray-300"
                      />
                      <input
                        type="text"
                        value={content.accentColor}
                        onChange={(e) => setContent({ ...content, accentColor: e.target.value })}
                        className="flex-1 rounded-lg border border-gray-300 px-3 py-2 font-mono text-sm focus:border-[#4a1d46] focus:outline-none focus:ring-1 focus:ring-[#4a1d46]"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="rounded-lg border border-gray-200 p-4">
                  <p className="mb-3 text-sm font-medium text-gray-700">Preview</p>
                  <div className="flex gap-4">
                    <div 
                      className="h-16 w-16 rounded-lg" 
                      style={{ backgroundColor: content.primaryColor }}
                    />
                    <div 
                      className="h-16 w-16 rounded-lg" 
                      style={{ backgroundColor: content.secondaryColor }}
                    />
                    <div 
                      className="h-16 w-16 rounded-lg" 
                      style={{ backgroundColor: content.accentColor }}
                    />
                  </div>
                </div>
              </div>
            )}

            {activeSection === "links" && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900">External Links</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Facebook Page URL</label>
                    <input
                      type="url"
                      value={content.facebookUrl}
                      onChange={(e) => setContent({ ...content, facebookUrl: e.target.value })}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-[#4a1d46] focus:outline-none focus:ring-1 focus:ring-[#4a1d46]"
                    />
                  </div>
                  
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">BBB Profile URL</label>
                    <input
                      type="url"
                      value={content.bbbUrl}
                      onChange={(e) => setContent({ ...content, bbbUrl: e.target.value })}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-[#4a1d46] focus:outline-none focus:ring-1 focus:ring-[#4a1d46]"
                    />
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
