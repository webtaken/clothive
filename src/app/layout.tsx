import type { Metadata } from "next";
import { Shantell_Sans } from "next/font/google";
import "./globals.css";

const shantellSans = Shantell_Sans({
  variable: "--font-shantell",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Clothive — AI-Powered Fashion Sketch Studio",
  description:
    "Draw rough clothing sketches and let AI enhance them into professional fashion designs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${shantellSans.variable} h-full`}>
      <body className="min-h-full flex flex-col font-sketchy">
        {children}
      </body>
    </html>
  );
}
