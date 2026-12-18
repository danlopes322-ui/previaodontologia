import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { BarraFixa, Contato, Sobre, Procedimentos } from "@/components/site/Secoes";
import { Profissional, Jornada, Duvidas, WhatsAppFixo, GaleriaClinica, Agendamento } from "@/components/site/Premium";
import { useFocoGlobal } from "@/components/site/motion";

const schema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: "Odonto Amizade",
  description: "Cl?nica odontol?gica em Sumar?-SP. Avalia??o individual, implantes, ortodontia, endodontia, est?tica dental, Botox e harmoniza??o facial.",
  telephone: "+55-19-98177-6328",
  image: "/img/luciana-capa-01.webp",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. da Amizade, 3261 - salas 2 e 3, Parque da Amizade (Nova Veneza)",
    addressLocality: "Sumar?",
    addressRegion: "SP",
    postalCode: "13175-375",
    addressCountry: "BR",
  },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday"], opens: "08:00", closes: "11:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday"], opens: "13:00", closes: "18:00" },
  ],
  priceRange: "$$",
  areaServed: "Sumar? e regi?o",
  founder: { "@type": "Person", name: "Dra. Luciana Gomes Gouv?a Tardelli", jobTitle: "Cirurgi?-dentista", identifier: "CRO SP-CD-81905" },
  sameAs: ["https://wa.me/5519981776328"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Tratamentos odontol?gicos",
    itemListElement: ["Avalia??o odontol?gica","Facetas de resina","Lentes de contato dental","Implantes dent?rios","Ortodontia","Endodontia","Clareamento dental","Pr?teses dent?rias","Botox","Harmoniza??o facial","Extra??o de siso","Odontologia geral"].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
  },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Odonto Amizade | Dentista em Sumar?-SP | Dra. Luciana Tardelli" },
      { name: "description", content: "Cl?nica Odonto Amizade em Sumar? (Nova Veneza). Mais de 14 anos de cuidado odontol?gico: implantes, ortodontia, endodontia, est?tica, Botox e harmoniza??o facial. Agende sua avalia??o." },
      { name: "keywords", content: "dentista em Sumar?, cl?nica odontol?gica Sumar?, implante dent?rio Sumar?, ortodontia Sumar?, endodontia Sumar?, harmoniza??o facial Sumar?, botox Sumar?, clareamento dental Sumar?, Dra. Luciana Tardelli" },
      { property: "og:title", content: "Odonto Amizade | Dentista em Sumar?-SP" },
      { property: "og:description", content: "Mais de 14 anos cuidando do seu sorriso em Sumar?. Avalia??o individual, tratamentos completos e agendamento pelo WhatsApp." },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:image", content: "/img/luciana-capa-01.webp" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Odonto Amizade | Dentista em Sumar?-SP" },
      { name: "twitter:description", content: "Cuidado odontol?gico completo em Sumar?. Agende sua avalia??o pelo WhatsApp." },
      { name: "twitter:image", content: "/img/luciana-capa-01.webp" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(schema) }],
  }),
  component: Index,
});

function Index() {
  useFocoGlobal();
  return (
    <main className="bg-background">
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
