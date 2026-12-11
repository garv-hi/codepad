"use client";

import { useEffect, useState } from "react";
import { SiteNav } from "@/app/components/site/SiteNav";
import { Hero } from "@/app/components/hero/Hero";
import { LanguagesSection } from "@/app/components/sections/LanguageSection";
import { PromptSection } from "@/app/components/sections/PromptSection";
import { QnaSection } from "@/app/components/sections/QnaSection";
import { RunLocallySection } from "@/app/components/sections/RunLocallySection";
import { SmoothScroll } from "@/app/components/SmoothScroll";
import SiteFooter from "@/app/components/site/SiteFooter";

export default function Page() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => setMounted(true)));
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-tndark text-tnfg selection:bg-fn/30 selection:text-white overflow-x-clip">
      {/* Subtle background grid pattern */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10">
        <SmoothScroll />
        <SiteNav mounted={mounted} />
        <Hero mounted={mounted} reduced={false} />
        <LanguagesSection />
        <PromptSection />
        <QnaSection />
        <RunLocallySection />
        <SiteFooter />
      </div>
    </div>
  );
}