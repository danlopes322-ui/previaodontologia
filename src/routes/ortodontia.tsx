import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

const title = "Ortodontia em Sumaré | Odonto Amizade";
const description = "O que considerar antes de escolher um aparelho? Conheça os pontos da avaliação com a Dra. Luciana Tardelli em Nova Veneza, Sumaré.";
const url = "https://odontoamizade.lovable.app/ortodontia";
const questions = ["Quais mudanças na mordida e no alinhamento são possíveis?","Que tipos de aparelho podem se adequar à minha rotina?","Como serão os retornos e a fase de contenção?"];
export const Route = createFileRoute("/ortodontia")({
  head: () => ({
    meta: [{title}, {name:"description",content:description}, {property:"og:title",content:title}, {property:"og:description",content:description}, {property:"og:url",content:url}, {property:"og:image",content:"https://odontoamizade.lovable.app/img/estrutura-clinica-04.webp"}],
    links: [{rel:"canonical",href:url}],
    scripts: [{type:"application/ld+json", children:JSON.stringify({"@context":"https://schema.org","@type":"Service",name:"Ortodontia",url,description,areaServed:"Sumaré, SP",provider:{"@type":"Dentist","@id":"https://odontoamizade.lovable.app/#clinica",name:"Odonto Amizade",url:"https://odontoamizade.lovable.app/"}})}],
  }),
  component: Guia,
});
function Guia() {
  return <main id="conteudo-principal" className="min-h-screen px-5 py-8 md:py-14">
    <article className="mx-auto max-w-3xl">
      <a className="inline-flex min-h-11 items-center gap-2 font-medium text-primary" href="/#procedimento-ortodontia"><ArrowLeft size={18}/> Voltar aos procedimentos</a>
      <p className="mt-10 text-sm font-medium text-primary">Odonto Amizade · Nova Veneza</p>
      <h1 className="mt-3 text-balance text-4xl leading-tight md:text-6xl">Ortodontia em Sumaré</h1>
      <p className="mt-4 text-muted-foreground">Dra. Luciana Gomes Gouvêa Tardelli · CRO SP-CD-81905</p>
      <h2 className="mt-10 text-2xl text-primary md:text-3xl">O que considerar antes de escolher um aparelho?</h2>
      <p className="mt-4 text-lg leading-relaxed">A ortodontia busca melhorar o alinhamento dos dentes e a relação entre as arcadas. A escolha do aparelho e o tempo de tratamento dependem do diagnóstico e do acompanhamento individual.</p>
      <div className="my-8 rounded-3xl border border-border bg-background p-6 md:p-8">
        <h2 className="text-2xl">Perguntas para levar à avaliação</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed marker:text-primary">{questions.map(q=><li key={q}>{q}</li>)}</ul>
      </div>
      <a className="inline-flex items-center gap-3 rounded-full bg-primary px-5 py-3 font-medium text-primary-foreground hover:bg-acento-forte" href="/?tratamento=ortodontia#agendamento">Agendar avaliação <ArrowRight size={18}/></a>
      <p className="mt-8 text-sm leading-relaxed text-muted-foreground">Av. da Amizade, 3261, salas 2 e 3 · Sumaré, SP<br/>Segunda a sexta, das 8h às 11h e das 13h às 18h</p>
    </article>
  </main>;
}
