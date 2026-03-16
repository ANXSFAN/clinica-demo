import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Clínica Dental Sonríe | Tu dentista de confianza en Barcelona",
  description:
    "Clínica dental en Barcelona con más de 20 años de experiencia. Ortodoncia, implantes, blanqueamiento y más. Pide tu cita online.",
  openGraph: {
    title: "Clínica Dental Sonríe | Barcelona",
    description:
      "Tu sonrisa, nuestra prioridad. Clínica dental de confianza en el corazón de Barcelona.",
    type: "website",
    locale: "es_ES",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Dentist",
              name: "Clínica Dental Sonríe",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Carrer de Balmes, 150",
                addressLocality: "Barcelona",
                postalCode: "08008",
                addressCountry: "ES",
              },
              telephone: "+34933001234",
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  opens: "09:00",
                  closes: "14:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  opens: "16:00",
                  closes: "20:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Saturday",
                  opens: "09:00",
                  closes: "14:00",
                },
              ],
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} antialiased`}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
