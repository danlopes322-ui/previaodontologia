import { useEffect, useRef, useState } from "react";
const slides = [
  { id: "apresentacao", nome: "Dra. Luciana", img: "/img/luciana-nova-capa-01.webp", frase: "Cuidado, saúde e autoestima." },
  { id: "planejamento", nome: "Planejamento", img: "/img/luciana-nova-capa-02.webp", frase: "Cada sorriso merece atenção individual." },
  { id: "acolhimento", nome: "Acolhimento", img: "/img/luciana-nova-capa-03.webp", frase: "Sua saúde bucal é nossa prioridade." },
];
import { BotaoPilula } from "./ui";

const TEMPO = 6500;

export function Hero() {
  const [atual, setAtual] = useState(0);
  const [anterior, setAnterior] = useState<number | null>(null);
  const [ciclo, setCiclo] = useState(0);
  const [ativo, setAtivo] = useState(true);
  const ref = useRef<HTMLElement>(null);

  const ir = (n: number) => {
    const alvo = (n + slides.length) % slides.length;
    setAtual((a) => { if (a !== alvo) setAnterior(a); return alvo; });
    setCiclo((c) => c + 1);
  };


  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let visivel = true;
    const upd = () => setAtivo(visivel && !document.hidden);
    const io = new IntersectionObserver(([e]) => { visivel = !!e?.isIntersecting; upd(); });
    io.observe(el);
    document.addEventListener("visibilitychange", upd);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", upd); };
  }, []);

  useEffect(() => {
    if (!ativo || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => ir(atual + 1), TEMPO);
    return () => clearTimeout(t);
  }, [atual, ciclo, ativo]);

  useEffect(() => {
    if (anterior === null) return;
    const t = setTimeout(() => setAnterior(null), 1100);
    return () => clearTimeout(t);
  }, [anterior, atual]);

  const t = slides[atual]!;

  return (
    <section id="inicio" ref={ref} className="p-3">
      <div className="relative flex min-h-[calc(100svh-24px)] flex-col overflow-hidden rounded-[28px] bg-background text-foreground">
        {/* Fotos */}
        <div className="relative order-2 mx-5 h-[clamp(320px,56svh,540px)] overflow-hidden rounded-[22px] md:absolute md:inset-y-5 md:left-auto md:right-5 md:order-none md:mx-0 md:h-auto md:w-[49%]">
          {slides.map((tr, i) => {
            const on = i === atual;
            const saindo = i === anterior;
            return (
              <img
                key={tr.id}
                src={tr.img}
                alt={on ? `Odonto Amizade - ${tr.nome}` : ""}
                className="absolute inset-0 h-full w-full object-cover object-[center_18%] md:object-[center_18%]"
                decoding="async"
                fetchPriority={i === 0 ? "high" : "auto"}
                style={{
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
        <header className="relative z-10 order-0 flex flex-wrap items-center justify-between gap-3 p-5 md:p-8">
          <a href="#inicio" data-foco style={{ ["--i" as string]: 1 }} className="flex items-center">
            <img src="/img/logo-odonto-amizade.png" alt="Odonto Amizade" className="h-36 w-auto md:h-52" width={520} height={160} decoding="async" fetchPriority="high" />
          </a>
          <a href="https://wa.me/5519981776328" data-foco style={{ ["--i" as string]: 2 }} className="rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-acento-forte">
            Agendar avaliação
          </a>
        </header>

        {/* Texto */}
        <div className="relative z-10 order-1 flex flex-1 flex-col px-5 pb-8 pt-6 md:max-w-[49%] md:justify-center md:px-8 lg:px-12 md:pb-12">
          <p className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-acento-claro/60 bg-white/70 px-4 py-1.5 text-sm font-medium tracking-wide text-primary">Odontologia &bull; Sumaré — SP</p>
          <h1 data-foco style={{ ["--i" as string]: 3 }} className="text-[clamp(2.25rem,4.7vw,4.8rem)] leading-[1.03] tracking-[-0.035em] text-foreground">
            Aqui começa a sua <span className="text-primary">transformação</span>
          </h1>
          <p data-foco style={{ ["--i" as string]: 4 }} className="mt-6 max-w-md text-[17px] leading-relaxed text-muted-foreground">
            Há mais de 14 anos em Sumaré cuidando de sorrisos com atenção, técnica e acolhimento.
          </p>
          <div data-foco style={{ ["--i" as string]: 5 }} className="mt-8">
            <BotaoPilula href="https://wa.me/5519981776328">Agende a sua avaliação</BotaoPilula>
          </div>
        </div>

        {/* Pílulas */}
        <div className="relative z-10 order-3 px-5 pt-5 pb-4 md:max-w-[49%] md:px-12 md:pb-6">
          <p key={t.id} data-foco className="mb-4 hidden max-w-sm text-sm text-muted-foreground md:block">{t.frase}</p>
          <div data-foco style={{ ["--i" as string]: 7 }} className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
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
        <div data-foco style={{ ["--i" as string]: 8 }} className="relative z-10 order-4 px-5 pb-5 md:max-w-[49%] md:px-12 md:pb-6">
          <div className="relative h-px bg-border">
            <div
              key={`${atual}-${ciclo}`}
              className="absolute inset-y-0 left-0 bg-acento-claro"
              style={{ width: ativo ? "100%" : "0%", animation: ativo ? `crescer ${TEMPO}ms linear forwards` : "none" }}
            />
          </div>
          <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
            <span className="hidden xl:inline">Cuidado, saúde e autoestima</span>
            <span className="flex items-center gap-3">
              <button type="button" onClick={() => ir(atual - 1)} className="hover:text-primary">Anterior</button>
              <span className="tabular-nums text-primary">{String(atual + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
              <button type="button" onClick={() => ir(atual + 1)} className="hover:text-primary">Próximo</button>
            </span>
            <span className="hidden xl:inline">Sumaré — SP</span>
          </div>
        </div>
      </div>
      <style>{`@keyframes crescer { from { width: 0 } to { width: 100% } }`}</style>
    </section>
  );
}