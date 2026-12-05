import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { BarraFixa, Contato, Sobre, Procedimentos } from "@/components/site/Secoes";
import { useFocoGlobal } from "@/components/site/motion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Clínica Odonto Amizade | Odontologia em Sumaré – SP" },
      { name: "description", content: "Aqui começa a sua transformação. 14 anos proporcionando autoestima em Sumaré – SP. Agende sua avaliação pelo WhatsApp." },
      { property: "og:title", content: "Clínica Odonto Amizade | Sumaré – SP" },
      { property: "og:description", content: "14 anos proporcionando autoestima. Agende a sua avaliação." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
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
      <Procedimentos />
      <Contato />
    </main>
  );
}
