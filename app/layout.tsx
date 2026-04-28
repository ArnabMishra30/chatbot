import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Happiness Gurukul — Lifestyle, Yoga & Wellness Coaching",
  description:
    "A school for everyday happiness. Workshops, coaching and wisdom blending yoga, sophrology and mindful living.",
  icons: {
    icon: "/logo/HG-Logo-Black-Yellow-e1619550746796.png",
    shortcut: "/logo/HG-Logo-Black-Yellow-e1619550746796.png",
    apple: "/logo/HG-Logo-Black-Yellow-e1619550746796.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
