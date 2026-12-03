"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, ImagePlus, Plus, Trash2 } from "lucide-react";
import { coverUrl } from "@/components/BookCover";
import { imageUploadsEnabled, uploadImageToCloudinary } from "@/lib/cloudinary";
import type { Field } from "@/lib/admin/specs";

type Obj = Record<string, unknown>;
export type FieldErrors = Record<string, string>;

/** Removes empty strings and empty objects so optional fields validate. */
export function prune(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(prune);
  if (value && typeof value === "object") {
    const out: Obj = {};
    for (const [key, child] of Object.entries(value as Obj)) {
      const cleaned = prune(child);
      if (cleaned === "" || cleaned === undefined || (cleaned && typeof cleaned === "object" && !Array.isArray(cleaned) && Object.keys(cleaned).length === 0)) continue;
      out[key] = cleaned;
    }
    return out;
  }
  return value;
}

function blank(fields: Field[]): Obj {
  const out: Obj = {};
  for (const f of fields) {
    if (f.type === "checkbox") out[f.name] = false;
    else if (f.type === "list" || f.type === "strings") out[f.name] = [];
    else if (f.type === "group") { if (f.name) out[f.name] = blank(f.fields); else Object.assign(out, blank(f.fields)); }
    else if (f.type === "select") out[f.name] = f.options[0];
    else out[f.name] = "";
  }
  return out;
}

/** ISO (any offset) -> "YYYY-MM-DDTHH:mm" in India time for <input type="datetime-local">. */
function toLocal(iso: string) {
  const time = Date.parse(iso);
  return Number.isNaN(time) ? "" : new Date(time + 5.5 * 3600_000).toISOString().slice(0, 16);
}
const fromLocal = (local: string) => (local ? `${local}:00+05:30` : "");

function Help({ text }: { text?: string }) {
  return text ? <p className="fb-help">{text}</p> : null;
}

function ErrorText({ message }: { message?: string }) {
  return message ? <p role="alert" className="error-text">{message}</p> : null;
}

function ImageField({ value, onChange, invalid }: { value: string; onChange: (v: string) => void; invalid: boolean }) {
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  async function pick(file?: File) {
    if (!file) return;
    setBusy(true); setProblem("");
    try { onChange(await uploadImageToCloudinary(file)); } catch (e) { setProblem(e instanceof Error ? e.message : "Upload failed."); } finally { setBusy(false); }
  }
  return (
    <div className="fb-image">
      {value ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={coverUrl(value)} alt="" className="fb-thumb" /> : <span className="fb-thumb fb-thumb-empty" aria-hidden="true"><ImagePlus size={20} /></span>}
      <div className="grid min-w-0 flex-1 gap-2">
        <input className="form-input" value={value} onChange={(e) => onChange(e.target.value)} placeholder="https://… or /books/cover.jpg" aria-invalid={invalid} />
        {imageUploadsEnabled && (
          <label className="btn-secondary cursor-pointer justify-self-start !min-h-9 !px-3 !py-1.5">
            {busy ? "Uploading…" : "Upload image"}
            <input type="file" accept="image/*" hidden disabled={busy} onChange={(e) => void pick(e.target.files?.[0])} />
          </label>
        )}
        <ErrorText message={problem} />
      </div>
    </div>
  );
}

export function FormBuilder({ fields, value, onChange, errors = {}, path = "", mode = "edit" }: {
  fields: Field[]; value: Obj; onChange: (next: Obj) => void; errors?: FieldErrors; path?: string; mode?: "create" | "edit";
}) {
  const set = (name: string, next: unknown) => onChange({ ...value, [name]: next });
  const at = (name: string) => (path ? `${path}.${name}` : name);

  return (
    <div className="fb-fields">
      {fields.map((f, index) => {
        const key = `${f.name}-${index}`;
        if (f.type === "group") {
          const child = f.name ? ((value[f.name] as Obj | undefined) ?? {}) : value;
          return (
            <fieldset key={key} className="fb-group">
              <legend>{f.label}</legend>
              <Help text={f.help} />
              <FormBuilder fields={f.fields} mode={mode} errors={errors}
                path={f.name ? at(f.name) : path} value={child}
                onChange={(next) => f.name ? set(f.name, next) : onChange(next)} />
            </fieldset>
          );
        }
        if (f.type === "list") {
          const items = (value[f.name] as Obj[] | undefined) ?? [];
          const canAdd = f.max === undefined || items.length < f.max;
          const canRemove = items.length > (f.min ?? 0);
          const update = (next: Obj[]) => set(f.name, next);
          const move = (i: number, d: number) => { const next = [...items]; [next[i], next[i + d]] = [next[i + d], next[i]]; update(next); };
          return (
            <fieldset key={key} className="fb-group">
              <legend>{f.label} <span className="fb-count">{items.length}</span></legend>
              <Help text={f.help} />
              <ErrorText message={errors[at(f.name)]} />
              {items.length === 0 && <p className="fb-empty">No {f.itemLabel}s yet.</p>}
              <ol className="fb-list">
                {items.map((item, i) => (
                  <li key={i} className="fb-item">
                    <div className="fb-item-head">
                      <strong>{f.itemLabel.charAt(0).toUpperCase() + f.itemLabel.slice(1)} {i + 1}</strong>
                      <span>
                        <button type="button" className="fb-icon" aria-label="Move up" disabled={i === 0} onClick={() => move(i, -1)}><ChevronUp size={16} /></button>
                        <button type="button" className="fb-icon" aria-label="Move down" disabled={i === items.length - 1} onClick={() => move(i, 1)}><ChevronDown size={16} /></button>
                        <button type="button" className="fb-icon fb-danger" aria-label={`Remove ${f.itemLabel}`} disabled={!canRemove} onClick={() => update(items.filter((_, j) => j !== i))}><Trash2 size={16} /></button>
                      </span>
                    </div>
                    <FormBuilder fields={f.fields} mode={mode} errors={errors} path={`${at(f.name)}.${i}`} value={item}
                      onChange={(next) => update(items.map((old, j) => j === i ? next : old))} />
                  </li>
                ))}
              </ol>
              {canAdd && <button type="button" className="btn-secondary justify-self-start !min-h-9" onClick={() => update([...items, blank(f.fields)])}><Plus size={16} /> Add {f.itemLabel}</button>}
            </fieldset>
          );
        }
        if (f.type === "strings") {
          const items = (value[f.name] as string[] | undefined) ?? [];
          return (
            <fieldset key={key} className="fb-group">
              <legend>{f.label} <span className="fb-count">{items.length}</span></legend>
              <Help text={f.help} />
              <ErrorText message={errors[at(f.name)]} />
              {items.map((text, i) => (
                <div key={i} className="flex gap-2">
                  <input className="form-input" value={text} aria-label={`${f.itemLabel} ${i + 1}`} onChange={(e) => set(f.name, items.map((o, j) => j === i ? e.target.value : o))} />
                  <button type="button" className="fb-icon fb-danger" aria-label={`Remove ${f.itemLabel}`} onClick={() => set(f.name, items.filter((_, j) => j !== i))}><Trash2 size={16} /></button>
                </div>
              ))}
              <button type="button" className="btn-secondary justify-self-start !min-h-9" onClick={() => set(f.name, [...items, ""])}><Plus size={16} /> Add {f.itemLabel}</button>
            </fieldset>
          );
        }
        if (f.type === "checkbox") {
          return (
            <label key={key} className="fb-check">
              <input type="checkbox" checked={Boolean(value[f.name])} onChange={(e) => set(f.name, e.target.checked)} />
              <span>{f.label}<Help text={f.help} /></span>
            </label>
          );
        }
        const error = errors[at(f.name)];
        const locked = f.type !== "select" && f.lockOnEdit && mode === "edit";
        return (
          <div key={key} className="fb-field">
            <label className="form-label" htmlFor={`fb-${at(f.name)}`}>{f.label}{"required" in f && f.required && <span className="fb-req" aria-hidden="true"> *</span>}</label>
            {f.type === "textarea" ? (
              <textarea id={`fb-${at(f.name)}`} className="form-textarea" rows={f.rows ?? 3} value={String(value[f.name] ?? "")} placeholder={f.placeholder} aria-invalid={Boolean(error)} onChange={(e) => set(f.name, e.target.value)} />
            ) : f.type === "select" ? (
              <select id={`fb-${at(f.name)}`} className="form-select" value={String(value[f.name] ?? "")} onChange={(e) => set(f.name, e.target.value)}>
                {f.options.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : f.type === "datetime" ? (
              <input id={`fb-${at(f.name)}`} className="form-input" type="datetime-local" value={toLocal(String(value[f.name] ?? ""))}
                aria-invalid={Boolean(error)} onChange={(e) => set(f.name, fromLocal(e.target.value))} />
            ) : f.type === "image" ? (
              <ImageField value={String(value[f.name] ?? "")} invalid={Boolean(error)} onChange={(v) => set(f.name, v)} />
            ) : (
              <input id={`fb-${at(f.name)}`} className="form-input" type={f.type === "number" ? "number" : f.type === "url" ? "url" : "text"} disabled={locked}
                value={String(value[f.name] ?? "")} placeholder={f.placeholder} aria-invalid={Boolean(error)}
                onChange={(e) => set(f.name, f.type === "number" ? (e.target.value === "" ? "" : Number(e.target.value)) : e.target.value)} />
            )}
            <Help text={f.help} />
            <ErrorText message={error} />
          </div>
        );
      })}
    </div>
  );
}
