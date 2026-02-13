export default function Panel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        background: "#111827",
        border: "1px solid #1f2937",
        borderRadius: 16,
        padding: 14,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        boxShadow: "0px 4px 14px rgba(0,0,0,0.3)",
      }}
    >
      <div
        style={{
          fontWeight: 700,
          fontSize: 13,
          color: "#cbd5e1",
          marginBottom: 10,
        }}
      >
        {title}
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {children}
      </div>
    </div>
  );
}
