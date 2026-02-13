export function Input({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (e: any) => void;
  placeholder?: string;
}) {
  return (
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      style={{
        flex: 1,
        padding: "10px 12px",
        borderRadius: 10,
        background: "#0b1220",
        border: "1px solid #1f2937",
        color: "white",
        fontSize: 13,
      }}
    />
  );
}
