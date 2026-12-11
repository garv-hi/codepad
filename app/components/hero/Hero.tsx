"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { HeroContent } from "./HeroContent";
import { HeroTerminal } from "./HeroTerminal";

const MicroSlats = dynamic(() => import("@/app/components/ui/MicroSlats"), {
  ssr: false,
});

export function Hero({ mounted, reduced }: { mounted: boolean; reduced: boolean }) {
  const { scrollY } = useScroll();
  const yTerm = useTransform(scrollY, [0, 800], [0, 20]);

  return (
    <header id="top" className="relative flex flex-col items-center overflow-x-clip pt-32 sm:pt-36 lg:pt-40 pb-16 sm:pb-20 lg:pb-24">
      {/* Interactive MicroSlats fluid wave backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -top-24 z-0 h-[125%] w-full overflow-hidden opacity-35 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_38%,black_30%,transparent_85%)]"
      >
        <MicroSlats
          preset="swell"
          color="#7aa2f7"
          glintColor="#bb9af7"
          backgroundColor="transparent"
          slatWidth={10}
          slatHeight={26}
          gap={3}
          roundness={0.75}
          interactive
          cursorStrength={1.2}
          cursorSize={48}
          swirl={0.2}
          trail={1.5}
          lean={0.2}
          intro
        />
      </div>

      <div className="w-full max-w-360 mx-auto px-4 sm:px-8 relative z-10 flex flex-col items-center text-center">
        {/* Top: Centered Hero Title, Action Buttons, & Metric Badges */}
        <HeroContent mounted={mounted} reduced={reduced} />

        {/* Lowered Editor Window Preview with comfortable breathing space */}
        <motion.div
          className="relative w-full mt-14 sm:mt-16"
          style={reduced ? undefined : { y: yTerm }}
        >
          <HeroTerminal mounted={mounted} reduced={reduced} />
        </motion.div>
      </div>
    </header>
  );
}
