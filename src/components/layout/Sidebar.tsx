import { LayoutDashboard, MessageSquare, Code2, Eye } from "lucide-react";

export default function Sidebar() {
  const items = [
    { name: "Assignment Details", icon: <LayoutDashboard size={18} /> },
    { name: "AI Chat", icon: <MessageSquare size={18} /> },
    { name: "Code Preview", icon: <Code2 size={18} /> },
    { name: "Live Preview", icon: <Eye size={18} /> },
  ];

  return (
    <div
      style={{
        width: 240,
        background: "#0f172a",
        borderRight: "1px solid #1f2937",
        padding: 14,
      }}
    >
      <div
        style={{
          padding: "10px 12px",
          fontWeight: 700,
          borderRadius: 12,
          background: "rgba(59,130,246,0.15)",
          border: "1px solid rgba(59,130,246,0.2)",
          color: "#60a5fa",
          marginBottom: 14,
        }}
      >
        Ryze AI
        <div style={{ fontSize: 12, fontWeight: 400, color: "#94a3b8" }}>
          Claude-Style UI
        </div>
      </div>

      {items.map((item) => (
        <div
          key={item.name}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 12px",
            borderRadius: 12,
            cursor: "pointer",
            color: "#cbd5e1",
            marginBottom: 8,
            border: "1px solid transparent",
          }}
        >
          {item.icon}
          <span style={{ fontSize: 14 }}>{item.name}</span>
        </div>
      ))}
    </div>
  );
}
