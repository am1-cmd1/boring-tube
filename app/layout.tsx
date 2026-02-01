import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BoringTube - B2B YouTube Topic Finder",
  description: "Stop chasing virality. Start chasing revenue.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
