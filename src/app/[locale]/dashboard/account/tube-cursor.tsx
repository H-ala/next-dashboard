"use client";

import React, { useEffect, useRef } from "react";
// @ts-ignore - Importing directly from CDN in TS can be tricky without the .d.ts above
import TubesCursor from "threejs-components/build/cursors/tubes1.min.js";
import MotionText from "../components/MotionText";

import { useTranslations, useLocale } from "next-intl";
import { cn } from "@/lib/utils";

interface TubeConfig {
  colors: string[];
  lights: {
    intensity: number;
    colors: string[];
  };
}

interface TubesHeroProps {
  title?: string;
  subtitle?: string;
  initialConfig?: TubeConfig;
}

const TubesHero: React.FC<TubesHeroProps> = ({
  initialConfig = {
    colors: ["#8a2be2", "#9b30ff", "#6a0dad"],
    lights: {
      intensity: 200,
      colors: ["#b19cd9", "#9400d3", "#d8bfd8", "#dda0dd"],
    },
  },
}) => {
  const locale = useLocale();
  const t = useTranslations("dashboard.account");

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const appRef = useRef<any>(null);

  useEffect(() => {
    const prev = {
      overflow: document.body.style.overflow,
      position: document.body.style.position,
      width: document.body.style.width,
      top: document.body.style.top,
    };

    const scrollY = window.scrollY;
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.width = "100%";
    document.body.style.top = `-${scrollY}px`;

    return () => {
      document.body.style.overflow = prev.overflow;
      document.body.style.position = prev.position;
      document.body.style.width = prev.width;
      document.body.style.top = prev.top;
      window.scrollTo(0, scrollY);
    };
  }, []);

  const randomColors = (count: number): string[] => {
    return new Array(count).fill(0).map(
      () =>
        "#" +
        Math.floor(Math.random() * 16777215)
          .toString(16)
          .padStart(6, "0"),
    );
  };

  useEffect(() => {
    if (canvasRef.current && !appRef.current) {
      // Initialize the library
      appRef.current = TubesCursor(canvasRef.current, {
        tubes: initialConfig,
      });
    }

    // Cleanup for Next.js Fast Refresh
    return () => {
      if (appRef.current) {
        // If the library has a dispose method, call it
        appRef.current.tubes?.destroy?.();
      }
    };
  }, [initialConfig]);

  const handleToggleColors = () => {
    if (appRef.current) {
      const colors = randomColors(3);
      const lightsColors = randomColors(4);
      appRef.current.tubes.setColors(colors);
      appRef.current.tubes.setLightsColors(lightsColors);
    }
  };

  return (
    <>
      <div
        className="absolute inset-0 h-screen overflow-hidden dark:opacity-100 opacity-0"
        onClick={handleToggleColors}
      >
        <canvas ref={canvasRef} className="pointer-events-none" />
      </div>
      {locale === "fa" && (
        <div className="relative text-center mt-[15vh] md:mt-[35vh]">
          <p
            className={cn(
              "uppercase font-bold text-xl tracking-[1.3vh] [text-shadow:6px_6px_12px_var(--ring)]",
              "md:text-5xl md:tracking-[2.3vh]",
              "rtl:tracking-normal",
            )}
          >
            {t("subtitle")}
          </p>
        </div>
      )}
      {locale === "en" && (
        <MotionText text={t("title")} subtitle={t("subtitle")} />
      )}
    </>
  );
};

export default TubesHero;
