"use client";

import { LanguageProvider } from "@/lib/LanguageContext";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <Navbar />
      <main className="pt-16">{children}</main>
      <Footer />
    </LanguageProvider>
  );
}
