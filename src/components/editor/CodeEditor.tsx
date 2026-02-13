"use client";

import Editor from "@monaco-editor/react";

export default function CodeEditor({
  code,
  onChange,
}: {
  code: string;
  onChange: (val: string) => void;
}) {
  return (
    <div style={{ flex: 1, borderRadius: 12, overflow: "hidden" }}>
      <Editor
        height="100%"
        defaultLanguage="typescript"
        value={code}
        theme="vs-dark"
        onChange={(val) => onChange(val || "")}
        options={{
          fontSize: 13,
          minimap: { enabled: false },
          wordWrap: "on",
        }}
      />
    </div>
  );
}
