import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "Interactive Quadrant Chart - Next.js App",
  description: "A dynamic 2x2 quadrant chart application built with Next.js and Recharts",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="antialiased bg-gradient-to-br from-slate-50 to-blue-50 font-poppins">
        {children}
      </body>
    </html>
  );
}
