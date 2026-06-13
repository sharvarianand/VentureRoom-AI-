import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VentureRoom AI | Your AI Investment Committee",
  description: "Get investor-grade analysis from a committee of specialized AI agents. A multi-agent startup due diligence platform.",
  keywords: ["startup", "due diligence", "VC", "venture capital", "AI agents", "investment"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
