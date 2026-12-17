import type { Metadata } from "next";
import { Bebas_Neue, Space_Grotesk } from "next/font/google";
// import CustomCursor from "@/features/Home/Component/custom-cursor";
import "./globals.css";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Biswash Mainali — Full-Stack Developer",
  description:
    "Full-stack developer crafting fast, interactive digital experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bebas.variable} ${spaceGrotesk.variable} bg-[#790B13] text-[#FFF0DC] antialiased`}
      >
         {/* <CustomCursor /> */}
        {children}
      </body>
    </html>
  );
}