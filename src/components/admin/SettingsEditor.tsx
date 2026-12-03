"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { saveSettingAction } from "@/app/studio-access/catalog/actions";
import { settingsSpecs } from "@/lib/admin/specs";
import { FormBuilder, prune, type FieldErrors } from "./FormBuilder";

export function SettingsEditor({ contentKey, initial, revision: initialRevision }: {
  contentKey: keyof typeof settingsSpecs; initial: Record<string, unknown>; revision: number;
}) {
  const router = useRouter();
  const [value, setValue] = useState(initial);
  const [revision, setRevision] = useState(initialRevision);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [notice, setNotice] = useState<{ text: string; error?: boolean }>({ text: "" });
  const [busy, setBusy] = useState(false);

  async function save() {
    setBusy(true); setErrors({}); setNotice({ text: "" });
    try {
      const result = await saveSettingAction(contentKey, revision, prune(value));
      if (!result.ok) {
        setErrors(result.errors ?? {});
        setNotice({ text: result.error ?? "The changes couldn’t be saved.", error: true });
        return;
      }
      setRevision(result.revision ?? revision + 1);
      setNotice({ text: "Saved. The website is updated." });
      router.refresh();
    } catch {
      setNotice({ text: "Saving failed. If you were signed out, sign in again.", error: true });
    } finally { setBusy(false); }
  }

  return (
    <form className="grid gap-5" onSubmit={(e) => { e.preventDefault(); void save(); }}>
      <FormBuilder fields={settingsSpecs[contentKey]} value={value} onChange={setValue} errors={errors} />
      <div className="fb-actions fb-sticky">
        <button type="submit" className="btn-primary" disabled={busy}>{busy ? "Saving…" : "Save changes"}</button>
        {notice.text && <p role={notice.error ? "alert" : "status"} className={notice.error ? "error-text !mt-0" : "text-sm"}>{notice.text}</p>}
      </div>
    </form>
  );
}
