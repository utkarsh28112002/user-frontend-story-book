const meta = {
  title: "Foundations/Elevation & Shadows",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Soft, blue-tinted shadows (rgba(15,23,42,…)) rather than pure-black drops. Four levels plus a CTA glow. Keep resting surfaces flat; reserve larger shadows for overlays (menus, drawers, dialogs, sticky bars). The universal keyboard focus ring is a 3px 22%-blue outline."
      }
    }
  }
};
export default meta;

const levels = [
  { name: "ds-xs", css: "0 1px 2px rgba(15,23,42,.04)", use: "Hairline lift · chips" },
  { name: "ds-sm", css: "0 2px 6px rgba(15,23,42,.06)", use: "Resting cards, rows" },
  { name: "ds", css: "0 6px 20px -6px rgba(15,23,42,.10), 0 2px 6px rgba(15,23,42,.04)", use: "Raised cards, popovers" },
  { name: "ds-lg", css: "0 12px 32px rgba(15,23,42,.12)", use: "Drawers, dialogs, sticky bars" },
  { name: "cta", css: "0 4px 12px -4px rgba(40,76,165,.4)", use: "Primary CTA glow" }
];

const Shell = ({ children }: { children: React.ReactNode }) => (
  <div style={{ maxWidth: 1000, margin: "0 auto", padding: "40px 28px", fontFamily: "Inter, sans-serif", color: "#0F172A", background: "#F8FAFC", minHeight: "100vh" }}>{children}</div>
);

export const Levels = {
  name: "Elevation levels",
  render: () => (
    <Shell>
      <h2 style={{ fontSize: 18, fontWeight: 700, margin: "0 0 24px" }}>Elevation</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 28 }}>
        {levels.map((l) => (
          <div key={l.name}>
            <div style={{ height: 110, background: "#fff", borderRadius: 12, boxShadow: l.css, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "monospace", fontSize: 13, color: "#284CA5", fontWeight: 600 }}>shadow-{l.name}</div>
            <div style={{ marginTop: 12, fontSize: 13, color: "#475569" }}>{l.use}</div>
            <div style={{ marginTop: 4, fontSize: 11, fontFamily: "monospace", color: "#94A3B8", wordBreak: "break-all" }}>{l.css}</div>
          </div>
        ))}
      </div>
      <h2 style={{ fontSize: 18, fontWeight: 700, margin: "40px 0 20px" }}>Focus ring</h2>
      <button type="button" style={{ padding: "10px 18px", borderRadius: 8, border: "none", background: "#284CA5", color: "#fff", fontWeight: 600, fontSize: 14, boxShadow: "0 0 0 3px rgba(40,76,165,.22)" }}>Focused button · 0 0 0 3px rgba(40,76,165,.22)</button>
    </Shell>
  )
};
