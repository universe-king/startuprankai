import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import { WalletProvider }
  from "@/context/WalletContext";

export const metadata = {
  title: "AI Startup Validator",
  description:
    "AI powered startup evaluation using GenLayer Intelligent Contracts",
};


export default function RootLayout({
  children,
}) {
  return (
    <html lang="en">
      <body
        className="
          min-h-screen
          bg-black
          text-white

        "
      >
        <WalletProvider>

          <Navbar />

          {children}

          <Footer />

        </WalletProvider>
      </body>
    </html>
  );
}