export default function Topbar() {
  return (
    <div
      style={{
        height: 58,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 18px",
        borderBottom: "1px solid #1f2937",
        background: "#0f172a",
      }}
    >
      <div style={{ fontWeight: 700, fontSize: 16, color: "#60a5fa" }}>
        Ryze AI – Deterministic UI Generator
      </div>

      <div style={{ fontSize: 13, color: "#94a3b8" }}>
        Assignment Mode · Planner → Generator → Explainer
      </div>
    </div>
  );
}
