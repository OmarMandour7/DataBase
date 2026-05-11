import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/app/components/Navbar";
import {Cairo} from "next/font/google";

const cairo = Cairo({
    subsets: ["arabic"],
    weight: ["400", "700"],
});
export const metadata = {
    title: "السجل المدني",
    description: "نظام السجل المدني",
};



export default function RootLayout({ children }) {
  return (
    <html lang="en">
    <body className={`${cairo.className} bg-gray-50`}>
    <Navbar/>
        {children}
      </body>
    </html>
  );
}
