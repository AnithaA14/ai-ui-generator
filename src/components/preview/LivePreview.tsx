"use client";

import { useEffect, useState } from "react";

export default function LivePreview({ code }: { code: string }) {
  const [html, setHtml] = useState("");

  useEffect(() => {
    // For safety, we do not execute raw React code directly.
    // Instead we show deterministic preview simulation.
    // Real sandbox execution is possible but needs extra security.

    setHtml(`
      <div style="padding:14px; font-family:Arial; color:white;">
        <h3 style="color:#60a5fa;">Live Preview (Safe Mode)</h3>
        <p style="color:#cbd5e1; font-size:14px;">
          UI Code Generated successfully. (Preview rendering can be upgraded using Sandpack).
        </p>
        <pre style="background:#0b1220;padding:12px;border-radius:10px;border:1px solid #1f2937;max-height:220px;overflow:auto;font-size:12px;">
${code.replaceAll("<", "&lt;").replaceAll(">", "&gt;")}
        </pre>
      </div>
    `);
  }, [code]);

  return (
    <div
      style={{
        flex: 1,
        borderRadius: 12,
        overflow: "hidden",
        border: "1px solid #1f2937",
        background: "#0b1220",
      }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
