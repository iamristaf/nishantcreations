"use client";

import { useState } from "react";
import { publishContent } from "@/app/studio-access/actions";

type Json = null | boolean | number | string | Json[] | { [field: string]: Json };

function readableName(name: string) {
  const words = name.replace(/([a-z])([A-Z])/g, "$1 $2");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function Fields({ name, value, change }: { name: string; value: Json; change: (value: Json) => void }) {
  if (Array.isArray(value)) {
    return (
      <fieldset className="grid min-w-0 gap-3">
        <legend className="form-label">{name}</legend>
        {value.map((item, index) => (
          <div className="grid min-w-0 gap-2 rounded-lg border border-rule p-3 dark:border-night-rule" key={index}>
            <Fields name={`Item ${index + 1}`} value={item} change={(next) => change(value.map((previous, i) => i === index ? next : previous))} />
            <button type="button" className="studio-text-link justify-self-start text-sm" onClick={() => change(value.filter((_, i) => i !== index))}>Remove item {index + 1}</button>
          </div>
        ))}
        {value.length > 0 && (
          <button type="button" className="btn-secondary justify-self-start" onClick={() => change([...value, value[value.length - 1]])}>
            Duplicate last item
          </button>
        )}
      </fieldset>
    );
  }

  if (value && typeof value === "object") {
    return (
      <details open className="min-w-0 rounded-lg border border-rule px-3 py-2 dark:border-night-rule">
        <summary className="cursor-pointer text-sm font-semibold">{name}</summary>
        <div className="mt-3 grid gap-3">
          {Object.entries(value).map(([field, current]) => (
            <Fields key={field} name={readableName(field)} value={current} change={(next) => change({ ...value, [field]: next })} />
          ))}
        </div>
      </details>
    );
  }

  if (typeof value === "boolean") {
    return <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={value} onChange={(event) => change(event.target.checked)} />{name}</label>;
  }

  return (
    <label className="form-label">
      {name}
      {typeof value === "string" && value.length > 120 ? (
        <textarea className="form-textarea mt-1.5" rows={3} value={value} onChange={(event) => change(event.target.value)} />
      ) : (
        <input className="form-input mt-1.5" type={typeof value === "number" ? "number" : "text"} value={value ?? ""}
          onChange={(event) => change(typeof value === "number" ? Number(event.target.value) : event.target.value)} />
      )}
    </label>
  );
}

export function ContentEditor({
  contentKey,
  initial,
  initialRevision,
  legalKeys,
}: {
  contentKey: string;
  initial: string;
  initialRevision: number;
  legalKeys?: string[];
}) {
  const [text, setText] = useState(initial);
  const [revision, setRevision] = useState(initialRevision);
  const [jsonMode, setJsonMode] = useState(Boolean(legalKeys));
  const [pending, setPending] = useState(false);
  const [reset, setReset] = useState(false);
  const [status, setStatus] = useState({ message: "", error: false });

  let document: Json | undefined;
  try { document = JSON.parse(text) as Json; } catch { /* The JSON editor preserves incomplete edits. */ }

  async function save(restore: boolean) {
    setPending(true);
    setStatus({ message: "", error: false });
    try {
      const result = await publishContent(contentKey, revision, text, restore);
      if (result.error || !result.saved) {
        setStatus({ message: result.error || "The content couldn’t be published.", error: true });
        return;
      }
      setText(result.saved.text);
      setRevision(result.saved.revision);
      setReset(false);
      setStatus({ message: restore ? "Original content restored." : "Changes published.", error: false });
    } catch {
      setStatus({ message: "Publishing failed. If you were signed out, sign in again.", error: true });
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="grid min-w-0 gap-5" onSubmit={(event) => { event.preventDefault(); void save(false); }}>
      <fieldset className="grid min-w-0 gap-5" disabled={pending}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-ink-muted dark:text-night-muted">Revision {revision}</p>
          <button type="button" className="btn-secondary" disabled={jsonMode && document === undefined} onClick={() => setJsonMode(!jsonMode)}>
            {jsonMode ? "Edit fields" : "Edit JSON"}
          </button>
        </div>
        {legalKeys && (
          <div className="flex flex-wrap items-center gap-2">
            <label className="form-label m-0">
              Add a policy
              <select className="form-select mt-1" value="" onChange={(event) => {
                if (!event.target.value || !document || typeof document !== "object" || Array.isArray(document)) return;
                setText(JSON.stringify({ ...document, [event.target.value]: { title: "", description: "", sections: [{ title: "", body: "" }] } }, null, 2));
                setJsonMode(false);
              }}>
                <option value="">Select a policy</option>
                {legalKeys.map((key) => (
                  <option key={key} disabled={Boolean(document && typeof document === "object" && Object.hasOwn(document, key))} value={key}>
                    {readableName(key)}
                  </option>
                ))}
              </select>
            </label>
          </div>
        )}
        {jsonMode || document === undefined ? (
          <label className="form-label">
            Content JSON
            <textarea className="form-textarea mt-1.5 font-mono text-sm" spellCheck={false} rows={18} value={text} onChange={(event) => setText(event.target.value)} />
          </label>
        ) : (
          <Fields name="Content" value={document} change={(next) => setText(JSON.stringify(next, null, 2))} />
        )}
        <div className="flex flex-wrap gap-3">
          <button type="submit" className="btn-primary">{pending ? "Publishing…" : "Publish changes"}</button>
          <button type="button" className="btn-secondary" onClick={() => setReset(!reset)}>Restore original content</button>
        </div>
        {reset && (
          <div className="auth-panel" role="group" aria-label="Restore original content">
            <p>Restore this section to the original content bundled with the website?</p>
            <button type="button" className="btn-secondary justify-self-start" onClick={() => void save(true)}>Yes, restore original content</button>
          </div>
        )}
      </fieldset>
      {status.message && <p role={status.error ? "alert" : "status"} className={`whitespace-pre-line ${status.error ? "error-text" : "text-sm"}`}>{status.message}</p>}
    </form>
  );
}
