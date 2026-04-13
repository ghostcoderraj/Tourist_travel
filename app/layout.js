import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });

export const metadata = {
  title: "IndiaYatra — Explore Incredible India",
  description: "Discover India's most breathtaking destinations. Book flights, hotels & curated tour packages across India. Goa, Kerala, Rajasthan, Ladakh & more.",
  keywords: "India travel, tour packages, Goa, Kerala, Rajasthan, Ladakh, holiday packages India",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`} data-theme="dark">
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
