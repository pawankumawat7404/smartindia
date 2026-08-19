"use client";

import Link from "next/link";
import { Menu, ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/layout/Container";

const navItems = [
  { label: "Image", href: "/image-compressor" },
  { label: "PDF", href: "/pdf-compressor" },
  { label: "Video", href: "/video-compressor" },
  { label: "Image to PDF", href: "/image-to-pdf" },
  { label: "PDF Editor", href: "/pdf-editor" },
  { label: "Image to SVG", href: "/image-to-svg" },
  { label: "About", href: "/#about" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
      <Container className="flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-3" aria-label="Smart Compress home">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-900">Smart Compress</div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">Privacy-first tools</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <div className="flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 p-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-white hover:text-slate-900"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <Link
            href="/image-compressor"
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-slate-700"
          >
            <ShieldCheck className="h-4 w-4" />
            Start compressing
          </Link>
        </nav>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 md:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          <Menu className="h-5 w-5" />
        </button>
      </Container>

      {open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <Container className="flex flex-col gap-2 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </Container>
        </div>
      )}
    </header>
  );
}
