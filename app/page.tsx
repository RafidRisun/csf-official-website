"use client";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center">
      <Navbar />
      <main className="flex flex-1 w-full max-w-7xl flex-col items-center justify-between py-32 px-16 bg-white">
        <p className="text-lg font-medium text-white font-lato">Lato</p>
        <p className="text-lg font-medium text-white font-afacad">Afacad</p>
      </main>
    </div>
  );
}
