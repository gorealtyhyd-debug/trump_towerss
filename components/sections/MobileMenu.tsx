"use client";
import { useEffect, useState } from "react";
import { nav } from "@/lib/content";
import { Icon } from "@/components/Icon";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setOpen(true);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("tt:menu", on);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("tt:menu", on);
      window.removeEventListener("keydown", esc);
    };
  }, []);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <div id="mobile-menu" className={`mmenu${open ? " open" : ""}`} role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!open}>
      <div className="top">
        <span className="logo">
          <b>TRUMP</b>
          <i>TOWERS · HYDERABAD</i>
        </span>
        <button type="button" className="x" aria-label="Close menu" onClick={() => setOpen(false)}>
          <Icon name="X" className="size-5" strokeWidth={1.3} />
        </button>
      </div>
      <nav>
        {[...nav, { href: "#pricing", label: "Pricing" }].map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            {l.label}
          </a>
        ))}
      </nav>
      <a href="#enquire" className="btn btn-gold" data-modal onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
        Register Interest
      </a>
    </div>
  );
}
