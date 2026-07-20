"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useAccessibility } from "@/contexts/accessibility-context"
import {
  Handshake,
  FileText,
  Warning,
  Gavel,
  Buildings,
  XCircle,
  ArrowsClockwise,
  Envelope,
} from "@phosphor-icons/react"

export default function TermsPage() {
  const { language } = useAccessibility()

  const sections =
    language === "es"
      ? [
          {
            icon: Handshake,
            title: "Aceptación de Términos",
            content: `Al acceder o utilizar los servicios de A Lending Hand Senior Solutions, usted acepta estar sujeto a estos Términos de Servicio. Si no está de acuerdo con alguna parte de estos términos, no puede utilizar nuestros servicios.

Estos términos se aplican a todos los visitantes, usuarios y otros que accedan o utilicen nuestros servicios, incluyendo nuestro sitio web, consultas telefónicas, reuniones en persona y servicios de colocación.`,
          },
          {
            icon: FileText,
            title: "Descripción de Servicios",
            content: `A Lending Hand Senior Solutions proporciona servicios de colocación de personas mayores, que incluyen:

• Consultas y evaluaciones gratuitas
• Recomendaciones personalizadas de comunidades de vida para mayores
• Visitas acompañadas a comunidades
• Asistencia con papeleo y negociaciones
• Apoyo continuo después de la colocación

Nuestros servicios son gratuitos para las familias. Recibimos compensación de las comunidades de vida para mayores cuando se realiza una colocación exitosa.`,
          },
          {
            icon: Buildings,
            title: "Relación con Comunidades",
            content: `Trabajamos con una red de comunidades de vida para mayores en el área de St. Louis. Aunque nos esforzamos por proporcionar información precisa sobre estas comunidades:

• No poseemos ni operamos ninguna comunidad de vida para mayores
• No garantizamos la calidad del cuidado proporcionado por ninguna comunidad
• No somos responsables de las acciones u omisiones de ninguna comunidad
• Le animamos a realizar su propia diligencia debida antes de tomar una decisión

Nuestras recomendaciones se basan en nuestra experiencia y la información proporcionada por usted y las comunidades.`,
          },
          {
            icon: Warning,
            title: "Limitación de Responsabilidad",
            content: `En la máxima medida permitida por la ley:

• No seremos responsables de ningún daño indirecto, incidental, especial, consecuente o punitivo
• Nuestra responsabilidad total no excederá la cantidad que usted nos haya pagado (si la hay) en los 12 meses anteriores
• No hacemos garantías sobre la idoneidad de ninguna comunidad de vida para mayores
• No somos responsables de disputas entre usted y ninguna comunidad

Usted acepta indemnizarnos contra cualquier reclamación que surja de su uso de nuestros servicios o de su relación con cualquier comunidad de vida para mayores.`,
          },
          {
            icon: XCircle,
            title: "Conducta Prohibida",
            content: `Al utilizar nuestros servicios, usted acepta no:

• Proporcionar información falsa o engañosa
• Usar nuestros servicios para cualquier propósito ilegal
• Acosar, amenazar o intimidar a nuestro personal o socios comunitarios
• Intentar eludir nuestros servicios contactando directamente a las comunidades sin nuestra participación
• Compartir nuestra información propietaria con terceros
• Usar nuestro sitio web para distribuir malware o participar en otras actividades dañinas`,
          },
          {
            icon: Gavel,
            title: "Ley Aplicable",
            content: `Estos Términos de Servicio se regirán e interpretarán de acuerdo con las leyes del Estado de Missouri, sin tener en cuenta sus disposiciones sobre conflicto de leyes.

Cualquier disputa que surja de estos términos se resolverá a través de arbitraje vinculante en Missouri, excepto cuando lo prohíba la ley.`,
          },
          {
            icon: ArrowsClockwise,
            title: "Cambios en los Términos",
            content: `Nos reservamos el derecho de modificar estos Términos de Servicio en cualquier momento. Los cambios entrarán en vigencia inmediatamente después de su publicación en nuestro sitio web.

Su uso continuado de nuestros servicios después de cualquier modificación constituye su aceptación de los términos revisados. Le animamos a revisar estos términos periódicamente.

Si hacemos cambios materiales, haremos esfuerzos razonables para notificarle, como publicar un aviso en nuestro sitio web o enviarle un correo electrónico.`,
          },
        ]
      : [
          {
            icon: Handshake,
            title: "Acceptance of Terms",
            content: `By accessing or using A Lending Hand Senior Solutions services, you agree to be bound by these Terms of Service. If you disagree with any part of these terms, you may not use our services.

These terms apply to all visitors, users, and others who access or use our services, including our website, phone consultations, in-person meetings, and placement services.`,
          },
          {
            icon: FileText,
            title: "Description of Services",
            content: `A Lending Hand Senior Solutions provides senior placement services, including:

• Free consultations and assessments
• Personalized senior living community recommendations
• Accompanied tours of communities
• Assistance with paperwork and negotiations
• Ongoing support after placement

Our services are free to families. We receive compensation from senior living communities when a successful placement is made.`,
          },
          {
            icon: Buildings,
            title: "Relationship with Communities",
            content: `We work with a network of senior living communities in the St. Louis area. While we strive to provide accurate information about these communities:

• We do not own or operate any senior living communities
• We do not guarantee the quality of care provided by any community
• We are not responsible for any community's actions or omissions
• We encourage you to conduct your own due diligence before making a decision

Our recommendations are based on our experience and the information provided by you and the communities.`,
          },
          {
            icon: Warning,
            title: "Limitation of Liability",
            content: `To the fullest extent permitted by law:

• We will not be liable for any indirect, incidental, special, consequential, or punitive damages
• Our total liability will not exceed the amount you paid us (if any) in the preceding 12 months
• We make no warranties about the suitability of any senior living community
• We are not responsible for disputes between you and any community

You agree to indemnify us against any claims arising from your use of our services or your relationship with any senior living community.`,
          },
          {
            icon: XCircle,
            title: "Prohibited Conduct",
            content: `When using our services, you agree not to:

• Provide false or misleading information
• Use our services for any unlawful purpose
• Harass, threaten, or intimidate our staff or community partners
• Attempt to circumvent our services by directly contacting communities without our involvement
• Share our proprietary information with third parties
• Use our website to distribute malware or engage in other harmful activities`,
          },
          {
            icon: Gavel,
            title: "Governing Law",
            content: `These Terms of Service shall be governed by and construed in accordance with the laws of the State of Missouri, without regard to its conflict of law provisions.

Any disputes arising from these terms shall be resolved through binding arbitration in Missouri, except where prohibited by law.`,
          },
          {
            icon: ArrowsClockwise,
            title: "Changes to Terms",
            content: `We reserve the right to modify these Terms of Service at any time. Changes will be effective immediately upon posting to our website.

Your continued use of our services after any modifications constitutes your acceptance of the revised terms. We encourage you to review these terms periodically.

If we make material changes, we will make reasonable efforts to notify you, such as posting a notice on our website or sending you an email.`,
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
            {language === "es" ? "Términos de Servicio" : "Terms of Service"}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl font-sans text-base text-white/80 sm:text-lg">
            {language === "es"
              ? "Por favor lea estos términos cuidadosamente antes de utilizar nuestros servicios de colocación de personas mayores."
              : "Please read these terms carefully before using our senior placement services."}
          </p>
          <p className="mt-4 font-sans text-sm text-white/60">
            {language === "es" ? "Fecha de vigencia: 5 de diciembre de 2025" : "Effective Date: December 5, 2025"}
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
                <Gavel className="h-6 w-6 text-[#4a1d46]" weight="duotone" />
              </div>
              <h2 className="font-serif text-xl font-bold text-[#3a1536] sm:text-2xl">
                {language === "es" ? "Acuerdo Legal" : "Legal Agreement"}
              </h2>
            </div>
            <p className="font-sans text-[#4a1d46]/80 leading-relaxed">
              {language === "es"
                ? "Este documento constituye un acuerdo legalmente vinculante entre usted y A Lending Hand Senior Solutions. Al utilizar nuestros servicios, usted reconoce que ha leído, entendido y aceptado estar sujeto a estos términos y condiciones."
                : "This document constitutes a legally binding agreement between you and A Lending Hand Senior Solutions. By using our services, you acknowledge that you have read, understood, and agree to be bound by these terms and conditions."}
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
              {language === "es" ? "¿Preguntas Sobre Estos Términos?" : "Questions About These Terms?"}
            </h2>
            <p className="mx-auto mt-3 max-w-lg font-sans text-white/80 sm:text-lg">
              {language === "es"
                ? "Si tiene alguna pregunta sobre estos Términos de Servicio, no dude en contactarnos."
                : "If you have any questions about these Terms of Service, please don't hesitate to contact us."}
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
