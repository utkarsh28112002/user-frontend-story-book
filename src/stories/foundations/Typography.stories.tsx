const meta = {
  title: "Foundations/Typography",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Type is set in Inter (variable 100–900) across the whole product. Base body is 15px / 1.5 in ink #0F172A. Headings use tighter tracking (−0.02em) and weights 700–800; meta/label text is 12–13px weight 600; group labels are 12px uppercase +0.1em. Counters, prices and dates use tabular figures."
      }
    }
  }
};
export default meta;

type Role = { name: string; size: number; weight: number; lh: number; tracking?: string; transform?: "uppercase"; color?: string; sample: string };

const roles: Role[] = [
  { name: "Display / Page title", size: 32, weight: 800, lh: 1.15, tracking: "-0.02em", sample: "Find the right preschool" },
  { name: "H1 · School title", size: 26, weight: 700, lh: 1.2, tracking: "-0.02em", sample: "Sunshine Montessori" },
  { name: "H2 · Section", size: 20, weight: 700, lh: 1.25, tracking: "-0.01em", sample: "Admissions & fees" },
  { name: "H3 · Card title", size: 18, weight: 700, lh: 1.3, sample: "Quick facts" },
  { name: "Body large", size: 16, weight: 500, lh: 1.5, sample: "A nurturing, play-based environment for ages 2–6." },
  { name: "Body (base)", size: 15, weight: 400, lh: 1.5, sample: "Certified guides, a 1:8 ratio and a secure, CCTV-monitored campus." },
  { name: "Body small", size: 14, weight: 400, lh: 1.45, color: "#475569", sample: "Transport available within a 5km radius." },
  { name: "Label / meta", size: 13, weight: 600, lh: 1.3, sample: "Monthly fee · ₹8,500" },
  { name: "Group label", size: 12, weight: 700, lh: 1.2, tracking: "0.1em", transform: "uppercase", color: "#64748B", sample: "Explore" },
  { name: "Micro / badge", size: 11, weight: 700, lh: 1, color: "#64748B", sample: "3 SEATS LEFT" }
];

const weights = [
  { name: "Regular", v: 400 }, { name: "Medium", v: 500 }, { name: "Semibold", v: 600 }, { name: "Bold", v: 700 }, { name: "Extrabold", v: 800 }
];

const Shell = ({ children }: { children: React.ReactNode }) => (
  <div style={{ maxWidth: 1000, margin: "0 auto", padding: "32px 28px", fontFamily: "Inter, sans-serif", color: "#0F172A" }}>{children}</div>
);

export const TypeScale = {
  name: "Type scale",
  render: () => (
    <Shell>
      <h2 style={{ fontSize: 18, fontWeight: 700, margin: "0 0 20px" }}>Type scale</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {roles.map((r) => (
          <div key={r.name} style={{ borderBottom: "1px solid #E5E7EB", paddingBottom: 16 }}>
            <div style={{ fontSize: 11, fontFamily: "monospace", color: "#64748B", marginBottom: 6 }}>
              {r.name} · {r.size}px · {r.weight} · lh {r.lh}{r.tracking ? " · tracking " + r.tracking : ""}
            </div>
            <div style={{ fontSize: r.size, fontWeight: r.weight, lineHeight: r.lh, letterSpacing: r.tracking, textTransform: r.transform, color: r.color ?? "#0F172A" }}>{r.sample}</div>
          </div>
        ))}
      </div>
    </Shell>
  )
};

export const Weights = {
  render: () => (
    <Shell>
      <h2 style={{ fontSize: 18, fontWeight: 700, margin: "0 0 20px" }}>Weights</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {weights.map((w) => (
          <div key={w.v} style={{ display: "flex", alignItems: "center", gap: 24, borderBottom: "1px solid #E5E7EB", paddingBottom: 10 }}>
            <div style={{ width: 150, fontSize: 12, fontFamily: "monospace", color: "#64748B" }}>{w.name} · {w.v}</div>
            <div style={{ fontSize: 24, fontWeight: w.v }}>The quick brown fox jumps</div>
          </div>
        ))}
      </div>
    </Shell>
  )
};
