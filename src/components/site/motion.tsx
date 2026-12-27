import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

/** Observes every [data-foco] element and adds .em-foco when it enters the screen. */
export function useFocoGlobal() {
  useEffect(() => {
    // Optional analytics hook. Never forward form values or the WhatsApp message.
    const emit = (event: string, section: string) => {
      const layer = (window as Window & { dataLayer?: {push: (value: Record<string,string>)=>unknown} }).dataLayer;
      layer?.push({event, section});
    };
    const click = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest("a") : null;
      if (!link) return;
      const section = link.closest("section")?.id || "navigation";
      if (link.hostname === "wa.me") emit("whatsapp_click", section);
      else if (link.hash === "#agendamento") emit("appointment_click", section);
    };
    const request = () => emit("whatsapp_request_started", "agendamento");
    document.addEventListener("click", click, true);
    window.addEventListener("odonto:solicitacao", request);
    return () => {
      document.removeEventListener("click", click, true);
      window.removeEventListener("odonto:solicitacao", request);
    };
  }, []);
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll("[data-foco]").forEach(el => { if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("em-foco"); });
    document.documentElement.classList.add("motion-ready");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("em-foco"); io.unobserve(e.target); }
      }),
      { threshold: 0.12 },
    );
    const scan = () => document.querySelectorAll("[data-foco]:not(.em-foco)").forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); document.documentElement.classList.remove("motion-ready"); };
  }, []);
}

/** Sentence that reads itself line by line once visible. */
export function Varredura({ texto, className, depois }: { texto: string; className?: string; depois?: ReactNode }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [linhas, setLinhas] = useState<string[] | null>(null);
  const [lida, setLida] = useState(false);

  useLayoutEffect(() => {
    setLinhas(null);
    setLida(false);
  }, [texto]);

  useLayoutEffect(() => {
    if (linhas || !ref.current) return;
    const spans = Array.from(ref.current.querySelectorAll<HTMLSpanElement>("[data-p]"));
    const out: string[] = [];
    let top = -1;
    spans.forEach((s) => {
      if (s.offsetTop !== top) { out.push(""); top = s.offsetTop; }
      out[out.length - 1] += (out[out.length - 1] ? " " : "") + s.textContent;
    });
    setLinhas(out);
  }, [linhas]);

  useEffect(() => {
    if (!linhas || !ref.current) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setLida(true); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [linhas]);

  useEffect(() => {
    const r = () => setLinhas(null);
    window.addEventListener("resize", r);
    return () => window.removeEventListener("resize", r);
  }, []);

  return (
    <div className={lida ? "lida" : ""}>
      <p ref={ref} className={className} aria-label={texto}>
        {linhas
          ? linhas.map((l, i) => (
              <span key={i} className="block" aria-hidden>
                <span className="linha" style={{ transitionDelay: `${i * 150}ms` }}>{l}</span>
              </span>
            ))
          : texto.split(" ").map((w, i) => <span key={i} data-p className="opacity-0">{w} </span>)}
      </p>
      {depois}
    </div>
  );
}
