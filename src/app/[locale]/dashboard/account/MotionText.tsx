"use client";

import { useEffect, useRef } from "react";
import { Anton } from "next/font/google";
import gsap from "gsap";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const MotionText = ({ text, subtitle }: { text: string; subtitle: string }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const wrappers = containerRef.current.querySelectorAll(".char-wrapper");

    wrappers.forEach((wrapper) => {
      const animateChar = () => {
        const randDistance = Math.floor(Math.random() * 6) * 20;
        const speed = 10 + Math.random();

        gsap.to(wrapper, {
          y: `-${randDistance}vw`,
          duration: speed,
          ease: "power1.inOut",
          force3D: true, // Forces GPU layer
          onComplete: () => {
            gsap.set(wrapper, { y: "0vw" });
            animateChar(); // Restart this character's animation
          },
        });
      };

      animateChar();
    });

    return () => {
      gsap.killTweensOf(wrappers);
    };
  }, []);

  return (
    // <div className="absolute  inset-0 h-[calc(100dvh-4.5rem)] md:h-screen flex flex-col justify-center items-center overflow-hidden select-none">
    <div className="relative text-center mt-[15vh] md:mt-[20vh] flex flex-col justify-center items-center overflow-hidden select-none">
      <div className={`text-center ${anton.className}`}>
        {/* H1 Section */}
        <h2
          ref={containerRef}
          className="relative overflow-hidden text-[5rem] md:text-[13.5rem] leading-none tracking-[1vw] uppercase mb-[3vh]"
        >
          {text.split("").map((char, i) => (
            <span
              key={i}
              className="char-wrapper relative inline-block [antialiased] [transform-style:preserve-3d]"
            >
              {/* Original Char */}
              <span
                className="char relative inline-block after:content-[attr(data-char)] after:absolute after:left-0 after:top-full before:content-[attr(data-char)] before:absolute before:left-0 before:bottom-full"
                data-char={char}
              >
                {char}
              </span>
              {/* Clone for seamless loop look */}
              <span
                className="char absolute top-[60vw] left-0 inline-block h-[20vw]"
                data-char={char}
              >
                {char}
              </span>
            </span>
          ))}
        </h2>

        {/* H2 Section */}
        <h3 className="text-[1.4rem] md:text-[2.3rem] tracking-[1.5vw] uppercase leading-none">
          {subtitle}
        </h3>
      </div>
    </div>
  );
};

export default MotionText;
