import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shivom Bhardwaj - Portfolio",
  description: "Personal portfolio of Shivom Bhardwaj, Student at JIIT and aspiring technology professional.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased min-h-screen relative">{children}</body>
    </html>
  );
}
