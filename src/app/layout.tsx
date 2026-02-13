import "./globals.css";

export const metadata = {
  title: "Ryze AI - Deterministic UI Generator",
  description: "AI Agent → Deterministic UI Generator (Claude Code Style)",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
