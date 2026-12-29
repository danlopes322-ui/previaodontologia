import { useEffect, useRef, useState, type FormEvent } from "react";
import { tratamentos } from "./data";
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, X, ShieldCheck, HeartHandshake, ClipboardList } from "lucide-react";
import { Etiqueta } from "./ui";

const wa = (msg: string) => "https://wa.me/5519981776328?text=" + encodeURIComponent(msg);
export const perguntas = [
  ["Como agendar uma avaliação?", "Entre em contato pelo WhatsApp (19) 98177-6328 para consultar horários e combinar seu atendimento."],
  ["Onde fica a Odonto Amizade em Sumaré?", "Na Av. da Amizade, 3261, salas 2 e 3, Parque da Amizade (Nova Veneza), Sumaré - SP, CEP 13175-375."],
  ["Quais são os horários de atendimento da clínica?", "De segunda a sexta-feira, das 8h às 11h e das 13h às 18h. Recomendamos agendar pelo WhatsApp."],
  ["Qual tratamento é indicado para mim?", "A indicação depende da avaliação da saúde bucal, das suas necessidades e dos objetivos do tratamento."],
  ["Qual a diferença entre facetas de resina e lentes de porcelana?", "São materiais e técnicas diferentes para alterações estéticas dos dentes. A escolha depende de fatores como estrutura dental, mordida e indicação clínica."],
  ["O implante é indicado para qualquer pessoa?", "É necessário avaliar a saúde geral e bucal, a disponibilidade óssea e outros fatores individuais antes de indicar o procedimento."],
  ["Quanto tempo dura o tratamento?", "O tempo varia conforme a condição inicial, o procedimento e a resposta individual. A equipe poderá orientar após a avaliação."],
  ["O que levar na primeira avaliação?", "Se tiver, leve exames odontológicos recentes e informe medicamentos em uso, condições de saúde e tratamentos anteriores."],
];

export function Profissional() {
  return <section id="profissional" className="mx-auto grid max-w-[1240px] items-center gap-8 px-5 py-16 md:grid-cols-[0.85fr_1.15fr] md:gap-12 md:px-8 md:py-24 lg:gap-16">
    <div data-foco className="portrait-frame photo-frame mx-auto w-full max-w-[490px] aspect-[4/5]"><img src="/img/luciana-sobre-premium.webp" alt="Dra. Luciana Gomes Gouvêa Tardelli, cirurgiã-dentista em Sumaré" width={900} height={1350} decoding="async" loading="lazy" className="block h-full w-full object-cover object-[center_22%]" /></div>
    <div data-foco className="professional-copy"><Etiqueta>Conheça a profissional</Etiqueta><h2 className="mt-6 text-[clamp(2rem,3.65vw,3.4rem)] font-medium leading-[1.12] tracking-[-0.035em] text-primary">Dra. Luciana Gomes Gouvêa Tardelli</h2><p className="mt-3 text-lg font-medium">Cirurgiã-dentista · CRO SP-CD-81905</p><div aria-hidden="true" className="mt-5 h-[2px] w-14 bg-acento-claro" /><p className="mt-6 text-[17px] leading-relaxed text-muted-foreground">A Dra. Luciana atua em Sumaré, no consultório Odonto Amizade, oferecendo atendimento odontológico com foco no cuidado individual. Sua proposta é compreender as necessidades de cada paciente e orientar as alternativas de tratamento de forma clara e acolhedora.</p><p className="mt-4 leading-relaxed text-muted-foreground">Da avaliação inicial aos cuidados de manutenção, a saúde bucal, a função mastigatória e a estética são consideradas em conjunto. Converse com a equipe para esclarecer dúvidas e conhecer as possibilidades para seu sorriso.</p><a href={wa("Olá! Gostaria de agendar uma avaliação com a Dra. Luciana.")} className="mt-8 inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3 text-primary-foreground transition-colors hover:bg-acento-forte">Agendar avaliação <ArrowRight size={18}/></a></div>
  </section>;
}

export function Jornada() {
 const steps = [{Icon:HeartHandshake,n:"01",title:"Escuta e acolhimento",desc:"Compartilhe suas dúvidas, necessidades e expectativas."},{Icon:ClipboardList,n:"02",title:"Avaliação individual",desc:"Entenda as possibilidades de cuidado e as indicações para seu caso."},{Icon:ShieldCheck,n:"03",title:"Orientação e planejamento",desc:"Converse sobre as etapas, os cuidados e as alternativas de tratamento."}];
 return <section id="jornada" className="px-3 py-12"><div className="rounded-[28px] bg-gelo px-5 py-16 md:px-10 md:py-24"><div className="mx-auto max-w-[1240px]"><Etiqueta>Seu primeiro passo</Etiqueta><h2 data-foco className="mt-5 max-w-3xl text-[clamp(2rem,4vw,3.6rem)] leading-tight text-primary">Uma jornada de cuidado com o seu sorriso</h2><div className="mt-10 grid gap-4 md:grid-cols-3">{steps.map(({Icon,n,title,desc},i)=><article key={n} data-foco style={{["--i" as string]:i}} className="rounded-3xl bg-white p-7"><div className="flex items-center justify-between text-primary"><Icon size={32}/><span className="text-sm">{n}</span></div><h3 className="mt-7 text-xl font-medium text-primary">{title}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{desc}</p></article>)}</div></div></div></section>;
}

export function Duvidas() {
 const [open,setOpen]=useState<number|null>(0);
 return <section id="duvidas" className="mx-auto grid max-w-[1240px] gap-10 px-5 py-16 md:grid-cols-[0.8fr_1.2fr] md:px-8 md:py-24"><div data-foco><Etiqueta>Perguntas frequentes</Etiqueta><h2 className="mt-6 text-[clamp(2rem,4vw,3.6rem)] leading-tight text-primary">Tire suas dúvidas antes de agendar</h2><p className="mt-5 text-muted-foreground">Informações gerais não substituem a avaliação odontológica individual.</p></div><div>{perguntas.map(([q,a],i)=><div key={q} className="border-b border-border"><button type="button" aria-expanded={open===i} aria-controls={"faq-"+i} onClick={()=>setOpen(open===i?null:i)} className="flex w-full items-center justify-between gap-5 py-5 text-left font-medium">{q}<ChevronDown size={20} className={open===i?"shrink-0 rotate-180 transition-transform":"shrink-0 transition-transform"}/></button><div id={"faq-"+i} hidden={open!==i} className="pb-5 leading-relaxed text-muted-foreground">{a}</div></div>)}</div></section>;
}
export function WhatsAppFixo(){return <a href={wa("Olá! Gostaria de agendar uma avaliação na Odonto Amizade.")} aria-label="Agendar pelo WhatsApp" className="whatsapp-premium fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4"><svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.015-1.04 2.479 0 1.463 1.065 2.876 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.244c.002-5.45 4.438-9.884 9.888-9.884a9.82 9.82 0 0 1 6.988 2.9 9.83 9.83 0 0 1 2.893 6.994c-.002 5.45-4.437 9.886-9.885 9.886m8.413-18.297A11.82 11.82 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892a11.86 11.86 0 0 0 1.588 5.946L.057 24l6.305-1.654a11.89 11.89 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.892a11.82 11.82 0 0 0-3.48-8.413"/></svg></a>;}

export function GaleriaClinica() {
  const [failed, setFailed] = useState<string[]>([]);
  const [active, setActive] = useState<string | null>(null);
  const [direction, setDirection] = useState(0);
  const touchStart = useRef<{ x: number; y: number; id: number } | null>(null);
  const isOpen = active !== null;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    if (!isOpen) return;
    const dlg = dialogRef.current;
    if (!dlg) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (!dlg.open) dlg.showModal();
    return () => { if (dlg.open) dlg.close(); document.body.style.overflow = before; openerRef.current?.focus(); };
  }, [isOpen]);
  type GalleryPhoto = { src: string; label: string; group: "atendimento" | "estrutura"; framing: "portrait" | "landscape" | "original" };
  const existing: GalleryPhoto[] = Array.from({length:10},(_,i)=>({
    src: "/img/odonto-premium-"+String(i+1).padStart(2,"0")+".webp",
    label: i<6?"Atendimento odontológico":"Estrutura da clínica",
    group: i<6?"atendimento":"estrutura",
    framing: "original",
  }));
  const clinic: GalleryPhoto[] = [
    {src:"/img/estrutura-clinica-04.webp",label:"Vista ampla da sala de atendimento odontológico",group:"estrutura",framing:"landscape"},
    {src:"/img/estrutura-clinica-03.webp",label:"Cadeira odontológica e bancada do consultório",group:"estrutura",framing:"landscape"},
    {src:"/img/estrutura-clinica-01.webp",label:"Detalhe da cadeira e do refletor odontológico",group:"estrutura",framing:"portrait"},
    {src:"/img/estrutura-clinica-02.webp",label:"Cadeira odontológica, refletor e área de apoio",group:"estrutura",framing:"portrait"},
    {src:"/img/estrutura-clinica-05.webp",label:"Modelo dentário e instrumentos na bancada de apoio",group:"estrutura",framing:"landscape"},
    {src:"/img/estrutura-clinica-06.webp",label:"Vista lateral do refletor e da cadeira odontológica",group:"estrutura",framing:"portrait"},
  ];
  const clinicalCare: GalleryPhoto[] = [
    {src:"/img/atendimento-clinica-01.webp",label:"Detalhe do ambiente durante atendimento",group:"atendimento",framing:"landscape"},
    {src:"/img/atendimento-clinica-02.webp",label:"Dra. Luciana realizando atendimento odontológico",group:"atendimento",framing:"landscape"},
    {src:"/img/atendimento-clinica-03.webp",label:"Atendimento na cadeira odontológica",group:"atendimento",framing:"portrait"},
    {src:"/img/atendimento-clinica-04.webp",label:"Acompanhamento odontológico no consultório",group:"atendimento",framing:"portrait"},
    {src:"/img/atendimento-clinica-05.webp",label:"Cuidado odontológico durante consulta",group:"atendimento",framing:"portrait"},
    {src:"/img/atendimento-clinica-06.webp",label:"Detalhe de atendimento odontológico",group:"atendimento",framing:"landscape"},
    {src:"/img/atendimento-clinica-07.webp",label:"Dra. Luciana durante procedimento odontológico",group:"atendimento",framing:"landscape"},
    {src:"/img/atendimento-clinica-08.webp",label:"Atendimento odontológico com instrumental",group:"atendimento",framing:"landscape"},
    {src:"/img/atendimento-clinica-09.webp",label:"Orientação ao paciente no consultório",group:"atendimento",framing:"landscape"},
    {src:"/img/atendimento-clinica-10.webp",label:"Conversa com paciente durante consulta",group:"atendimento",framing:"landscape"},
  ];
  const visible = (photos: GalleryPhoto[]) => photos.filter(p => !failed.includes(p.src));
  const featuredCare = [clinicalCare[1]!, clinicalCare[8]!, ...clinicalCare.filter((_, i) => i !== 1 && i !== 8)];
  const groups = [
    { id: "estrutura", title: "Estrutura da clínica", photos: visible([...clinic, ...existing.filter(p => p.group === "estrutura")]) },
    { id: "atendimento", title: "Atendimento odontológico", photos: visible([...featuredCare, ...existing.filter(p => p.group === "atendimento")]) },
  ].filter(group => group.photos.length > 0);
  const currentGroup = groups.find(group => group.photos.some(photo => photo.src === active));
  const activeIndex = currentGroup?.photos.findIndex(photo => photo.src === active) ?? -1;
  const activePhoto = currentGroup?.photos[activeIndex];
  useEffect(() => {
    if (!active) return;
    const frame = requestAnimationFrame(() => {
      const thumb = dialogRef.current?.querySelector<HTMLElement>(".album-strip [aria-current]");
      if (thumb) thumb.scrollIntoView({ block: "nearest", inline: "center" });
    });
    return () => cancelAnimationFrame(frame);
  }, [active]);
  const openPhoto = (photo: GalleryPhoto, opener: HTMLButtonElement) => {
    openerRef.current = opener;
    setDirection(0);
    setActive(photo.src);
  };
  const navigate = (direction: number) => {
    if (!currentGroup || activeIndex < 0) return;
    const length = currentGroup.photos.length;
    if (length < 2) return;
    setDirection(Math.sign(direction));
    setActive(currentGroup.photos[(activeIndex + direction + length) % length]!.src);
  };
  const markFailed = (src: string) => {
    if (active === src) {
      const next = currentGroup?.photos.filter(photo => photo.src !== src)[0];
      setActive(next?.src ?? null);
    }
    setFailed(previous => previous.includes(src) ? previous : [...previous, src]);
  };
  if (!groups.length) return null;

  return (
    <section id="galeria" className="mx-auto max-w-[1240px] px-5 py-12 md:px-8 md:py-20">
      <Etiqueta>Conheça nosso espaço</Etiqueta>
      <div className="mt-5 max-w-3xl">
        <h2 className="text-[clamp(2rem,4vw,3.4rem)] leading-tight text-primary">Um olhar sobre a Odonto Amizade</h2>
        <p className="mt-3 text-muted-foreground">Conheça os ambientes da clínica e os registros de atendimento da Dra. Luciana.</p>
      </div>
      <div className="mt-7 grid gap-4 lg:grid-cols-2 lg:gap-6">
        {groups.map(group => {
          const preview = [group.photos[0], group.photos.find(p => p.framing === "portrait"), group.photos[1]]
            .filter((p, i, list): p is GalleryPhoto => !!p && list.indexOf(p) === i);
          return (
            <article key={group.id} data-foco className="min-w-0 rounded-[24px] border border-border bg-gelo/50 p-2 sm:p-3">
              <div className="album-mosaic">
                {preview.map(photo => (
                  <button key={photo.src} type="button" aria-haspopup="dialog" aria-label={"Ampliar " + photo.label} onClick={event => openPhoto(photo, event.currentTarget)} className="group relative block min-h-0 min-w-0 overflow-hidden rounded-xl border border-border bg-background shadow-sm sm:rounded-2xl">
                    <img src={photo.src} alt={photo.label} loading="lazy" decoding="async" fetchPriority="low" width={photo.framing === "portrait" ? 733 : photo.framing === "landscape" ? 1100 : undefined} height={photo.framing === "portrait" ? 1100 : photo.framing === "landscape" ? 734 : undefined} onError={() => markFailed(photo.src)} className="block h-full w-full object-cover object-center motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
                  </button>
                ))}
              </div>
              <div className="album-info flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="text-lg font-medium leading-tight text-primary sm:text-xl">{group.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{group.photos.length} {group.photos.length === 1 ? "foto" : "fotos"}</p>
                </div>
                <button type="button" aria-haspopup="dialog" aria-label={"Ver fotos de " + group.title} onClick={event => openPhoto(group.photos[0]!, event.currentTarget)} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-acento-forte">
                  <span className="hidden sm:inline">Ver fotos</span> <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
      {isOpen && activePhoto && currentGroup && (
        <dialog ref={dialogRef} aria-label={currentGroup.title} className="gallery-dialog fixed inset-0 m-auto max-h-[94svh] w-[96vw] max-w-[960px] overflow-auto rounded-2xl border-0 bg-black/95 p-3 text-white sm:p-5" onCancel={event => { event.preventDefault(); setActive(null); }} onClick={event => { if (event.target === event.currentTarget) setActive(null); }} onKeyDown={event => { if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); navigate(event.key === "ArrowLeft" ? -1 : 1); } }}>
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="min-w-0"><p className="font-medium">{currentGroup.title}</p><p className="text-sm text-white/75" aria-live="polite">Foto {activeIndex + 1} de {currentGroup.photos.length}</p></div>
            <button autoFocus type="button" aria-label="Fechar galeria" className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-black" onClick={() => setActive(null)}><X size={22} aria-hidden="true" /></button>
          </div>
          <div className="odonto-gallery-stage" onPointerDown={event => { if (event.pointerType === "touch") { touchStart.current = { x: event.clientX, y: event.clientY, id: event.pointerId }; } }} onPointerUp={event => { const start = touchStart.current; touchStart.current = null; if (!start || start.id !== event.pointerId) return; const dx = event.clientX - start.x; const dy = event.clientY - start.y; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) navigate(dx < 0 ? 1 : -1); }} onPointerCancel={() => { touchStart.current = null; }}>
            <img key={activePhoto.src} data-direction={direction} src={activePhoto.src} alt={activePhoto.label} decoding="async" draggable={false} onError={() => markFailed(activePhoto.src)} className="odonto-gallery-image mx-auto block h-full w-full rounded-xl object-contain" />
          </div>
          <div className="mt-3 flex items-center justify-between gap-3">
            <button type="button" aria-label="Foto anterior" disabled={currentGroup.photos.length < 2} className="grid size-11 shrink-0 place-items-center rounded-full bg-white/15 transition-colors hover:bg-white/25 disabled:opacity-40" onClick={() => navigate(-1)}><ChevronLeft size={23} aria-hidden="true" /></button>
            <p className="min-w-0 text-center text-sm leading-relaxed text-white/85">{activePhoto.label}</p>
            <button type="button" aria-label="Próxima foto" disabled={currentGroup.photos.length < 2} className="grid size-11 shrink-0 place-items-center rounded-full bg-white/15 transition-colors hover:bg-white/25 disabled:opacity-40" onClick={() => navigate(1)}><ChevronRight size={23} aria-hidden="true" /></button>
          </div>
          <div className="album-strip" role="group" aria-label="Miniaturas do álbum">
            {currentGroup.photos.map((photo, index) => (
              <button type="button" key={photo.src} aria-label={`Foto ${index+1} — ${photo.label}`}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={() => navigate(index - activeIndex)}>
                <img src={photo.src} alt="" loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        </dialog>
      )}
    </section>
  );
}

export function Agendamento() {
 const [procedimento,setProcedimento]=useState("avaliacao");
 const [erro,setErro]=useState("");
 useEffect(()=>{const preset=new URLSearchParams(window.location.search).get("tratamento");if(preset && tratamentos.some(t=>t.id===preset))setProcedimento(preset);const handle=(event:Event)=>{const id=(event as CustomEvent<string>).detail;if(tratamentos.some(t=>t.id===id))setProcedimento(id);};window.addEventListener("odonto:procedimento",handle);return()=>window.removeEventListener("odonto:procedimento",handle);},[]);
 const enviar=(e:FormEvent<HTMLFormElement>)=>{
  e.preventDefault();setErro("");
  const d=new FormData(e.currentTarget);
  const nome=String(d.get("nome")??"").trim(), telefone=String(d.get("telefone")??"").replace(/\D/g,"");
  if(nome.length<2|| !/^\d{10,11}$/.test(telefone)){setErro("Informe seu nome e um telefone válido com DDD.");return;}
  const turno=String(d.get("turno")??"Sem preferência");
  const tratamento=tratamentos.find(t=>t.id===procedimento)?.nome??"Avaliação";
  window.dispatchEvent(new Event("odonto:solicitacao"));
  window.location.href=wa(["Olá! Gostaria de solicitar um agendamento na Odonto Amizade.","Nome: "+nome,"WhatsApp: "+telefone,"Interesse: "+tratamento,"Período preferido: "+turno].join("\n"));
 };
 const field="mt-2 text-base w-full min-w-0 rounded-xl border border-border bg-background px-4 py-3 text-foreground";
 return <section id="agendamento" className="px-3 py-10"><div className="mx-auto grid max-w-[1240px] gap-10 rounded-[28px] bg-gelo px-5 py-12 md:grid-cols-[0.85fr_1.15fr] md:px-10 md:py-20">
 <div data-foco><Etiqueta>Agendamento de avaliação</Etiqueta><h2 className="mt-5 text-[clamp(2rem,4vw,3.5rem)] leading-tight text-primary">Agende sua avaliação em Sumaré</h2><p className="mt-5 text-lg leading-relaxed text-muted-foreground">Escolha o tratamento e o período de sua preferência. A equipe confirma os horários disponíveis pelo WhatsApp.</p><p className="mt-6 font-medium text-primary">Segunda a sexta · 8h às 11h e 13h às 18h</p><p className="mt-2 text-sm text-muted-foreground">O envio da solicitação não confirma automaticamente a consulta.</p></div>
 <form id="solicitar-horario" tabIndex={-1} onSubmit={enviar} className="rounded-3xl border border-border bg-white p-5 md:p-8"><h3 className="text-2xl text-primary">Solicite seu horário</h3><div className="mt-6 grid gap-4 sm:grid-cols-2">
 <label className="block text-sm font-medium sm:col-span-2">Nome completo <span aria-hidden="true">*</span><input name="nome" autoComplete="name" required minLength={2} maxLength={120} placeholder="Seu nome" className={field}/></label>
 <label className="block text-sm font-medium sm:col-span-2">WhatsApp com DDD <span aria-hidden="true">*</span><input name="telefone" type="tel" autoComplete="tel-national" inputMode="tel" required maxLength={18} placeholder="(19) 99999-9999" className={field}/></label>
 <label className="block text-sm font-medium sm:col-span-2">Procedimento de interesse<select name="procedimento" value={procedimento} onChange={e=>setProcedimento(e.target.value)} className={field}>{tratamentos.map(t=><option key={t.id} value={t.id}>{t.nome}</option>)}</select></label>
 <label className="block text-sm font-medium sm:col-span-2">Período preferido<select name="turno" className={field}><option>Sem preferência</option><option>Manhã (8h às 11h)</option><option>Tarde (13h às 18h)</option></select></label>
 </div><label className="mt-5 flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"><input type="checkbox" required className="mt-1 size-4 shrink-0 accent-[#1f4fa3]"/> <span>Concordo em compartilhar os dados informados com a clínica pelo WhatsApp para solicitar atendimento. Não inclua informações clínicas sensíveis nesta etapa.</span></label>
 {erro&&<p role="alert" className="mt-4 text-sm text-destructive">{erro}</p>}
 <button type="submit" className="mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-primary px-5 py-4 font-medium text-primary-foreground hover:bg-acento-forte">Continuar pelo WhatsApp <ArrowRight size={20}/></button><p className="mt-3 text-xs leading-relaxed text-muted-foreground">O formulário não grava dados no site. A mensagem será aberta no WhatsApp para que você revise e envie.</p></form>
 </div></section>;
}

