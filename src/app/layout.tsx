import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kunai Faithful Clone",
  description: "A Next.js TypeScript recreation of the Kunai Framer template.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
