"use client";

import { useEffect, useState } from "react";
import Topbar from "@/components/layout/Topbar";
import Sidebar from "@/components/layout/Sidebar";
import Panel from "@/components/layout/Panel";
import CodeEditor from "@/components/editor/CodeEditor";
import LivePreview from "@/components/preview/LivePreview";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

import { v4 as uuidv4 } from "uuid";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

type VersionItem = {
  id: string;
  createdAt: string;
  userIntent: string;
  plan: string;
  code: string;
  explanation: string;
};

export default function Home() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: uuidv4(),
      role: "assistant",
      content:
        "Hi 👋 I’m Ryze AI UI Generator.\nDescribe a UI and I will generate deterministic UI code + preview.",
    },
  ]);

  const [userInput, setUserInput] = useState("");
  const [generatedCode, setGeneratedCode] = useState<string>(`export default function GeneratedUI() {
  return (
    <div style={{ padding: 20, color: "white" }}>
      <h2>Waiting for generation...</h2>
    </div>
  );
}`);

  const [explanation, setExplanation] = useState("");
  const [plan, setPlan] = useState("");

  const [loading, setLoading] = useState(false);

  const [versions, setVersions] = useState<VersionItem[]>([]);
  const [selectedVersionId, setSelectedVersionId] = useState<string>("");

  // Rollback handler
  const rollbackVersion = (id: string) => {
    const v = versions.find((x) => x.id === id);
    if (!v) return;

    setGeneratedCode(v.code);
    setExplanation(v.explanation);
    setPlan(v.plan);

    setMessages((prev) => [
      ...prev,
      {
        id: uuidv4(),
        role: "assistant",
        content: `✅ Rolled back to version: ${v.createdAt}`,
      },
    ]);
  };

  const handleGenerate = async () => {
    if (!userInput.trim()) return;

    const intent = userInput.trim();
    setUserInput("");

    setMessages((prev) => [
      ...prev,
      { id: uuidv4(), role: "user", content: intent },
    ]);

    setLoading(true);

    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          intent,
          existingCode: generatedCode,
          mode: versions.length === 0 ? "generate" : "modify",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setPlan(data.plan);
      setGeneratedCode(data.code);
      setExplanation(data.explanation);

      const newVersion: VersionItem = {
        id: uuidv4(),
        createdAt: new Date().toLocaleString(),
        userIntent: intent,
        plan: data.plan,
        code: data.code,
        explanation: data.explanation,
      };

      setVersions((prev) => [newVersion, ...prev]);
      setSelectedVersionId(newVersion.id);

      setMessages((prev) => [
        ...prev,
        {
          id: uuidv4(),
          role: "assistant",
          content:
            "✅ UI generated successfully.\n\nYou can ask modifications like: “Add a settings modal” or “Make it minimal”.",
        },
      ]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: uuidv4(),
          role: "assistant",
          content: "❌ Error: " + err.message,
        },
      ]);
    }

    setLoading(false);
  };

  useEffect(() => {
    if (versions.length === 0) return;
  }, [versions]);

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      <Topbar />

      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        <Sidebar />

        {/* Main 3 panels */}
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "14px",
            padding: "14px",
            overflow: "hidden",
          }}
        >
          {/* Left Panel */}
          <Panel title="AI Chat / User Intent">
            <div style={{ flex: 1, overflowY: "auto", paddingRight: 8 }}>
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  style={{
                    marginBottom: 12,
                    padding: "10px 12px",
                    borderRadius: 10,
                    background:
                      msg.role === "user" ? "#1f2937" : "rgba(59,130,246,0.15)",
                    border: "1px solid #1f2937",
                    whiteSpace: "pre-line",
                    fontSize: 14,
                  }}
                >
                  <strong style={{ color: msg.role === "user" ? "#fff" : "#60a5fa" }}>
                    {msg.role === "user" ? "You" : "AI"}
                  </strong>
                  <div style={{ marginTop: 6 }}>{msg.content}</div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <Input
                value={userInput}
                placeholder="Describe UI intent..."
                onChange={(e) => setUserInput(e.target.value)}
              />
              <Button onClick={handleGenerate} disabled={loading}>
                {loading ? "Generating..." : "Generate"}
              </Button>
            </div>
          </Panel>

          {/* Middle Panel */}
          <Panel title="Generated Code">
            <CodeEditor code={generatedCode} onChange={setGeneratedCode} />

            <div style={{ marginTop: 10, fontSize: 12, color: "#94a3b8" }}>
              Planner Output:
              <pre
                style={{
                  marginTop: 6,
                  padding: 10,
                  borderRadius: 10,
                  background: "#0b1220",
                  border: "1px solid #1f2937",
                  maxHeight: 150,
                  overflow: "auto",
                }}
              >
                {plan || "No plan yet."}
              </pre>
            </div>
          </Panel>

          {/* Right Panel */}
          <Panel title="Live UI Preview">
            <LivePreview code={generatedCode} />

            <div style={{ marginTop: 14 }}>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                Explanation
              </div>
              <div
                style={{
                  padding: 12,
                  borderRadius: 10,
                  background: "#0b1220",
                  border: "1px solid #1f2937",
                  fontSize: 13,
                  color: "#cbd5e1",
                  whiteSpace: "pre-line",
                }}
              >
                {explanation || "No explanation yet."}
              </div>
            </div>

            <div style={{ marginTop: 14 }}>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                Version History (Rollback)
              </div>

              <select
                value={selectedVersionId}
                onChange={(e) => {
                  setSelectedVersionId(e.target.value);
                  rollbackVersion(e.target.value);
                }}
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: 10,
                  background: "#0b1220",
                  border: "1px solid #1f2937",
                  color: "white",
                }}
              >
                <option value="">Select Version</option>
                {versions.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.createdAt} - {v.userIntent.slice(0, 30)}
                  </option>
                ))}
              </select>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
