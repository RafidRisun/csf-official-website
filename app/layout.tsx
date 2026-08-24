import type { Metadata } from "next";
import { Lato, Nunito_Sans, Roboto } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const lato = Lato({
  weight: ["100", "300", "400", "700", "900"],
  variable: "--font-lato",
});

const afacad = Nunito_Sans({
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-afacad",
});

const roboto = Roboto({
  weight: ["100", "300", "400", "500", "700", "900"],
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: {
    default: "CSF Global | Enabling Children, Empowering People",
    template: "%s | CSF Global",
  },
  description:
    "CSF Global advances disability inclusion through early intervention, rehabilitation, inclusive education, research, and community empowerment.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${lato.variable} ${afacad.variable} ${roboto.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-lato">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
