import { useEffect, useState, type FormEvent } from "react";
import { tratamentos } from "./data";
import { ArrowRight, ChevronDown, ShieldCheck, HeartHandshake, ClipboardList } from "lucide-react";
import { Etiqueta } from "./ui";

const wa = (msg: string) => "https://wa.me/5519981776328?text=" + encodeURIComponent(msg);
const perguntas = [
  ["Como agendar uma avalia??o?", "Entre em contato pelo WhatsApp da cl?nica para consultar hor?rios e combinar seu atendimento."],
  ["Qual tratamento ? indicado para mim?", "A indica??o depende da avalia??o da sa?de bucal, das suas necessidades e dos objetivos do tratamento."],
  ["Qual a diferen?a entre facetas de resina e lentes de porcelana?", "S?o materiais e t?cnicas diferentes para altera??es est?ticas dos dentes. A escolha depende de fatores como estrutura dental, mordida e indica??o cl?nica."],
  ["O implante ? indicado para qualquer pessoa?", "? necess?rio avaliar a sa?de geral e bucal, a disponibilidade ?ssea e outros fatores individuais antes de indicar o procedimento."],
  ["Quanto tempo dura o tratamento?", "O tempo varia conforme a condi??o inicial, o procedimento e a resposta individual. A equipe poder? orientar ap?s a avalia??o."],
  ["O que levar na primeira avalia??o?", "Se tiver, leve exames odontol?gicos recentes e informe medicamentos em uso, condi??es de sa?de e tratamentos anteriores."],
];

export function Profissional() {
  return <section id="profissional" className="mx-auto grid max-w-[1240px] items-center gap-8 px-5 py-16 md:grid-cols-[0.85fr_1.15fr] md:gap-12 md:px-8 md:py-24 lg:gap-16">
    <div data-foco className="portrait-frame photo-frame mx-auto aspect-[4/5] w-full max-w-[490px]"><img src="/img/luciana-capa-03.webp" alt="Dra. Luciana Gomes Gouv?a Tardelli, cirurgi?-dentista da Odonto Amizade" loading="lazy" width={980} height={1225} className="block h-full w-full object-cover object-[center_22%]" /></div>
    <div data-foco className="professional-copy">
      <Etiqueta>Conhe?a a profissional</Etiqueta>
      <h2 className="mt-6 text-[clamp(2rem,3.65vw,3.4rem)] font-medium leading-[1.12] tracking-[-0.035em] text-primary">Dra. Luciana Gomes Gouv?a Tardelli</h2>
      <p className="mt-3 text-lg font-medium">Cirurgi?-dentista ? CRO SP-CD-81905</p>
      <div aria-hidden="true" className="mt-5 h-[2px] w-14 bg-acento-claro" />
      <p className="mt-6 text-[17px] leading-relaxed text-muted-foreground">A Dra. Luciana atua em Sumar?, no consult?rio Odonto Amizade, oferecendo atendimento odontol?gico com foco no cuidado individual. Sua proposta ? compreender as necessidades de cada paciente e orientar as alternativas de tratamento de forma clara e acolhedora.</p>
      <p className="mt-4 leading-relaxed text-muted-foreground">Da avalia??o inicial aos cuidados de manuten??o, a sa?de bucal, a fun??o mastigat?ria e a est?tica s?o consideradas em conjunto. Converse com a equipe para esclarecer d?vidas e conhecer as possibilidades para seu sorriso.</p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a href={wa("Ol?! Gostaria de agendar uma avalia??o com a Dra. Luciana na Odonto Amizade.")} className="inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3 text-primary-foreground transition-colors hover:bg-acento-forte">Agendar avalia??o <ArrowRight size={18} /></a>
        <a href="tel:+5519981776328" className="text-sm font-medium text-primary underline-offset-4 hover:underline">Ligar: (19) 98177-6328</a>
      </div>
    </div>
  </section>;
}

export function Jornada() {
  const steps = [
    { Icon: HeartHandshake, n: "01", title: "Escuta e acolhimento", desc: "Voc? compartilha suas d?vidas, necessidades e expectativas em um atendimento sem pressa." },
    { Icon: ClipboardList, n: "02", title: "Avalia??o individual", desc: "A Dra. Luciana avalia seu caso e explica as possibilidades de cuidado com clareza." },
    { Icon: ShieldCheck, n: "03", title: "Orienta??o e planejamento", desc: "Voc? entende as etapas, os cuidados e as alternativas antes de decidir." },
  ];
  return <section id="jornada" className="px-3 py-12"><div className="rounded-[28px] bg-gelo px-5 py-16 md:px-10 md:py-24"><div className="mx-auto max-w-[1240px]"><Etiqueta>Seu primeiro passo</Etiqueta><h2 data-foco className="mt-5 max-w-3xl text-[clamp(2rem,4vw,3.6rem)] leading-tight text-primary">Uma jornada de cuidado com o seu sorriso</h2><div className="mt-10 grid gap-4 md:grid-cols-3">{steps.map(({ Icon, n, title, desc }, i) => <article key={n} data-foco style={{ ["--i" as string]: i }} className="rounded-3xl bg-white p-7 ring-1 ring-border"><div className="flex items-center justify-between text-primary"><Icon size={32} /><span className="text-sm">{n}</span></div><h3 className="mt-7 text-xl font-medium text-primary">{title}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{desc}</p></article>)}</div></div></div></section>;
}

export function Duvidas() {
  const [open, setOpen] = useState<number | null>(0);
  return <section id="duvidas" className="mx-auto grid max-w-[1240px] gap-10 px-5 py-16 md:grid-cols-[0.8fr_1.2fr] md:px-8 md:py-24">
    <div data-foco>
      <Etiqueta>Perguntas frequentes</Etiqueta>
      <h2 className="mt-6 text-[clamp(2rem,4vw,3.6rem)] leading-tight text-primary">Tire suas d?vidas antes de agendar</h2>
      <p className="mt-5 text-muted-foreground">Informa??es gerais n?o substituem a avalia??o odontol?gica individual.</p>
      <a href={wa("Ol?! Tenho uma d?vida e gostaria de falar com a equipe da Odonto Amizade.")} className="mt-8 inline-flex items-center gap-2 font-medium text-primary underline-offset-4 hover:underline">N?o achou sua d?vida? Fale no WhatsApp <ArrowRight size={16} /></a>
    </div>
    <div>
      {perguntas.map(([q, a], i) => <div key={q} className="border-b border-border">
        <button type="button" aria-expanded={open === i} aria-controls={"faq-" + i} onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-5 py-5 text-left font-medium">
          <span>{q}</span><ChevronDown size={20} className={open === i ? "shrink-0 rotate-180 transition-transform" : "shrink-0 transition-transform"} />
        </button>
        <div id={"faq-" + i} hidden={open !== i} className="pb-5 leading-relaxed text-muted-foreground">{a}</div>
      </div>)}
    </div>
  </section>;
}

export function WhatsAppFixo() {
  return <a href={wa("Ol?! Gostaria de agendar uma avalia??o na Odonto Amizade.")} aria-label="Agendar pelo WhatsApp" className="whatsapp-premium fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4">
    <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.015-1.04 2.479 0 1.463 1.065 2.876 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.244c.002-5.45 4.438-9.884 9.888-9.884a9.82 9.82 0 0 1 6.988 2.9 9.83 9.83 0 0 1 2.893 6.994c-.002 5.45-4.437 9.886-9.885 9.886m8.413-18.297A11.82 11.82 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892a11.86 11.86 0 0 0 1.588 5.946L.057 24l6.305-1.654a11.89 11.89 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.892a11.82 11.82 0 0 0-3.48-8.413" /></svg>
  </a>;
}

export function GaleriaClinica() {
  const [failed, setFailed] = useState<string[]>([]);
  const [active, setActive] = useState<string | null>(null);
  const photos = Array.from({ length: 10 }, (_, i) => ({ src: "/img/odonto-premium-" + String(i + 1).padStart(2, "0") + ".webp", label: i < 6 ? "Atendimento odontol?gico na Odonto Amizade" : "Estrutura da cl?nica Odonto Amizade", group: i < 6 ? "atendimento" : "estrutura" }));
  const visible = photos.filter((p) => !failed.includes(p.src));
  if (!visible.length) return null;
  return <section id="galeria" className="mx-auto max-w-[1240px] px-5 py-16 md:px-8 md:py-24">
    <Etiqueta>Conhe?a nosso espa?o</Etiqueta>
    <h2 className="mt-5 text-[clamp(2rem,4vw,3.6rem)] leading-tight text-primary">Um olhar sobre a Odonto Amizade</h2>
    <p className="mt-4 max-w-2xl text-muted-foreground">Conhe?a nossa proposta de cuidado odontol?gico e atendimento humanizado em Sumar?.</p>
    {["atendimento", "estrutura"].map((group) => {
      const list = visible.filter((p) => p.group === group);
      return list.length > 0 && <div key={group} className="mt-10">
        <h3 className="mb-5 text-xl font-medium text-primary">{group === "atendimento" ? "Atendimento odontol?gico" : "Estrutura da cl?nica"}</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <button key={p.src} type="button" data-foco onClick={() => setActive(p.src)} aria-label={"Ampliar: " + p.label} className="photo-frame group block w-full"><img src={p.src} alt={p.label} loading="lazy" width={900} height={1125} onError={() => setFailed((old) => old.includes(p.src) ? old : [...old, p.src])} className={`block w-full object-cover transition-transform duration-700 group-hover:scale-[1.025] ${p.group === "atendimento" ? "aspect-[4/5] object-[center_35%]" : "aspect-[4/3] object-center"}`} /></button>)}</div>
      </div>;
    })}
    {active && <div role="dialog" aria-modal="true" aria-label="Foto ampliada" className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-5" onClick={() => setActive(null)} onKeyDown={(e) => { if (e.key === "Escape") setActive(null); }}><button autoFocus type="button" className="absolute right-5 top-5 rounded-full bg-white px-4 py-2 text-sm font-medium text-black" onClick={() => setActive(null)}>Fechar</button><img src={active} alt="Imagem ampliada da cl?nica" className="max-h-[85vh] max-w-full rounded-xl object-contain" /></div>}
  </section>;
}

export function Agendamento() {
  const [procedimento, setProcedimento] = useState("avaliacao");
  const [erro, setErro] = useState("");
  useEffect(() => {
    const handle = (event: Event) => { const id = (event as CustomEvent<string>).detail; if (tratamentos.some((t) => t.id === id)) setProcedimento(id); };
    window.addEventListener("odonto:procedimento", handle);
    return () => window.removeEventListener("odonto:procedimento", handle);
  }, []);
  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setErro("");
    const d = new FormData(e.currentTarget);
    const nome = String(d.get("nome") ?? "").trim();
    const telefone = String(d.get("telefone") ?? "").replace(/\D/g, "");
    if (nome.length < 2 || !/^\d{10,11}$/.test(telefone)) { setErro("Informe seu nome e um WhatsApp v?lido com DDD."); return; }
    const turno = String(d.get("turno") ?? "Sem prefer?ncia");
    const tratamento = tratamentos.find((t) => t.id === procedimento)?.nome ?? "Avalia??o";
    window.location.href = wa(["Ol?! Gostaria de solicitar um agendamento na Odonto Amizade.", "Nome: " + nome, "WhatsApp: " + telefone, "Interesse: " + tratamento, "Per?odo preferido: " + turno].join("\n"));
  };
  const field = "mt-2 w-full min-w-0 rounded-xl border border-border bg-background px-4 py-3 text-foreground";
  return <section id="agendamento" className="px-3 py-10"><div className="mx-auto grid max-w-[1240px] gap-10 rounded-[28px] bg-gelo px-5 py-12 md:grid-cols-[0.85fr_1.15fr] md:px-10 md:py-20">
    <div data-foco>
      <Etiqueta>Agendamento de avalia??o</Etiqueta>
      <h2 className="mt-5 text-[clamp(2rem,4vw,3.5rem)] leading-tight text-primary">D? o primeiro passo para cuidar do seu sorriso.</h2>
      <p className="mt-5 text-lg leading-relaxed text-muted-foreground">Preencha os dados ao lado e envie sua solicita??o diretamente pelo WhatsApp. Nossa equipe orienta voc? e confirma a disponibilidade de hor?rios.</p>
      <p className="mt-6 font-medium text-primary">Segunda a sexta ? 8h ?s 11h e 13h ?s 18h</p>
      <p className="mt-2 text-sm text-muted-foreground">O envio da solicita??o n?o confirma automaticamente a consulta.</p>
      <div className="mt-8 space-y-3 text-sm text-muted-foreground">
        <p><span className="font-medium text-foreground">WhatsApp:</span> <a className="text-primary underline-offset-4 hover:underline" href={wa("Ol?! Gostaria de agendar uma avalia??o na Odonto Amizade.")}>(19) 98177-6328</a></p>
        <p><span className="font-medium text-foreground">Endere?o:</span> Av. da Amizade, 3261 ? salas 2 e 3, Nova Veneza, Sumar?-SP</p>
      </div>
    </div>
    <form onSubmit={enviar} className="rounded-3xl border border-border bg-white p-5 md:p-8">
      <h3 className="text-2xl text-primary">Solicite seu hor?rio</h3>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium sm:col-span-2">Nome completo <span aria-hidden="true">*</span><input name="nome" autoComplete="name" required minLength={2} maxLength={120} placeholder="Seu nome" className={field} /></label>
        <label className="block text-sm font-medium sm:col-span-2">WhatsApp com DDD <span aria-hidden="true">*</span><input name="telefone" type="tel" autoComplete="tel" inputMode="tel" required maxLength={18} placeholder="(19) 99999-9999" className={field} /></label>
        <label className="block text-sm font-medium sm:col-span-2">Procedimento de interesse<select name="procedimento" value={procedimento} onChange={(e) => setProcedimento(e.target.value)} className={field}>{tratamentos.map((t) => <option key={t.id} value={t.id}>{t.nome}</option>)}</select></label>
        <label className="block text-sm font-medium sm:col-span-2">Per?odo preferido<select name="turno" className={field}><option>Sem prefer?ncia</option><option>Manh? (8h ?s 11h)</option><option>Tarde (13h ?s 18h)</option></select></label>
      </div>
      <label className="mt-5 flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"><input type="checkbox" required className="mt-1 size-4 shrink-0 accent-[#1f4fa3]" /> <span>Concordo em compartilhar os dados informados com a cl?nica pelo WhatsApp para solicitar atendimento. N?o inclua informa??es cl?nicas sens?veis nesta etapa.</span></label>
      {erro && <p role="alert" className="mt-4 text-sm text-destructive">{erro}</p>}
      <button type="submit" className="mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-primary px-5 py-4 font-medium text-primary-foreground hover:bg-acento-forte">Continuar pelo WhatsApp <ArrowRight size={20} /></button>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">O formul?rio n?o grava dados no site. A mensagem ser? aberta no WhatsApp para voc? revisar e enviar.</p>
    </form>
  </div></section>;
}
