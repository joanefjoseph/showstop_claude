import { useEffect, useRef } from "react";
import { REPLICA_HEADER_HTML } from "./replicaHeader";
import { REPLICA_HEADER_CSS } from "./replicaHeaderCss";

/** Height of the fixed header on the tour page (60px logo + 2 x 14px padding). */
export const HEADER_HEIGHT = 88;

/**
 * The exact header from the tour page replica (logo, nav, Get Notified, account and cart icons,
 * mobile menu). It lives in a shadow root so the tour page's own stylesheet applies to it
 * without leaking into, or being altered by, the checkout pages' styles.
 */
export default function ReplicaHeader() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el || el.shadowRoot) return;
    const root = el.attachShadow({ mode: "open" });
    root.innerHTML =
      `<style>:host{--ink:#0A0A0A;--field:#D0833D;display:block;line-height:1.8;font-size:16px;text-align:left}` +
      `*,*::before,*::after{box-sizing:border-box}img{max-width:100%}a{color:inherit}button{font:inherit}` +
      `${REPLICA_HEADER_CSS}</style>` +
      REPLICA_HEADER_HTML;

    const burger = root.querySelector<HTMLElement>("[data-burger]");
    const menu = root.querySelector<HTMLElement>("[data-mobile-menu]");
    const setOpen = (open: boolean) => {
      menu?.classList.toggle("open", open);
      menu?.setAttribute("aria-hidden", String(!open));
      burger?.setAttribute("aria-expanded", String(open));
    };
    burger?.addEventListener("click", () => setOpen(true));
    menu?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div ref={host} />
      <div style={{ height: HEADER_HEIGHT }} aria-hidden="true" />
    </>
  );
}
