import type { PointerEvent } from "react";

const canMove = (event: PointerEvent<HTMLElement>) =>
  event.pointerType === "mouse" &&
  window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches;

export function tiltCard(event: PointerEvent<HTMLElement>) {
  if (!canMove(event)) return;
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = Math.max(-1, Math.min(1, (event.clientX - rect.left - rect.width / 2) / (rect.width / 2)));
  const y = Math.max(-1, Math.min(1, (event.clientY - rect.top - rect.height / 2) / (rect.height / 2)));
  el.style.setProperty("--odonto-rx", (-y * 4).toFixed(2) + "deg");
  el.style.setProperty("--odonto-ry", (x * 4).toFixed(2) + "deg");
}

export function resetTilt(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty("--odonto-rx");
  event.currentTarget.style.removeProperty("--odonto-ry");
}

export function magnetMove(event: PointerEvent<HTMLElement>) {
  if (!canMove(event)) return;
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = Math.max(-5, Math.min(5, (event.clientX - rect.left - rect.width / 2) * 0.14));
  const y = Math.max(-4, Math.min(4, (event.clientY - rect.top - rect.height / 2) * 0.14));
  el.style.setProperty("--odonto-mx", x.toFixed(2) + "px");
  el.style.setProperty("--odonto-my", y.toFixed(2) + "px");
}

export function resetMagnet(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty("--odonto-mx");
  event.currentTarget.style.removeProperty("--odonto-my");
}
