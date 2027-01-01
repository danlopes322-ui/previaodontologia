import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUp, Camera, ChevronDown, Clock3, MapPin, Mic, PhoneOff, ShieldCheck, User, X } from "lucide-react";
import { CRO, depoimentos, textos, tratamentos } from "./data";
import { Varredura } from "./motion";
import { tiltCard, resetTilt } from "./interacoes";
import { BotaoPilula, Etiqueta } from "./ui";

const i = (n: number) => ({ ["--i" as string]: n });

export function Sobre() {
  return (
    <section id="sobre" className="mx-auto max-w-[1240px] px-5 py-24 md:px-8 md:py-36">
      <div className="grid gap-10 md:grid-cols-[1fr_2.2fr]">
                <div><Etiqueta>Sobre a clínica</Etiqueta><img data-foco src="/img/odonto-amizade-placa.webp" alt="Placa da Clínica Odonto Amizade" onError={(e) => { e.currentTarget.onerror = null; if (!e.currentTarget.src.endsWith("/img/luciana-protese.webp")) e.currentTarget.src = "/img/luciana-protese.webp"; }} className="mt-6 aspect-[3/2] w-full rounded-3xl bg-background object-contain" loading="lazy" /><div className="mt-6 border-l-2 border-acento-claro pl-4"><p className="text-5xl font-medium text-primary">Mais de 14 anos</p><p className="mt-2 text-muted-foreground">Proporcionando autoestima</p></div></div>
        <div>
          <h2 className="text-[clamp(1.75rem,3.6vw,2.9rem)] font-medium leading-tight">Seja bem-vindo(a) à Clínica <span className="text-primary">Odonto Amizade!</span></h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">Um sorriso saudável vai além da estética: está relacionado ao conforto, à mastigação, à autoestima e à qualidade de vida. Na Odonto Amizade, reunimos cuidados preventivos, tratamentos restauradores e soluções estéticas para diferentes necessidades, sempre com avaliação individual.</p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">Há mais de 14 anos no Parque da Amizade, em Nova Veneza, Sumaré, nossa proposta é acolher cada paciente com atenção, esclarecer dúvidas e construir um planejamento que respeite suas necessidades e expectativas.</p>
          <div className="mt-8 flex flex-wrap items-center gap-5"><a href="https://wa.me/5519981776328" className="inline-flex items-center gap-4 rounded-full bg-primary py-2 pl-5 pr-2 font-medium text-primary-foreground transition-colors hover:bg-acento-forte">Agende sua avaliação<span className="grid size-9 place-items-center rounded-full bg-white text-primary"><ArrowRight className="size-4" /></span></a><a className="inline-flex min-h-11 items-center gap-2 font-medium text-primary underline underline-offset-4" href="https://www.google.com/maps/search/?api=1&amp;query=Odonto+Amizade+Dra+Luciana+Tardelli+Av.+da+Amizade+3261+Sumar%C3%A9+SP" target="_blank" rel="noopener noreferrer">Ver avaliações no Google Maps <ArrowRight size={16} aria-hidden="true" /></a></div>
        </div>
      </div>
      <div id="avaliacoes" className="mt-10 rounded-3xl border border-border bg-background p-6 md:p-9" style={{scrollMarginTop:120}}>
        <div className="flex flex-wrap items-center justify-between gap-5"><div><Etiqueta>Avaliações públicas</Etiqueta><div className="mt-4 flex flex-wrap items-center gap-3" aria-label="Nota 5 de 5, 47 avaliações no Google"><span className="text-4xl font-medium text-primary">5,0</span><span className="text-xl tracking-wide text-[#946900]" aria-hidden="true">★★★★★</span><span className="text-sm font-medium text-muted-foreground">47 avaliações no Google</span></div><p className="mt-1 text-xs text-muted-foreground">Dados consultados em 28/12/2026.</p><h2 className="mt-3 text-3xl leading-tight">Experiências de quem conhece a clínica</h2><p className="mt-3 max-w-xl text-muted-foreground">Confira as opiniões publicadas pelos pacientes diretamente no perfil da clínica no Google Maps.</p></div><a href="https://www.google.com/maps/search/?api=1&amp;query=Odonto+Amizade+Dra+Luciana+Tardelli+Av.+da+Amizade+3261+Sumar%C3%A9+SP" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-3 rounded-full bg-primary px-5 py-3 font-medium text-primary-foreground">Ver avaliações no Google <ArrowRight size={18} aria-hidden="true" /></a></div>
        <div className="mt-7 grid grid-flow-col auto-cols-[88%] gap-4 overflow-x-auto snap-x snap-mandatory pb-4 sm:grid-flow-row sm:auto-cols-auto sm:grid-cols-2 lg:grid-cols-4" aria-label="Depoimentos selecionados do Google" tabIndex={0}>
          {[["Davi Faustino","Excelente, atendimento de qualidade, local limpo e arrumado, Profissional de excelente nível."],["Priscila Silva","Super recomendo. O atendimento é maravilhoso,um lugar aconchegante. Uma excelente profissional."],["Shirley Diaz","Otma experiência, profissional incrível de alta qualidade e responsabilidade..super indico ."],["Geovana Matos","Atendimento diferenciado, profissional experiente e a muito atenciosa. Ambiente organizado e pontualidade no atendimento.."]].map(([nome, relato]) => <article key={nome} className="premium-card flex min-w-0 snap-start flex-col rounded-2xl bg-gelo p-5"><span className="text-lg tracking-wide text-[#946900]" aria-label="5 de 5 estrelas">★★★★★</span><blockquote className="mt-3 flex-1 text-sm leading-relaxed text-foreground">“{relato}”</blockquote><div className="mt-5 flex items-center gap-3 border-t border-border pt-4"><span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">{nome.charAt(0)}</span><div className="min-w-0"><p className="break-words text-sm font-medium">{nome}</p><p className="text-xs text-muted-foreground">Avaliação no Google</p></div></div></article>)}
        </div><p className="mt-2 text-xs text-muted-foreground">Seleção de avaliações públicas reproduzidas com autorização. Experiências individuais não garantem resultados semelhantes.</p>
      </div>
    </section>
  );
}

const detalhes: Record<string,string> = {"facetas":"Aplicadas diretamente sobre a superfície dental, as facetas de resina permitem corrigir determinadas alterações de formato, cor e pequenas irregularidades. O planejamento considera a preservação dos dentes, a mordida e a manutenção ao longo do tempo.","lentes":"Lâminas finas de cerâmica planejadas para modificar aspectos estéticos do sorriso, como formato e proporções. A indicação exige avaliação da estrutura dental, da saúde gengival e da oclusão.","implantes":"Os implantes podem substituir raízes de dentes ausentes e servir de suporte para próteses. O planejamento considera a condição óssea, a saúde geral e bucal e as etapas de cicatrização.","gengivoplastia":"Remodelação do contorno gengival para casos em que a proporção entre dentes e gengiva pode ser aprimorada. A indicação depende da avaliação periodontal e das características anatômicas.","ortodontia":"A ortodontia busca melhorar o alinhamento dos dentes e a relação entre as arcadas. A escolha do aparelho e o tempo de tratamento dependem do diagnóstico e do acompanhamento individual.","endodontia":"O tratamento endodôntico (canal) é indicado quando a parte interna do dente está comprometida por cárie profunda, trauma ou inflamação. O objetivo é remover a infecção, aliviar o desconforto e preservar o dente natural sempre que possível.","clareamento":"Tratamento que busca reduzir determinadas alterações de cor dos dentes naturais. A técnica é escolhida após avaliação da sensibilidade, das restaurações existentes e da saúde bucal.","proteses":"Próteses podem contribuir para recuperar a mastigação, a fala e a estética quando há perda ou comprometimento de dentes. O tipo de reabilitação é definido conforme as condições de cada paciente.","botox":"A toxina botulínica pode ser indicada para fins terapêuticos, como bruxismo e dor muscular, e também para fins estéticos. A aplicação é planejada após avaliação individual, considerando necessidades e expectativas.","harmonizacao":"A harmonização facial reúne procedimentos que buscam equilíbrio e harmonia dos traços do rosto, respeitando a naturalidade. O plano é definido após avaliação das características faciais e dos objetivos de cada paciente.","siso":"A remoção dos terceiros molares pode ser indicada em situações específicas, como falta de espaço, inflamações recorrentes ou alterações identificadas em exames. Nem todo siso precisa ser extraído.","geral":"Avaliações periódicas, orientações de higiene, prevenção e cuidados clínicos ajudam a identificar alterações precocemente e a manter a saúde dos dentes e gengivas."};

const iconesProcedimentos: Record<string, string> = {
  facetas: "/img/procedimentos/01-facetas-de-resina.svg",
  lentes: "/img/procedimentos/02-lentes-de-contato-dental.svg",
  implantes: "/img/procedimentos/03-implantes-dentarios.svg",
  gengivoplastia: "/img/procedimentos/04-gengivoplastia.svg",
  ortodontia: "/img/procedimentos/05-ortodontia.svg",
  endodontia: "/img/procedimentos/06-endodontia-canal.svg",
  clareamento: "/img/procedimentos/07-clareamento-dental.svg",
  proteses: "/img/procedimentos/08-proteses-dentarias.svg",
  botox: "/img/procedimentos/09-botox.svg",
  harmonizacao: "/img/procedimentos/10-harmonizacao-facial.svg",
  siso: "/img/procedimentos/11-extracao-dente-do-siso.svg",
  geral: "/img/procedimentos/12-odontologia-geral.svg",
};

function IconeProcedimento({ id }: { id: string }) {
  const icon = iconesProcedimentos[id];
  return (
    <span className="grid size-16 shrink-0 place-items-center rounded-2xl border border-border bg-gelo text-primary" aria-hidden="true">
      {icon ? <img src={icon} alt="" width={48} height={48} loading="lazy" decoding="async" className="size-12 object-contain" /> : <ShieldCheck className="size-8" strokeWidth={1.65} />}
    </span>
  );
}

const guias: Record<string, string> = {implantes: "/implantes-dentarios", ortodontia: "/ortodontia", clareamento: "/clareamento-dental"};

export function Procedimentos() {
  const [filtro, setFiltro] = useState("Todos");
  const grupos: Record<string, string[]> = {
    "Estética do sorriso": ["facetas", "lentes", "gengivoplastia", "clareamento"],
    "Reabilitação": ["implantes", "proteses", "ortodontia"],
    "Saúde e alívio": ["endodontia", "siso", "geral"],
    "Facial": ["botox", "harmonizacao"],
  };
  const procedimentos = tratamentos.filter(t => t.id !== "avaliacao");
  const visiveis = procedimentos.filter(t => filtro === "Todos" || grupos[filtro]?.includes(t.id));

  // Restore filtered cards when a visitor follows a direct treatment anchor.
  useEffect(() => {
    let frame = 0;
    const revelar = (hash: string) => {
      if (!hash.startsWith("#procedimento-") || document.getElementById(hash.slice(1))) return;
      setFiltro("Todos");
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start" }));
      });
    };
    const onHash = () => revelar(window.location.hash);
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a[href^='#procedimento-']") : null;
      if (link) revelar(link.getAttribute("href") || "");
    };
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="motivos" className="px-3 pb-16" aria-labelledby="procedimentos-titulo">
      <div className="procedimentos-panel rounded-[28px] bg-gelo px-5 py-20 md:px-8">
        <div className="mx-auto max-w-[1240px]">
          <div className="procedimentos-intro">
            <div data-foco className="procedimentos-copy min-w-0">
              <Etiqueta>Nossos procedimentos</Etiqueta>
              <h2 id="procedimentos-titulo" className="mt-5 text-[clamp(2rem,4.5vw,3.8rem)] leading-tight">Cuidado completo para <span className="text-primary">o seu sorriso</span></h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">Da prevenção à reabilitação oral, conheça as possibilidades de tratamento. Cada indicação é definida após avaliação odontológica, considerando saúde, função e estética.</p>
            </div>
            <figure data-foco className="procedimentos-portrait">
              <img src="/img/luciana-procedimentos-premium.webp" alt="Dra. Luciana Tardelli sorrindo, com touca odontológica e um espelho clínico em primeiro plano" width={1365} height={2048} className="procedimentos-photo" loading="lazy" decoding="async" />
              <figcaption className="procedimentos-caption">
                <span className="font-medium text-foreground">Dra. Luciana Tardelli</span>
                <span className="text-sm text-muted-foreground">Cuidado em cada detalhe.</span>
              </figcaption>
            </figure>
          </div>
          <div className="procedimentos-filtros">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-medium text-foreground">Encontre o tratamento por objetivo</p>
              <p role="status" className="text-sm text-muted-foreground">{visiveis.length} de {procedimentos.length} procedimentos</p>
            </div>
            <div role="group" aria-label="Filtrar procedimentos" className="procedimentos-filter-list">
              {["Todos", ...Object.keys(grupos)].map(g => (
                <button key={g} type="button" aria-pressed={filtro === g} aria-controls="procedimentos-lista" onClick={() => setFiltro(g)} className="procedimentos-filter">{g}</button>
              ))}
            </div>
          </div>
          <div id="procedimentos-lista" className="treatment-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visiveis.map(t => (
              <article key={t.id} id={"procedimento-"+t.id} data-foco onPointerMove={tiltCard} onPointerLeave={resetTilt} onPointerCancel={resetTilt} className="premium-card odonto-tilt flex min-w-0 flex-col rounded-3xl bg-background p-7">
                <div className="flex items-center gap-3">
                  <IconeProcedimento id={t.id} />
                  <h3 className="min-w-0 text-xl font-medium leading-tight">{t.nome}</h3>
                </div>
                <p className="mt-3 flex-1 text-muted-foreground">{t.frase}</p>
                <details className="treatment-details">
                  <summary aria-label={"Saiba mais sobre " + t.nome}>Saiba mais <ChevronDown size={16} aria-hidden="true" /></summary>
                  <p className="pb-3 leading-relaxed text-muted-foreground">{detalhes[t.id]}</p>
                  {guias[t.id] && <a className="mb-4 inline-block text-primary underline underline-offset-4" href={guias[t.id]}>Guia de {t.nome.toLowerCase()} em Sumaré</a>}
                </details>
                <a className="mt-6 font-medium text-primary" href={"https://wa.me/5519981776328?text="+encodeURIComponent("Olá! Gostaria de saber mais sobre "+t.nome+" e agendar uma avaliação na Odonto Amizade.")} aria-label={"Consultar sobre "+t.nome}>Consultar pelo WhatsApp <ArrowRight size={17} aria-hidden="true" /></a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Barras() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [n, setN] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.5 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!on) return;
    let v = 0;
    const t = setInterval(() => { v += 1; setN(v); if (v >= 60) clearInterval(t); }, 24);
    return () => clearInterval(t);
  }, [on]);
  return (
    <div ref={ref}>
      <div className="flex items-baseline justify-between"><span className="text-sm text-muted-foreground">Agenda desta semana</span><span className="text-2xl font-medium tabular-nums">{n}% preenchida</span></div>
      <div className="mt-3 flex h-16 items-end gap-1">
        {Array.from({ length: 24 }).map((_, k) => (
          <span key={k} className={`flex-1 origin-bottom rounded-full ${k < 14 ? "bg-primary" : "bg-border"}`}
            style={{ height: `${50 + ((k * 37) % 50)}%`, transform: on ? "scaleY(1)" : "scaleY(0)", transition: `transform .7s var(--macio) ${k * 40}ms` }} />
        ))}
      </div>
    </div>
  );
}

export function Consulta() {
  return (
    <section id="consulta" className="mx-auto grid max-w-[1240px] gap-10 px-5 pb-24 md:grid-cols-2 md:px-8 md:pb-36">
      <div className="flex flex-col">
        <div><Etiqueta>Primeira consulta</Etiqueta></div>
        <h2 data-foco style={i(1)} className="mt-6 text-[clamp(2.2rem,4.5vw,3.8rem)] leading-[1.02]">Primeiro eu escuto,<br />depois eu trato</h2>
        <p data-foco style={i(2)} className="mt-6 max-w-md text-[17px] leading-relaxed text-muted-foreground">
          A primeira consulta dura 50 minutos. Você conta o que incomoda, eu examino com calma e, no fim, entrego o plano por escrito, com cada etapa e cada retorno.
        </p>
        <div data-foco style={i(3)} className="mt-auto grid gap-5 pt-10 sm:grid-cols-[1.1fr_1fr]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-hero">
            <img src="/img/retrato.jpg" alt="Dra. Lia numa chamada de vídeo" className="h-full w-full object-cover" />
            <div className="absolute right-3 top-3 grid h-20 w-16 place-items-center rounded-xl bg-hero text-primary-foreground/80">
              <div className="flex flex-col items-center gap-1 text-[10px]"><User className="size-5" />Você</div>
            </div>
            <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2" aria-hidden>
              <span className="vidro grid size-10 place-items-center rounded-full text-primary-foreground"><Mic className="size-4" /></span>
              <span className="vidro grid size-10 place-items-center rounded-full text-primary-foreground"><Camera className="size-4" /></span>
              <span className="grid size-10 place-items-center rounded-full bg-destructive text-destructive-foreground"><PhoneOff className="size-4" /></span>
            </div>
          </div>
          <div className="flex flex-col justify-end gap-4">
            <div>
              <p className="text-lg font-medium">Dra. Lia Prudente</p>
              <p className="text-sm text-muted-foreground">Cirurgiã-dentista · Clínica geral</p>
              <p className="text-sm text-muted-foreground">{CRO}</p>
            </div>
            <p className="text-[15px] leading-relaxed">Prefere conversar antes de vir? Marque 15 minutos comigo por vídeo para saber como é a consulta e o que trazer.</p>
            <div><BotaoPilula href="https://wa.me/5519981776328" variante="acento">Agendar conversa</BotaoPilula></div>
          </div>
        </div>
      </div>
      <div data-foco style={i(2)} className="relative min-h-[560px] overflow-hidden rounded-3xl">
        <img src="/img/consultorio.jpg" alt="O consultório" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-x-5 bottom-5">
          <div className="absolute inset-x-4 -top-3 h-10 rounded-2xl bg-background/70" />
          <div className="relative space-y-4 rounded-2xl bg-background p-5 shadow-xl">
            <div className="flex justify-between border-b border-border pb-3 text-sm"><span className="text-muted-foreground">Revisões recomendadas por ano</span><span className="font-medium">2 visitas</span></div>
            <div className="flex justify-between border-b border-border pb-3 text-sm"><span className="text-muted-foreground">Duração da primeira consulta</span><span className="font-medium">50 min</span></div>
            <Barras />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Motivos() {
  const fila = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ ini: true, fim: false });
  const upd = () => { const f = fila.current; if (f) setPos({ ini: f.scrollLeft < 8, fim: f.scrollLeft + f.clientWidth >= f.scrollWidth - 8 }); };
  const mover = (d: number) => fila.current?.scrollBy({ left: d * 360, behavior: "smooth" });
  useEffect(() => {
    const f = fila.current; if (!f) return;
    let x = 0, s = 0, arr = false;
    const down = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; arr = true; x = e.clientX; s = f.scrollLeft; f.style.cursor = "grabbing"; };
    const move = (e: PointerEvent) => { if (arr) f.scrollLeft = s - (e.clientX - x); };
    const up = () => { arr = false; f.style.cursor = ""; };
    f.addEventListener("pointerdown", down); window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
    return () => { f.removeEventListener("pointerdown", down); window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
  }, []);
  const card = "shrink-0 snap-start overflow-hidden rounded-3xl";
  return (
    <section id="motivos" className="px-3">
      <div className="rounded-[28px] bg-gelo py-20 md:py-28">
        <div className="mx-auto flex max-w-[1240px] items-end justify-between px-5 md:px-8">
          <h2 data-foco className="text-[clamp(2.2rem,4.5vw,3.8rem)] leading-[1.02]">Por que tratar<br />comigo?</h2>
          <div className="hidden gap-2 md:flex">
            <button type="button" aria-label="Voltar" disabled={pos.ini} onClick={() => mover(-1)} className="grid size-12 place-items-center rounded-full border border-border bg-background transition-opacity disabled:opacity-30"><ArrowLeft className="size-5" /></button>
            <button type="button" aria-label="Avançar" disabled={pos.fim} onClick={() => mover(1)} className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground transition-opacity disabled:opacity-30"><ArrowRight className="size-5" /></button>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-[1240px] md:px-8">
          <div ref={fila} onScroll={upd} tabIndex={0} onKeyDown={(e) => { if (e.key === "ArrowRight") mover(1); if (e.key === "ArrowLeft") mover(-1); }}
            className="no-scrollbar flex select-none items-end gap-4 overflow-x-auto px-5 outline-none md:px-0">
            <article data-foco className={`${card} relative h-[420px] w-[300px]`}>
              <img src="/img/hero-lentes.jpg" alt="" draggable={false} className="h-full w-full object-cover object-right" />
              <h3 className="absolute inset-x-5 bottom-5 text-2xl leading-tight text-primary-foreground">Molde digital, sem massa na boca</h3>
            </article>
            <article data-foco style={i(1)} className={`${card} flex h-[420px] w-[300px] flex-col justify-between bg-primary p-6 text-primary-foreground`}>
              <div className="flex items-center gap-3"><img src="/img/retrato.jpg" alt="" className="size-11 rounded-full object-cover" /><span className="rounded-full bg-primary-foreground/15 px-3 py-1 text-xs">Plano por escrito</span></div>
              <div>
                <h3 className="text-3xl leading-tight">Do exame ao último retorno</h3>
                <p className="mt-3 text-sm text-primary-foreground/80">Cada etapa, data e retorno ficam no papel, com você, desde o primeiro dia.</p>
              </div>
            </article>
            <article data-foco style={i(2)} className={`${card} h-[520px] w-[360px]`}>
              <img src="/img/hero-avaliacao.jpg" alt="Dra. Lia mostrando o plano" draggable={false} className="h-full w-full object-cover object-[75%_center]" />
            </article>
            <article data-foco style={i(3)} className={`${card} flex h-[420px] w-[300px] flex-col justify-between bg-background p-6`}>
              <div><p className="text-6xl font-medium tracking-tight">3</p><p className="mt-2 text-muted-foreground">etapas na primeira consulta: escuta, exame e plano</p></div>
              <div className="flex h-40 items-end gap-3">
                {["Escuta", "Exame", "Plano"].map((e, k) => (
                  <div key={e} className="flex flex-1 flex-col items-center gap-2">
                    <div className="w-full rounded-2xl bg-secondary" style={{ height: `${50 + k * 40}px` }} />
                    <span className="text-xs text-muted-foreground">{e}</span>
                  </div>
                ))}
              </div>
            </article>
            <article data-foco style={i(4)} className={`${card} relative h-[420px] w-[300px]`}>
              <img src="/img/consultorio.jpg" alt="" draggable={false} className="h-full w-full object-cover" />
              <h3 className="absolute inset-x-5 bottom-5 rounded-2xl bg-background/90 p-4 text-xl leading-tight">Uma pessoa por horário</h3>
            </article>
            <div className="w-1 shrink-0" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Depoimentos() {
  const [k, setK] = useState(0);
  const d = depoimentos[k]!;
  const ir = (n: number) => setK((n + depoimentos.length) % depoimentos.length);
  return (
    <section id="depoimentos" className="mx-auto max-w-[1240px] px-5 py-24 md:px-8 md:py-36">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_2fr_1fr]">
        <div key={`f${k}`} data-foco className="aspect-square max-w-[220px] rounded-3xl bg-gelo p-6 flex flex-col justify-between">
          <div className="flex justify-between text-sm text-muted-foreground"><span>Tratamento</span><span>{d.ano}</span></div>
          <p className="text-2xl font-medium tracking-tight">{d.trat}</p>
        </div>
        <div className="relative">
          <span className="absolute -left-2 -top-6 text-8xl leading-none text-primary md:-left-10" aria-hidden>“</span>
          <Varredura key={k} texto={d.fala} className="text-[clamp(1.5rem,2.6vw,2.2rem)] font-medium leading-[1.2] tracking-[-0.03em]" />
          <p className="mt-6 text-sm text-muted-foreground">Paciente desde {d.ano} · Depoimento autorizado</p>
        </div>
        <div className="relative">
          <img key={`i${k}`} data-foco src={d.img} alt="" className="aspect-[3/4] w-full rounded-3xl object-cover" />
          <div className="absolute bottom-4 right-4 flex gap-2">
            <button type="button" aria-label="Depoimento anterior" onClick={() => ir(k - 1)} className="grid size-11 place-items-center rounded-full bg-background"><ArrowLeft className="size-4" /></button>
            <button type="button" aria-label="Próximo depoimento" onClick={() => ir(k + 1)} className="grid size-11 place-items-center rounded-full bg-primary text-primary-foreground"><ArrowRight className="size-4" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Conteudo() {
  const dlg = useRef<HTMLDialogElement>(null);
  const [aberto, setAberto] = useState<number | null>(null);
  const abrir = (n: number) => { setAberto(n); dlg.current?.showModal(); document.documentElement.style.overflow = "hidden"; };
  const fechar = () => { dlg.current?.close(); };
  const t = aberto !== null ? textos[aberto] : null;
  return (
    <section id="conteudo" className="mx-auto max-w-[1240px] px-5 pb-24 md:px-8 md:pb-36">
      <div className="grid gap-6 md:grid-cols-[1fr_2.2fr]">
        <div><Etiqueta>Conteúdo</Etiqueta></div>
        <h2 data-foco className="text-[clamp(2.2rem,4.5vw,3.8rem)] leading-[1.02]">As dúvidas que mais<br />ouço na cadeira</h2>
      </div>
      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {textos.map((x, n) => (
          <button key={x.titulo} type="button" data-foco style={i(n)} onClick={() => abrir(n)} className="group flex flex-col rounded-3xl bg-gelo p-3 text-left transition-colors hover:bg-secondary">
            <div className="relative overflow-hidden rounded-2xl">
              <img src={x.img} alt="" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute left-3 top-3 rounded-full bg-background px-3 py-1 text-xs">{x.tema}</span>
            </div>
            <div className="flex flex-1 flex-col p-3">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <img src="/img/retrato.jpg" alt="" className="size-6 rounded-full object-cover" /> Dra. Lia Prudente · {x.data} · {x.min} min
              </div>
              <h3 className="mt-4 text-xl leading-snug">{x.titulo}</h3>
              <span className="mt-6 inline-flex items-center gap-2 text-sm text-primary">Ler o texto <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
            </div>
          </button>
        ))}
      </div>
      <div className="mt-12 flex justify-center"><BotaoPilula href="#contato" variante="acento">Agendar avaliação</BotaoPilula></div>
      <dialog ref={dlg} onClose={() => { document.documentElement.style.overflow = ""; setAberto(null); }}
        onClick={(e) => { if (e.target === dlg.current) fechar(); }}
        className="m-auto max-h-[88vh] w-[min(720px,92vw)] rounded-3xl bg-background p-0 text-foreground">
        {t && (
          <article className="p-8 md:p-12">
            <div className="flex items-start justify-between gap-6">
              <span className="rounded-full bg-gelo px-3 py-1 text-xs">{t.tema}</span>
              <button type="button" aria-label="Fechar" onClick={fechar} className="grid size-10 place-items-center rounded-full bg-gelo hover:bg-secondary"><X className="size-4" /></button>
            </div>
            <h3 className="mt-6 text-4xl leading-tight">{t.titulo}</h3>
            <p className="mt-3 text-sm text-muted-foreground">Dra. Lia Prudente · {t.data} · {t.min} min de leitura</p>
            <img src={t.img} alt="" className="mt-8 aspect-[16/9] w-full rounded-2xl object-cover" />
            {t.corpo.map((p) => <p key={p} className="mt-6 text-[17px] leading-relaxed">{p}</p>)}
            <div className="mt-10"><BotaoPilula variante="acento" onClick={() => { fechar(); location.hash = "contato"; }}>Falar comigo</BotaoPilula></div>
          </article>
        )}
      </dialog>
    </section>
  );
}

export function Contato() {
  const col = "inline-block leading-relaxed transition-colors hover:underline underline-offset-4";
  return (
    <section id="contato" className="px-3 pb-3">
      <div className="rounded-[28px] bg-gelo px-5 pt-20 md:px-12 md:pt-28">
        <h2 className="mx-auto mb-6 max-w-[1180px] text-3xl text-primary">Onde fica a Odonto Amizade</h2>
        <div data-foco className="mx-auto grid max-w-[1180px] gap-6 rounded-3xl bg-background p-6 md:grid-cols-2 md:p-8"><div><h3 className="text-2xl font-medium text-primary">Venha nos visitar</h3><p className="mt-3 leading-relaxed text-muted-foreground">Av. da Amizade, 3261 — salas 2 e 3<br/>Parque da Amizade (Nova Veneza), Sumaré — SP<br/>CEP 13175-375</p><a href="https://www.google.com/maps/search/?api=1&query=Odonto%20Amizade%20Av.%20da%20Amizade%203261%20Sumar%C3%A9%20SP" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-primary-foreground transition-colors hover:bg-acento-forte">Como chegar <ArrowRight size={18}/></a></div><div><h3 className="text-2xl font-medium text-primary">Horários de atendimento</h3><p className="mt-3 leading-relaxed text-muted-foreground">Segunda a sexta-feira<br/>8h às 11h e das 13h às 18h<br/>Agendamento recomendado</p><div className="mt-5 flex flex-wrap gap-x-5 gap-y-2"><a href="https://wa.me/5519981776328" className="font-medium text-primary">Agendar pelo WhatsApp</a><a href="tel:+5519981776328" className="font-medium text-primary">Ligar: (19) 98177-6328</a></div></div></div>
        <footer className="luxo-footer mx-auto mt-12 max-w-[1180px]" aria-label="Informações da clínica">
          <div className="flex flex-col gap-5 border-b border-white/15 pb-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <a href="#inicio" className="inline-block text-2xl font-medium tracking-tight sm:text-3xl">Odonto Amizade</a>
              <p className="mt-2 text-sm text-muted-foreground">Dra. Luciana Tardelli · Sumaré, SP</p>
            </div>
            <a href="https://wa.me/5519981776328" className="inline-flex w-fit max-w-full items-center gap-3 rounded-2xl border border-white/25 bg-white/10 px-4 py-3 transition-colors hover:bg-white/15">
              <svg viewBox="0 0 24 24" width="24" height="24" className="size-6 shrink-0" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.015-1.04 2.479 0 1.463 1.065 2.876 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.244c.002-5.45 4.438-9.884 9.888-9.884a9.82 9.82 0 0 1 6.988 2.9 9.83 9.83 0 0 1 2.893 6.994c-.002 5.45-4.437 9.886-9.885 9.886m8.413-18.297A11.82 11.82 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892a11.86 11.86 0 0 0 1.588 5.946L.057 24l6.305-1.654a11.89 11.89 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.892a11.82 11.82 0 0 0-3.48-8.413"/></svg>
              <span className="min-w-0"><span className="block text-xs text-muted-foreground">Agende pelo WhatsApp</span><span className="block text-lg font-medium tracking-tight sm:text-xl">(19) 98177-6328</span></span>
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-x-8 gap-y-8 py-8 sm:grid-cols-2 lg:grid-cols-[0.85fr_1.65fr_1.1fr]">
            <nav aria-label="Navegação do rodapé" className="min-w-0">
              <h3 className="text-base font-medium tracking-normal">Conheça a clínica</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {[["Sobre a clínica", "#sobre"], ["Dra. Luciana", "#profissional"], ["Procedimentos", "#motivos"], ["Galeria", "#galeria"], ["Perguntas frequentes", "#duvidas"], ["Agendamento", "#agendamento"], ["Contato", "#contato"]].map(([l, h]) => <li key={h}><a className={col} href={h}>{l}</a></li>)}
              </ul>
            </nav>

            <div className="min-w-0 sm:order-3 sm:col-span-2 lg:order-none lg:col-span-1">
              <h3 className="text-base font-medium tracking-normal">Tratamentos</h3>
              <ul className="mt-4 grid gap-x-5 gap-y-2 text-sm text-muted-foreground sm:grid-cols-2">
                {tratamentos.map((t) => <li key={t.id} className="min-w-0"><a className={col} href={t.id === "avaliacao" ? "#agendamento" : "#procedimento-" + t.id}>{t.nome}</a></li>)}
              </ul>
            </div>

            <div className="min-w-0">
              <h3 className="text-base font-medium tracking-normal">Atendimento</h3>
              <div className="mt-4 flex items-start gap-3 text-sm text-muted-foreground">
                <Clock3 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                <div><p className="font-medium text-white">Segunda a sexta-feira</p><p className="mt-1 leading-relaxed">8h às 11h e 13h às 18h</p><p className="mt-1 leading-relaxed">Agendamento recomendado</p></div>
              </div>
              <div className="mt-5 flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                <div className="min-w-0 leading-relaxed"><p className="font-medium text-white">Av. da Amizade, 3261 — salas 2 e 3</p><p className="mt-1">Parque da Amizade (Nova Veneza), Sumaré — SP</p><p>CEP 13175-375</p><a href="https://www.google.com/maps/search/?api=1&query=Odonto%20Amizade%20Av.%20da%20Amizade%203261%20Sumar%C3%A9%20SP" target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 font-medium text-white underline underline-offset-4">Como chegar <ArrowRight className="size-3.5" aria-hidden="true" /></a></div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-white/15 pt-5 text-xs leading-relaxed text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1"><p>© 2026 Consultório Odonto Amizade LTDA · Dra. Luciana Gomes Gouvêa Tardelli · CRO SP-CD-81905</p><p>Desenvolvido por <a href="https://www.instagram.com/andradeweb.design/" target="_blank" rel="noopener noreferrer" className="font-medium text-white transition-colors hover:underline underline-offset-4">Andrade Web Design · @andradeweb.design</a></p></div>
            <a href="#inicio" className="inline-flex shrink-0 items-center gap-2 font-medium text-white">Voltar ao topo <ArrowUp className="size-4" aria-hidden="true" /></a>
          </div>
        </footer>
      </div>
    </section>
  );
}

export function BarraFixa() {
  const [sec, setSec] = useState("");
  const [menuAberto, setMenuAberto] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const on = () => {
      const ids = ["sobre", "profissional", "motivos", "jornada", "galeria", "duvidas", "agendamento", "contato"];
      let a = "";
      ids.forEach((id) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) a = id; });
      setSec(a);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);
  const activeSection = sec === "jornada" ? "motivos" : sec;
  const [hovered, setHovered] = useState("");
  const [focused, setFocused] = useState("");
  const highlighted = hovered || focused || activeSection;
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const update = () => {
      const link = nav.querySelector<HTMLElement>('[data-nav-highlight="true"]');
      if (link && link.offsetWidth > 0) {
        nav.style.setProperty("--odonto-nav-x", link.offsetLeft + "px");
        nav.style.setProperty("--odonto-nav-y", link.offsetTop + "px");
        nav.style.setProperty("--odonto-nav-w", link.offsetWidth + "px");
        nav.style.setProperty("--odonto-nav-h", link.offsetHeight + "px");
        nav.style.setProperty("--odonto-nav-opacity", "1");
      } else {
        nav.style.setProperty("--odonto-nav-opacity", "0");
      }
    };
    update();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    observer?.observe(nav);
    window.addEventListener("resize", update);
    return () => { observer?.disconnect(); window.removeEventListener("resize", update); };
  }, [highlighted]);
  const links = [["Sobre", "sobre"], ["Dra. Luciana", "profissional"], ["Procedimentos", "motivos"], ["Galeria", "galeria"], ["Dúvidas", "duvidas"]];
  return (
    <nav ref={navRef} aria-label="Navegação da clínica" className="odonto-glass-nav fixed left-1/2 top-4 z-50 flex -translate-x-1/2 max-w-[calc(100vw-24px)] w-max items-center gap-1 rounded-full p-1.5 pl-4">
      <span aria-hidden="true" className="odonto-nav-highlight" />
      <a href="#inicio" onClick={()=>setMenuAberto(false)} className="mr-1 flex h-14 w-[92px] shrink-0 sm:w-[116px] items-center justify-center overflow-hidden md:w-[132px]"><img src="/img/logo-odonto-amizade.png" alt="Odonto Amizade" className="h-auto w-full max-w-none shrink-0" /></a>
      {links.map(([l, id]) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={activeSection === id ? "location" : undefined}
          data-nav-highlight={highlighted === id}
          onPointerEnter={(event) => { if (event.pointerType !== "touch") setHovered(id); }}
          onPointerLeave={() => setHovered("")}
          onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) setFocused(id); }}
          onBlur={() => setFocused("")}
          className="relative z-10 hidden shrink-0 whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium text-foreground transition-colors lg:block"
        >
          {l}
        </a>
      ))}
      <button type="button" className="rounded-full px-2 py-2 text-sm font-medium text-primary lg:hidden" aria-expanded={menuAberto} aria-controls="menu-secoes" onClick={()=>setMenuAberto(v=>!v)}>Menu</button>
      {menuAberto && <div id="menu-secoes" className="absolute inset-x-0 top-[calc(100%+8px)] grid gap-1 rounded-2xl border border-border bg-background p-3 shadow-lg lg:hidden">{links.map(([l,id])=><a key={id} href={"#"+id} onClick={()=>setMenuAberto(false)} className="rounded-xl px-3 py-2 text-sm text-primary hover:bg-gelo">{l}</a>)}<a href="#contato" onClick={()=>setMenuAberto(false)} className="rounded-xl px-3 py-2 text-sm text-primary hover:bg-gelo">Contato</a></div>}
      <a href="#agendamento" onClick={()=>setMenuAberto(false)} className="ml-1 shrink-0 whitespace-nowrap rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-acento-forte">Agendar</a>
    </nav>
  );
}



