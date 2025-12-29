import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/header/Header";
import { Lato } from "next/font/google";
import ThemeRegistry from "@/theme/ThemeRegistry";


const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  display: "swap",
});
export const metadata: Metadata = {
  title: "UKS",
  description: "Utkal Karate School (UKS) offers professional training in all types of combat sports, focusing on fitness, self-defense, discipline, and skill development for all age groups.",
  icons:{
    icon:"/favicon.ico"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <ThemeRegistry>
      <body className={lato.className}>
        <Header/>
        {children}
      </body>
      </ThemeRegistry>
    </html>
  );
}
