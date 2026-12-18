import { useEffect, useRef, useState } from "react";
const slides = [
  { id: "apresentacao", nome: "Dra. Luciana", img: "/img/luciana-capa-premium-01.webp", frase: "Cuidado, saúde e autoestima.", alt: "Dra. Luciana Tardelli no consultório Odonto Amizade em Sumaré" },
  { id: "planejamento", nome: "Planejamento", img: "/img/luciana-capa-premium-02.webp", frase: "Cada sorriso merece atenção individual.", alt: "Dra. Luciana Tardelli sorrindo de jaleco branco" },
  { id: "acolhimento", nome: "Acolhimento", img: "/img/luciana-capa-premium-03.webp", frase: "Sua saúde bucal é nossa prioridade.", alt: "Dra. Luciana Tardelli com espelho odontológico" },
];
import { BotaoPilula } from "./ui";

const TEMPO = 6500;

export function Hero() {
  const [atual, setAtual] = useState(0);
  const [anterior, setAnterior] = useState<number | null>(null);
  const [ciclo, setCiclo] = useState(0);
  const [ativo, setAtivo] = useState(true);
  const [pausado, setPausado] = useState(false);
  const ref = useRef<HTMLElement>(null);

  const ir = (n: number) => {
    const alvo = (n + slides.length) % slides.length;
    if (alvo !== atual) { setAnterior(atual); setAtual(alvo); }
    setCiclo((c) => c + 1);
  };


  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let visivel = true;
    const upd = () => setAtivo(visivel && !document.hidden);
    const io = "IntersectionObserver" in window ? new IntersectionObserver(([e]) => { visivel = !!e?.isIntersecting; upd(); }) : null;
    io?.observe(el);
    upd();
    document.addEventListener("visibilitychange", upd);
    return () => { io?.disconnect(); document.removeEventListener("visibilitychange", upd); };
  }, []);

  useEffect(() => {
    if (!ativo || pausado) return;
    const t = setTimeout(() => ir(atual + 1), TEMPO);
    return () => clearTimeout(t);
  }, [atual, ciclo, ativo, pausado]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => { if (media.matches) setPausado(true); };
    sync(); media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (anterior === null) return;
    const t = setTimeout(() => setAnterior(null), 1100);
    return () => clearTimeout(t);
  }, [anterior, atual]);

  const t = slides[atual]!;

  return (
    <section id="inicio" ref={ref} className="p-3">
      <div className="hero-layout rounded-[28px] bg-background text-foreground">
        {/* Fotos */}
        <div className="hero-photos relative overflow-hidden rounded-[22px]">
          {slides.map((tr, i) => {
            const on = i === atual;
            const saindo = i === anterior;
            return (
              <img
                key={tr.id}
                src={tr.img}
                alt={on ? tr.alt : ""}
                aria-hidden={!on}
                width={900}
                height={1350}
                loading={i === 0 ? "eager" : "lazy"}
                className="absolute inset-0 h-full w-full object-cover"
                decoding="async"
                fetchPriority={i === 0 ? "high" : "auto"}
                style={{
                  objectPosition: i === 0 ? "left 18%" : i === 2 ? "right 18%" : "center 18%",
                  opacity: on || saindo ? 1 : 0,
                  filter: on ? "blur(0)" : "blur(18px)",
                  transform: on ? "scale(1)" : "scale(1.04)",
                  zIndex: on ? 2 : saindo ? 1 : 0,
                  transition: on
                    ? "opacity .75s var(--vai-volta), filter .9s var(--macio), transform 1.4s var(--macio)"
                    : "opacity .5s var(--vai-volta) .3s, filter .6s var(--macio)",
                }}
              />
            );
          })}
        </div>

        {/* Topo */}
        <header className="hero-header relative z-10 flex flex-wrap items-center justify-between gap-3">
          <a href="#inicio" data-foco style={{ ["--i" as string]: 1 }} className="hero-brand flex items-center">
            <img src="/img/logo-odonto-amizade.png" alt="Odonto Amizade" className="hero-logo" width={510} height={510} decoding="async" />
          </a>
          <a href="https://wa.me/5519981776328" data-foco style={{ ["--i" as string]: 2 }} className="shrink-0 whitespace-nowrap rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-acento-forte">
            Agendar avaliação
          </a>
        </header>

        {/* Texto */}
        <div className="hero-copy relative z-10 flex min-w-0 flex-col justify-center">
          <p className="hero-kicker text-sm font-medium tracking-wide text-primary">Dentista em Sumaré · Nova Veneza — SP</p>
          <h1 data-foco style={{ ["--i" as string]: 3 }} className="hero-title leading-[1.08] tracking-[-0.035em] text-foreground">
            Aqui começa a sua <span className="text-primary">transformação</span>
          </h1>
          <p data-foco style={{ ["--i" as string]: 4 }} className="hero-description max-w-md text-[17px] leading-relaxed text-muted-foreground">
            Mais de 14 anos de cuidado odontológico em Sumaré, com avaliação individual e atendimento acolhedor.
          </p>
          <div data-foco style={{ ["--i" as string]: 5 }} className="hero-cta">
            <BotaoPilula href="https://wa.me/5519981776328">Agende a sua avaliação</BotaoPilula>
          </div>
        </div>

        {/* Pílulas */}
        <div className="hero-controls relative z-10 min-w-0" role="group" aria-label="Controles das fotos da Dra. Luciana">
          <p key={t.id} data-foco className="hero-caption max-w-sm text-sm text-muted-foreground">{t.frase}</p>
          <div data-foco style={{ ["--i" as string]: 7 }} className="flex flex-wrap gap-2">
            {slides.map((tr, i) => (
              <button
                key={tr.id}
                type="button"
                onClick={() => ir(i)}
                aria-pressed={i === atual}
                className={`shrink-0 rounded-full px-4 py-2 text-sm transition-colors duration-300 ${i === atual ? "bg-primary text-primary-foreground" : "bg-secondary text-primary hover:bg-accent"}`}
              >
                {tr.nome}
              </button>
            ))}
          </div>
        </div>

        {/* Pé */}
        <div data-foco style={{ ["--i" as string]: 8 }} className="hero-footer relative z-10 min-w-0">
          <div className="relative h-px bg-border">
            <div
              key={`${atual}-${ciclo}`}
              className="absolute inset-y-0 left-0 bg-acento-claro"
              style={{ width: ativo && !pausado ? "100%" : "0%", animation: ativo && !pausado ? `crescer ${TEMPO}ms linear forwards` : "none" }}
            />
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 text-xs text-muted-foreground">
            <span className="hidden 2xl:inline">Cuidado, saúde e autoestima</span>
            <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <button type="button" onClick={() => ir(atual - 1)} className="hover:text-primary">Anterior</button>
              <span className="tabular-nums text-primary">{String(atual + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
              <button type="button" onClick={() => ir(atual + 1)} className="hover:text-primary">Próximo</button>
              <button type="button" onClick={() => { setPausado(p => !p); setCiclo(c => c + 1); }} className="rounded px-1 py-1 font-medium hover:text-primary" aria-label={pausado ? "Retomar apresentação de fotos" : "Pausar apresentação de fotos"}>{pausado ? "Retomar" : "Pausar"}</button>
            </span>
            <span className="hidden 2xl:inline">Sumaré — SP</span>
          </div>
        </div>
      </div>
      <style>{`
@keyframes crescer { from { width: 0 } to { width: 100% } }
.hero-layout { --hero-pad: clamp(18px, 3.3vw, 48px); display:flex; flex-direction:column; min-height:calc(100svh - 24px); }
.hero-header { order:0; padding:12px var(--hero-pad) 4px; }
.hero-brand { flex:0 1 auto; min-width:0; width:clamp(126px, 16vw, 200px); height:clamp(72px, 11svh, 115px); overflow:hidden; justify-content:center; }
.hero-logo { width:100%; height:auto; max-width:none; flex-shrink:0; }
.hero-copy { order:1; padding:18px var(--hero-pad) 22px; }
.hero-kicker { margin-bottom:10px; }
.hero-title { font-size:clamp(2rem, 6.4vw, 3.25rem); overflow-wrap:break-word; text-wrap:balance; }
.hero-description { margin-top:clamp(12px,2.2vh,22px); }
.hero-cta { margin-top:clamp(14px,2.4vh,26px); }
.hero-photos { order:2; height:clamp(300px,54svh,530px); margin:0 var(--hero-pad); flex:none; background:var(--gelo); }
.hero-controls { order:3; padding:16px var(--hero-pad) 10px; }
.hero-caption { margin-bottom:9px; min-height:2.5em; }
.hero-footer { order:4; padding:8px var(--hero-pad) 20px; }
@media(min-width:900px) {
 .hero-layout { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); grid-template-rows:auto minmax(min-content,1fr) auto auto; column-gap:8px; }
 .hero-header { grid-column:1; grid-row:1; padding-top:clamp(10px,2svh,24px); padding-bottom:0; }
 .hero-brand { height:clamp(88px,15svh,132px); width:clamp(150px,16vw,216px); }
 .hero-copy { grid-column:1; grid-row:2; padding-top:clamp(8px,2svh,28px); padding-bottom:clamp(8px,2svh,28px); }
 .hero-title { font-size:clamp(2.1rem,min(4.15vw,7.4svh),4.65rem); }
 .hero-photos { grid-column:2; grid-row:1 / 5; align-self:stretch; height:auto; min-height:0; margin:16px 16px 16px 0; }
 .hero-controls { grid-column:1; grid-row:3; padding-top:8px; padding-bottom:10px; }
 .hero-footer { grid-column:1; grid-row:4; padding-top:8px; padding-bottom:16px; }
}
@media(min-width:900px) and (max-height:740px) {
 .hero-title { font-size:clamp(2rem,min(3.9vw,7svh),3.6rem); }
 .hero-header { padding-top:8px; }
 .hero-brand { height:clamp(80px,14svh,103px); width:clamp(150px,15vw,200px); }
 .hero-copy { padding-top:8px; padding-bottom:8px; }
 .hero-description,.hero-cta { margin-top:12px; }
 .hero-caption { min-height:1.5em; margin-bottom:8px; }
 .hero-controls { padding-top:6px; padding-bottom:6px; }
 .hero-footer { padding-bottom:12px; }
}
@media(max-width:380px) {
 .hero-header { gap:6px; }
 .hero-brand { width:116px; height:70px; }
 .hero-title { font-size:1.95rem; }
}
`}</style>
    </section>
  );
}