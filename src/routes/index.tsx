import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { BarraFixa, Consulta, Contato, Conteudo, Depoimentos, Motivos, Sobre } from "@/components/site/Secoes";
import { useFocoGlobal } from "@/components/site/motion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dra. Lia Prudente · Cirurgiã-dentista · CRO 21.870" },
      { name: "description", content: "Atendo no meu consultório, uma pessoa por horário, do primeiro exame ao último retorno. Agende sua avaliação." },
      { property: "og:title", content: "Dra. Lia Prudente · Cirurgiã-dentista" },
      { property: "og:description", content: "Odontologia com nome e sobrenome: primeira consulta de 50 minutos e plano por escrito." },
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
