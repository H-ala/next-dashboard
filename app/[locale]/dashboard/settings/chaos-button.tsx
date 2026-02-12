"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

// Shaders
const vertexShaderSource = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const fragmentShaderSource = `
  precision highp float;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform float u_tap;
  uniform float u_amplitude;
  uniform float u_pulseMin;
  uniform float u_pulseMax;

  float hash(float n) { return fract(sin(n) * 753.5453123); }

  float noise(vec2 x) {
    vec2 p = floor(x);
    vec2 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    float n = p.x + p.y * 157.0;
    return mix(mix(hash(n + 0.0), hash(n + 1.0), f.x),
               mix(hash(n + 157.0), hash(n + 158.0), f.x), f.y);
  }

  float fbm(vec2 p, vec3 a) {
    float v = 0.0;
    v += noise(p * a.x) * 0.50;
    v += noise(p * a.y) * 1.50;
    v += noise(p * a.z) * 0.0125;
    return v;
  }

  vec3 drawLines(vec2 uv, vec3 fbmOffset, vec3 color1, float secs, float amp) {
    float timeVal = secs * 0.1;
    vec3 finalColor = vec3(0.0);
    vec3 colors[4];
    colors[0] = vec3(0.7, 0.05, 1.0); colors[1] = vec3(1.0, 0.19, 0.0);
    colors[2] = vec3(0.0, 1.0, 0.3); colors[3] = vec3(0.0, 0.38, 1.0);

    for(int i = 0; i < 4; i++) {
      float t = abs(1.0 / (sin(uv.y + fbm(uv + timeVal * (2.0 + float(i)), fbmOffset)) * amp) * 0.3);
      finalColor += t * colors[i];
    }
    return finalColor;
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy / u_resolution.x) * 1.5 - 1.0;
    float pulse = mix(u_pulseMin, u_pulseMax, sin(u_time) * 0.5 + 0.5);
    vec3 color = drawLines(uv, vec3(65.2, 40.0, 4.0), vec3(1.0, 0.0, 0.5), u_time, u_amplitude) * pulse;
    color += drawLines(uv, vec3(5.0 * u_tap / 2.0, 2.1 * u_tap, 1.0), vec3(0.3, 0.5, 1.5), u_time, u_amplitude);
    gl_FragColor = vec4(color, 1.0);
  }
`;

const ChaosButton = ({ label = "Coming Later!" }: { label?: string }) => {
  const containerRef = useRef<HTMLButtonElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Animation state refs (to be manipulated by GSAP)
  const state = useRef({
    speed: 0.35,
    amplitude: 80,
    pulseMin: 0.05,
    pulseMax: 0.2,
    tap: 1.0,
    phase: 0,
    lastTime: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl");
    if (!gl) return;

    // Helper: Compile Shader
    const createShader = (
      gl: WebGLRenderingContext,
      type: number,
      source: string,
    ) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };

    const program = gl.createProgram()!;
    gl.attachShader(
      program,
      createShader(gl, gl.VERTEX_SHADER, vertexShaderSource),
    );
    gl.attachShader(
      program,
      createShader(gl, gl.FRAGMENT_SHADER, fragmentShaderSource),
    );
    gl.linkProgram(program);
    gl.useProgram(program);

    // Geometry
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const pos = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    // Uniforms
    const uniforms = {
      res: gl.getUniformLocation(program, "u_resolution"),
      time: gl.getUniformLocation(program, "u_time"),
      tap: gl.getUniformLocation(program, "u_tap"),
      amp: gl.getUniformLocation(program, "u_amplitude"),
      pMin: gl.getUniformLocation(program, "u_pulseMin"),
      pMax: gl.getUniformLocation(program, "u_pulseMax"),
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    window.addEventListener("resize", resize);
    resize();

    let animationFrame: number;
    const render = (now: number) => {
      const delta = (now - state.current.lastTime) / 1000;
      state.current.lastTime = now;
      state.current.phase += delta * state.current.speed;

      gl.uniform2f(uniforms.res, canvas.width, canvas.height);
      gl.uniform1f(uniforms.time, state.current.phase);
      gl.uniform1f(uniforms.tap, state.current.tap);
      gl.uniform1f(uniforms.amp, state.current.amplitude);
      gl.uniform1f(uniforms.pMin, state.current.pulseMin);
      gl.uniform1f(uniforms.pMax, state.current.pulseMax);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      animationFrame = requestAnimationFrame(render);
    };

    animationFrame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handlePress = () => {
    gsap.to(state.current, {
      speed: 2.8,
      amplitude: 10,
      pulseMax: 0.4,
      duration: 0.26,
      ease: "power2.out",
      overwrite: true, // Kill conflicting animations
    });
    gsap.to(containerRef.current, { scale: 0.98, duration: 0.1 });
  };

  const handleRelease = () => {
    gsap.to(state.current, {
      speed: 0.35,
      amplitude: 80,
      pulseMax: 0.2,
      duration: 1.5,
      ease: "power2.out",
    });
    gsap.to(containerRef.current, { scale: 1, duration: 0.2 });
  };

  return (
    <button
      ref={containerRef}
      // Use Pointer Events for unified Mouse/Touch handling
      onPointerDown={handlePress}
      onPointerUp={handleRelease}
      onPointerLeave={handleRelease}
      // Prevents the browser from taking over the touch gesture for scrolling/zooming
      style={{ touchAction: "none" }}
      className="relative w-48 h-14 md:w-60 md:h-16 rounded-full overflow-hidden bg-linear-to-b from-gray-200 to-gray-600"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-[1.6px] w-[calc(100%-4px)] h-[calc(100%-4px)] rounded-full pointer-events-none"
      />
      <span className="relative z-10 text-white font-semibold tracking-wider uppercase mix-blend-difference pointer-events-none select-none">
        {label}
      </span>
    </button>
  );
};

export default ChaosButton;
