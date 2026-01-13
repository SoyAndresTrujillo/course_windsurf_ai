import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: 'MyPortfolio | Desarrollador Web',
    template: '%s | MyPortfolio'
  },
  description: 'Portfolio personal de desarrollo web con Next.js, TypeScript y Tailwind CSS. Explora mis proyectos, blog técnico y charlas sobre desarrollo web moderno.',
  keywords: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Portfolio', 'Desarrollo Web', 'Frontend'],
  authors: [{ name: 'MyPortfolio' }],
  creator: 'MyPortfolio',
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://myportfolio.com',
    siteName: 'MyPortfolio',
    title: 'MyPortfolio | Desarrollador Web',
    description: 'Portfolio personal de desarrollo web con Next.js, TypeScript y Tailwind CSS',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MyPortfolio | Desarrollador Web',
    description: 'Portfolio personal de desarrollo web con Next.js, TypeScript y Tailwind CSS',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
