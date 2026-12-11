import type { Metadata } from "next";
import { Exo, Roboto_Mono } from "next/font/google";
import "./globals.css";

const exo = Exo({
  variable: "--font-exo",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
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
      className={`${exo.variable} ${robotoMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAFAFA] text-[#09090B]">
        {children}
      </body>
    </html>
  );
}
