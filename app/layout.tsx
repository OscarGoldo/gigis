import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair-display",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant-garamond",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Gigi's Ristorante | Cocina Mediterránea e Italiana en Maturín",
  description:
    "Desde 1995 creando momentos inolvidables. Restaurante de cocina mediterránea e italiana en C.C. Monagas Plaza, Maturín. Reservas por WhatsApp.",
  keywords: [
    "restaurante Maturín",
    "restaurante italiano Maturín",
    "cocina mediterránea Venezuela",
    "restaurante premium Monagas",
    "Gigi's Ristorante",
  ],
  openGraph: {
    title: "Gigi's Ristorante",
    description: "Desde 1995 creando momentos inolvidables",
    locale: "es_VE",
    type: "website",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-VE"
      className={`${playfair.variable} ${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-brand-900 text-cream-100">{children}</body>
    </html>
  );
}
