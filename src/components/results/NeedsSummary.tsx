import type { ReactNode } from "react";
import { Button } from "../ui/Button";
import { Arrow } from "../ui/Arrow";
import { MiniChip } from "../ui/Chips";

/**
 * "Your routine · step N of 4", with an optional `aside` (the "Personalised by
 * AI" note, plus the model picker when it is active) sharing its row: eyebrow
 * left, aside right from `sm` up. On phones they stack, both left-aligned, with
 * the aside on top so the eyebrow stays directly above the heading it labels.
 */
export function ResultsEyebrow({ step, total = 4, aside }: { step: number; total?: number; aside?: ReactNode }) {
  return (
    <div className="mb-3 flex flex-col-reverse items-start gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
      <div className="flex items-center gap-2">
        <span className="font-mono text-[11.5px] tracking-[0.13em] uppercase text-ss-accent-ink">Your routine</span>
        <span className="flex gap-[5px]">
          {Array.from({ length: total }).map((_, i) => (
            <span key={i} className={`w-[6px] h-[6px] rounded-full ${i + 1 <= step ? "bg-ss-accent" : "bg-ss-track"}`} />
          ))}
        </span>
        <span className="font-mono text-[11.5px] text-ss-ink-faint">step {step} of {total}</span>
      </div>
      {aside}
    </div>
  );
}

export const resHeadlineClass =
  "font-head font-semibold text-[28px] leading-[1.12] tracking-[-0.025em] text-ss-ink m-0 mb-[10px] [text-wrap:balance]";
export const resIntroClass = "text-[15.5px] leading-[1.55] text-ss-ink-soft m-0 mb-[22px] [text-wrap:pretty]";

interface Chip { label: string; solid?: boolean }

export function NeedsSummary({
  chips, paragraph, needs, onContinue, onBack, aside,
}: {
  aside?: ReactNode;
  chips: Chip[];
  paragraph: ReactNode;
  needs: string[];
  onContinue: () => void;
  onBack: () => void;
}) {
  return (
    <div className="py-0.5">
      <ResultsEyebrow step={1} aside={aside} />
      <h1 className={resHeadlineClass}>What your skin needs</h1>

      <div className="flex flex-wrap gap-[7px] mb-5">
        {chips.map((c, i) => (
          <MiniChip key={i} solid={c.solid}>{c.label}</MiniChip>
        ))}
      </div>

      <p className="text-[16px] leading-[1.6] text-ss-ink m-0 mb-[22px] [text-wrap:pretty]">{paragraph}</p>

      <div className="px-5 py-[18px] rounded-2xl bg-ss-accent-tint border border-ss-accent">
        <div className="font-head font-semibold text-[16px] text-ss-ink tracking-[-0.01em] mb-[13px]">Your skin&rsquo;s priorities</div>
        <ul className="list-none m-0 p-0 grid gap-[10px]">
          {needs.map((n, i) => (
            <li key={i} className="flex gap-[11px] items-start">
              <span aria-hidden="true" className="shrink-0 mt-0.5 w-[18px] h-[18px] rounded-full bg-ss-accent flex items-center justify-center">
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                  <path d="M2.5 6.2L5 8.5L9.5 3.5" stroke="#f6faf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="flex-1 min-w-0 block text-[14.5px] leading-[1.45] text-ss-ink">{n}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col-reverse items-center gap-3 mt-6 min-[480px]:flex-row min-[480px]:justify-between">
        <Button variant="ghost" onClick={onBack}><Arrow back /> Back</Button>
        <Button onClick={onContinue}>Ingredients to look for <Arrow /></Button>
      </div>
    </div>
  );
}
