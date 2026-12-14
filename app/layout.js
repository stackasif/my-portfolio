import { Syne, Commissioner, Fira_Code } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const commissioner = Commissioner({
  variable: "--font-commissioner",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata = {
  title: "Asif Ansari — Full-Stack Developer",
  description:
    "Full-Stack Developer building modern web experiences with React, Next.js and the MERN stack.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${commissioner.variable} ${firaCode.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-deep-black text-pure-white font-body selection:bg-warm-orange selection:text-pure-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
