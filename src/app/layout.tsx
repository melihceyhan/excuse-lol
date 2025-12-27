import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Excuse.lol - AI Excuse Generator 🤥",
  description: "Generate creative, hilarious, and surprisingly believable excuses for any situation. Work, school, meetings, parties - we've got you covered!",
  keywords: ["excuse generator", "AI", "funny", "work excuse", "creative excuses"],
  authors: [{ name: "Excuse.lol" }],
  openGraph: {
    title: "Excuse.lol - Never Run Out of Excuses Again! 🤥",
    description: "AI-powered excuse generator for every situation",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Excuse.lol - AI Excuse Generator 🤥",
    description: "Generate hilarious excuses for any situation!",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-pattern">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
