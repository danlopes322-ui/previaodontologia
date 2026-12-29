import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Procedimentos } from "../components/site/Secoes";

let container: HTMLDivElement;
let root: Root;
const cards = () => Array.from(container.querySelectorAll("article"));
const button = (name: string) => Array.from(container.querySelectorAll("button")).find(b => b.textContent === name)!;
const click = (name: string) => act(() => button(name).click());

beforeEach(() => {
  (globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
  act(() => root.render(<Procedimentos />));
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  history.replaceState(null, "", "/");
});

describe("Procedimentos", () => {
  it("retains the original portrait and all twelve specific WhatsApp links", () => {
    const picture = container.querySelector<HTMLImageElement>(".procedimentos-photo")!;
    expect(picture.getAttribute("src")).toBe("/img/luciana-procedimentos-premium.webp");
    expect(picture.getAttribute("width")).toBe("1365");
    expect(picture.getAttribute("height")).toBe("2048");
    expect(container.querySelector("figcaption")?.textContent).toContain("Cuidado em cada detalhe.");
    expect(cards()).toHaveLength(12);
    cards().forEach(card => {
      const name = card.querySelector("h3")?.textContent;
      const link = card.querySelector('a[href^="https://wa.me/5519981776328"]')!;
      expect(decodeURIComponent(link.getAttribute("href") || "")).toContain("https://wa.me/5519981776328?text=Olá! Gostaria de saber mais sobre " + name);
      expect(card.querySelector("summary")).toBeTruthy();
    });
  });

  it("filters all twelve procedures by objective and restores the full list", () => {
    for (const [label, count] of [["Estética do sorriso",4],["Reabilitação",3],["Saúde e alívio",3],["Facial",2],["Todos",12]] as const) {
      click(label);
      expect(button(label).getAttribute("aria-pressed")).toBe("true");
      expect(cards()).toHaveLength(count);
      expect(container.querySelector('[role="status"]')?.textContent).toBe(count + " de 12 procedimentos");
    }
  });

  it("restores a hidden treatment when navigating to its anchor", () => {
    const original = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = vi.fn();
    try {
      click("Facial");
      expect(document.getElementById("procedimento-implantes")).toBeNull();
      act(() => {
        history.replaceState(null, "", "#procedimento-implantes");
        window.dispatchEvent(new HashChangeEvent("hashchange"));
      });
      expect(document.getElementById("procedimento-implantes")).not.toBeNull();
      expect(button("Todos").getAttribute("aria-pressed")).toBe("true");
    } finally {
      Element.prototype.scrollIntoView = original;
    }
  });
});
