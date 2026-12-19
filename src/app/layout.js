import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const PlayfairDisplay = Playfair_Display({
  variable: "--play-fair-display",
  subsets: ["latin"],
});

const DMSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Bliss Haus | Event Planning & Celebrations",
  description:
    "Thoughtfully planned weddings, birthdays, corporate events, and bespoke celebrations by Bliss Haus.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${PlayfairDisplay.variable} ${DMSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
