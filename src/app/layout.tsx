import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kritagya Goel | Cinematic Portfolio",
  description: "16-Year-Old Developer. Building the Future of Web & AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${spaceGrotesk.className} bg-[#050505] text-slate-100 antialiased overflow-x-hidden selection:bg-purple-500/30`}>
        {children}
      </body>
    </html>
  );
}
