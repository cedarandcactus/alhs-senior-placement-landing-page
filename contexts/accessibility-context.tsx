"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

type Language = "en" | "es"

interface AccessibilityContextType {
  largeText: boolean
  setLargeText: (value: boolean) => void
  dyslexicFont: boolean
  setDyslexicFont: (value: boolean) => void
  highlightLinks: boolean
  setHighlightLinks: (value: boolean) => void
  language: Language
  setLanguage: (value: Language) => void
  t: (key: string) => string
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Accessibility Panel
    "accessibility.title": "Accessibility",
    "accessibility.textSize": "Text Size",
    "accessibility.default": "Default",
    "accessibility.large": "Large",
    "accessibility.dyslexicFont": "Dyslexic-Friendly Font",
    "accessibility.highlightLinks": "Highlight Links",
    "accessibility.language": "Language",

    // Navigation
    "nav.home": "Home",
    "nav.ourStory": "Our Story",
    "nav.services": "Services",
    "nav.resources": "Resources",
    "nav.faq": "FAQ",
    "nav.contact": "Contact",
    "nav.testimonials": "Success Stories",
    "nav.callUs": "Call Us",

    // Hero
    "hero.badge": "Trusted Senior Placement Services in St. Louis, St. Charles & Surrounding Areas",
    "hero.title": "Relief is Just One Call Away",
    "hero.description":
      "We guide families through the senior living journey with compassion, expertise, and personalized support—completely free of charge.",
    "hero.cta": "Start Your Free Consultation",
    "hero.rating": "5-Star Rated Service",
    "hero.caption1": "Guiding families to the right choice",
    "hero.caption2": "Touring communities together",
    "hero.caption3": "Finding the perfect fit for your loved one",

    // Features
    "features.freeService": "100% Free Service",
    "features.freeServiceDesc":
      "Our placement services come at no cost to families. We're compensated by partner communities.",
    "features.localExperts": "Local St. Louis & St. Charles Experts",
    "features.localExpertsDesc":
      "Deep knowledge of the St. Louis, St. Charles and surrounding area senior living landscape and communities.",
    "features.compassion": "Compassionate Guidance",
    "features.compassionDesc":
      "We treat every family like our own, providing emotional support throughout the journey.",
    "features.available247": "24/7 Consultations",
    "features.available247Desc": "Known for crisis support and fast placements. We're here when you need us most.",
    "features.familiesHelped": "Families helped in the St. Louis area",

    // Process - Updated with 5 steps and new touring text
    "process.badge": "How It Works",
    "process.title": "Your Journey With Us",
    "process.subtitle": "Five simple steps to finding the perfect senior living solution for your family.",
    "process.step": "Step",
    "process.step1.title": "Assessment",
    "process.step1.subtitle": "We chat over coffee.",
    "process.step1.desc": "Tell us about your loved one's needs, preferences, and budget in a relaxed conversation.",
    "process.step2.title": "Touring",
    "process.step2.subtitle": "We meet you and guide you on tours.",
    "process.step2.desc":
      "We arrange tours and personally meet you at each community to guide you through the experience.",
    "process.step3.title": "Selection",
    "process.step3.subtitle": "Negotiating the best care.",
    "process.step3.desc": "We help you weigh options and negotiate the best rates and care packages.",
    "process.step4.title": "Paperwork & Admission",
    "process.step4.subtitle": "We handle the details.",
    "process.step4.desc":
      "We guide you through all paperwork and coordinate the admission process for a smooth transition.",
    "process.step5.title": "Lifetime Support",
    "process.step5.subtitle": "We stay by your side.",
    "process.step5.desc": "Our relationship doesn't end at move-in. We're here for ongoing support.",
    "process.ready": "Ready to begin your journey?",
    "process.cta": "Start With a Free Consultation",

    // Services - Updated categories
    "services.badge": "Our Services",
    "services.title": "Senior Living Options",
    "services.subtitle": "We help families navigate all types of senior care to find the perfect fit.",
    "services.communityLiving": "Senior Living Communities",
    "services.communityLivingDesc": "We guide you to the best residential communities for your loved one.",
    "services.additionalCare": "Additional Care & Services",
    "services.additionalCareDesc": "We connect you with trusted providers for supplemental care needs.",
    "services.assistedLiving": "Assisted Living",
    "services.assistedLivingDesc": "Communities offering help with daily activities while maintaining independence.",
    "services.independentLiving": "Independent Living",
    "services.independentLivingDesc": "Active adult communities for seniors who need minimal assistance.",
    "services.memoryCare": "Memory Care",
    "services.memoryCareDesc": "Specialized care for those with Alzheimer's or other forms of dementia.",
    "services.skilledNursing": "Skilled Nursing",
    "services.skilledNursingDesc": "24/7 medical care and rehabilitation services for complex health needs.",
    "services.homeCare": "Home Care",
    "services.homeCareDesc": "Non-medical assistance with daily activities in your loved one's home.",
    "services.homeHealth": "Home Health",
    "services.homeHealthDesc": "Medical care provided in the comfort of home by licensed professionals.",
    "services.hospice": "Hospice Care",
    "services.hospiceDesc": "Compassionate end-of-life care focused on comfort and dignity.",
    "services.learnMore": "Learn More",
    "services.quickDetails": "Quick Details",
    "services.hideDetails": "Hide Details",
    "services.cta": "Not sure which option is right? We'll help you decide.",
    "services.ctaButton": "Get Personalized Recommendations",

    // Testimonials
    "testimonials.badge": "Success Stories",
    "testimonials.title": "Hear From Families We've Helped",
    "testimonials.subtitle": "Real stories from families who found the perfect care solution with our guidance.",
    "testimonials.watchStory": "Watch Their Story",
    "testimonials.cta1": "Every family's journey is unique.",
    "testimonials.cta2": "Learn about our approach",

    // Footer
    "footer.tagline":
      "Guiding St. Louis families to the perfect senior living solutions with compassion and expertise.",
    "footer.freeServices": "✓ Free placement services",
    "footer.personalizedMatching": "✓ Personalized community matching",
    "footer.ongoingSupport": "✓ Ongoing family support",
    "footer.requestCallback": "Request a Callback",
    "footer.callbackDesc": "Leave your details and we'll call you back.",
    "footer.yourName": "Your Name",
    "footer.phone": "Phone Number",
    "footer.email": "Email Address",
    "footer.submit": "Request Callback",
    "footer.rights": "All rights reserved.",
    "footer.privacy": "Privacy Policy",
    "footer.terms": "Terms of Service",

    // Contact
    "contact.title": "Contact Us",
    "contact.subtitle": "We're here to help you find the perfect senior living solution.",
    "contact.getInTouch": "Get in Touch",
    "contact.getInTouchDesc": "Fill out the form and we'll get back to you within 24 hours.",
    "contact.name": "Full Name",
    "contact.email": "Email Address",
    "contact.phone": "Phone Number",
    "contact.message": "How can we help?",
    "contact.send": "Send Message",
    "contact.thankYou": "Thank You!",
    "contact.successMessage": "We've received your message and will be in touch soon.",

    // Resources
    "resources.badge": "Resources",
    "resources.title": "St. Louis Senior Resources",
    "resources.subtitle": "Helpful local resources for seniors and their families in the Greater St. Louis area.",
    "resources.visitSite": "Visit Website",
    "resources.ctaTitle": "Need Help Navigating Options?",
    "resources.ctaDesc": "Our team is here to guide you through all aspects of senior care.",

    // FAQ
    "faq.title": "Frequently Asked Questions",
    "faq.subtitle": "Find answers to common questions about our services.",
    "faq.searchPlaceholder": "Search questions...",
    "faq.noResults": "No questions match your search.",
    "faq.resultsFound": "questions found",

    // Our Story
    "story.aboutUs": "About Us",
    "story.pageTitle": "Our Story",
    "story.pageSubtitle": "Learn about our mission and the team dedicated to helping St. Louis families.",
    "story.whoWeAre": "Who We Are",
    "story.whoWeAreContent":
      "A Lending Hand Senior Solutions is a trusted senior placement service dedicated to helping families in the Greater St. Louis area find the perfect living situation for their loved ones.",
    "story.whoWeAreContent2":
      "We understand that navigating senior care options can be overwhelming. That's why we provide personalized guidance every step of the way, completely free of charge to families.",
    "story.mission": "Our Mission",
    "story.missionContent":
      "Our mission at A Lending Hand Senior Solutions is to go above and beyond for seniors and their families by providing personalized, hands-on support in choosing the right living community. We guide families through the senior living landscape with clarity and care to ensure every client receives the quality care and comfort they deserve.",
    "story.team": "Our Team",
    "story.meetTeam": "Meet Our Team",
    "story.founder": "Founder",
    "story.leadAdvisor": "Lead Senior Advisor",
    "story.readyStart": "Ready to Get Started?",
    "story.moreDetails": "Contact us today for a free consultation.",

    // Common
    "common.learnMore": "Learn More",
    "common.callNow": "Call Now",
    "common.stLouis": "St. Louis",
    "common.backToServices": "← Back to All Services",
  },
  es: {
    // Accessibility Panel
    "accessibility.title": "Accesibilidad",
    "accessibility.textSize": "Tamaño de Texto",
    "accessibility.default": "Normal",
    "accessibility.large": "Grande",
    "accessibility.dyslexicFont": "Fuente para Dislexia",
    "accessibility.highlightLinks": "Resaltar Enlaces",
    "accessibility.language": "Idioma",

    // Navigation
    "nav.home": "Inicio",
    "nav.ourStory": "Nuestra Historia",
    "nav.services": "Servicios",
    "nav.resources": "Recursos",
    "nav.faq": "Preguntas Frecuentes",
    "nav.contact": "Contacto",
    "nav.testimonials": "Historias de Éxito",
    "nav.callUs": "Llámenos",

    // Hero
    "hero.badge": "Servicios de Colocación para Mayores en St. Louis, St. Charles & Áreas Circundantes",
    "hero.title": "El Alivio Está a Solo un Llamado",
    "hero.description":
      "Guiamos a las familias en el viaje de vida para mayores con compasión, experiencia y apoyo personalizado—completamente gratis.",
    "hero.cta": "Inicie Su Consulta Gratuita",
    "hero.rating": "Servicio 5 Estrellas",
    "hero.caption1": "Guiando familias a la elección correcta",
    "hero.caption2": "Visitando comunidades juntos",
    "hero.caption3": "Encontrando el lugar perfecto para su ser querido",

    // Features
    "features.freeService": "Servicio 100% Gratuito",
    "features.freeServiceDesc":
      "Nuestros servicios de colocación no tienen costo para las familias. Las comunidades asociadas nos compensan.",
    "features.localExperts": "Expertos Locales de St. Louis & St. Charles",
    "features.localExpertsDesc":
      "Profundo conocimiento del panorama de vida para mayores en el área de St. Louis, St. Charles y áreas circundantes.",
    "features.compassion": "Guía Compasiva",
    "features.compassionDesc":
      "Tratamos a cada familia como la nuestra, brindando apoyo emocional durante todo el proceso.",
    "features.available247": "Consultas 24/7",
    "features.available247Desc":
      "Conocidos por apoyo en crisis y colocaciones rápidas. Estamos aquí cuando más nos necesita.",
    "features.familiesHelped": "Familias ayudadas en el área de St. Louis",

    // Process - Updated with 5 steps
    "process.badge": "Cómo Funciona",
    "process.title": "Su Viaje Con Nosotros",
    "process.subtitle": "Cinco simples pasos para encontrar la solución perfecta de vida para mayores para su familia.",
    "process.step": "Paso",
    "process.step1.title": "Evaluación",
    "process.step1.subtitle": "Charlamos tomando café.",
    "process.step1.desc":
      "Cuéntenos sobre las necesidades, preferencias y presupuesto de su ser querido en una conversación relajada.",
    "process.step2.title": "Visitas",
    "process.step2.subtitle": "Nos encontramos y le guiamos en las visitas.",
    "process.step2.desc":
      "Organizamos visitas y nos encontramos personalmente en cada comunidad para guiarle en la experiencia.",
    "process.step3.title": "Selección",
    "process.step3.subtitle": "Negociando el mejor cuidado.",
    "process.step3.desc": "Le ayudamos a evaluar opciones y negociar las mejores tarifas y paquetes de cuidado.",
    "process.step4.title": "Papeleo y Admisión",
    "process.step4.subtitle": "Manejamos los detalles.",
    "process.step4.desc":
      "Le guiamos a través de todo el papeleo y coordinamos el proceso de admisión para una transición sin problemas.",
    "process.step5.title": "Apoyo de por Vida",
    "process.step5.subtitle": "Permanecemos a su lado.",
    "process.step5.desc": "Nuestra relación no termina con la mudanza. Estamos aquí para apoyo continuo.",
    "process.ready": "¿Listo para comenzar su viaje?",
    "process.cta": "Comience con una Consulta Gratuita",

    // Services - Updated categories
    "services.badge": "Nuestros Servicios",
    "services.title": "Opciones de Vida para Mayores",
    "services.subtitle": "Ayudamos a las familias a navegar todos los tipos de cuidado para mayores.",
    "services.communityLiving": "Comunidades de Vida para Mayores",
    "services.communityLivingDesc": "Le guiamos a las mejores comunidades residenciales para su ser querido.",
    "services.additionalCare": "Cuidado y Servicios Adicionales",
    "services.additionalCareDesc":
      "Le conectamos con proveedores de confianza para necesidades de cuidado suplementario.",
    "services.assistedLiving": "Vida Asistida",
    "services.assistedLivingDesc":
      "Comunidades que ofrecen ayuda con actividades diarias manteniendo la independencia.",
    "services.independentLiving": "Vida Independiente",
    "services.independentLivingDesc": "Comunidades para adultos activos que necesitan asistencia mínima.",
    "services.memoryCare": "Cuidado de Memoria",
    "services.memoryCareDesc": "Cuidado especializado para aquellos con Alzheimer u otras formas de demencia.",
    "services.skilledNursing": "Enfermería Especializada",
    "services.skilledNursingDesc":
      "Atención médica 24/7 y servicios de rehabilitación para necesidades de salud complejas.",
    "services.homeCare": "Cuidado en el Hogar",
    "services.homeCareDesc": "Asistencia no médica con actividades diarias en el hogar de su ser querido.",
    "services.homeHealth": "Salud en el Hogar",
    "services.homeHealthDesc": "Atención médica proporcionada en la comodidad del hogar por profesionales licenciados.",
    "services.hospice": "Cuidado de Hospicio",
    "services.hospiceDesc": "Cuidado compasivo al final de la vida enfocado en comodidad y dignidad.",
    "services.learnMore": "Más Información",
    "services.quickDetails": "Detalles Rápidos",
    "services.hideDetails": "Ocultar Detalles",
    "services.cta": "¿No está seguro cuál opción es correcta? Le ayudaremos a decidir.",
    "services.ctaButton": "Obtenga Recomendaciones Personalizadas",

    // Testimonials
    "testimonials.badge": "Historias de Éxito",
    "testimonials.title": "Escuche a las Familias que Hemos Ayudado",
    "testimonials.subtitle":
      "Historias reales de familias que encontraron la solución de cuidado perfecta con nuestra guía.",
    "testimonials.watchStory": "Ver Su Historia",
    "testimonials.cta1": "El viaje de cada familia es único.",
    "testimonials.cta2": "Conozca nuestro enfoque",

    // Footer
    "footer.tagline":
      "Guiando a las familias de St. Louis hacia las soluciones perfectas de vida para mayores con compasión y experiencia.",
    "footer.freeServices": "✓ Servicios de colocación gratuitos",
    "footer.personalizedMatching": "✓ Emparejamiento personalizado de comunidades",
    "footer.ongoingSupport": "✓ Apoyo familiar continuo",
    "footer.requestCallback": "Solicitar Llamada",
    "footer.callbackDesc": "Deje sus datos y le llamaremos.",
    "footer.yourName": "Su Nombre",
    "footer.phone": "Número de Teléfono",
    "footer.email": "Correo Electrónico",
    "footer.submit": "Solicitar Llamada",
    "footer.rights": "Todos los derechos reservados.",
    "footer.privacy": "Política de Privacidad",
    "footer.terms": "Términos de Servicio",

    // Contact
    "contact.title": "Contáctenos",
    "contact.subtitle": "Estamos aquí para ayudarle a encontrar la solución perfecta de vida para mayores.",
    "contact.getInTouch": "Póngase en Contacto",
    "contact.getInTouchDesc": "Complete el formulario y le responderemos dentro de 24 horas.",
    "contact.name": "Nombre Completo",
    "contact.email": "Correo Electrónico",
    "contact.phone": "Número de Teléfono",
    "contact.message": "¿Cómo podemos ayudarle?",
    "contact.send": "Enviar Mensaje",
    "contact.thankYou": "¡Gracias!",
    "contact.successMessage": "Hemos recibido su mensaje y nos pondremos en contacto pronto.",

    // Resources
    "resources.badge": "Recursos",
    "resources.title": "Recursos para Mayores en St. Louis",
    "resources.subtitle": "Recursos locales útiles para mayores y sus familias en el área de St. Louis.",
    "resources.visitSite": "Visitar Sitio Web",
    "resources.ctaTitle": "¿Necesita Ayuda para Navegar las Opciones?",
    "resources.ctaDesc": "Nuestro equipo está aquí para guiarle en todos los aspectos del cuidado para mayores.",

    // FAQ
    "faq.title": "Preguntas Frecuentes",
    "faq.subtitle": "Encuentre respuestas a preguntas comunes sobre nuestros servicios.",
    "faq.searchPlaceholder": "Buscar preguntas...",
    "faq.noResults": "Ninguna pregunta coincide con su búsqueda.",
    "faq.resultsFound": "preguntas encontradas",

    // Our Story
    "story.aboutUs": "Sobre Nosotros",
    "story.pageTitle": "Nuestra Historia",
    "story.pageSubtitle": "Conozca nuestra misión y el equipo dedicado a ayudar a las familias de St. Louis.",
    "story.whoWeAre": "Quiénes Somos",
    "story.whoWeAreContent":
      "A Lending Hand Senior Solutions es un servicio de colocación de confianza dedicado a ayudar a las familias del área de St. Louis a encontrar la situación de vida perfecta para sus seres queridos.",
    "story.whoWeAreContent2":
      "Entendemos que navegar las opciones de cuidado para mayores puede ser abrumador. Por eso brindamos orientación personalizada en cada paso del camino, completamente gratis para las familias.",
    "story.mission": "Nuestra Misión",
    "story.missionContent":
      "Nuestra misión en A Lending Hand Senior Solutions es ir más allá por los mayores y sus familias, brindando apoyo personalizado y práctico en la elección de la comunidad de vida adecuada. Guiamos a las familias a través del panorama de vida para mayores con claridad y cuidado para asegurar que cada cliente reciba la calidad de cuidado y comodidad que merece.",
    "story.team": "Nuestro Equipo",
    "story.meetTeam": "Conozca a Nuestro Equipo",
    "story.founder": "Fundadora",
    "story.leadAdvisor": "Asesora Principal para Mayores",
    "story.readyStart": "¿Listo para Comenzar?",
    "story.moreDetails": "Contáctenos hoy para una consulta gratuita.",

    // Common
    "common.learnMore": "Más Información",
    "common.callNow": "Llamar Ahora",
    "common.stLouis": "St. Louis",
    "common.backToServices": "← Volver a Todos los Servicios",
  },
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined)

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [largeText, setLargeText] = useState(false)
  const [dyslexicFont, setDyslexicFont] = useState(false)
  const [highlightLinks, setHighlightLinks] = useState(false)
  const [language, setLanguage] = useState<Language>("en")
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    const savedLargeText = localStorage.getItem("largeText") === "true"
    const savedDyslexicFont = localStorage.getItem("dyslexicFont") === "true"
    const savedHighlightLinks = localStorage.getItem("highlightLinks") === "true"
    const savedLanguage = (localStorage.getItem("language") as Language) || "en"

    setLargeText(savedLargeText)
    setDyslexicFont(savedDyslexicFont)
    setHighlightLinks(savedHighlightLinks)
    setLanguage(savedLanguage)
    setIsHydrated(true)
  }, [])

  useEffect(() => {
    if (!isHydrated) return

    localStorage.setItem("largeText", String(largeText))
    localStorage.setItem("dyslexicFont", String(dyslexicFont))
    localStorage.setItem("highlightLinks", String(highlightLinks))
    localStorage.setItem("language", language)

    const html = document.documentElement

    if (largeText) {
      html.classList.add("a11y-large-text")
    } else {
      html.classList.remove("a11y-large-text")
    }

    if (dyslexicFont) {
      html.classList.add("a11y-dyslexic-font")
    } else {
      html.classList.remove("a11y-dyslexic-font")
    }

    if (highlightLinks) {
      html.classList.add("a11y-highlight-links")
    } else {
      html.classList.remove("a11y-highlight-links")
    }

    html.setAttribute("lang", language)
  }, [largeText, dyslexicFont, highlightLinks, language, isHydrated])

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  return (
    <AccessibilityContext.Provider
      value={{
        largeText,
        setLargeText,
        dyslexicFont,
        setDyslexicFont,
        highlightLinks,
        setHighlightLinks,
        language,
        setLanguage,
        t,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  )
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext)
  if (context === undefined) {
    throw new Error("useAccessibility must be used within an AccessibilityProvider")
  }
  return context
}
