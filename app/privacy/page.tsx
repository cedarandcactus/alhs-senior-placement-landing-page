"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useAccessibility } from "@/contexts/accessibility-context"
import { Shield, Eye, Lock, UserCircle, Cookie, Bell, Envelope, Scales } from "@phosphor-icons/react"

export default function PrivacyPolicyPage() {
  const { t, language } = useAccessibility()

  const sections =
    language === "es"
      ? [
          {
            icon: Eye,
            title: "Información que Recopilamos",
            content: `Recopilamos información que usted nos proporciona directamente, incluyendo:
      
• Información de contacto (nombre, dirección de correo electrónico, número de teléfono, dirección)
• Información sobre su ser querido (necesidades de cuidado, preferencias, historial médico según sea relevante)
• Información financiera compartida para propósitos de planificación de presupuesto
• Registros de comunicación de nuestras conversaciones

También podemos recopilar automáticamente cierta información cuando visita nuestro sitio web, incluyendo su dirección IP, tipo de navegador y páginas visitadas.`,
          },
          {
            icon: Lock,
            title: "Cómo Usamos Su Información",
            content: `Usamos la información que recopilamos para:
      
• Proporcionar servicios de colocación de personas mayores y conectarle con comunidades adecuadas
• Comunicarnos con usted sobre nuestros servicios y su búsqueda
• Personalizar recomendaciones basadas en las necesidades de su familia
• Mejorar nuestros servicios y operaciones del sitio web
• Cumplir con obligaciones legales

Nunca vendemos su información personal a terceros.`,
          },
          {
            icon: UserCircle,
            title: "Compartir Información",
            content: `Podemos compartir su información con:
      
• Comunidades de vida para mayores que usted solicite visitar o sobre las que desee obtener más información
• Proveedores de servicios que nos ayudan a operar nuestro negocio (por ejemplo, alojamiento web, CRM)
• Profesionales legales o financieros cuando sea necesario para su planificación de colocación
• Autoridades legales cuando lo requiera la ley

Requerimos que todas las terceras partes respeten la seguridad de su información.`,
          },
          {
            icon: Shield,
            title: "Seguridad de Datos",
            content: `Tomamos en serio la seguridad de su información personal. Implementamos medidas de seguridad apropiadas para proteger contra acceso no autorizado, alteración, divulgación o destrucción de sus datos personales.

Esto incluye:
• Cifrado de datos sensibles
• Controles de acceso seguros
• Auditorías de seguridad regulares
• Capacitación de empleados sobre privacidad de datos`,
          },
          {
            icon: Cookie,
            title: "Cookies y Seguimiento",
            content: `Nuestro sitio web utiliza cookies y tecnologías de seguimiento similares para:
      
• Recordar sus preferencias
• Entender cómo usa nuestro sitio
• Mejorar su experiencia de navegación
• Analizar el tráfico del sitio web

Puede controlar las cookies a través de la configuración de su navegador. Sin embargo, deshabilitar las cookies puede afectar la funcionalidad del sitio web.`,
          },
          {
            icon: Bell,
            title: "Sus Derechos",
            content: `Usted tiene derecho a:
      
• Acceder a la información personal que tenemos sobre usted
• Solicitar la corrección de información inexacta
• Solicitar la eliminación de su información (sujeto a obligaciones legales)
• Optar por no recibir comunicaciones de marketing
• Presentar una queja ante una autoridad supervisora

Para ejercer cualquiera de estos derechos, contáctenos usando la información a continuación.`,
          },
        ]
      : [
          {
            icon: Eye,
            title: "Information We Collect",
            content: `We collect information you provide directly to us, including:
      
• Contact information (name, email address, phone number, address)
• Information about your loved one (care needs, preferences, medical history as relevant)
• Financial information shared for budget planning purposes
• Communication records from our conversations

We may also automatically collect certain information when you visit our website, including your IP address, browser type, and pages visited.`,
          },
          {
            icon: Lock,
            title: "How We Use Your Information",
            content: `We use the information we collect to:
      
• Provide senior placement services and connect you with suitable communities
• Communicate with you about our services and your search
• Personalize recommendations based on your family's needs
• Improve our services and website operations
• Comply with legal obligations

We never sell your personal information to third parties.`,
          },
          {
            icon: UserCircle,
            title: "Information Sharing",
            content: `We may share your information with:
      
• Senior living communities you request to tour or learn more about
• Service providers who help us operate our business (e.g., website hosting, CRM)
• Legal or financial professionals when necessary for your placement planning
• Law enforcement when required by law

We require all third parties to respect the security of your information.`,
          },
          {
            icon: Shield,
            title: "Data Security",
            content: `We take the security of your personal information seriously. We implement appropriate security measures to protect against unauthorized access, alteration, disclosure, or destruction of your personal data.

This includes:
• Encryption of sensitive data
• Secure access controls
• Regular security audits
• Employee training on data privacy`,
          },
          {
            icon: Cookie,
            title: "Cookies & Tracking",
            content: `Our website uses cookies and similar tracking technologies to:
      
• Remember your preferences
• Understand how you use our site
• Improve your browsing experience
• Analyze website traffic

You can control cookies through your browser settings. However, disabling cookies may affect website functionality.`,
          },
          {
            icon: Bell,
            title: "Your Rights",
            content: `You have the right to:
      
• Access the personal information we hold about you
• Request correction of inaccurate information
• Request deletion of your information (subject to legal obligations)
• Opt out of marketing communications
• Lodge a complaint with a supervisory authority

To exercise any of these rights, please contact us using the information below.`,
          },
        ]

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
            {language === "es" ? "Documento Legal" : "Legal Document"}
          </span>
          <h1 className="font-serif text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            {language === "es" ? "Política de Privacidad" : "Privacy Policy"}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl font-sans text-base text-white/80 sm:text-lg">
            {language === "es"
              ? "Su privacidad es importante para nosotros. Esta política describe cómo recopilamos, usamos y protegemos su información."
              : "Your privacy matters to us. This policy outlines how we collect, use, and protect your information."}
          </p>
          <p className="mt-4 font-sans text-sm text-white/60">
            {language === "es" ? "Última actualización: 5 de diciembre de 2025" : "Last updated: December 5, 2025"}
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
      <section className="py-12 sm:py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Introduction */}
          <div
            className="mb-10 border border-[#4a1d46]/10 bg-white p-6 shadow-lg sm:mb-12 sm:p-8"
            style={{ borderRadius: "16px 16px 28px 28px" }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div
                className="flex h-12 w-12 items-center justify-center bg-[#4a1d46]/10"
                style={{ borderRadius: "10px 10px 16px 16px" }}
              >
                <Scales className="h-6 w-6 text-[#4a1d46]" weight="duotone" />
              </div>
              <h2 className="font-serif text-xl font-bold text-[#3a1536] sm:text-2xl">
                {language === "es" ? "Introducción" : "Introduction"}
              </h2>
            </div>
            <p className="font-sans text-[#4a1d46]/80 leading-relaxed">
              {language === "es"
                ? 'A Lending Hand Senior Solutions ("nosotros", "nuestro" o "la Compañía") está comprometida a proteger su privacidad. Esta Política de Privacidad explica cómo recopilamos, usamos, divulgamos y protegemos su información cuando utiliza nuestros servicios de colocación de personas mayores o visita nuestro sitio web. Al utilizar nuestros servicios, usted acepta las prácticas descritas en esta política.'
                : 'A Lending Hand Senior Solutions ("we," "our," or "the Company") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our senior placement services or visit our website. By using our services, you consent to the practices described in this policy.'}
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-6 sm:space-y-8">
            {sections.map((section, index) => {
              const IconComponent = section.icon
              return (
                <div
                  key={index}
                  className="border border-[#4a1d46]/10 bg-white p-6 shadow-sm sm:p-8"
                  style={{ borderRadius: "16px 16px 28px 28px" }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="flex h-10 w-10 items-center justify-center bg-[#4a1d46]/10 sm:h-12 sm:w-12"
                      style={{ borderRadius: "8px 8px 14px 14px" }}
                    >
                      <IconComponent className="h-5 w-5 text-[#4a1d46] sm:h-6 sm:w-6" weight="duotone" />
                    </div>
                    <h2 className="font-serif text-lg font-bold text-[#3a1536] sm:text-xl">{section.title}</h2>
                  </div>
                  <p className="whitespace-pre-line font-sans text-sm leading-relaxed text-[#4a1d46]/80 sm:text-base">
                    {section.content}
                  </p>
                </div>
              )
            })}
          </div>

          {/* Contact Section */}
          <div
            className="mt-12 bg-gradient-to-r from-[#4a1d46] to-[#5d2858] p-8 text-center shadow-xl sm:mt-16 sm:p-10"
            style={{ borderRadius: "20px 20px 36px 36px" }}
          >
            <Envelope className="mx-auto h-10 w-10 text-white/80 sm:h-12 sm:w-12" weight="duotone" />
            <h2 className="mt-4 font-serif text-2xl font-bold text-white sm:text-3xl">
              {language === "es" ? "¿Preguntas Sobre Su Privacidad?" : "Questions About Your Privacy?"}
            </h2>
            <p className="mx-auto mt-3 max-w-lg font-sans text-white/80 sm:text-lg">
              {language === "es"
                ? "Si tiene alguna pregunta sobre esta Política de Privacidad o nuestras prácticas, contáctenos."
                : "If you have any questions about this Privacy Policy or our practices, please contact us."}
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <a
                href="mailto:info@alhseniorsolutions.com"
                className="inline-flex w-full items-center justify-center gap-2 bg-white px-6 py-3 font-sans text-sm font-semibold text-[#4a1d46] transition-transform hover:scale-105 sm:w-auto"
                style={{ borderRadius: "10px 10px 18px 18px" }}
              >
                info@alhseniorsolutions.com
              </a>
            </div>
          </div>

          {/* Back link */}
          <div className="mt-10 text-center sm:mt-12">
            <a
              href="/"
              className="inline-flex items-center gap-2 font-sans text-sm text-[#4a1d46]/70 transition-colors hover:text-[#4a1d46]"
            >
              ← {language === "es" ? "Volver al Inicio" : "Back to Home"}
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
