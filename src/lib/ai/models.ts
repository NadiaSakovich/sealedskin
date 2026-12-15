/**
 * The routine models the app offers: the one list both sides read.
 *
 * - The server (`/api/routine`) treats it as a whitelist: a requested model
 *   that is not here falls back to the env / provider default, so the client
 *   can never make us call an arbitrary model.
 * - The client's `ModelPicker` renders it, and HIDES ITSELF while the list has
 *   a single entry.
 *
 * So the picker is switched off, not removed. To bring it back, add a second
 * entry (and check the new model against the thinking-budget gotcha in
 * CLAUDE.md before shipping it). The first entry is the default.
 *
 * Deliberately zero imports, like `personas.ts`, so the client bundle can read
 * it without pulling in any server code.
 */
export const AI_MODELS: ReadonlyArray<{ id: string; label: string }> = [
  { id: "gemini-3.5-flash-lite", label: "3.5 Flash-Lite" },
  // Picker deactivated Dec 2026: one model is enough for now. To compare two
  // again, add the second here, e.g.:
  // { id: "gemini-4-hydrogen", label: "4 Hydrogen" },
];

export const DEFAULT_AI_MODEL = AI_MODELS[0].id;

export function isAllowedModel(id: unknown): id is string {
  return typeof id === "string" && AI_MODELS.some((m) => m.id === id);
}
