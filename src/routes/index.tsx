import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { BarraFixa, Consulta, Contato, Conteudo, Depoimentos, Motivos, Sobre } from "@/components/site/Secoes";
import { useFocoGlobal } from "@/components/site/motion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Odontologia em Sumaré – SP | Medicina e Saúde" },
      { name: "description", content: "Aqui começa a sua transformação. 14 anos proporcionando autoestima em Sumaré – SP. Agende sua avaliação pelo WhatsApp." },
      { property: "og:title", content: "Odontologia em Sumaré – SP" },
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
      <Consulta />
      <Motivos />
      <Depoimentos />
      <Conteudo />
      <Contato />
    </main>
  );
}
