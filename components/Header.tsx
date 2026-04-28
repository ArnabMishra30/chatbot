"use client";

import { useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Me", href: "#about" },
  { label: "Workshops", href: "#workshops" },
  { label: "Happiness Blog", href: "#blog" },
  { label: "Testimonials", href: "#testimonials" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-brand-dark/95 backdrop-blur text-white">
      <div className="container-narrow flex items-center justify-between py-4">
        <a href="#home" className="flex items-center gap-3">
          <img
            src="/logo/HG-Logo-Black-Yellow-e1619550746796.png"
            alt="Happiness Gurukul"
            className="h-12 w-auto"
          />
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hover:text-brand-yellow transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a href="#contact" className="btn-primary !py-2 !px-5 text-sm">
            Make an Appointment
          </a>
        </nav>

        <button
          aria-label="Menu"
          className="md:hidden p-2"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="block h-0.5 w-6 bg-white mb-1.5" />
          <span className="block h-0.5 w-6 bg-white mb-1.5" />
          <span className="block h-0.5 w-6 bg-white" />
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-brand-dark">
          <div className="container-narrow flex flex-col py-4 gap-3">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-1 text-sm hover:text-brand-yellow"
              >
                {l.label}
              </a>
            ))}
            <a href="#contact" className="btn-primary !py-2 text-sm w-fit">
              Make an Appointment
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
