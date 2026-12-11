import type { Metadata } from "next";
import { Oswald, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Akmal Shahib Maulana — AI Engineer & Data Scientist",
  description:
    "Portfolio of Akmal Shahib Maulana: AI Engineering, ETL & n8n Automation, NLP Adversarial Robustness, and Machine Learning Systems.",
  openGraph: {
    title: "Akmal Shahib Maulana — AI Engineer & Data Scientist",
    description:
      "AI Engineering, ETL & n8n Automation, NLP Adversarial Robustness, and Machine Learning Systems.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${oswald.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
