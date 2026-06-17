"use client";

import Link from "next/link";
import { useState } from "react";
import { site } from "../data/site";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-primary-light/40 bg-white">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">
            N
          </span>
          <span className="font-semibold text-primary-dark">{site.name}</span>
        </Link>

        <button
          type="button"
          className="rounded-lg p-2 text-primary-dark md:hidden"
          aria-label={open ? "Цэс хаах" : "Цэс нээх"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        <Link
          href="/#schools"
          className="hidden rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark md:inline-flex"
        >
          Сургуулиуд
        </Link>
      </div>

      {open && (
        <nav className="border-t border-primary-light/40 px-4 py-3 md:hidden">
          <Link
            href="/#schools"
            className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-primary-light/20"
            onClick={() => setOpen(false)}
          >
            Сургуулиуд
          </Link>
        </nav>
      )}
    </header>
  );
}
