import type { Metadata } from "next";
import { Fraunces, Quicksand } from "next/font/google";
import "./globals.css";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";

// Configuración de fuentes
const fraunces = Fraunces({ 
  subsets: ["latin"], 
  variable: "--font-fraunces",
  display: 'swap' 
});

const fontQuicksand = Quicksand({ 
  subsets: ["latin"], 
  variable: "--font-quicksand",
  display: 'swap' 
});

export const metadata: Metadata = {
  title: "Miel Pura - Sabor de la Naturaleza",
  description: "Landing page artesanal de miel orgánica con experiencia 3D",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${fraunces.variable} ${fontQuicksand.variable} font-body antialiased`}>
        <div className="relative min-h-screen w-full bg-gradient-to-b from-honey-light via-[#F3E5AB] to-[#D7CCC8]">
          
          <Navbar />
          
          <main>{children}</main>
          
          <Footer />
        </div>
      </body>
    </html>
  );
}