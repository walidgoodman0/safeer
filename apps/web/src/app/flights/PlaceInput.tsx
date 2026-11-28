"use client";
import { useEffect, useId, useRef, useState } from "react";

type Place = { code: string; label: string; type: string };

/** Accessible combobox: type a city in Arabic or English, pick it, submits the IATA code. */
export function PlaceInput({ name, label, defaultCode, placeholder, required }: { name: string; label: string; defaultCode?: string; placeholder: string; required?: boolean }) {
  const [text, setText] = useState(defaultCode ?? "");
  const [code, setCode] = useState(defaultCode ?? "");
  const [items, setItems] = useState<Place[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const listId = useId();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);
    if (text.length < 2 || text === code) { setItems([]); return; }
    timer.current = setTimeout(async () => {
      try {
        const r = await fetch(`/api/flights/places?q=${encodeURIComponent(text)}`);
        const j = await r.json();
        setItems(j.data ?? []); setOpen(true); setActive(-1);
      } catch { setItems([]); }
    }, 250);
  }, [text, code]);

  function pick(p: Place) { setText(p.label); setCode(p.code); setOpen(false); }

  return (
    <label className="relative flex flex-col gap-2 font-bold">
      {label}
      <input
        role="combobox" aria-expanded={open && items.length > 0} aria-controls={listId} aria-autocomplete="list"
        value={text} required={required} placeholder={placeholder} autoComplete="off"
        onChange={(e) => { setText(e.target.value); setCode(/^[a-z]{3}$/i.test(e.target.value) ? e.target.value.toUpperCase() : ""); }}
        onKeyDown={(e) => {
          if (!open || !items.length) return;
          if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(items.length - 1, a + 1)); }
          if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
          if (e.key === "Enter" && active >= 0) { e.preventDefault(); pick(items[active]); }
          if (e.key === "Escape") setOpen(false);
        }}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        className="field font-normal"
      />
      <input type="hidden" name={name} value={code} />
      {open && items.length > 0 && (
        <ul id={listId} role="listbox" className="absolute top-full z-30 mt-1 max-h-72 w-full overflow-auto rounded-xl border border-night-line2 bg-night-surface p-1 font-normal shadow-lift">
          {items.map((p, i) => (
            <li key={p.code + p.type} role="option" aria-selected={i === active}
              onMouseDown={(e) => { e.preventDefault(); pick(p); }}
              className={`cursor-pointer rounded-lg px-3 py-2.5 ${i === active ? "bg-violet/25" : "hover:bg-night-soft"}`}>{p.label}</li>
          ))}
        </ul>
      )}
    </label>
  );
}
