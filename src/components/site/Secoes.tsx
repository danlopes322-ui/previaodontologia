import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { tratamentos } from "./data";
import { BotaoPilula, Dente, Etiqueta } from "./ui";

const i = (n: number) => ({ ["--i" as string]: n });

export function Sobre() {
  return (
    <section id="sobre" className="mx-auto max-w-[1240px] px-5 py-24 md:px-8 md:py-36">
      <div className="grid gap-10 md:grid-cols-[1fr_2.2fr]">
        <div>
          <Etiqueta>Sobre a cl?nica</Etiqueta>
          <img data-foco src="/img/odonto-amizade-placa.webp" alt="Placa da Cl?nica Odonto Amizade" onError={(e) => { e.currentTarget.onerror = null; if (!e.currentTarget.src.endsWith("/img/luciana-protese.webp")) e.currentTarget.src = "/img/luciana-protese.webp"; }} className="mt-6 aspect-[3/2] w-full rounded-3xl bg-background object-contain" loading="lazy" width={900} height={600} />
          <div className="mt-6 border-l-2 border-acento-claro pl-4">
            <p className="text-5xl font-medium text-primary">Mais de 14 anos</p>
            <p className="mt-2 text-muted-foreground">Cuidando de sorrisos em Sumar?</p>
          </div>
        </div>
        <div>
          <h2 className="text-[clamp(1.75rem,3.6vw,2.9rem)] font-medium leading-tight">Seja bem-vindo(a) ? Cl?nica <span className="text-primary">Odonto Amizade!</span></h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">Um sorriso saud?vel vai al?m da est?tica: est? relacionado ao conforto, ? mastiga??o, ? autoestima e ? qualidade de vida. Na Odonto Amizade, reunimos cuidados preventivos, tratamentos restauradores e solu??es est?ticas para diferentes necessidades, sempre com avalia??o individual.</p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">H? mais de 14 anos no Parque da Amizade, em Nova Veneza, Sumar?, nossa proposta ? acolher cada paciente com aten??o, esclarecer d?vidas e construir um planejamento que respeite suas necessidades e expectativas.</p>
          <ul className="mt-8 grid gap-3 text-sm text-muted-foreground sm:grid-cols-3">
            <li className="rounded-2xl border border-border bg-gelo px-4 py-3"><span className="block text-base font-medium text-primary">Avalia??o individual</span>Plano claro, sem pressa.</li>
            <li className="rounded-2xl border border-border bg-gelo px-4 py-3"><span className="block text-base font-medium text-primary">Cuidado completo</span>Preven??o, est?tica e reabilita??o.</li>
            <li className="rounded-2xl border border-border bg-gelo px-4 py-3"><span className="block text-base font-medium text-primary">Atendimento local</span>Nova Veneza, Sumar?-SP.</li>
          </ul>
          <div className="mt-8"><a href="https://wa.me/5519981776328?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20na%20Odonto%20Amizade." className="inline-flex items-center gap-4 rounded-full bg-primary py-2 pl-5 pr-2 font-medium text-primary-foreground transition-colors hover:bg-acento-forte">Agende sua avalia??o<span className="grid size-9 place-items-center rounded-full bg-white text-primary"><ArrowRight className="size-4" /></span></a></div>
        </div>
      </div>
    </section>
  );
}

const detalhes: Record<string, string> = {
  facetas: "Aplicadas diretamente sobre a superf?cie dental, as facetas de resina permitem corrigir determinadas altera??es de formato, cor e pequenas irregularidades. O planejamento considera a preserva??o dos dentes, a mordida e a manuten??o ao longo do tempo.",
  lentes: "L?minas finas de cer?mica planejadas para modificar aspectos est?ticos do sorriso, como formato e propor??es. A indica??o exige avalia??o da estrutura dental, da sa?de gengival e da oclus?o.",
  implantes: "Os implantes podem substituir ra?zes de dentes ausentes e servir de suporte para pr?teses. O planejamento considera a condi??o ?ssea, a sa?de geral e bucal e as etapas de cicatriza??o.",
  gengivoplastia: "Remodela??o do contorno gengival para casos em que a propor??o entre dentes e gengiva pode ser aprimorada. A indica??o depende da avalia??o periodontal e das caracter?sticas anat?micas.",
  ortodontia: "A ortodontia busca melhorar o alinhamento dos dentes e a rela??o entre as arcadas. A escolha do aparelho e o tempo de tratamento dependem do diagn?stico e do acompanhamento individual.",
  endodontia: "O tratamento endod?ntico (canal) ? indicado quando a parte interna do dente est? comprometida por c?rie profunda, trauma ou inflama??o. O objetivo ? remover a infec??o, aliviar o desconforto e preservar o dente natural sempre que poss?vel.",
  clareamento: "Tratamento que busca reduzir determinadas altera??es de cor dos dentes naturais. A t?cnica ? escolhida ap?s avalia??o da sensibilidade, das restaura??es existentes e da sa?de bucal.",
  proteses: "Pr?teses podem contribuir para recuperar a mastiga??o, a fala e a est?tica quando h? perda ou comprometimento de dentes. O tipo de reabilita??o ? definido conforme as condi??es de cada paciente.",
  botox: "A toxina botul?nica pode ser indicada para fins terap?uticos, como bruxismo e dor muscular, e tamb?m para fins est?ticos. A aplica??o ? planejada ap?s avalia??o individual, considerando necessidades e expectativas.",
  harmonizacao: "A harmoniza??o facial re?ne procedimentos que buscam equil?brio e harmonia dos tra?os do rosto, respeitando a naturalidade. O plano ? definido ap?s avalia??o das caracter?sticas faciais e dos objetivos de cada paciente.",
  siso: "A remo??o dos terceiros molares pode ser indicada em situa??es espec?ficas, como falta de espa?o, inflama??es recorrentes ou altera??es identificadas em exames. Nem todo siso precisa ser extra?do.",
  geral: "Avalia??es peri?dicas, orienta??es de higiene, preven??o e cuidados cl?nicos ajudam a identificar altera??es precocemente e a manter a sa?de dos dentes e gengivas.",
};

export function Procedimentos() {
  return (
    <section id="procedimentos" className="px-3 pb-16">
      <div className="rounded-[28px] bg-gelo px-5 py-20 md:px-8">
        <div className="mx-auto max-w-[1240px]">
          <Etiqueta>Nossos procedimentos</Etiqueta>
          <div className="mt-6 grid items-center gap-6 md:grid-cols-2">
            <div>
              <h2 className="text-[clamp(2.2rem,4.5vw,3.8rem)] leading-tight">Cuidado completo para o seu sorriso</h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">Da preven??o ? reabilita??o oral, conhe?a as possibilidades de tratamento. Cada indica??o ? definida ap?s avalia??o odontol?gica, considerando sa?de, fun??o e est?tica.</p>
            </div>
            <figure data-foco>
              <img src="/img/consultorio-2-16.jpg" alt="Interior da Cl?nica Odonto Amizade em Sumar?" className="photo-frame mx-auto block aspect-[4/5] w-full max-w-[460px] object-cover object-center" loading="lazy" width={920} height={1150} />
              <figcaption className="mt-2 text-xs text-muted-foreground">Espa?o da cl?nica.</figcaption>
            </figure>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tratamentos.filter((t) => t.id !== "avaliacao").map((t) => (
              <article key={t.id} data-foco className="premium-card flex min-w-0 flex-col rounded-3xl bg-background p-7">
                <Dente className="size-9 text-primary" />
                <h3 className="mt-6 text-2xl font-medium">{t.nome}</h3>
                <p className="mt-3 flex-1 text-muted-foreground">{detalhes[t.id] ?? t.frase}</p>
                <a className="mt-6 font-medium text-primary underline-offset-4 hover:underline" href="#agendamento" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent("odonto:procedimento", { detail: t.id })); document.getElementById("agendamento")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }}>Consultar sobre o tratamento ?</a>
              </article>
            ))}
          </div>
          <p className="mt-8 text-muted-foreground">Cada sorriso tem necessidades pr?prias. Agende uma avalia??o para conhecer as alternativas, esclarecer d?vidas e compreender as etapas do cuidado indicado para voc?.</p>
        </div>
      </div>
    </section>
  );
}

function mascara(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export function Contato() {
  const [tel, setTel] = useState("");
  const [erro, setErro] = useState(false);
  const [ok, setOk] = useState(false);
  const enviar = (e: FormEvent) => {
    e.preventDefault();
    if (tel.replace(/\D/g, "").length < 10) { setErro(false); requestAnimationFrame(() => setErro(true)); return; }
    setOk(true);
    window.location.href = "https://wa.me/5519981776328?text=" + encodeURIComponent("Ol?! Gostaria de agendar uma avalia??o. Meu WhatsApp: " + tel);
  };
  const col = "relative w-fit after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all hover:after:w-full";
  return (
    <section id="contato" className="px-3 pb-3">
      <div className="rounded-[28px] bg-gelo px-5 pt-20 md:px-12 md:pt-28">
        <div className="mx-auto grid max-w-[1180px] gap-10 md:grid-cols-2">
          <div>
            <h2 data-foco className="text-[clamp(2.4rem,5vw,4.4rem)] leading-[1]">Seu sorriso importa.<br />Fale com nossa equipe.</h2>
            <p data-foco className="mt-6 max-w-md text-[17px] leading-relaxed text-muted-foreground">Agende sua avalia??o pelo WhatsApp e combine o melhor hor?rio para seu atendimento em Sumar?.</p>
          </div>
          <div data-foco style={i(1)} className="md:pt-3">
            {ok ? (
              <div className="mt-6 rounded-3xl bg-background p-5 ring-1 ring-border">
                <p className="font-medium text-primary">Continue seu agendamento pelo WhatsApp.</p>
                <p className="mt-2 text-sm text-muted-foreground">Se a conversa n?o abriu, clique no bot?o abaixo.</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a href={"https://wa.me/5519981776328?text=" + encodeURIComponent("Ol?! Gostaria de agendar uma avalia??o. Meu WhatsApp: " + tel)} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:bg-acento-forte">Abrir WhatsApp</a>
                  <button type="button" onClick={() => setOk(false)} className="text-sm text-primary underline-offset-4 hover:underline">Corrigir o n?mero</button>
                </div>
              </div>
            ) : (
              <form onSubmit={enviar} noValidate className={`mt-6 flex items-center rounded-full bg-background p-1.5 pl-5 ring-1 ring-border ${erro ? "tremer ring-2 ring-destructive" : ""}`}>
                <label htmlFor="whatsapp-rapido" className="sr-only">Seu WhatsApp</label>
                <input id="whatsapp-rapido" inputMode="tel" autoComplete="tel" name="whatsapp" placeholder="(19) 99999-9999" value={tel}
                  onChange={(e) => { setTel(mascara(e.target.value)); setErro(false); }} className="min-w-0 flex-1 bg-transparent outline-none" />
                <button type="submit" className="rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-acento-forte">Quero agendar</button>
              </form>
            )}
            {erro && <p role="alert" className="mt-2 pl-5 text-sm text-destructive">Digite seu WhatsApp com DDD.</p>}
            <p className="mt-4 pl-1 text-sm text-muted-foreground">Ou ligue: <a className="font-medium text-primary underline-offset-4 hover:underline" href="tel:+5519981776328">(19) 98177-6328</a></p>
          </div>
        </div>

        <div data-foco className="mx-auto mt-12 grid max-w-[1180px] gap-6 rounded-3xl bg-background p-6 md:grid-cols-2 md:p-8">
          <div>
            <h3 className="text-2xl font-medium text-primary">Venha nos visitar</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">Av. da Amizade, 3261 ? salas 2 e 3<br />Parque da Amizade (Nova Veneza), Sumar? ? SP<br />CEP 13175-375</p>
            <a href="https://www.google.com/maps/search/?api=1&query=Odonto%20Amizade%20Av.%20da%20Amizade%203261%20Sumar%C3%A9%20SP" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-primary-foreground transition-colors hover:bg-acento-forte">Como chegar <ArrowRight size={18} /></a>
          </div>
          <div>
            <h3 className="text-2xl font-medium text-primary">Hor?rios de atendimento</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">Segunda a sexta-feira<br />8h ?s 11h e 13h ?s 18h<br />Agendamento recomendado</p>
            <p className="mt-4 text-sm text-muted-foreground">Atendimento com hora marcada para oferecer mais calma e aten??o em cada consulta.</p>
            <a href="https://wa.me/5519981776328?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20na%20Odonto%20Amizade." className="mt-5 inline-block font-medium text-primary underline-offset-4 hover:underline">Agendar pelo WhatsApp</a>
          </div>
        </div>

        <div className="luxo-footer mx-auto mt-16 grid max-w-[1180px] gap-10 md:grid-cols-[1fr_1fr_1fr_1.5fr]">
          <div>
            <p className="text-sm text-muted-foreground">Site</p>
            <ul className="mt-4 space-y-2">
              {[["Sobre a cl?nica", "#sobre"], ["Dra. Luciana", "#profissional"], ["Procedimentos", "#procedimentos"], ["Perguntas frequentes", "#duvidas"], ["Agendamento", "#agendamento"]].map(([l, h]) => <li key={h}><a className={col} href={h}>{l}</a></li>)}
            </ul>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Tratamentos</p>
            <ul className="mt-4 space-y-2">
              {tratamentos.map((t) => <li key={t.id}><a className={col} href={"https://wa.me/5519981776328?text=" + encodeURIComponent("Ol?! Gostaria de saber mais sobre " + t.nome + " na Odonto Amizade.")}>{t.nome}</a></li>)}
            </ul>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Atendimento</p>
            <ul className="mt-4 space-y-2 text-[15px]">
              <li>Segunda a sexta-feira</li>
              <li>8h ?s 11h e 13h ?s 18h</li>
              <li>Agendamento recomendado</li>
              <li><a className="underline underline-offset-4 hover:text-acento-claro" href="https://www.google.com/maps/search/?api=1&query=Odonto%20Amizade%20Av.%20da%20Amizade%203261%20Sumar%C3%A9%20SP" target="_blank" rel="noopener noreferrer">Av. da Amizade, 3261 ? salas 2 e 3</a></li>
              <li>Parque da Amizade (Nova Veneza), Sumar? ? SP</li>
              <li>CEP 13175-375</li>
            </ul>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Contato</p>
            <a href="https://wa.me/5519981776328?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20na%20Odonto%20Amizade." className="mt-4 block text-2xl font-medium tracking-tight hover:text-acento-claro md:text-3xl">(19) 98177-6328</a>
            <a href="tel:+5519981776328" className="mt-3 inline-block text-sm text-muted-foreground underline-offset-4 hover:underline">Ligar para a cl?nica</a>
            <p className="mt-6 text-sm text-muted-foreground">WhatsApp ? o canal mais r?pido para agendamento.</p>
          </div>
        </div>

        <p className="group mt-16 select-none text-center text-[clamp(2rem,10vw,9rem)] font-medium leading-[0.8] tracking-[-0.06em] text-border" aria-label="Odonto Amizade">
          Odonto <span className="text-muted-foreground/25 transition-colors duration-500 group-hover:text-primary">Amizade</span>
        </p>
        <div className="mx-auto flex max-w-[1180px] flex-col gap-2 py-8 text-xs text-muted-foreground md:flex-row md:justify-between">
          <span>? 2026 Consult?rio Odonto Amizade LTDA ? Dra. Luciana Gomes Gouv?a Tardelli ? CRO SP-CD-81905</span>
          <a href="#inicio" className="hover:text-foreground">Voltar ao topo ?</a>
        </div>
      </div>
    </section>
  );
}

export function BarraFixa() {
  const [ver, setVer] = useState(false);
  const [sec, setSec] = useState("");
  useEffect(() => {
    let ult = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setVer(y > window.innerHeight * 0.7 && y < ult);
      ult = y;
      const ids = ["sobre", "profissional", "procedimentos", "jornada", "galeria", "duvidas", "agendamento", "contato"];
      let a = "";
      ids.forEach((id) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) a = id; });
      setSec(a);
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const links = [["Sobre", "sobre"], ["Dra. Luciana", "profissional"], ["Procedimentos", "procedimentos"], ["Galeria", "galeria"], ["D?vidas", "duvidas"]];
  return (
    <nav aria-label="Navega??o principal" className={`fixed left-1/2 top-4 z-50 flex w-max max-w-[calc(100vw-24px)] -translate-x-1/2 items-center gap-1 rounded-full bg-background/95 p-1.5 pl-4 shadow-lg ring-1 ring-border backdrop-blur transition-all duration-500 ${ver ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-24 opacity-0"}`}>
      <a href="#inicio" className="mr-2 flex shrink-0 items-center" aria-label="Ir para o in?cio">
        <img src="/img/logo-odonto-amizade.png" alt="Odonto Amizade" className="h-20 w-auto md:h-24" width={320} height={100} decoding="async" />
      </a>
      {links.map(([l, id]) => (
        <a key={id} href={`#${id}`} aria-current={sec === id ? "true" : undefined} className={`hidden shrink-0 whitespace-nowrap rounded-full px-3 py-2 text-sm transition-colors lg:block ${sec === id ? "bg-gelo text-foreground" : "text-muted-foreground hover:text-foreground"}`}>{l}</a>
      ))}
      <a href="#agendamento" className="ml-2 shrink-0 whitespace-nowrap rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-acento-forte">Agendar</a>
    </nav>
  );
}
