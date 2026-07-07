const meta = {
  title: "Foundations/Colors",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The user-side Super Schools palette, extracted from the product pages. Anchored on brand blue #284CA5, teal-green success #0F7D6E, amber #F59E0B and red #D54545, over a slate ink ramp. Semantic tokens (the shadcn/ui contract) map onto the brand so every primitive is on-brand. Prefer semantic tokens (`bg-primary`, `text-muted-foreground`) over raw hues in components."
      }
    }
  }
};
export default meta;

type Tok = { name: string; cls: string; hex: string; note?: string };

const semantic: Tok[] = [
  { name: "primary", cls: "bg-primary", hex: "#284CA5", note: "Primary actions, brand" },
  { name: "primary-foreground", cls: "text-primary-foreground", hex: "#FFFFFF", note: "Text on primary" },
  { name: "secondary", cls: "bg-secondary", hex: "#F1F5F9", note: "Low-emphasis fills" },
  { name: "muted", cls: "bg-muted", hex: "#F4F6F8", note: "Subtle surfaces" },
  { name: "muted-foreground", cls: "text-muted-foreground", hex: "#64748B", note: "Secondary text" },
  { name: "accent", cls: "bg-accent", hex: "#EEF2FB", note: "Hover / highlight tint" },
  { name: "destructive", cls: "bg-destructive", hex: "#D54545", note: "Errors, alerts" },
  { name: "success", cls: "bg-success", hex: "#0F7D6E", note: "Verified, positive" },
  { name: "warning", cls: "bg-warning", hex: "#F59E0B", note: "Caution, in-progress" },
  { name: "border", cls: "border-border", hex: "#E5E7EB", note: "Dividers, borders" },
  { name: "ring", cls: "ring-ring", hex: "#284CA5", note: "Focus ring" }
];

const brand: Tok[] = [
  { name: "blue-50", cls: "bg-blue-50", hex: "#EEF2FB" },
  { name: "blue-100", cls: "bg-blue-100", hex: "#D6DEF2" },
  { name: "blue-500 / blue", cls: "bg-blue", hex: "#284CA5" },
  { name: "blue-700", cls: "bg-blue-700", hex: "#1E3E8D" },
  { name: "teal (success)", cls: "bg-teal", hex: "#0F7D6E" },
  { name: "green", cls: "bg-green", hex: "#359694" },
  { name: "teal-50", cls: "bg-teal-50", hex: "#D2EAE5" },
  { name: "amber (warning)", cls: "bg-amber", hex: "#F59E0B" },
  { name: "amber-50", cls: "bg-amber-50", hex: "#FBE9D2" },
  { name: "red (danger)", cls: "bg-red", hex: "#D54545" },
  { name: "red-50", cls: "bg-red-50", hex: "#F8DDD9" }
];

const ink: Tok[] = [
  { name: "ink (foreground)", cls: "text-foreground", hex: "#0F172A", note: "Body & headings" },
  { name: "ink-2", cls: "text-ink-2", hex: "#475569", note: "Secondary copy" },
  { name: "ink-3", cls: "text-ink-3", hex: "#64748B", note: "Tertiary / meta" },
  { name: "ink-4", cls: "text-ink-4", hex: "#94A3B8", note: "Disabled / hints" }
];

const support: Tok[] = [
  { name: "background / card", cls: "bg-card", hex: "#FFFFFF", note: "Page & card" },
  { name: "surface-2", cls: "bg-surface-2", hex: "#F4F6F8", note: "Sections" },
  { name: "whatsapp", cls: "bg-whatsapp", hex: "#25D366", note: "WhatsApp CTA" },
  { name: "whatsapp-dark", cls: "bg-whatsapp-dark", hex: "#128C7E", note: "WhatsApp hover" },
  { name: "rating", cls: "bg-rating", hex: "#F5A623", note: "Star fill (canonical)" },
  { name: "tier-s", cls: "bg-tier-s", hex: "#7C3AED", note: "Ranking S" },
  { name: "tier-a", cls: "bg-tier-a", hex: "#359694", note: "Ranking A" },
  { name: "tier-b", cls: "bg-tier-b", hex: "#284CA5", note: "Ranking B" },
  { name: "tier-c", cls: "bg-tier-c", hex: "#7A7A7A", note: "Ranking C" }
];

function isDark(hex: string) {
  const c = hex.replace("#", "");
  const r = parseInt(c.slice(0, 2), 16), g = parseInt(c.slice(2, 4), 16), b = parseInt(c.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 < 150;
}

function Grid({ tokens }: { tokens: Tok[] }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 12 }}>
      {tokens.map((t) => (
        <div key={t.name} style={{ border: "1px solid #E5E7EB", borderRadius: 10, overflow: "hidden", background: "#fff" }}>
          <div style={{ background: t.hex, height: 64, borderBottom: "1px solid rgba(15,23,42,.06)", color: isDark(t.hex) ? "#fff" : "#0F172A", fontSize: 11, fontFamily: "monospace", display: "flex", alignItems: "flex-end", padding: 6 }}>{t.cls}</div>
          <div style={{ padding: "10px 12px" }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#0F172A" }}>{t.name}</div>
            <div style={{ fontSize: 11, color: "#64748B", fontFamily: "monospace" }}>{t.hex}</div>
            {t.note && <div style={{ fontSize: 12, color: "#64748B", marginTop: 2 }}>{t.note}</div>}
          </div>
        </div>
      ))}
    </div>
  );
}

function Section({ title, sub, tokens }: { title: string; sub?: string; tokens: Tok[] }) {
  return (
    <section style={{ marginBottom: 40 }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, color: "#0F172A", margin: "0 0 4px" }}>{title}</h2>
      {sub && <p style={{ fontSize: 13, color: "#64748B", margin: "0 0 16px", maxWidth: 640 }}>{sub}</p>}
      <Grid tokens={tokens} />
    </section>
  );
}

export const Overview = {
  render: () => (
    <div style={{ maxWidth: 1120, margin: "0 auto", padding: "32px 28px", fontFamily: "Inter, sans-serif" }}>
      <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.02em", color: "#0F172A", margin: "0 0 24px" }}>Colour</h1>
      <Section title="Semantic tokens" sub="The shadcn/ui contract — what components reference. Use these first." tokens={semantic} />
      <Section title="Brand palette" sub="Raw product hues: blue, teal/green success, amber warning, red danger." tokens={brand} />
      <Section title="Ink & neutral text" sub="Slate text ramp, dark → light." tokens={ink} />
      <Section title="Surfaces & support" sub="Backgrounds, WhatsApp, rating star, and homepage ranking tiers." tokens={support} />
    </div>
  )
};
