import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { BarraFixa, Contato, Sobre, Procedimentos } from "@/components/site/Secoes";
import { Profissional, Jornada, Duvidas, WhatsAppFixo, GaleriaClinica, Agendamento } from "@/components/site/Premium";
import { useFocoGlobal } from "@/components/site/motion";

import { tratamentos } from "@/components/site/data";

const SITE = "https://odontoamizade.lovable.app/";
const TITLE = "Dentista em Sumaré – SP | Odonto Amizade | Dra. Luciana Tardelli";
const DESCRIPTION = "Clínica odontológica em Nova Veneza, Sumaré – SP. Dra. Luciana Tardelli, CRO SP-CD-81905. Implantes, ortodontia, próteses e estética dental. Agende sua avaliação.";
const COVER = SITE + "img/estrutura-clinica-04.webp";
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Dentist",
      "@id": SITE + "#clinica",
      name: "Odonto Amizade",
      legalName: "Consultório Odonto Amizade LTDA",
      url: SITE,
      description: DESCRIPTION,
      telephone: "+55-19-98177-6328",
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
      employee: { "@id": SITE + "#dra-luciana" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Tratamentos odontológicos",
        itemListElement: tratamentos.map(t => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: t.nome, provider: { "@id": SITE + "#clinica" }, url: SITE + (t.id === "avaliacao" ? "#agendamento" : "#procedimento-" + t.id) } })),
      },
    },
    {
      "@type": "Person",
      "@id": SITE + "#dra-luciana",
      name: "Dra. Luciana Gomes Gouvêa Tardelli",
      jobTitle: "Cirurgiã-dentista",
      identifier: "CRO SP-CD-81905",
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
      publisher: { "@id": SITE + "#clinica" },
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "index, follow, max-image-preview:large" },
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
      <Duvidas />
      <Agendamento />
      <Contato />
      <WhatsAppFixo />
    </main>
  );
}
