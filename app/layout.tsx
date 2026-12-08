import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "joyboxco | Gifts made for the moment",
  description:
    "Thoughtfully curated gift boxes, made to make every moment feel a little more special. Discover joyboxco.",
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
