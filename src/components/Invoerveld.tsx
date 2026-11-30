import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { alleenGetal } from "../lib/weekformulierDefaults";
import { t } from "../i18n";
import "./Invoerveld.css";

interface InvoerveldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function Invoerveld({ label, id, ...rest }: InvoerveldProps) {
  const veldId = id ?? label.toLowerCase().replace(/\s+/g, "-");
  return (
    <label className="invoerveld" htmlFor={veldId}>
      <span className="invoerveld-label">{label}</span>
      <input id={veldId} className="invoerveld-input" {...rest} />
    </label>
  );
}

interface TekstveldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export function Tekstveld({ label, id, ...rest }: TekstveldProps) {
  const veldId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <label className="invoerveld" htmlFor={veldId}>
      {label ? <span className="invoerveld-label">{label}</span> : null}
      <textarea id={veldId} className="invoerveld-input invoerveld-textarea" rows={3} {...rest} />
    </label>
  );
}

interface TemperatuurveldProps {
  id: string;
  label: string;
  value: string;
  onWijzig: (waarde: string) => void;
}

/**
 * Invoerveld voor temperaturen, met een ±-knop ernaast. Het numerieke
 * toetsenbord van Android heeft vaak geen minteken, dus zonder deze knop kun
 * je geen vriestemperatuur invullen.
 */
export function Temperatuurveld({ id, label, value, onWijzig }: TemperatuurveldProps) {
  const negatief = value.startsWith("-");
  return (
    <label className="invoerveld" htmlFor={id}>
      <span className="invoerveld-label">{label}</span>
      <span className="invoerveld-rij">
        <button
          type="button"
          className={`invoerveld-teken${negatief ? " invoerveld-teken-actief" : ""}`}
          aria-label={t.weekformulier.wisselTeken}
          aria-pressed={negatief}
          onClick={() => onWijzig(negatief ? value.slice(1) : "-" + value)}
        >
          ±
        </button>
        <input
          id={id}
          className="invoerveld-input"
          inputMode="decimal"
          value={value}
          onChange={(e) => onWijzig(alleenGetal(e.target.value, "temperatuur"))}
        />
      </span>
    </label>
  );
}
