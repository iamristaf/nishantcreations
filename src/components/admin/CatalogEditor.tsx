"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { deleteCatalogAction, saveCatalogAction } from "@/app/studio-access/catalog/actions";
import { catalogSpecs, catalogDefaults, type catalogMeta } from "@/lib/admin/specs";
import { slugify } from "@/lib/catalog/schemas";
import { FormBuilder, prune, type FieldErrors } from "./FormBuilder";

type Kind = keyof typeof catalogMeta;

export function CatalogEditor({ kind, originalId, initial, singular }: {
  kind: Kind; originalId: string | null; initial?: Record<string, unknown>; singular: string;
}) {
  const router = useRouter();
  const creating = originalId === null;
  const [value, setValue] = useState<Record<string, unknown>>(initial ?? catalogDefaults[kind]);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [notice, setNotice] = useState<{ text: string; error?: boolean }>({ text: "" });
  const [busy, setBusy] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [idTouched, setIdTouched] = useState(false);
  const spec = catalogSpecs[kind];

  function change(next: Record<string, unknown>) {
    // New items: keep the URL name in step with the title/name until it is edited by hand.
    const idField = spec.find((f) => "slugFrom" in f && f.slugFrom);
    if (creating && idField && "slugFrom" in idField && idField.slugFrom) {
      if (next[idField.name] !== value[idField.name]) setIdTouched(true);
      else if (!idTouched) next = { ...next, [idField.name]: slugify(String(next[idField.slugFrom] ?? "")) };
    }
    setValue(next);
  }

  async function save() {
    setBusy(true); setErrors({}); setNotice({ text: "" });
    try {
      const result = await saveCatalogAction(kind, originalId, prune(value));
      if (!result.ok) {
        setErrors(result.errors ?? {});
        setNotice({ text: result.error ?? "The changes couldn’t be saved.", error: true });
        return;
      }
      router.push(`/studio-access/catalog/${kind}`);
      router.refresh();
    } catch {
      setNotice({ text: "Saving failed. If you were signed out, sign in again.", error: true });
    } finally { setBusy(false); }
  }

  async function remove() {
    if (!originalId) return;
    setBusy(true);
    const result = await deleteCatalogAction(kind, originalId);
    if (!result.ok) { setNotice({ text: result.error ?? "Couldn’t delete.", error: true }); setBusy(false); return; }
    router.push(`/studio-access/catalog/${kind}`);
    router.refresh();
  }

  return (
    <form className="grid gap-6" onSubmit={(e) => { e.preventDefault(); void save(); }}>
      <div className="admin-card">
        <FormBuilder fields={spec} value={value} onChange={change} errors={errors} mode={creating ? "create" : "edit"} />
      </div>
      <div className="fb-actions">
        <button type="submit" className="btn-primary" disabled={busy}>{busy ? "Saving…" : creating ? `Add ${singular}` : "Save changes"}</button>
        <Link href={`/studio-access/catalog/${kind}`} className="btn-secondary" prefetch={false}>Cancel</Link>
        {!creating && (
          confirmDelete ? (
            <span className="fb-confirm">Delete this {singular} permanently?
              <button type="button" className="btn-secondary fb-danger-btn" disabled={busy} onClick={() => void remove()}>Yes, delete</button>
              <button type="button" className="btn-secondary" onClick={() => setConfirmDelete(false)}>Keep</button>
            </span>
          ) : <button type="button" className="btn-secondary fb-danger-btn ml-auto" onClick={() => setConfirmDelete(true)}><Trash2 size={16} /> Delete</button>
        )}
      </div>
      {notice.text && <p role={notice.error ? "alert" : "status"} className={notice.error ? "error-text" : "text-sm"}>{notice.text}</p>}
    </form>
  );
}
