import localFont from "next/font/local";
import Navbar from "@/components/Navbar";
import "./globals.css";

const onest = localFont({
  src: "./fonts/onest/Onest-VariableFont_wght.ttf",
  variable: "--font-onest",
  weight: "100 900",
  display: "swap",
});

export const metadata = {
  title: "Real Estate",
  description: "Real Estate web application",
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
      </body>
    </html>
  );
}
