import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

const title = "Implantes dentários em Sumaré | Odonto Amizade";
const description = "Como é avaliada a possibilidade de colocar um implante? Conheça os pontos da avaliação com a Dra. Luciana Tardelli em Nova Veneza, Sumaré.";
const url = "https://odontoamizade.lovable.app/implantes-dentarios";
const questions = ["Quais exames ajudam a planejar meu caso?","Quais são as alternativas para substituir o dente que perdi?","Como a prótese será instalada e quais retornos serão necessários?"];
export const Route = createFileRoute("/implantes-dentarios")({
  head: () => ({
    meta: [{title}, {name:"description",content:description}, {property:"og:title",content:title}, {property:"og:description",content:description}, {property:"og:url",content:url}, {property:"og:image",content:"https://odontoamizade.lovable.app/img/estrutura-clinica-04.webp"}],
    links: [{rel:"canonical",href:url}],
    scripts: [{type:"application/ld+json", children:JSON.stringify({"@context":"https://schema.org","@type":"Service",name:"Implantes dentários",url,description,areaServed:"Sumaré, SP",provider:{"@type":"Dentist","@id":"https://odontoamizade.lovable.app/#clinica",name:"Odonto Amizade",url:"https://odontoamizade.lovable.app/"}})}],
  }),
  component: Guia,
});
function Guia() {
  return <main id="conteudo-principal" className="min-h-screen px-5 py-8 md:py-14">
    <article className="mx-auto max-w-3xl">
      <a className="inline-flex min-h-11 items-center gap-2 font-medium text-primary" href="/#procedimento-implantes"><ArrowLeft size={18}/> Voltar aos procedimentos</a>
      <p className="mt-10 text-sm font-medium text-primary">Odonto Amizade · Nova Veneza</p>
      <h1 className="mt-3 text-balance text-4xl leading-tight md:text-6xl">Implantes dentários em Sumaré</h1>
      <p className="mt-4 text-muted-foreground">Dra. Luciana Gomes Gouvêa Tardelli · CRO SP-CD-81905</p>
      <h2 className="mt-10 text-2xl text-primary md:text-3xl">Como é avaliada a possibilidade de colocar um implante?</h2>
      <p className="mt-4 text-lg leading-relaxed">Os implantes podem substituir raízes de dentes ausentes e servir de suporte para próteses. O planejamento considera a condição óssea, a saúde geral e bucal e as etapas de cicatrização.</p>
      <div className="my-8 rounded-3xl border border-border bg-background p-6 md:p-8">
        <h2 className="text-2xl">Perguntas para levar à avaliação</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed marker:text-primary">{questions.map(q=><li key={q}>{q}</li>)}</ul>
      </div>
      <a className="inline-flex items-center gap-3 rounded-full bg-primary px-5 py-3 font-medium text-primary-foreground hover:bg-acento-forte" href="/?tratamento=implantes#agendamento">Agendar avaliação <ArrowRight size={18}/></a>
      <p className="mt-8 text-sm leading-relaxed text-muted-foreground">Av. da Amizade, 3261, salas 2 e 3 · Sumaré, SP<br/>Segunda a sexta, das 8h às 11h e das 13h às 18h</p>
    </article>
  </main>;
}
