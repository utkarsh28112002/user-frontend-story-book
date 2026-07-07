const meta = {
  title: "Foundations/Spacing",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Spacing uses a 4px base unit (Tailwind's default scale). Component padding is typically 12–20px, card gaps 16–24px, section gaps 24–40px. Page content is capped at 1280px inside a 1440px shell; sticky rails offset 80px from the top."
      }
    }
  }
};
export default meta;

const steps = [
  { t: "1", px: 4 }, { t: "1.5", px: 6 }, { t: "2", px: 8 }, { t: "2.5", px: 10 }, { t: "3", px: 12 },
  { t: "4", px: 16 }, { t: "5", px: 20 }, { t: "6", px: 24 }, { t: "8", px: 32 }, { t: "10", px: 40 }, { t: "12", px: 48 }, { t: "16", px: 64 }
];

const containers = [
  { name: "Content container", px: 1280 }, { name: "Canvas shell", px: 1440 }, { name: "Drawer / bottom-sheet", px: 420 }, { name: "Form column", px: 420 }
];

const Shell = ({ children }: { children: React.ReactNode }) => (
  <div style={{ maxWidth: 1000, margin: "0 auto", padding: "32px 28px", fontFamily: "Inter, sans-serif", color: "#0F172A" }}>{children}</div>
);

export const Scale = {
  name: "Spacing scale",
  render: () => (
    <Shell>
      <h2 style={{ fontSize: 18, fontWeight: 700, margin: "0 0 20px" }}>Spacing scale · 4px base</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {steps.map((s) => (
          <div key={s.t} style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 120, fontSize: 12, fontFamily: "monospace", color: "#64748B" }}>p-{s.t} / gap-{s.t}</div>
            <div style={{ width: 56, fontSize: 12 }}>{s.px}px</div>
            <div style={{ height: 16, width: s.px, background: "#284CA5", borderRadius: 3 }} />
          </div>
        ))}
      </div>
      <h2 style={{ fontSize: 18, fontWeight: 700, margin: "40px 0 16px" }}>Container widths</h2>
      <div style={{ display: "grid", gap: 12 }}>
        {containers.map((c) => (
          <div key={c.name} style={{ border: "1px solid #E5E7EB", borderRadius: 10, padding: 16, display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: 14, fontWeight: 600 }}>{c.name}</span>
            <span style={{ fontSize: 12, fontFamily: "monospace", color: "#64748B" }}>{c.px}px</span>
          </div>
        ))}
      </div>
    </Shell>
  )
};
