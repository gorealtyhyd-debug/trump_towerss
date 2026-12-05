"use client";
import { useEffect, useState } from "react";
import { nav } from "@/lib/content";
import { Icon } from "@/components/Icon";

/** Fixed header: dark film bar over the hero, frosted beige once scrolled. */
export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}`} id="nav">
      <div className="wrap-wide">
        <a href="#top" className="logo" aria-label="Trump Towers Hyderabad — back to top">
          <b>TRUMP</b>
          <i>TOWERS · HYDERABAD</i>
        </a>
        <nav className="menu" aria-label="Primary">
          {nav.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="btns" style={{ alignItems: "center" }}>
          <a href="#enquire" className="btn btn-gold hide-m" data-modal>
            Enquire
          </a>
          <button
            type="button"
            className="burger"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-controls="mobile-menu"
            onClick={() => window.dispatchEvent(new CustomEvent("tt:menu"))}
          >
            <Icon name="Menu" className="size-6" strokeWidth={1.3} />
          </button>
        </div>
      </div>
    </header>
  );
}
