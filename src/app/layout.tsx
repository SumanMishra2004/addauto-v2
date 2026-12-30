import type { Metadata } from "next";
import { Yrsa, Lato } from "next/font/google";
import "./globals.css";

const yrsa = Yrsa({
  variable: "--font-yrsa",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AddAuto Technology Pvt. Ltd.",
  description:
    "Student-driven research, innovation and technology development company bridging academia and industry.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${yrsa.variable} ${lato.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
