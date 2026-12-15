"use client";

import { AI_MODELS } from "@/lib/ai/models";

// A dev-facing switch to compare Gemini models on the results screens.
// Currently DEACTIVATED: it renders nothing while `AI_MODELS` (lib/ai/models.ts)
// lists a single model. Add a second model there to bring it back; nothing
// else needs to change.

export function ModelPicker({
  value,
  onChange,
  busy,
}: {
  value: string;
  onChange: (model: string) => void;
  busy: boolean;
}) {
  if (AI_MODELS.length < 2) return null;

  return (
    <label className="inline-flex items-center gap-2 font-mono text-[11px] text-ss-ink-faint">
      <span className="uppercase tracking-[0.08em]">Engine</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={busy}
        className="bg-ss-surface border border-ss-hairline rounded-[8px] px-2 py-1 text-[12px] text-ss-ink cursor-pointer disabled:cursor-wait disabled:opacity-60"
      >
        {AI_MODELS.map((m) => (
          <option key={m.id} value={m.id}>
            {m.label}
          </option>
        ))}
      </select>
      {busy && <span className="text-ss-accent-ink">rebuilding…</span>}
    </label>
  );
}
