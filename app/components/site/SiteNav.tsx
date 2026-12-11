"use client";

import { motion } from "framer-motion";
import { EASE } from "@/lib/tokens";
import { useEffect, useState } from "react";
import Link from "next/link";
import { KodepadIcon } from "@/app/components/ui/KodepadIcon";
import { UserButton } from "@/app/components/auth/UserButton";

function Logo() {
  return (
    <span className="flex items-center gap-2.5 font-semibold text-[17px] font-heading tracking-[-0.01em] text-white">
      <KodepadIcon size={22} className="text-white shrink-0" />
      CodePad
    </span>
  );
}

const NAV_LINKS = [
  { label: "Runtimes", href: "#languages" },
  { label: "Features", href: "#features" },
  { label: "Open Source", href: "#open-source" },
  { label: "Editor", href: "/editor" },
];

export function SiteNav({ mounted }: { mounted: boolean }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 12);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={mounted ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: EASE.expo }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-tndark/85 backdrop-blur-xl border-b border-white/8 shadow-lg shadow-black/40"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" aria-label="CodePad home" className="hover:opacity-90 transition-opacity shrink-0">
            <Logo />
          </Link>

          {/* Navigation links grouped on the left */}
          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[13.5px] font-medium text-zinc-400 hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/editor"
            className="inline-flex h-8 items-center rounded-lg bg-fn px-3 text-xs font-semibold text-tndark transition-colors hover:bg-fn/90 md:hidden"
          >
            Editor
          </Link>
          <UserButton size="md" />
        </div>
      </div>
    </motion.nav>
  );
}