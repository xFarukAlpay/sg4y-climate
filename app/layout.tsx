import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const openSans = Open_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "600", "700", "800"],
  variable: "--font-open-sans",
  display: "swap"
});

export const metadata: Metadata = {
  title: "SG4Y-CLIMATE",
  description: "Smart Governance for Youth Involvement in Climate Action"
};

function normalizeLang(value: string | null) {
  return value === "en" || value === "ro" ? value : "tr";
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const headerList = await headers();
  const lang = normalizeLang(headerList.get("x-current-locale"));

  return (
    <html lang={lang} className={openSans.variable}>
      <body className="font-sans font-light antialiased">{children}</body>
    </html>
  );
}
