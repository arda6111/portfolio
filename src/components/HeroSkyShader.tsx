"use client";

import { useEffect, useRef } from "react";

export type ThemeMode = "light" | "dark";

const SHADER_PALETTES: Record<
  ThemeMode,
  { top: number; mid: number; bottom: number; mistBoost: number }
> = {
  light: {
    top: 0x6c90be,
    mid: 0xc9d9eb,
    bottom: 0xffffff,
    mistBoost: 0.24,
  },
  dark: {
    top: 0x090b10,
    mid: 0x131924,
    bottom: 0x0c0d10,
    mistBoost: 0.14,
  },
};

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uPointer;
  uniform vec3 uTop;
  uniform vec3 uMid;
  uniform vec3 uBottom;
  uniform float uMist;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    vec2 drift = vec2(uTime * 0.016, uTime * 0.005) + uPointer * 0.025;
    float a = fbm(uv * vec2(2.4, 1.8) + drift);
    float b = fbm(uv * vec2(4.0, 2.5) - drift * 0.6 + vec2(a * 0.75));
    float mist = smoothstep(0.28, 0.86, b);

    vec3 color = mix(uBottom, uMid, smoothstep(0.0, 0.54, uv.y));
    color = mix(color, uTop, smoothstep(0.45, 1.0, uv.y));

    vec3 cloudTint = mix(uBottom, vec3(1.0), 0.14);
    color = mix(color, cloudTint, mist * uMist * smoothstep(0.12, 0.9, uv.y));

    // Seamless blend into the page background at the bottom edge
    color = mix(color, uBottom, (1.0 - smoothstep(0.0, 0.24, uv.y)) * 0.9);

    gl_FragColor = vec4(color, 1.0);
  }
`;

export function HeroSkyShader({ theme }: { theme: ThemeMode }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<ThemeMode>(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let disposed = false;
    let cleanupFn: (() => void) | undefined;

    const init = async () => {
      try {
        const THREE = await import("three");
        if (disposed) return;

        const prefersReducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

        const renderer = new THREE.WebGLRenderer({
          canvas,
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        });

        const getSize = () => ({
          w: Math.max(1, container.clientWidth),
          h: Math.max(1, container.clientHeight),
        });

        const initial = getSize();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(initial.w, initial.h, false);

        const scene = new THREE.Scene();
        const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

        const pal = SHADER_PALETTES[themeRef.current];
        const uniforms = {
          uTime: { value: 0 },
          uPointer: { value: new THREE.Vector2(0, 0) },
          uTop: { value: new THREE.Color(pal.top) },
          uMid: { value: new THREE.Color(pal.mid) },
          uBottom: { value: new THREE.Color(pal.bottom) },
          uMist: { value: pal.mistBoost },
        };

        const geo = new THREE.PlaneGeometry(2, 2);
        const mat = new THREE.ShaderMaterial({
          vertexShader: VERTEX_SHADER,
          fragmentShader: FRAGMENT_SHADER,
          uniforms,
          depthWrite: false,
          depthTest: false,
        });
        scene.add(new THREE.Mesh(geo, mat));

        const targetTop = new THREE.Color(pal.top);
        const targetMid = new THREE.Color(pal.mid);
        const targetBottom = new THREE.Color(pal.bottom);

        let pointerX = 0;
        let pointerY = 0;
        let smoothX = 0;
        let smoothY = 0;
        let rafId = 0;

        const onPointerMove = (e: PointerEvent) => {
          pointerX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
          pointerY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
        };

        const onResize = () => {
          const { w, h } = getSize();
          renderer.setSize(w, h, false);
        };

        const renderFrame = (elapsed: number, instant = false) => {
          const target = SHADER_PALETTES[themeRef.current];
          targetTop.setHex(target.top);
          targetMid.setHex(target.mid);
          targetBottom.setHex(target.bottom);

          const f = instant ? 1 : 0.06;
          uniforms.uTop.value.lerp(targetTop, f);
          uniforms.uMid.value.lerp(targetMid, f);
          uniforms.uBottom.value.lerp(targetBottom, f);
          uniforms.uMist.value += (target.mistBoost - uniforms.uMist.value) * f;
          uniforms.uTime.value = elapsed;
          uniforms.uPointer.value.set(smoothX, smoothY);

          renderer.render(scene, camera);
        };

        if (prefersReducedMotion) {
          renderFrame(0, true);
          window.addEventListener("resize", onResize);
          cleanupFn = () => {
            window.removeEventListener("resize", onResize);
            geo.dispose();
            mat.dispose();
            renderer.dispose();
          };
          return;
        }

        const start = performance.now();
        const animate = (now: number) => {
          if (disposed) return;
          if (!document.hidden) {
            smoothX += (pointerX - smoothX) * 0.05;
            smoothY += (pointerY - smoothY) * 0.05;
            renderFrame((now - start) * 0.001, false);
          }
          rafId = window.requestAnimationFrame(animate);
        };

        window.addEventListener("pointermove", onPointerMove, { passive: true });
        window.addEventListener("resize", onResize);
        rafId = window.requestAnimationFrame(animate);

        cleanupFn = () => {
          window.cancelAnimationFrame(rafId);
          window.removeEventListener("pointermove", onPointerMove);
          window.removeEventListener("resize", onResize);
          geo.dispose();
          mat.dispose();
          renderer.dispose();
        };
      } catch {
        // Fallback CSS gradient handles environments without WebGL
      }
    };

    init();

    return () => {
      disposed = true;
      cleanupFn?.();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden transition-colors duration-500 ${
        theme === "light"
          ? "bg-gradient-to-b from-[#6C90BE] via-[#C9D9EB] to-white"
          : "bg-gradient-to-b from-[#090B10] via-[#131924] to-[#0C0D10]"
      }`}
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
