import { useEffect, useRef, useState } from "react";
const slides = [
  { id: "apresentacao", nome: "Dra. Luciana", img: "/img/luciana-capa-premium-01.webp", frase: "Cuidado, saúde e autoestima.", alt: "Dra. Luciana Tardelli no consultório Odonto Amizade em Sumaré" },
  { id: "planejamento", nome: "Planejamento", img: "/img/luciana-capa-premium-02.webp", frase: "Cada sorriso merece atenção individual.", alt: "Dra. Luciana Tardelli sorrindo de jaleco branco" },
  { id: "acolhimento", nome: "Acolhimento", img: "/img/luciana-capa-premium-03.webp", frase: "Sua saúde bucal é nossa prioridade.", alt: "Dra. Luciana Tardelli com espelho odontológico" },
];
import { BotaoPilula } from "./ui";

const TEMPO = 6500;

// Wall-only overlays in the original portraits' 2:3 coordinate system.
// Match the photo's cover crop and focal point at every viewport size.
const wallContours = [
  // Clinic: protect the portrait, lamp, screen, chair and instruments.
  "M0 265 L25 265 Q17 255 25 239 Q26 205 47 190 L53 185 Q48 166 60 153 L54 128 Q50 76 85 61 L87 53 Q94 22 122 26 L360 55 V0 H0 Z M113 55 L323 76 L356 82 V330 L326 340 Q337 238 291 235 L291 269 L278 275 L278 286 Q205 283 254 334 L262 343 L244 351 L244 374 L211 373 L180 345 L177 326 Q246 332 221 279 L217 274 Q211 252 197 248 L186 229 L201 224 L214 235 L218 243 L225 275 L235 275 L235 207 L263 208 L270 238 L278 231 L271 207 L327 208 L329 129 L216 126 L216 204 L211 213 L202 224 L179 225 Q156 182 124 186 L130 177 Q150 154 141 114 Q138 72 113 55 Z",
  // Smiling portrait.
  "M0 0 H360 V540 H279 L274 472 Q309 425 310 335 L298 265 Q294 211 231 196 L223 173 L237 143 Q238 70 188 54 Q157 51 145 85 L138 116 L131 149 L149 191 Q91 200 90 261 L78 327 L80 378 L67 432 L78 500 L69 540 H0 Z",
  // Portrait with mirror: keep the hand, handle and mirror clear.
  "M0 0 H360 V490 L325 512 L263 485 L226 504 L239 414 Q263 394 248 367 L216 246 L240 232 L276 220 L312 179 L311 163 L337 131 Q351 132 349 117 Q337 106 330 122 L329 127 L305 156 Q273 139 252 179 L178 189 L189 143 Q183 69 151 72 Q109 73 106 140 L96 177 Q81 188 91 237 L106 304 L90 500 L92 524 H0 Z",
];
const wallMasks = wallContours.map(path => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 540" width="360" height="540"><defs><filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4"/></filter></defs><path fill="white" filter="url(#soft)" d="${path}"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
});


const titulo = "Seu sorriso merece um cuidado especial";
const palavras = titulo.split(" ");
const tituloAnimado = (
  <h1 aria-label={titulo} className="hero-title leading-[1.08] tracking-[-0.035em] text-foreground">
    {palavras.map((palavra, indice) => {
      const inicio = palavras.slice(0, indice).join("").length;
      return (
        <span key={palavra} aria-hidden="true" className={indice >= palavras.length - 2 ? "text-primary" : undefined}>
          {indice > 0 && " "}
          {Array.from(palavra, (letra, posicao) => (
            <span key={posicao} className="hero-letter" style={{ animationDelay: (inicio + posicao) * 25 + "ms" }}>{letra}</span>
          ))}
        </span>
      );
    })}
  </h1>
);

export function Hero() {
  const [atual, setAtual] = useState(0);
  const [anterior, setAnterior] = useState<number | null>(null);
  const [ciclo, setCiclo] = useState(0);
  const [ativo, setAtivo] = useState(true);
  const [pausado, setPausado] = useState(false);
  const ref = useRef<HTMLElement>(null);

  const photoRef = useRef<HTMLDivElement>(null);

  // Parallax adapted to the existing photo frame, without changing the image crop.
  useEffect(() => {
    const area = ref.current;
    const photo = photoRef.current;
    if (!area || !photo || !ativo || pausado) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (min-width: 900px)");
    let frame = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      photo.style.removeProperty("--photo-x");
      photo.style.removeProperty("--photo-y");
    };
    const move = (event: PointerEvent) => {
      if (!fine.matches || event.pointerType === "touch") return;
      const x = event.clientX / window.innerWidth * 2 - 1;
      const y = event.clientY / window.innerHeight * 2 - 1;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        photo.style.setProperty("--photo-x", (x * 5).toFixed(2) + "px");
        photo.style.setProperty("--photo-y", (y * 5).toFixed(2) + "px");
      });
    };
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", reset);
    fine.addEventListener("change", reset);
    return () => {
      reset();
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", reset);
      fine.removeEventListener("change", reset);
    };
  }, [ativo, pausado]);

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
    <section id="inicio" ref={ref} className="px-3 pb-3 pt-[92px]">
      <div className="clinic-aurora" aria-hidden="true" data-running={ativo && !pausado} />
      <div className="hero-layout rounded-[28px] bg-background text-foreground">
        {/* Fotos */}
        <div ref={photoRef} className="hero-photos relative overflow-hidden rounded-[22px]">
          {slides.map((tr, i) => {
            const on = i === atual;
            const saindo = i === anterior;
            const position = i === 0 ? "left 18%" : i === 2 ? "right 18%" : "center 18%";
            return (
              <div key={tr.id} className="hero-slide absolute inset-0" style={{
                  opacity: on || saindo ? 1 : 0,
                  filter: on ? "blur(0)" : "blur(18px)",
                  transform: on ? "scale(1)" : "scale(1.04)",
                  zIndex: on ? 2 : saindo ? 1 : 0,
                  transition: on
                    ? "opacity .75s var(--vai-volta), filter .9s var(--macio), transform 1.4s var(--macio)"
                    : "opacity .5s var(--vai-volta) .3s, filter .6s var(--macio)",
              }}>
                <img
                  src={tr.img}
                  alt={on ? tr.alt : ""}
                  aria-hidden={!on}
                  width={900}
                  height={1350}
                  loading={i === 0 ? "eager" : "lazy"}
                  className="absolute inset-0 h-full w-full object-cover"
                  decoding="async"
                  fetchPriority={i === 0 ? "high" : "low"}
                  style={{ objectPosition: position }}
                />
                <span aria-hidden="true" className="hero-wall absolute inset-0 pointer-events-none" style={{
                  backgroundColor: wallMasks[i] ? "#eff9ff" : "transparent",
                  opacity: [0.52, 0.62, 0.68][i],
                  maskImage: wallMasks[i],
                  WebkitMaskImage: wallMasks[i],
                  maskSize: "cover", WebkitMaskSize: "cover",
                  maskPosition: position, WebkitMaskPosition: position,
                  maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat",
                }} />
              </div>
            );
          })}
        </div>

        {/* Texto */}
        <div className="hero-copy relative z-10 flex min-w-0 flex-col justify-center">
          <p className="hero-kicker text-sm font-medium tracking-wide text-primary">Dentista em Sumaré · Nova Veneza — SP</p>
          {tituloAnimado}
          <p data-foco style={{ ["--i" as string]: 4 }} className="hero-description max-w-md text-[17px] leading-relaxed text-muted-foreground">
            Mais de 14 anos de cuidado odontológico em Sumaré. Agende sua avaliação com a Dra. Luciana Tardelli.
          </p>
          <div data-foco style={{ ["--i" as string]: 5 }} className="hero-cta">
            <BotaoPilula magnetico href="https://wa.me/5519981776328">Agendar pelo WhatsApp</BotaoPilula>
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
      <div className="clinic-trust mx-auto max-w-[1240px] px-5 py-6"><div className="grid gap-3 rounded-2xl border bg-background p-5 sm:grid-cols-2 lg:grid-cols-4">{["Mais de 14 anos em Sumaré","CRO SP-CD-81905","Nova Veneza / Parque da Amizade","Seg a sex · 8h–11h e 13h–18h"].map(item => <p key={item} className="border-l-2 border-acento-claro pl-3 text-sm font-medium">{item}</p>)}</div><div className="mt-4 grid gap-3 sm:grid-cols-3">{[["Estou com dor","Olá! Estou com dor de dente e gostaria de agendar uma avaliação na Odonto Amizade."],["Quero melhorar meu sorriso","Olá! Quero melhorar meu sorriso e gostaria de agendar uma avaliação com a Dra. Luciana."],["Quero saber sobre implantes","Olá! Quero saber mais sobre implantes dentários e agendar uma avaliação na Odonto Amizade."]].map(([label,message]) => <a key={label} href={"https://wa.me/5519981776328?text="+encodeURIComponent(message)} className="premium-card flex min-h-12 items-center justify-center rounded-xl bg-background p-4 text-center font-medium text-primary">{label} →</a>)}</div></div>
      <style>{`
@media (prefers-reduced-motion: reduce) { #inicio .hero-slide { transition: none !important; } }
@supports not ((mask-image: url("")) or (-webkit-mask-image: url(""))) { .hero-wall { display:none; } }
@keyframes odonto-letter-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
@media (prefers-reduced-motion: no-preference) {
  #inicio .hero-letter { animation: odonto-letter-in .48s ease-in-out backwards; }
}
@keyframes crescer { from { width: 0 } to { width: 100% } }
.hero-layout { --hero-pad: clamp(18px, 3.3vw, 48px); display:flex; flex-direction:column; min-height:calc(100svh - 104px); }
.hero-copy { order:1; padding:18px var(--hero-pad) 22px; }
.hero-kicker { margin-bottom:10px; }
.hero-title { font-size:clamp(2rem, 6.4vw, 3.25rem); overflow-wrap:break-word; text-wrap:balance; }
.hero-description { margin-top:clamp(12px,2.2vh,22px); }
.hero-cta { margin-top:clamp(14px,2.4vh,26px); }
.hero-photos { order:2; height:clamp(300px,54svh,530px); margin:0 var(--hero-pad); flex:none; background:var(--gelo); }
.hero-controls { order:3; padding:16px var(--hero-pad) 10px; }
.hero-caption { margin-bottom:9px; min-height:1.5em; }
.hero-footer { order:4; padding:8px var(--hero-pad) 20px; }
@media(min-width:900px) {
 .hero-layout { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); grid-template-rows:minmax(0,1fr) auto auto auto minmax(0,1fr); column-gap:8px; }
 .hero-copy { grid-column:1; grid-row:2; padding-top:clamp(8px,1.6svh,20px); padding-bottom:clamp(12px,3svh,30px); }
 .hero-title { font-size:clamp(2.1rem,min(4.15vw,7.4svh),4.65rem); }
 .hero-photos { grid-column:2; grid-row:1 / 6; align-self:stretch; height:auto; min-height:0; margin:16px 16px 16px 0; }
 .hero-controls { grid-column:1; grid-row:3; padding-top:8px; padding-bottom:10px; }
 .hero-footer { grid-column:1; grid-row:4; padding-top:8px; padding-bottom:16px; }
}
@media(min-width:900px) and (max-height:740px) {
 .hero-title { font-size:clamp(2rem,min(3.9vw,7svh),3.6rem); }
 .hero-copy { padding-top:8px; padding-bottom:8px; }
 .hero-description,.hero-cta { margin-top:12px; }
 .hero-caption { min-height:1.5em; margin-bottom:8px; }
 .hero-controls { padding-top:6px; padding-bottom:6px; }
 .hero-footer { padding-bottom:12px; }
}
@media(max-width:380px) {
 .hero-title { font-size:1.95rem; }
}
`}</style>
    </section>
  );
}