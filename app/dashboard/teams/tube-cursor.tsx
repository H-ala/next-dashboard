"use client";

import React, { useEffect, useRef } from "react";
// @ts-ignore - Importing directly from CDN in TS can be tricky without the .d.ts above
import TubesCursor from "threejs-components/build/cursors/tubes1.min.js";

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
  title = "Teams",
  subtitle = "Coming later!",
  initialConfig = {
    colors: ["#8a2be2", "#9b30ff", "#6a0dad"],
    lights: {
      intensity: 200,
      colors: ["#b19cd9", "#9400d3", "#d8bfd8", "#dda0dd"],
    },
  },
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const appRef = useRef<any>(null);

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
    <div className="absolute inset-0 h-screen" onClick={handleToggleColors}>
      <canvas
        ref={canvasRef}
        className="fixed pointer-events-none mix-blend-lighten"
      />
      <div className="relative z-20 h-full flex flex-col items-center justify-center gap-4 pointer-events-none select-none">
        <h2 className="uppercase drop-shadow-[0_0_20px_rgba(0,0,0,1)]">
          {title}
        </h2>
        <h3 className="uppercase drop-shadow-[0_0_20px_rgba(0,0,0,1)]">
          {subtitle}
        </h3>
      </div>
    </div>
  );
};

export default TubesHero;
