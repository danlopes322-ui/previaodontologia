import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { Avaliacoes, BarraFixa, Contato, Sobre, Procedimentos } from "@/components/site/Secoes";
import { Profissional, Jornada, Duvidas, WhatsAppFixo, GaleriaClinica, Agendamento, perguntas } from "@/components/site/Premium";
import { useFocoGlobal } from "@/components/site/motion";

import { tratamentos } from "@/components/site/data";

const SITE = "https://odontoamizade.lovable.app/";
const TITLE = "Dentista em Sumaré – SP | Odonto Amizade | Dra. Luciana Tardelli";
const DESCRIPTION = "Dentista em Sumaré, Nova Veneza: Dra. Luciana Tardelli (CRO SP-CD-81905), Odonto Amizade. Implantes, ortodontia, clareamento e próteses. Agende pelo WhatsApp.";
const COVER = SITE + "img/estrutura-clinica-04.webp";
const CLINIC_ID = SITE + "#clinica";
const DENTIST_ID = SITE + "#dra-luciana";
const PAGE_ID = SITE + "#webpage";
const FAQ_ID = SITE + "#duvidas";
const guias: Record<string,string> = {implantes:"implantes-dentarios",ortodontia:"ortodontia",clareamento:"clareamento-dental"};
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Dentist",
      "@id": CLINIC_ID,
      name: "Odonto Amizade",
      legalName: "Consultório Odonto Amizade LTDA",
      url: SITE,
      description: DESCRIPTION,
      telephone: "+5519981776328",
      mainEntityOfPage: { "@id": PAGE_ID },
      contactPoint: { "@type": "ContactPoint", telephone: "+5519981776328", contactType: "customer service", availableLanguage: "pt-BR" },
      logo: SITE + "img/logo-odonto-amizade.png",
      image: [COVER, SITE + "img/estrutura-clinica-03.webp", SITE + "img/luciana-sobre-premium.webp"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Av. da Amizade, 3261, salas 2 e 3 – Parque da Amizade (Nova Veneza)",
        addressLocality: "Sumaré",
        addressRegion: "SP",
        postalCode: "13175-375",
        addressCountry: "BR",
      },
      areaServed: { "@type": "City", name: "Sumaré", containedInPlace: { "@type": "State", name: "São Paulo" } },
      hasMap: "https://www.google.com/maps/search/?api=1&query=Odonto%20Amizade%20Av.%20da%20Amizade%203261%20Sumar%C3%A9%20SP",
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "11:00" },
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "13:00", closes: "18:00" },
      ],
      employee: { "@id": DENTIST_ID },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Tratamentos odontológicos",
        itemListElement: tratamentos.map(t => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": SITE + (guias[t.id] ?? (t.id === "avaliacao" ? "#agendamento" : "#procedimento-" + t.id)),
            name: t.nome,
            serviceType: t.nome,
            description: t.frase,
            provider: { "@id": CLINIC_ID },
            areaServed: { "@type": "City", name: "Sumaré", containedInPlace: { "@type": "State", name: "São Paulo" } },
            url: SITE + (guias[t.id] ?? (t.id === "avaliacao" ? "#agendamento" : "#procedimento-" + t.id)),
          },
        })),
      },
    },
    {
      "@type": "Person",
      "@id": DENTIST_ID,
      name: "Dra. Luciana Gomes Gouvêa Tardelli",
      jobTitle: "Cirurgiã-dentista",
      identifier: { "@type": "PropertyValue", propertyID: "CRO-SP", value: "81905" },
      hasCredential: { "@type": "EducationalOccupationalCredential", name: "CRO SP-CD-81905", credentialCategory: "Registro profissional" },
      image: SITE + "img/luciana-sobre-premium.webp",
      url: SITE + "#profissional",
      worksFor: { "@id": SITE + "#clinica" },
    },
    {
      "@type": "WebSite",
      "@id": SITE + "#website",
      url: SITE,
      name: "Odonto Amizade",
      inLanguage: "pt-BR",
      publisher: { "@id": CLINIC_ID },
    },
    {
      "@type": "WebPage",
      "@id": PAGE_ID,
      url: SITE,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "pt-BR",
      isPartOf: { "@id": SITE + "#website" },
      about: [{ "@id": CLINIC_ID }, { "@id": DENTIST_ID }],
      mainEntity: { "@id": CLINIC_ID },
      primaryImageOfPage: { "@type": "ImageObject", url: COVER },
      hasPart: { "@id": FAQ_ID },
    },
    {
      "@type": "FAQPage",
      "@id": FAQ_ID,
      url: FAQ_ID,
      inLanguage: "pt-BR",
      isPartOf: { "@id": PAGE_ID },
      mainEntity: perguntas.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "Odonto Amizade" },
      { property: "og:url", content: SITE },
      { property: "og:image", content: COVER },
      { property: "og:image:width", content: "1100" },
      { property: "og:image:height", content: "734" },
      { property: "og:image:alt", content: "Consultório Odonto Amizade em Sumaré" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: COVER },
      { name: "twitter:image:alt", content: "Estrutura da clínica Odonto Amizade" },
    ],
    links: [{ rel: "canonical", href: SITE }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(schema).replace(/</g, "\\u003c") }],
  }),
  component: Index,
});

function Index() {
  useFocoGlobal();
  return (
    <main id="conteudo-principal" className="bg-background" tabIndex={-1}>
      <BarraFixa />
      <Hero />
      <Sobre />
      <Profissional />
      <Procedimentos />
      <Jornada />
      <GaleriaClinica />
      <Avaliacoes />
      <Duvidas />
      <Agendamento />
      <Contato />
      <WhatsAppFixo />
    </main>
  );
}
