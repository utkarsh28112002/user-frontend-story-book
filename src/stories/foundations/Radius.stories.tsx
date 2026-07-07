const meta = {
  title: "Foundations/Radius",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Corner radii run 6 → 8 → 12 → 16px plus a full pill (9999px). Inputs and buttons use `rounded-md` (8px); cards use `rounded-lg`/`rounded-xl` (12–16px); pills, avatars and badges use `rounded-full`."
      }
    }
  }
};
export default meta;

const radii = [
  { name: "rounded-sm", px: 6, use: "Compact inputs, tags" },
  { name: "rounded-md", px: 8, use: "Buttons, inputs, menus" },
  { name: "rounded-lg", px: 12, use: "Cards, panels, tiles" },
  { name: "rounded-xl", px: 16, use: "Feature cards, sheets, media" },
  { name: "rounded-full", px: 999, use: "Pills, badges, avatars" }
];

export const Scale = {
  name: "Radius scale",
  render: () => (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "32px 28px", fontFamily: "Inter, sans-serif", color: "#0F172A" }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, margin: "0 0 24px" }}>Radius</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 24 }}>
        {radii.map((r) => (
          <div key={r.name}>
            <div style={{ height: 110, background: "#EEF2FB", border: "2px solid #284CA5", borderRadius: r.px, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "monospace", fontSize: 13, fontWeight: 600, color: "#284CA5" }}>{r.px === 999 ? "full" : r.px + "px"}</div>
            <div style={{ marginTop: 12, fontSize: 13, fontWeight: 600 }}>{r.name}</div>
            <div style={{ fontSize: 12, color: "#64748B" }}>{r.use}</div>
          </div>
        ))}
      </div>
    </div>
  )
};
