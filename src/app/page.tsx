export default function Home() {
  return (
    <main style={{ maxWidth: 720, margin: "80px auto", padding: "0 24px", fontFamily: "Inter, sans-serif" }}>
      <h1 style={{ fontSize: 28, fontWeight: 800, color: "#0F172A" }}>Super Schools — User-Side Design System</h1>
      <p style={{ fontSize: 15, color: "#475569", lineHeight: 1.6 }}>
        This app hosts the parent-facing component library. Run <code>npm run storybook</code> to browse the
        components, foundations, and page templates.
      </p>
    </main>
  );
}
