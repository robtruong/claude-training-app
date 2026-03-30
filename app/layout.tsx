import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Claude Training Program — SureSafe Supplies",
  description: "30-day Claude proficiency program for the SureSafe Supplies team",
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
