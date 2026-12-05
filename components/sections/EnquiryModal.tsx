"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { EnquiryForm } from "./EnquiryForm";
import { Icon } from "@/components/Icon";

type Mode = "enquire" | "brochure" | "price" | "plans";
const MODES: Record<Mode, { sub: string; button: string }> = {
  enquire: { sub: "Enquiry", button: "Submit Enquiry" },
  brochure: { sub: "Brochure Request", button: "Get the Brochure" },
  price: { sub: "Price Request", button: "Get Price Details" },
  plans: { sub: "Floor Plan Request", button: "Get Floor Plans" },
};
function guess(el: HTMLElement): Mode {
  const t = (el.textContent || "").toLowerCase();
  if (/brochure/.test(t)) return "brochure";
  if (/plan/.test(t)) return "plans";
  if (/price/.test(t)) return "price";
  return "enquire";
}

/**
 * Enquiry popup. Opens from ANY `[data-modal]` element via a capture-phase click listener.
 * Optional on the trigger: data-mode="brochure|price|plans|enquire", data-unit="<index into unitOptions>".
 */
export function EnquiryModal() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>("enquire");
  const [unit, setUnit] = useState(0);
  const [key, setKey] = useState(0);
  const last = useRef<HTMLElement | null>(null);
  const box = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    last.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-modal]");
      if (!t || t.closest("#enquiry-modal")) return;
      e.preventDefault();
      last.current = t;
      const m = t.dataset.mode as Mode;
      setMode(m && m in MODES ? m : guess(t));
      setUnit(Number(t.dataset.unit) || 0);
      setKey((k) => k + 1);
      setOpen(true);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("click", onClick, true);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("keydown", onKey);
    };
  }, [close]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) setTimeout(() => box.current?.querySelector<HTMLInputElement>("input")?.focus(), 60);
  }, [open]);

  const m = MODES[mode];
  return (
    <div
      id="enquiry-modal"
      className={`modal${open ? " open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className="em" ref={box}>
        <button type="button" className="em-x" aria-label="Close" onClick={close}>
          <Icon name="X" className="size-4" strokeWidth={1.4} />
        </button>
        <div className="em-head">
          <span className="em-logo">
            <Image src="/icon-192.png" alt="" width={64} height={64} />
          </span>
          <div>
            <h2 id="modal-title" className="em-title">
              Trump Towers
            </h2>
            <span className="em-sub">{m.sub}</span>
          </div>
        </div>
        <EnquiryForm key={key} idPrefix="modal" defaultUnit={unit} submitLabel={m.button} />
      </div>
    </div>
  );
}
