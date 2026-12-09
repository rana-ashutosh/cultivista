import localFont from "next/font/local";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import "./globals.css";

const onest = localFont({
  src: "./fonts/onest/Onest-VariableFont_wght.ttf",
  variable: "--font-onest",
  weight: "100 900",
  display: "swap",
});

export const metadata = {
  title: "Cultivista | Real Estate Developers",
  description:
    "Master-planned residential townships, luxury residences, and commercial developments across Chandigarh, Mohali, Panchkula, and Punjab.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${onest.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
