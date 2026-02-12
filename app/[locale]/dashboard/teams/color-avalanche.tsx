// "use client";

// import { useEffect, useRef, useCallback } from "react";
// import { useMediaQuery } from "@/hooks/use-media-query";

// declare global {
//   interface Window {
//     Matter?: typeof import("matter-js");
//   }
// }

// const CSS_COLORS_DESKTOP = [
//   "CadetBlue",
//   "CornflowerBlue",
//   "Crimson",
//   "DarkOrchid",
//   "DarkSlateBlue",
//   "DarkSlateGray",
//   "DeepPink",
//   "DodgerBlue",
//   "HotPink",
//   "IndianRed",
//   "LightSeaGreen",
//   "LightSlateGray",
//   "LightSteelBlue",
//   "Lime",
//   "Maroon",
//   "MediumOrchid",
//   "MediumSeaGreen",
//   "MediumSlateBlue",
//   "MediumSpringGreen",
//   "MediumVioletRed",
//   "MidnightBlue",
//   "Orange",
//   "PaleGreen",
//   "Pink",
//   "RosyBrown",
//   "RoyalBlue",
//   "SaddleBrown",
//   "Salmon",
//   "SkyBlue",
//   "SteelBlue",
//   "Teal",
//   "Tomato",
//   "Turquoise",
//   "Wheat",
// ];

// const CSS_COLORS_MOBILE = [
//   "HotPink",
//   "LightSlateGray",
//   "MediumSlateBlue",
//   "Pink",
//   "RoyalBlue",
//   "Teal",
//   "Turquoise",
//   "IndianRed",
//   "Wheat",
//   "Lime",
// ];

// interface BodyPair {
//   body: Matter.Body;
//   elem: HTMLDivElement;
// }

// export default function ColorAvalanche() {
//   const containerRef = useRef<HTMLDivElement>(null);
//   const sceneRef = useRef<HTMLDivElement>(null);
//   const canvasRef = useRef<HTMLCanvasElement>(null);
//   const engineRef = useRef<Matter.Engine | null>(null);
//   const runnerRef = useRef<Matter.Runner | null>(null);
//   const bodiesDOMRef = useRef<BodyPair[]>([]);
//   const animFrameRef = useRef<number>(0);
//   const gravityOnRef = useRef(true);
//   const isDesktop = useMediaQuery("(min-width: 768px)");

//   const getDimensions = useCallback(() => {
//     const rect = containerRef.current?.getBoundingClientRect();
//     return {
//       width: rect?.width ?? window.innerWidth,
//       height: rect?.height ?? window.innerHeight,
//     };
//   }, []);

//   const createWalls = useCallback(
//     (world: Matter.World) => {
//       const { Bodies, Composite } = window.Matter;
//       const thickness = 100;
//       const { width, height } = getDimensions();
//       const spawnHeight = 4000;

//       const existing = Composite.allBodies(world).filter(
//         (b) => b.label === "wall" || b.label === "floor",
//       );
//       Composite.remove(world, existing);

//       Composite.add(world, [
//         Bodies.rectangle(width / 2, height + thickness / 2, width, thickness, {
//           isStatic: true,
//           label: "floor",
//           friction: 0.5,
//         }),
//         Bodies.rectangle(
//           -thickness / 2,
//           height - (height + spawnHeight) / 2,
//           thickness,
//           height + spawnHeight,
//           { isStatic: true, label: "wall", friction: 0 },
//         ),
//         Bodies.rectangle(
//           width + thickness / 2,
//           height - (height + spawnHeight) / 2,
//           thickness,
//           height + spawnHeight,
//           { isStatic: true, label: "wall", friction: 0 },
//         ),
//       ]);
//     },
//     [getDimensions],
//   );

//   const spawnColors = useCallback(
//     (world: Matter.World) => {
//       const { Bodies, Composite } = window.Matter;
//       const container = sceneRef.current;
//       if (!container) return;

//       const { width } = getDimensions();
//       const padding = 50;

//       const CSS_COLORS = isDesktop ? CSS_COLORS_DESKTOP : CSS_COLORS_MOBILE;

//       const shuffled = [...CSS_COLORS].sort(() => 0.5 - Math.random());
//       const selected = shuffled.slice(0, 50);

//       let teamNumber = 1;
//       selected.forEach((colorName) => {
//         const x = Math.random() * (width - padding * 2) + padding;
//         const y = -Math.random() * 2000 - 200;
//         const boxWidth = colorName.length * 9 + 34;
//         const boxHeight = 40;

//         const body = Bodies.rectangle(x, y, boxWidth, boxHeight, {
//           angle: Math.random() * 0.5 - 0.25,
//           restitution: 0.5,
//           friction: 0.05,
//           label: colorName,
//         });

//         const elem = document.createElement("div");
//         elem.className =
//           "absolute flex items-center justify-center rounded-full font-bold text-sm tracking-wide cursor-grab active:cursor-grabbing active:scale-105 select-none border border-white/15 shadow-lg";
//         elem.textContent = `Team ${teamNumber}`;
//         // elem.textContent = colorName;
//         teamNumber++;
//         // elem.style.width = `${boxWidth}px`;
//         elem.style.width = "auto";
//         elem.style.padding = "0 18px"; // horizontal padding

//         elem.style.height = `${boxHeight}px`;
//         elem.style.backgroundColor = colorName;
//         elem.style.willChange = "transform";
//         elem.style.pointerEvents = "auto";
//         elem.style.textShadow = "0 1px 2px rgba(0,0,0,0.2)";
//         elem.style.letterSpacing = "0.5px";

//         container.appendChild(elem);

//         requestAnimationFrame(() => {
//           const computed = window.getComputedStyle(elem).backgroundColor;
//           const rgb = computed.match(/\d+/g);
//           if (rgb) {
//             const brightness = Math.round(
//               (parseInt(rgb[0]) * 299 +
//                 parseInt(rgb[1]) * 587 +
//                 parseInt(rgb[2]) * 114) /
//                 1000,
//             );
//             if (brightness > 140) {
//               elem.style.color = "#1a1a1a";
//               elem.style.textShadow = "none";
//               elem.style.borderColor = "rgba(0,0,0,0.1)";
//             } else {
//               elem.style.color = "#ffffff";
//             }
//           }
//         });

//         bodiesDOMRef.current.push({ body, elem });
//         Composite.add(world, body);
//       });
//     },
//     [getDimensions, isDesktop],
//   );

//   const startUpdateLoop = useCallback(() => {
//     const loop = () => {
//       bodiesDOMRef.current.forEach(({ body, elem }) => {
//         const { position, angle } = body;
//         elem.style.transform = `translate(${position.x - elem.offsetWidth / 2}px, ${
//           position.y - elem.offsetHeight / 2
//         }px) rotate(${angle}rad)`;
//       });
//       animFrameRef.current = requestAnimationFrame(loop);
//     };
//     animFrameRef.current = requestAnimationFrame(loop);
//   }, []);

//   useEffect(() => {
//     let cancelled = false;
//     let resizeObserver: ResizeObserver | null = null;
//     let script: HTMLScriptElement | null = null;
//     const MATTER_SRC =
//       "https://cdnjs.cloudflare.com/ajax/libs/matter-js/0.19.0/matter.min.js";

//     const init = () => {
//       if (cancelled) return;

//       const { Engine, Render, Runner, Mouse, MouseConstraint, Composite } =
//         window.Matter;

//       const engine = Engine.create();
//       engineRef.current = engine;
//       const world = engine.world;

//       const canvas = canvasRef.current!;
//       const { width: initWidth, height: initHeight } = getDimensions();
//       canvas.width = initWidth;
//       canvas.height = initHeight;

//       const render = Render.create({
//         canvas,
//         engine,
//         options: {
//           width: initWidth,
//           height: initHeight,
//           wireframes: false,
//           background: "transparent",
//         },
//       });

//       Render.run(render);

//       const runner = Runner.create();
//       runnerRef.current = runner;
//       Runner.run(runner, engine);

//       const mouse = Mouse.create(canvas);
//       Composite.add(
//         world,
//         MouseConstraint.create(engine, {
//           mouse,
//           constraint: { stiffness: 0.2, render: { visible: false } },
//         }),
//       );

//       createWalls(world);
//       spawnColors(world);
//       startUpdateLoop();

//       const handleResize = () => {
//         const { width, height } = getDimensions();
//         canvas.width = width;
//         canvas.height = height;
//         createWalls(world);
//       };

//       resizeObserver = new ResizeObserver(handleResize);
//       if (containerRef.current) resizeObserver.observe(containerRef.current);
//       window.addEventListener("resize", handleResize);
//     };

//     // If Matter is already on window (navigated back), init directly.
//     // Otherwise inject a script tag and wait for it to load.
//     if (window.Matter) {
//       init();
//     } else {
//       script = document.createElement("script");
//       script.src = MATTER_SRC;
//       script.async = true;
//       script.onload = init;
//       document.head.appendChild(script);
//     }

//     return () => {
//       cancelled = true;
//       resizeObserver?.disconnect();
//       cancelAnimationFrame(animFrameRef.current);

//       if (engineRef.current) {
//         window.Matter?.Engine.clear(engineRef.current);
//         engineRef.current = null;
//       }
//       if (runnerRef.current) {
//         window.Matter?.Runner.stop(runnerRef.current);
//         runnerRef.current = null;
//       }

//       // Remove all DOM pill elements and clear the container
//       bodiesDOMRef.current.forEach(({ elem }) => elem.remove());
//       bodiesDOMRef.current = [];
//       if (sceneRef.current) sceneRef.current.innerHTML = "";

//       // Remove script and delete window.Matter so the next mount loads cleanly
//       if (script) {
//         script.onload = null;
//         script.remove();
//       }
//       delete (window as Window & { Matter?: unknown }).Matter;
//     };
//   }, [createWalls, spawnColors, startUpdateLoop, getDimensions]);

//   const handleGravityToggle = useCallback(() => {
//     if (!engineRef.current) return;
//     gravityOnRef.current = !gravityOnRef.current;
//     engineRef.current.gravity.y = gravityOnRef.current ? 1 : 0;

//     if (!gravityOnRef.current) {
//       bodiesDOMRef.current.forEach(({ body }) => {
//         window.Matter.Body.applyForce(body, body.position, {
//           x: (Math.random() - 0.5) * 0.005,
//           y: (Math.random() - 0.5) * 0.005,
//         });
//       });
//     }

//     const btn = document.getElementById("btn-gravity");
//     if (btn)
//       btn.textContent = gravityOnRef.current
//         ? "Zero Gravity"
//         : "Restore Gravity";
//   }, []);

//   const handleExplode = useCallback(() => {
//     if (!engineRef.current) return;

//     bodiesDOMRef.current.forEach(({ body }) => {
//       const angle = Math.random() * Math.PI * 2;
//       window.Matter.Body.applyForce(body, body.position, {
//         x: Math.cos(angle) * 0.05 * body.mass,
//         y: Math.sin(angle) * 0.05 * body.mass,
//       });
//     });
//   }, []);

//   return (
//     <div
//       ref={containerRef}
//       className="absolute inset-0 h-[calc(100dvh-4.5rem)] md:h-screen  overflow-hidden"
//     >
//       <canvas
//         ref={canvasRef}
//         className="absolute inset-0 opacity-0 z-5"
//         style={{ pointerEvents: "auto" }}
//       />
//       <div
//         ref={sceneRef}
//         className="absolute inset-0 pointer-events-none z-1"
//       />
//       <div className="absolute inset-0 flex justify-center items-center">
//         <p className="uppercase font-bold text-xl md:text-5xl tracking-[1.3vh] md:tracking-[2.3vh]">
//           Comming Later!
//         </p>
//       </div>
//       <div className="absolute inset-0 z-10 p-8 pointer-events-none">
//         <div className="flex justify-center md:justify-start gap-4 mt-[21.5vh] md:mt-[10vh] pointer-events-auto">
//           <button
//             id="btn-gravity"
//             onClick={handleGravityToggle}
//             className="bg-foreground/5 border border-foreground/10 px-5 py-3 rounded-xl font-semibold cursor-pointer backdrop-blur-md uppercase text-xs tracking-widest transition-all duration-200 hover:bg-white/15 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0"
//           >
//             Zero Gravity
//           </button>
//           <button
//             onClick={handleExplode}
//             className="bg-foreground/5 border border-foreground/10 px-5 py-3 rounded-xl font-semibold cursor-pointer backdrop-blur-md uppercase text-xs tracking-widest transition-all duration-200 hover:bg-white/15 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0"
//           >
//             Explode
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }


"use client";

import { useEffect, useRef, useCallback } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";

import Matter from "matter-js";

const CSS_COLORS_DESKTOP = [
  "CadetBlue",
  "CornflowerBlue",
  "Crimson",
  "DarkOrchid",
  "DarkSlateBlue",
  "DarkSlateGray",
  "DeepPink",
  "DodgerBlue",
  "HotPink",
  "IndianRed",
  "LightSeaGreen",
  "LightSlateGray",
  "LightSteelBlue",
  "Lime",
  "Maroon",
  "MediumOrchid",
  "MediumSeaGreen",
  "MediumSlateBlue",
  "MediumSpringGreen",
  "MediumVioletRed",
  "MidnightBlue",
  "Orange",
  "PaleGreen",
  "Pink",
  "RosyBrown",
  "RoyalBlue",
  "SaddleBrown",
  "Salmon",
  "SkyBlue",
  "SteelBlue",
  "Teal",
  "Tomato",
  "Turquoise",
  "Wheat",
];

const CSS_COLORS_MOBILE = [
  "HotPink",
  "LightSlateGray",
  "MediumSlateBlue",
  "Pink",
  "RoyalBlue",
  "Teal",
  "Turquoise",
  "IndianRed",
  "Wheat",
  "Lime",
];

interface BodyPair {
  body: Matter.Body;
  elem: HTMLDivElement;
}

export default function ColorAvalanche() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<Matter.Engine | null>(null);
  const runnerRef = useRef<Matter.Runner | null>(null);
  const bodiesDOMRef = useRef<BodyPair[]>([]);
  const animFrameRef = useRef<number>(0);
  const gravityOnRef = useRef(true);
  const isDesktop = useMediaQuery("(min-width: 768px)");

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

  const getDimensions = useCallback(() => {
    const rect = containerRef.current?.getBoundingClientRect();
    return {
      width: rect?.width ?? window.innerWidth,
      height: rect?.height ?? window.innerHeight,
    };
  }, []);

  const createWalls = useCallback(
    (world: Matter.World) => {
      const { Bodies, Composite } = Matter;
      const thickness = 100;
      const { width, height } = getDimensions();
      const spawnHeight = 4000;

      const existing = Composite.allBodies(world).filter(
        (b) => b.label === "wall" || b.label === "floor",
      );
      Composite.remove(world, existing);

      Composite.add(world, [
        Bodies.rectangle(width / 2, height + thickness / 2, width, thickness, {
          isStatic: true,
          label: "floor",
          friction: 0.5,
        }),
        Bodies.rectangle(
          -thickness / 2,
          height - (height + spawnHeight) / 2,
          thickness,
          height + spawnHeight,
          { isStatic: true, label: "wall", friction: 0 },
        ),
        Bodies.rectangle(
          width + thickness / 2,
          height - (height + spawnHeight) / 2,
          thickness,
          height + spawnHeight,
          { isStatic: true, label: "wall", friction: 0 },
        ),
      ]);
    },
    [getDimensions],
  );

  const spawnColors = useCallback(
    (world: Matter.World) => {
      const { Bodies, Composite } = Matter;
      const container = sceneRef.current;
      if (!container) return;

      const { width } = getDimensions();
      const padding = 50;

      const CSS_COLORS = isDesktop ? CSS_COLORS_DESKTOP : CSS_COLORS_MOBILE;

      const shuffled = [...CSS_COLORS].sort(() => 0.5 - Math.random());
      const selected = shuffled.slice(0, 50);

      let teamNumber = 1;
      selected.forEach((colorName) => {
        const x = Math.random() * (width - padding * 2) + padding;
        const y = -Math.random() * 2000 - 200;
        const boxWidth = colorName.length * 9 + 34;
        const boxHeight = 40;

        const body = Bodies.rectangle(x, y, boxWidth, boxHeight, {
          angle: Math.random() * 0.5 - 0.25,
          restitution: 0.5,
          friction: 0.05,
          label: colorName,
        });

        const elem = document.createElement("div");
        elem.className =
          "absolute flex items-center justify-center rounded-full font-bold text-sm tracking-wide cursor-grab active:cursor-grabbing active:scale-105 select-none border border-white/15 shadow-lg";
        elem.textContent = `Team ${teamNumber}`;
        // elem.textContent = colorName;
        teamNumber++;
        // elem.style.width = `${boxWidth}px`;
        elem.style.width = "auto";
        elem.style.padding = "0 18px"; // horizontal padding

        elem.style.height = `${boxHeight}px`;
        elem.style.backgroundColor = colorName;
        elem.style.willChange = "transform";
        elem.style.pointerEvents = "auto";
        elem.style.textShadow = "0 1px 2px rgba(0,0,0,0.2)";
        elem.style.letterSpacing = "0.5px";

        container.appendChild(elem);

        requestAnimationFrame(() => {
          const computed = window.getComputedStyle(elem).backgroundColor;
          const rgb = computed.match(/\d+/g);
          if (rgb) {
            const brightness = Math.round(
              (parseInt(rgb[0]) * 299 +
                parseInt(rgb[1]) * 587 +
                parseInt(rgb[2]) * 114) /
                1000,
            );
            if (brightness > 140) {
              elem.style.color = "#1a1a1a";
              elem.style.textShadow = "none";
              elem.style.borderColor = "rgba(0,0,0,0.1)";
            } else {
              elem.style.color = "#ffffff";
            }
          }
        });

        bodiesDOMRef.current.push({ body, elem });
        Composite.add(world, body);
      });
    },
    [getDimensions, isDesktop],
  );

  const startUpdateLoop = useCallback(() => {
    const loop = () => {
      bodiesDOMRef.current.forEach(({ body, elem }) => {
        const { position, angle } = body;
        elem.style.transform = `translate(${position.x - elem.offsetWidth / 2}px, ${
          position.y - elem.offsetHeight / 2
        }px) rotate(${angle}rad)`;
      });
      animFrameRef.current = requestAnimationFrame(loop);
    };
    animFrameRef.current = requestAnimationFrame(loop);
  }, []);

  useEffect(() => {
    let cancelled = false;
    let resizeObserver: ResizeObserver | null = null;
    let script: HTMLScriptElement | null = null;
    const MATTER_SRC =
      "https://cdnjs.cloudflare.com/ajax/libs/matter-js/0.19.0/matter.min.js";

    const init = () => {
      if (cancelled) return;

      const { Engine, Render, Runner, Mouse, MouseConstraint, Composite } =
        Matter;

      const engine = Engine.create();
      engineRef.current = engine;
      const world = engine.world;

      const canvas = canvasRef.current!;
      const { width: initWidth, height: initHeight } = getDimensions();
      canvas.width = initWidth;
      canvas.height = initHeight;

      const render = Render.create({
        canvas,
        engine,
        options: {
          width: initWidth,
          height: initHeight,
          wireframes: false,
          background: "transparent",
        },
      });

      Render.run(render);

      const runner = Runner.create();
      runnerRef.current = runner;
      Runner.run(runner, engine);

      const mouse = Mouse.create(canvas);
      Composite.add(
        world,
        MouseConstraint.create(engine, {
          mouse,
          constraint: { stiffness: 0.2, render: { visible: false } },
        }),
      );

      createWalls(world);
      spawnColors(world);
      startUpdateLoop();

      const handleResize = () => {
        const { width, height } = getDimensions();
        canvas.width = width;
        canvas.height = height;
        createWalls(world);
      };

      resizeObserver = new ResizeObserver(handleResize);
      if (containerRef.current) resizeObserver.observe(containerRef.current);
      window.addEventListener("resize", handleResize);
    };

    // If Matter is already on window (navigated back), init directly.
    // Otherwise inject a script tag and wait for it to load.
    if (window.Matter) {
      init();
    } else {
      script = document.createElement("script");
      script.src = MATTER_SRC;
      script.async = true;
      script.onload = init;
      document.head.appendChild(script);
    }

    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      cancelAnimationFrame(animFrameRef.current);

      if (engineRef.current) {
        window.Matter?.Engine.clear(engineRef.current);
        engineRef.current = null;
      }
      if (runnerRef.current) {
        window.Matter?.Runner.stop(runnerRef.current);
        runnerRef.current = null;
      }

      // Remove all DOM pill elements and clear the container
      bodiesDOMRef.current.forEach(({ elem }) => elem.remove());
      bodiesDOMRef.current = [];
      if (sceneRef.current) sceneRef.current.innerHTML = "";

      // Remove script and delete window.Matter so the next mount loads cleanly
      if (script) {
        script.onload = null;
        script.remove();
      }
      delete (window as Window & { Matter?: unknown }).Matter;
    };
  }, [createWalls, spawnColors, startUpdateLoop, getDimensions]);

  const handleGravityToggle = useCallback(() => {
    if (!engineRef.current) return;
    gravityOnRef.current = !gravityOnRef.current;
    engineRef.current.gravity.y = gravityOnRef.current ? 1 : 0;

    if (!gravityOnRef.current) {
      bodiesDOMRef.current.forEach(({ body }) => {
        window.Matter.Body.applyForce(body, body.position, {
          x: (Math.random() - 0.5) * 0.005,
          y: (Math.random() - 0.5) * 0.005,
        });
      });
    }

    const btn = document.getElementById("btn-gravity");
    if (btn)
      btn.textContent = gravityOnRef.current
        ? "Zero Gravity"
        : "Restore Gravity";
  }, []);

  const handleExplode = useCallback(() => {
    if (!engineRef.current) return;

    bodiesDOMRef.current.forEach(({ body }) => {
      const angle = Math.random() * Math.PI * 2;
      window.Matter.Body.applyForce(body, body.position, {
        x: Math.cos(angle) * 0.05 * body.mass,
        y: Math.sin(angle) * 0.05 * body.mass,
      });
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 h-[calc(100dvh-4.5rem)] md:h-screen  overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 opacity-0 z-5"
        style={{ pointerEvents: "auto" }}
      />
      <div
        ref={sceneRef}
        className="absolute inset-0 pointer-events-none z-1"
      />
      <div className="absolute inset-0 flex justify-center items-center">
        <p className="uppercase font-bold text-xl md:text-5xl tracking-[1.3vh] md:tracking-[2.3vh]">
          Comming Later!
        </p>
      </div>
      <div className="absolute inset-0 z-10 p-8 pointer-events-none">
        <div className="flex justify-center md:justify-start gap-4 mt-[21.5vh] md:mt-[10vh] pointer-events-auto">
          <button
            id="btn-gravity"
            onClick={handleGravityToggle}
            className="bg-foreground/5 border border-foreground/10 px-5 py-3 rounded-xl font-semibold cursor-pointer backdrop-blur-md uppercase text-xs tracking-widest transition-all duration-200 hover:bg-white/15 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0"
          >
            Zero Gravity
          </button>
          <button
            onClick={handleExplode}
            className="bg-foreground/5 border border-foreground/10 px-5 py-3 rounded-xl font-semibold cursor-pointer backdrop-blur-md uppercase text-xs tracking-widest transition-all duration-200 hover:bg-white/15 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0"
          >
            Explode
          </button>
        </div>
      </div>
    </div>
  );
}
