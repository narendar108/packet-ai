import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Packet.ai - GPU Cloud Computing | $2/hour B200 GPUs",
  description: "On-demand NVIDIA B200 Blackwell GPUs at $2/hour. No contracts, no interruptions. Get started in under 5 minutes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased bg-white text-zinc-900`}>
        {children}
      </body>
    </html>
  );
}
