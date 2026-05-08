import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "@/styles/globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Azgold - Portfolio",
  description:
    "Bienvenue sur mon portfolio ! Je suis un développeur passionné spécialisé dans la création de solutions web innovantes. Explorez mes projets, découvrez mes compétences et n'hésitez pas à me contacter pour toute collaboration ou opportunité professionnelle.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex flex-1 w-full flex-col md:py-16 bg-white dark:bg-[#0e0e0e] sm:items-start">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
