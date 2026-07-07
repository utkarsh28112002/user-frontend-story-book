import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "Super Schools — User-Side Design System",
  description: "Parent-facing component library for the Super Schools preschool platform."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
