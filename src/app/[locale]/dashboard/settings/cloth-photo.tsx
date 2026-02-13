"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import ChaosButton from "./chaos-button";
import { useTranslations } from "next-intl";


// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface ClothPhotoProps {
  /** Image or video source. Can be a URL string or a File object. */
  src?: string | File;

  /** 0–2  — how hard the cloth flaps */
  windForce?: number;

  /** 0–1  — how much high-frequency rippling */
  fabricDetail?: number;

  /** 0–1  — depth-shadow intensity from cloth folds */
  shadowOpacity?: number;

  // --- Shape ---
  /** 1–20 — spatial frequency of the torn-edge noise */
  edgeScale?: number;

  /** 0–0.2 — how pronounced the torn edge is */
  edgeAmp?: number;

  /** 0–0.2 — how much to crop in from the geometric border */
  frameSize?: number;

  /** 0–0.2 — gap between photo and cloth border */
  photoInset?: number;

  /** CSS hex/rgb string for the cloth (paper) background */
  clothColor?: string;

  /** CSS hex/rgb string for the torn-edge shadow */
  edgeShadowColor?: string;

  /** 0–1 */
  edgeShadowOpacity?: number;

  // --- Grunge ---
  /** 0–0.275 — analogue grain on top of the photo */
  grainAmp?: number;

  /** 0–0.065 — faint scratch lines */
  scratchAmp?: number;

  /** 0–1 — lens-style vignette */
  vignette?: number;

  /** 0–5 — changes which noise variant is drawn */
  seed?: number;

  /** Scene background colour */
  backgroundColor?: string;

  /** Tailwind / plain className forwarded to the wrapper div */
  className?: string;
}

// ---------------------------------------------------------------------------
// Shaders (unchanged from original, kept verbatim)
// ---------------------------------------------------------------------------

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uWindStrength;
  uniform float uFabricFreq;

  varying vec2 vUv;
  varying float vZ;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float looseFactor  = 1.0 - uv.y;
    float pinInfluence = pow(looseFactor, 1.8);

    float wave1 = sin(uv.x * 5.0  + uTime * 2.0);
    float wave2 = sin(uv.x * 12.0 + uTime * 4.0 + uv.y * 5.0);
    float wave3 = sin(uTime * 1.5);

    float ripples     = (wave1 * 0.5 + wave2 * 0.2 + wave3 * 0.3);
    float displacement = (uWindStrength * 2.0 + ripples * uFabricFreq) * pinInfluence;

    pos.y += (sin(displacement) * 0.1) * pinInfluence;
    pos.z += displacement;

    vZ = displacement;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float     uRatio;

  uniform float uEdgeScale;
  uniform float uEdgeAmp;
  uniform float uFrameSize;
  uniform float uPhotoInset;
  uniform vec3  uPaperColor;

  uniform float uScratchAmp;
  uniform float uGrainAmp;
  uniform float uVignette;
  uniform float uSeed;
  uniform float uShadowOpacity;

  uniform vec3  uEdgeShadowColor;
  uniform float uEdgeShadowOpacity;

  varying vec2  vUv;
  varying float vZ;

  vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                       -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1  = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
                   + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0),
                            dot(x12.xy, x12.xy),
                            dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x  = 2.0 * fract(p * C.www) - 1.0;
    vec3 h  = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float fbm(vec2 x) {
    float v = 0.0; float a = 0.5; vec2 shift = vec2(100.0);
    mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
    for (int i = 0; i < 5; ++i) {
      v += a * snoise(x + uSeed);
      x  = rot * x * 2.0 + shift;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv        = vUv - 0.5;
    vec2 aspectUV  = uv;
    aspectUV.x    *= uRatio;

    float noise       = fbm(aspectUV * uEdgeScale);
    float dist        = max(abs(uv.x), abs(uv.y));
    float raggedDist  = dist + noise * uEdgeAmp;
    float borderLimit = 0.5 - uFrameSize;
    float alpha       = 1.0 - smoothstep(borderLimit, borderLimit + 0.01, raggedDist);
    if (alpha < 0.01) discard;

    float paperGrain = fbm(vUv * 60.0);
    vec3  paperCol   = uPaperColor - paperGrain * 0.05;

    vec4  photoTex   = texture2D(uTexture, vUv);
    float photoNoise = snoise(aspectUV * 30.0) * 0.005;
    float photoDist  = max(abs(uv.x), abs(uv.y)) + photoNoise;
    float photoLimit = borderLimit - uPhotoInset;
    float photoMask  = 1.0 - smoothstep(photoLimit, photoLimit + 0.02, photoDist);

    float scratches  = snoise(vec2(vUv.x * 300.0, vUv.y * 3.0));
    float dust       = fbm(vUv * 40.0 + uSeed);

    vec3 grungePhoto = photoTex.rgb;
    grungePhoto = mix(grungePhoto, vec3(0.6, 0.5, 0.4), dust * uGrainAmp);
    grungePhoto -= scratches * uScratchAmp;
    grungePhoto -= length(uv) * uVignette;

    vec3 finalRGB = mix(paperCol, grungePhoto, photoMask);
    finalRGB += vZ * uShadowOpacity;

    float edgeShadowFactor = smoothstep(borderLimit - 0.05, borderLimit, raggedDist);
    finalRGB = mix(finalRGB, uEdgeShadowColor, edgeShadowFactor * uEdgeShadowOpacity);

    gl_FragColor = vec4(finalRGB, 1.0);
  }
`;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function hexToColor(hex?: string): THREE.Color {
  return new THREE.Color(hex ?? "#000000");
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function ClothPhoto({
  src,
  windForce = 0.2,
  fabricDetail = 0.45,
  shadowOpacity = 0.4,
  edgeScale = 8.8,
  edgeAmp = 0.0328,
  frameSize = 0.0,
  photoInset = 0.013,
  clothColor = "#f0ebe0",
  edgeShadowColor = "#000000",
  edgeShadowOpacity = 0.071,
  grainAmp = 0.034925,
  scratchAmp = 0.0106272,
  vignette = 0.0,
  seed = 0.0,
  backgroundColor = "##00000000",
  className,
}: ClothPhotoProps) {
  const t = useTranslations("dashboard.settings");
  const containerRef = useRef<HTMLDivElement>(null);

  // Keep latest prop values accessible inside the animation loop without
  // re-creating the whole scene on every render.
  const windForceRef = useRef(windForce);
  windForceRef.current = windForce;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // -----------------------------------------------------------------------
    // Scene
    // -----------------------------------------------------------------------
    const scene = new THREE.Scene();
    // scene.background = hexToColor(backgroundColor);

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100,
    );
    camera.position.set(0, 0, 2.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    // -----------------------------------------------------------------------
    // Mesh
    // -----------------------------------------------------------------------
    const geometry = new THREE.PlaneGeometry(1, 1, 64, 64);

    const uniforms = {
      uTexture: { value: null as THREE.Texture | null },
      uRatio: { value: 1.0 },
      uTime: { value: 0 },
      uWindStrength: { value: 0.2 },
      uFabricFreq: { value: fabricDetail },
      uShadowOpacity: { value: shadowOpacity },
      uEdgeScale: { value: edgeScale },
      uEdgeAmp: { value: edgeAmp },
      uFrameSize: { value: frameSize },
      uPhotoInset: { value: photoInset },
      uPaperColor: { value: hexToColor(clothColor) },
      uScratchAmp: { value: scratchAmp },
      uGrainAmp: { value: grainAmp },
      uVignette: { value: vignette },
      uSeed: { value: seed },
      uEdgeShadowColor: { value: hexToColor(edgeShadowColor) },
      uEdgeShadowOpacity: { value: edgeShadowOpacity },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      side: THREE.DoubleSide,
      transparent: true,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // -----------------------------------------------------------------------
    // Texture helpers
    // -----------------------------------------------------------------------
    const textureLoader = new THREE.TextureLoader();
    let currentVideo: HTMLVideoElement | null = null;
    let objectUrl: string | null = null;

    function applyTexture(
      texture: THREE.Texture,
      width: number,
      height: number,
    ) {
      uniforms.uTexture.value = texture;
      const aspect = width / height;
      uniforms.uRatio.value = aspect;
      const baseHeight = 1;
      mesh.scale.set(baseHeight * aspect, baseHeight, 1);
    }

    function loadUrl(url: string, isVideo: boolean) {
      if (isVideo) {
        const video = document.createElement("video");
        video.src = url;
        video.loop = true;
        video.muted = true;
        video.playsInline = true;
        video.crossOrigin = "anonymous";
        video.play();
        currentVideo = video;

        const vt = new THREE.VideoTexture(video);
        vt.minFilter = THREE.LinearFilter;
        vt.magFilter = THREE.LinearFilter;
        vt.format = THREE.RGBAFormat;

        video.addEventListener("loadedmetadata", () => {
          applyTexture(vt, video.videoWidth, video.videoHeight);
        });
      } else {
        textureLoader.load(url, (tex) => {
          applyTexture(tex, tex.image.width, tex.image.height);
        });
      }
    }

    // Load initial source
    if (!src) {
      // Default placeholder (same as original demo)
      textureLoader.load("https://iili.io/fvTp5sS.md.jpg", (tex) => {
        applyTexture(tex, tex.image.width, tex.image.height);
      });
    } else if (typeof src === "string") {
      const isVid = /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(src);
      loadUrl(src, isVid);
    } else {
      // File object
      objectUrl = URL.createObjectURL(src);
      loadUrl(objectUrl, src.type.startsWith("video"));
    }

    // -----------------------------------------------------------------------
    // Resize handler
    // -----------------------------------------------------------------------
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // -----------------------------------------------------------------------
    // Sync uniforms from props (runs once per mount; for live updates
    // React will re-run the effect if dependencies change — see dep array)
    // -----------------------------------------------------------------------
    uniforms.uFabricFreq.value = fabricDetail;
    uniforms.uShadowOpacity.value = shadowOpacity;
    uniforms.uEdgeScale.value = edgeScale;
    uniforms.uEdgeAmp.value = edgeAmp;
    uniforms.uFrameSize.value = frameSize;
    uniforms.uPhotoInset.value = photoInset;
    uniforms.uPaperColor.value.set(clothColor);
    uniforms.uScratchAmp.value = scratchAmp;
    uniforms.uGrainAmp.value = grainAmp;
    uniforms.uVignette.value = vignette;
    uniforms.uSeed.value = seed;
    uniforms.uEdgeShadowColor.value.set(edgeShadowColor);
    uniforms.uEdgeShadowOpacity.value = edgeShadowOpacity;
    // scene.background.set(backgroundColor);

    // -----------------------------------------------------------------------
    // Animation loop
    // -----------------------------------------------------------------------
    const clock = new THREE.Clock();
    let animId: number;

    function animate() {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      uniforms.uTime.value = t;

      let gust = Math.sin(t * 0.7) + Math.sin(t * 2.3) * 0.5 + 0.5;
      gust = Math.max(0.0, gust);
      uniforms.uWindStrength.value = gust * windForceRef.current * 0.3;

      controls.update();
      renderer.render(scene, camera);
    }
    animate();

    // -----------------------------------------------------------------------
    // Cleanup
    // -----------------------------------------------------------------------
    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();

      if (currentVideo) {
        currentVideo.pause();
        currentVideo.removeAttribute("src");
        currentVideo.load();
      }
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }

      controls.dispose();
      renderer.dispose();
      geometry.dispose();
      material.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
    // Re-run the full effect if the source changes; for the rest of the props
    // we sync uniforms directly inside the effect body so they hot-update on
    // every render without needing to rebuild the scene.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  return (
    <div className="overflow-hidden select-none">
      <div
        ref={containerRef}
        className={
          className ?? "relative -top-[17vh] h-[calc(100dvh-4.5rem)] md:h-screen"
        }
        style={{ overflow: "hidden" }}
      />
      <div className="text-center -mt-[30.5vh]">
        <ChaosButton label={t("label")} />
      </div>
    </div>
  );
}
