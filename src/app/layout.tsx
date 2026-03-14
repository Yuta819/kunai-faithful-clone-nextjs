import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NINJA POTATO | Discoverable Shuriken Fries in Tokyo",
  description:
    "A visitor-focused pop-up food truck site for NINJA POTATO, the shuriken-shaped fries brand built around discoverable street-snack moments.",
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
