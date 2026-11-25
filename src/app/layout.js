import { Instrument_Serif, Ms_Madi, Roboto } from "next/font/google";
import "./globals.css";

// next/font descarga las fuentes al construir el sitio; globals.css las usa con estas variables
const display = Instrument_Serif({ weight: "400", style: ["normal", "italic"], subsets: ["latin"], variable: "--font-display" });
const body = Roboto({ weight: ["300", "400", "500"], subsets: ["latin"], variable: "--font-body" });
const script = Ms_Madi({ weight: "400", subsets: ["latin"], variable: "--font-script" });
const fonts = [display, body, script].map((f) => f.variable).join(" ");

export const metadata = {
  title: "Eimy Ruiz · Desarrolladora de software",
  description: "Portafolio de Eimy Juliana Ruiz Torres, desarrolladora de software (ADSO – SENA) en Medellín. Proyectos web, backend con Django y pruebas de calidad.",
  openGraph: {
    title: "Eimy Ruiz · Desarrolladora de software",
    description: "Proyectos web, backend con Django y pruebas de calidad.",
    type: "website",
  },
};

export const viewport = { themeColor: "#4A0F1F" };

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={fonts} suppressHydrationWarning>
      <head>
        {/* Marca que hay JavaScript para que las animaciones de aparición funcionen */}
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js");' }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
