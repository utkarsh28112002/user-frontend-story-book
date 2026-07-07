import { useId, useMemo, useState, type ReactNode } from "react";
import { FileText, IndianRupee, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { NumberInput } from "@/components/atoms/NumberInput";
import { Slider } from "@/components/atoms/Slider";
import { Select } from "@/components/atoms/Select";
import { Button } from "@/components/atoms/Button";
import { CapacityMeter } from "@/components/molecules/CapacityMeter";
import { Card } from "@/components/molecules/Card";

/**
 * FeeCalculator — the Super Schools Section-80C preschool tax-savings calculator.
 *
 * A real, live-computing organism: a control panel (tax-regime + slab `Select`s,
 * class preset chips, a `NumberInput` ⇄ `Slider` synced annual-tuition field, a
 * children toggle and an "other 80C used" `Slider`) drives a **sticky result
 * panel** that recomputes on every change — headline savings, an itemised
 * breakdown, a `CapacityMeter` of how the ₹1,50,000 limit is used, and the
 * effective (post-benefit) tuition.
 *
 * ### Formula (FY 2025-26)
 * `totalTuition = tuition × children` · `roomLeft = max(0, 1,50,000 − other80C)` ·
 * `eligible = oldRegime ? min(totalTuition, roomLeft) : 0` ·
 * `saving = round(eligible × slab × 1.04 cess)` · `effective = totalTuition − saving`.
 *
 * ### Zero-state
 * On the **new regime** Section 80C doesn't apply: the result hero and meter swap
 * to a muted grey, the slab/other-80C inputs dim, and a heads-up note appears.
 *
 * ### Accessibility
 * Every control is labelled; the class/children chip rows are `role="group"` with
 * `aria-pressed` chips; the result region is an `aria-live="polite"` landmark so
 * screen readers hear the updated saving.
 */

/** A tax slab option (old-regime marginal rate). */
export interface FeeCalculatorSlab {
  /** Marginal rate as a fraction, e.g. `0.3` for 30%. */
  rate: number;
  label: string;
}

/** A class preset chip that sets a typical annual tuition figure. */
export interface FeeCalculatorPreset {
  label: string;
  /** Typical annual tuition in rupees. */
  tuition: number;
  /** Short caption under the label, e.g. "₹5.0L". */
  note?: string;
}

export interface FeeCalculatorProps {
  /** Combined 80C cap (denominator). Defaults to ₹1,50,000. */
  cap?: number;
  /** Health & education cess multiplier. Defaults to 1.04 (4%). */
  cess?: number;
  /** Class preset chips. Defaults to Playgroup / Nursery / LKG / UKG. */
  presets?: FeeCalculatorPreset[];
  /** Old-regime slab options. Defaults to 5% / 20% / 30%. */
  slabs?: FeeCalculatorSlab[];
  /** Initial annual tuition (rupees). Defaults to ₹5,00,000. */
  defaultTuition?: number;
  /** Upper bound for the tuition field. Defaults to ₹20,00,000. */
  maxTuition?: number;
  /** Upper bound for the tuition slider. Defaults to ₹10,00,000. */
  sliderMax?: number;
  /** Fired whenever the estimated saving recomputes. */
  onChange?: (result: FeeCalculatorResult) => void;
  className?: string;
}

/** The computed snapshot emitted by `onChange`. */
export interface FeeCalculatorResult {
  regime: "old" | "new";
  totalTuition: number;
  roomLeft: number;
  eligible: number;
  rate: number;
  saving: number;
  effective: number;
}

const DEFAULT_PRESETS: FeeCalculatorPreset[] = [
  { label: "Playgroup", tuition: 450000, note: "₹4.5L" },
  { label: "Nursery", tuition: 500000, note: "₹5.0L" },
  { label: "LKG", tuition: 550000, note: "₹5.5L" },
  { label: "UKG", tuition: 600000, note: "₹6.0L" }
];

const DEFAULT_SLABS: FeeCalculatorSlab[] = [
  { rate: 0.05, label: "5%" },
  { rate: 0.2, label: "20%" },
  { rate: 0.3, label: "30%" }
];

/** Indian-rupee grouping, no decimals — e.g. 150000 → "₹1,50,000". */
function formatINR(value: number): string {
  return "₹" + Math.round(value).toLocaleString("en-IN");
}

/** Field wrapper — small caps label + optional inline note, then the control. */
function Field({
  label,
  note,
  dimmed,
  children
}: {
  label: string;
  note?: string;
  dimmed?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={cn("transition-opacity", dimmed && "pointer-events-none opacity-45")}>
      <div className="mb-2.5 flex items-baseline justify-between gap-3">
        <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-ink-3">
          {label}
        </span>
        {note && <span className="text-[11px] font-medium text-ink-4">{note}</span>}
      </div>
      {children}
    </div>
  );
}

/** A single preset / toggle chip. */
function Chip({
  active,
  onClick,
  children
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "rounded-lg border px-2 py-2.5 text-center text-[13px] font-semibold leading-tight transition-colors outline-none",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",
        active
          ? "border-primary bg-accent text-primary ring-1 ring-inset ring-primary"
          : "border-input bg-card text-ink-2 hover:border-primary hover:text-primary"
      )}
    >
      {children}
    </button>
  );
}

export function FeeCalculator({
  cap = 150000,
  cess = 1.04,
  presets = DEFAULT_PRESETS,
  slabs = DEFAULT_SLABS,
  defaultTuition = 500000,
  maxTuition = 2000000,
  sliderMax = 1000000,
  onChange,
  className
}: FeeCalculatorProps) {
  const headingId = useId();
  const [regime, setRegime] = useState<"old" | "new">("old");
  const [tuition, setTuition] = useState(defaultTuition);
  const [kids, setKids] = useState<1 | 2>(1);
  const [slab, setSlab] = useState(slabs[slabs.length - 1]?.rate ?? 0.3);
  const [other, setOther] = useState(0);

  const isOld = regime === "old";

  const result = useMemo<FeeCalculatorResult>(() => {
    const totalTuition = tuition * kids;
    const roomLeft = Math.max(0, cap - other);
    const eligible = isOld ? Math.min(totalTuition, roomLeft) : 0;
    const saving = isOld ? Math.round(eligible * slab * cess) : 0;
    const effective = isOld && saving > 0 ? totalTuition - saving : totalTuition;
    return { regime, totalTuition, roomLeft, eligible, rate: slab, saving, effective };
  }, [tuition, kids, other, slab, isOld, regime, cap, cess]);

  // Notify parent without an effect (render-phase-safe memo dependency snapshot).
  const [prevKey, setPrevKey] = useState("");
  const key = `${result.regime}:${result.saving}:${result.effective}:${result.eligible}`;
  if (onChange && key !== prevKey) {
    setPrevKey(key);
    onChange(result);
  }

  const otherInCap = Math.min(other, cap);
  const effRatePct = Math.round(slab * cess * 100 * 10) / 10;

  const setTuitionValue = (value: number) => setTuition(Math.min(value, maxTuition));

  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        "mx-auto grid max-w-5xl grid-cols-1 items-start gap-5 lg:grid-cols-[1.35fr_0.95fr]",
        className
      )}
    >
      {/* ------------------------------ CONTROLS ------------------------------ */}
      <Card variant="raised" className="overflow-hidden">
        <div className="flex items-center gap-3 border-b border-line/70 p-5">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[11px] bg-accent text-primary">
            <FileText className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <h2 id={headingId} className="text-[17px] font-bold tracking-[-0.02em] text-foreground">
              Your details
            </h2>
            <p className="mt-0.5 text-[12.5px] text-ink-3">Everything updates live as you change it.</p>
          </div>
        </div>

        <div className="flex flex-col gap-6 p-5">
          {/* Tax regime */}
          <Field label="Which tax regime are you on?">
            <Select
              aria-label="Tax regime"
              value={regime}
              onValueChange={(v) => setRegime(v as "old" | "new")}
              hint={
                isOld
                  ? "Old regime allows Section 80C deductions."
                  : "New regime has no 80C — lower slab rates instead."
              }
              options={[
                { label: "Old regime — allows 80C", value: "old" },
                { label: "New regime — no 80C", value: "new" }
              ]}
            />
          </Field>

          {/* Child's class presets */}
          <Field label="Your child's class" note="sets a typical tuition figure">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Child's class">
              {presets.map((p) => (
                <Chip
                  key={p.label}
                  active={tuition === p.tuition}
                  onClick={() => setTuitionValue(p.tuition)}
                >
                  {p.label}
                  {p.note && <span className="mt-0.5 block text-[11px] font-semibold text-ink-4">{p.note}</span>}
                </Chip>
              ))}
            </div>
          </Field>

          {/* Annual tuition — NumberInput ⇄ Slider */}
          <Field label="Annual tuition fee" note="edit if yours is different">
            <NumberInput
              aria-label="Annual tuition fee in rupees"
              prefix="₹"
              value={tuition}
              min={0}
              max={maxTuition}
              step={5000}
              onValueChange={setTuitionValue}
            />
            <div className="mt-4">
              <Slider
                aria-label="Annual tuition slider"
                value={Math.min(tuition, sliderMax)}
                min={0}
                max={sliderMax}
                step={5000}
                onValueChange={setTuitionValue}
                formatValue={formatINR}
                scale={{ min: "₹0", mid: "₹5L", max: "₹10L+" }}
              />
            </div>
            <p className="mt-2 text-xs text-ink-4">
              Use the tuition figure only — not admission, transport, meals or activities.
            </p>
          </Field>

          {/* Children */}
          <Field label="Children in preschool" note="80C covers up to two">
            <div className="grid grid-cols-2 gap-2" role="group" aria-label="Number of children">
              <Chip active={kids === 1} onClick={() => setKids(1)}>1 child</Chip>
              <Chip active={kids === 2} onClick={() => setKids(2)}>2 children</Chip>
            </div>
          </Field>

          {/* Tax slab */}
          <Field label="Your income-tax slab" note="old regime rate" dimmed={!isOld}>
            <Select
              aria-label="Income-tax slab"
              value={String(slab)}
              onValueChange={(v) => setSlab(Number(v))}
              disabled={!isOld}
              options={slabs.map((s) => ({ label: `${s.label} slab`, value: String(s.rate) }))}
            />
          </Field>

          {/* Other 80C used */}
          <Field label="Other 80C investments you already have" dimmed={!isOld}>
            <div className="mb-2 flex items-baseline justify-between gap-3">
              <span className="tabular text-[18px] font-extrabold text-foreground">{formatINR(other)}</span>
              <span
                className={cn(
                  "text-[12px] font-bold",
                  result.roomLeft === 0 ? "text-destructive" : "text-success"
                )}
              >
                {result.roomLeft === 0
                  ? "Your ₹1,50,000 limit is fully used"
                  : `${formatINR(result.roomLeft)} of your limit is free`}
              </span>
            </div>
            <Slider
              aria-label="Other 80C investments already made"
              variant="success"
              value={other}
              min={0}
              max={cap}
              step={5000}
              disabled={!isOld}
              onValueChange={setOther}
              formatValue={formatINR}
              scale={{ min: "₹0", mid: "₹75K", max: "₹1.5L" }}
            />
            <p className="mt-2 text-xs text-ink-4">
              PF, PPF, ELSS, insurance and home-loan principal all share the same ₹1.5L cap.
            </p>
          </Field>
        </div>
      </Card>

      {/* ------------------------------ RESULT (sticky) ------------------------------ */}
      <div className="grid gap-4 lg:sticky lg:top-4">
        <Card
          variant="raised"
          className="overflow-hidden"
          role="region"
          aria-live="polite"
          aria-label="Estimated tax saving"
        >
          {/* Headline */}
          <div
            className={cn(
              "relative overflow-hidden px-6 py-7 text-white",
              isOld ? "bg-success" : "bg-slate-500"
            )}
          >
            <span
              aria-hidden
              className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/10"
            />
            <p className="relative text-[12.5px] font-semibold opacity-90">You could save up to</p>
            <p className="tabular relative my-1 text-[clamp(2rem,6vw,2.75rem)] font-extrabold leading-none">
              {formatINR(result.saving)}
            </p>
            <p className="relative text-[12.5px] opacity-90">
              {isOld
                ? "this year, on tuition under Section 80C"
                : "Section 80C does not apply on the new regime"}
            </p>
          </div>

          {/* Breakdown */}
          <div className="px-5 py-4 text-[13.5px] text-ink-2">
            <Row label="Annual tuition" value={`${formatINR(result.totalTuition)}${kids === 2 ? " (2 kids)" : ""}`} />
            <Row
              label="Room left in your 80C limit"
              sub={other === 0 ? "Full ₹1,50,000 available" : `${formatINR(other)} already used by other 80C`}
              value={formatINR(result.roomLeft)}
            />
            <Row
              label="Tuition eligible this year"
              sub="lower of tuition and room left"
              value={isOld ? formatINR(result.eligible) : "₹0"}
            />
            <Row label="Your slab + cess" value={`${Math.round(slab * 100)}% + 4% cess`} />
            <div className="mt-1 flex items-center justify-between gap-3 border-t border-line pt-3.5">
              <span className="font-semibold text-foreground">Estimated tax saved</span>
              <span className="tabular text-[16px] font-bold text-success">{formatINR(result.saving)}</span>
            </div>
          </div>

          {/* Capacity meter */}
          <div className="px-5 pb-5">
            <CapacityMeter
              title="How your ₹1.5L 80C limit is used"
              total={cap}
              inactive={!isOld}
              showUnused
              segments={[
                { label: "Tuition", value: isOld ? result.eligible : 0, color: "success" },
                { label: "Other 80C", value: otherInCap, color: "primary-soft" }
              ]}
              note={
                !isOld ? (
                  <span>
                    <b className="font-extrabold">Heads up:</b> Section 80C isn't available under the
                    new tax regime. Switch to the <b>old regime</b> above to see your potential saving.
                  </span>
                ) : undefined
              }
            />
          </div>
        </Card>

        {/* Effective fee */}
        <Card variant="outline" className="flex items-center gap-4 border-primary/20 bg-accent p-5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[11px] bg-card text-primary shadow-ds-sm">
            <IndianRupee className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <p className="text-[12px] font-semibold text-ink-2">Your tuition after tax savings</p>
            <p className="tabular mt-0.5 text-[22px] font-extrabold leading-tight text-primary">
              {formatINR(result.effective)}
            </p>
            <p className="mt-0.5 text-[11.5px] text-ink-3">
              {isOld && result.saving > 0
                ? `Down from ${formatINR(result.totalTuition)} after the 80C benefit`
                : isOld
                  ? "No 80C room left — full tuition stands"
                  : "New regime — no 80C benefit applied"}
            </p>
          </div>
        </Card>

        {/* Worked example */}
        <Card variant="outline" className="p-5">
          <div className="mb-3 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-success" aria-hidden />
            <h3 className="text-[14px] font-bold tracking-[-0.02em] text-foreground">How it's calculated</h3>
          </div>
          <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <Step n={1} label="Annual tuition" value={formatINR(result.totalTuition)} />
            <Step n={2} label="Capped at 80C room" value={formatINR(result.eligible)} />
            <Step n={3} label="× slab + 4% cess" value={`× ${effRatePct}%`} />
            <Step n={4} label="Tax you save" value={formatINR(result.saving)} final />
          </ol>
          <div className="mt-4">
            <Button variant="outline" size="sm" fullWidth>
              Read the full 80C guide
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
}

/** One breakdown row in the result panel. */
function Row({ label, sub, value }: { label: string; sub?: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-line/60 py-2.5 last:border-b-0">
      <span>
        {label}
        {sub && <small className="mt-0.5 block text-[11px] text-ink-4">{sub}</small>}
      </span>
      <span className="tabular font-bold text-foreground">{value}</span>
    </div>
  );
}

/** One numbered step in the worked example. */
function Step({
  n,
  label,
  value,
  final
}: {
  n: number;
  label: string;
  value: string;
  final?: boolean;
}) {
  return (
    <li
      className={cn(
        "rounded-lg border p-3",
        final ? "border-success/25 bg-success/10" : "border-line bg-surface-2"
      )}
    >
      <span
        className={cn(
          "grid h-5 w-5 place-items-center rounded-full text-[11px] font-extrabold text-white",
          final ? "bg-success" : "bg-primary"
        )}
      >
        {n}
      </span>
      <p className="mt-2 text-[11.5px] leading-tight text-ink-3">{label}</p>
      <p className={cn("tabular mt-1 text-[16px] font-extrabold", final ? "text-success" : "text-foreground")}>
        {value}
      </p>
    </li>
  );
}

export default FeeCalculator;
