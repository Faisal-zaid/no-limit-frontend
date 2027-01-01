import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import { Analytics } from "@vercel/analytics/next";
import Footer from "../components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "No Limit Brands | Custom Branding & Merchandise, Nairobi",
    template: "%s | No Limit Brands",
  },
  description:
    "Custom print, branding and merchandise in Nairobi for brands, events and businesses.",
};

export const viewport = {
  themeColor: "#fffaf1",
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-clip">
        <Providers>
          <div className="flex flex-1 flex-col">{children}</div>
        </Providers>
        <Footer />
        <Analytics/>
      </body>
    </html>
  );
}