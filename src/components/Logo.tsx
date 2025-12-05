"use client";

import Image from "next/image";

export default function Logo() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div className="flex flex-col items-center gap-2 opacity-20">
        {/* Logo */}
        <Image
          src="/icons/ledbim-logo.svg"
          alt="LEDBIM Logo"
          width={120}
          height={120}
        />

        {/* Year */}
        <span className="text-5xl font-bold tracking-tight text-white/80">
          2026
        </span>
      </div>
    </div>
  );
}

