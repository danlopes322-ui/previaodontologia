import { useState } from "react";
import { ArrowRight, ChevronDown, MessageCircle, ShieldCheck, HeartHandshake, ClipboardList } from "lucide-react";
import { Etiqueta } from "./ui";

const wa = (msg: string) => "https://wa.me/5519981776328?text=" + encodeURIComponent(msg);
const perguntas = [
  ["Como agendar uma avaliação?", "Entre em contato pelo WhatsApp da clínica para consultar horários e combinar seu atendimento."],
  ["Qual tratamento é indicado para mim?", "A indicação depende da avaliação da saúde bucal, das suas necessidades e dos objetivos do tratamento."],
  ["Qual a diferença entre facetas de resina e lentes de porcelana?", "São materiais e técnicas diferentes para alterações estéticas dos dentes. A escolha depende de fatores como estrutura dental, mordida e indicação clínica."],
  ["O implante é indicado para qualquer pessoa?", "É necessário avaliar a saúde geral e bucal, a disponibilidade óssea e outros fatores individuais antes de indicar o procedimento."],
  ["Quanto tempo dura o tratamento?", "O tempo varia conforme a condição inicial, o procedimento e a resposta individual. A equipe poderá orientar após a avaliação."],
  ["O que levar na primeira avaliação?", "Se tiver, leve exames odontológicos recentes e informe medicamentos em uso, condições de saúde e tratamentos anteriores."],
];

export function Profissional() {
  return <section id="profissional" className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 py-16 md:grid-cols-[0.85fr_1.15fr] md:px-8 md:py-24">
    <div data-foco className="overflow-hidden rounded-[28px] bg-[#f3eeea]"><img src="/img/luciana-capa-03.webp" alt="Retrato da Dra. Luciana" loading="lazy" className="mx-auto max-h-[550px] w-full object-contain" /></div>
    <div data-foco><Etiqueta>Conheça a profissional</Etiqueta><h2 className="mt-6 text-[clamp(2rem,4vw,3.7rem)] font-medium leading-tight tracking-tight text-[#493050]">Dra. Luciana Gomes Gouvêa Tardelli</h2><p className="mt-3 text-lg font-medium">Cirurgiã-dentista</p><p className="mt-6 text-lg leading-relaxed text-muted-foreground">Na Odonto Amizade, acreditamos que cuidar do sorriso também é cuidar da autoestima. Nossa proposta é oferecer uma experiência acolhedora, respeitando as necessidades e escolhas de cada paciente.</p><p className="mt-4 leading-relaxed text-muted-foreground">Conheça as possibilidades de tratamento e converse com nossa equipe sobre seus objetivos de saúde bucal.</p><a href={wa("Olá! Gostaria de agendar uma avaliação com a Dra. Luciana.")} className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#493050] px-6 py-3 text-white">Agendar avaliação <ArrowRight size={18}/></a></div>
  </section>;
}

export function Jornada() {
 const steps = [{Icon:HeartHandshake,n:"01",title:"Escuta e acolhimento",desc:"Compartilhe suas dúvidas, necessidades e expectativas."},{Icon:ClipboardList,n:"02",title:"Avaliação individual",desc:"Entenda as possibilidades de cuidado e as indicações para seu caso."},{Icon:ShieldCheck,n:"03",title:"Orientação e planejamento",desc:"Converse sobre as etapas, os cuidados e as alternativas de tratamento."}];
 return <section id="jornada" className="px-3 py-12"><div className="rounded-[28px] bg-[#f3eeea] px-5 py-16 md:px-10 md:py-24"><div className="mx-auto max-w-[1240px]"><Etiqueta>Seu primeiro passo</Etiqueta><h2 data-foco className="mt-5 max-w-3xl text-[clamp(2rem,4vw,3.6rem)] leading-tight text-[#493050]">Uma jornada de cuidado com o seu sorriso</h2><div className="mt-10 grid gap-4 md:grid-cols-3">{steps.map(({Icon,n,title,desc},i)=><article key={n} data-foco style={{["--i" as string]:i}} className="rounded-3xl bg-white p-7"><div className="flex items-center justify-between text-[#76517b]"><Icon size={32}/><span className="text-sm">{n}</span></div><h3 className="mt-7 text-xl font-medium text-[#493050]">{title}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{desc}</p></article>)}</div></div></div></section>;
}

export function Duvidas() {
 const [open,setOpen]=useState<number|null>(0);
 return <section id="duvidas" className="mx-auto grid max-w-[1240px] gap-10 px-5 py-16 md:grid-cols-[0.8fr_1.2fr] md:px-8 md:py-24"><div data-foco><Etiqueta>Perguntas frequentes</Etiqueta><h2 className="mt-6 text-[clamp(2rem,4vw,3.6rem)] leading-tight text-[#493050]">Tire suas dúvidas antes de agendar</h2><p className="mt-5 text-muted-foreground">Informações gerais não substituem a avaliação odontológica individual.</p></div><div>{perguntas.map(([q,a],i)=><div key={q} className="border-b border-border"><button type="button" aria-expanded={open===i} aria-controls={"faq-"+i} onClick={()=>setOpen(open===i?null:i)} className="flex w-full items-center justify-between gap-5 py-5 text-left font-medium">{q}<ChevronDown size={20} className={open===i?"shrink-0 rotate-180 transition-transform":"shrink-0 transition-transform"}/></button><div id={"faq-"+i} hidden={open!==i} className="pb-5 leading-relaxed text-muted-foreground">{a}</div></div>)}</div></section>;
}
export function WhatsAppFixo(){return <a href={wa("Olá! Gostaria de agendar uma avaliação na Odonto Amizade.")} aria-label="Agendar pelo WhatsApp" className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-[#083b22] shadow-xl transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4"><MessageCircle size={29}/></a>;}
