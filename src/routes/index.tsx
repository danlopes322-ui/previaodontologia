import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { BarraFixa, Contato, Sobre, Procedimentos } from "@/components/site/Secoes";
import { Profissional, Jornada, Duvidas, WhatsAppFixo, GaleriaClinica, Agendamento } from "@/components/site/Premium";
import { useFocoGlobal } from "@/components/site/motion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Odonto Amizade | Dra. Luciana Tardelli | Dentista em Sumaré – SP" },
      { name: "description", content: "Dra. Luciana Tardelli, CRO SP-CD-81905, na Odonto Amizade em Nova Veneza, Sumaré. Estética dental, implantes, próteses, ortodontia e odontologia geral." },
      { property: "og:title", content: "Clínica Odonto Amizade | Sumaré – SP" },
      { property: "og:description", content: "Mais de 14 anos de atuação em Sumaré. Agende sua avaliação pelo WhatsApp." },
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
