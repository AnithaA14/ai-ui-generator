export function Button({
  children,
  onClick,
  disabled,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: "10px 14px",
        borderRadius: 10,
        fontSize: 13,
        fontWeight: 600,
        background: disabled ? "#1f2937" : "#3b82f6",
        color: disabled ? "#94a3b8" : "white",
        border: "1px solid #1f2937",
      }}
    >
      {children}
    </button>
  );
}
