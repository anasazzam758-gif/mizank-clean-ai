import type { Metadata } from "next";
import "./globals.css";
import { LocaleProvider } from "@/lib/i18n/LocaleContext";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Mizan AI — Smart Nutrition & Calorie Assistant",
  description: "Fast, accurate AI nutrition and calorie tracker.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen antialiased">
        <LocaleProvider>
          <Navbar />
          <main>{children}</main>
        </LocaleProvider>
      </body>
    </html>
  );
}
