"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";
import gsap from "gsap";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { OpenInquiryButton } from "@/components/inquiry-provider";

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform vec3 u_bg;
  uniform vec3 u_surface;
  uniform vec3 u_accent;

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    vec2 p = uv * 2.0 - 1.0;
    p.x *= u_resolution.x / max(u_resolution.y, 1.0);

    vec2 m = (u_mouse * 2.0 - 1.0);
    m.x *= u_resolution.x / max(u_resolution.y, 1.0);

    float wave1 = sin(p.x * 1.45 + u_time * 0.42 + cos(p.y * 1.8 - u_time * 0.25) * 0.7);
    float wave2 = cos(p.x * 2.2 - u_time * 0.34 + p.y * 1.35 + length(p - m) * 0.6);
    float combined = (wave1 * 0.55 + wave2 * 0.45) * 0.5 + 0.5;

    float mouseGlow = smoothstep(1.35, 0.0, length(p - m));
    float crest = smoothstep(0.58, 0.96, combined);

    vec3 col = mix(u_bg, u_surface, smoothstep(0.18, 0.85, combined) * 0.85);
    col = mix(col, u_accent, crest * 0.26 + mouseGlow * 0.14);

    // Subtle filmic ridge lines
    float ridge = smoothstep(0.025, 0.0, abs(fract(combined * 3.8) - 0.5));
    col = mix(col, u_accent, ridge * 0.08);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function hexToRgbTuple(hex: string): [number, number, number] {
  const n = parseInt(hex.replace("#", ""), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export function HeroWebGL() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const { resolvedTheme } = useTheme();
  const [fallback, setFallback] = useState(false);

  const isDarkRef = useRef(true);
  useEffect(() => {
    isDarkRef.current = resolvedTheme !== "light";
  }, [resolvedTheme]);

  // GSAP staggered entrance (keep desktop identical; keep mobile LCP elements at opacity 1)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced || !heroRef.current) return;

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const ctx = gsap.context(() => {
      if (isMobile) {
        gsap.from(".hero-stagger", {
          y: 18,
          duration: 0.52,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
        });
      } else {
        gsap.from(".hero-stagger", {
          y: 26,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Lightweight raw WebGL fragment shader loop with graceful CSS fallback
  // Desktop starts immediately; mobile defers until idle so LCP paints unblocked
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) {
      setFallback(true);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    let disposed = false;
    let rafId = 0;
    let idleId: number | null = null;
    let timeoutId: number | null = null;
    let cleanupWebGL: (() => void) | null = null;

    const initWebGL = () => {
      if (disposed) return;

      const gl = canvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        powerPreference: "low-power",
      });
      if (!gl) {
        setFallback(true);
        return;
      }

      const compile = (type: number, source: string) => {
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          gl.deleteShader(shader);
          return null;
        }
        return shader;
      };

      const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
      const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
      if (!vs || !fs) {
        setFallback(true);
        return;
      }

      const program = gl.createProgram();
      if (!program) {
        setFallback(true);
        return;
      }
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        setFallback(true);
        return;
      }
      gl.useProgram(program);

      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
        gl.STATIC_DRAW,
      );

      const posLoc = gl.getAttribLocation(program, "a_position");
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

      const uRes = gl.getUniformLocation(program, "u_resolution");
      const uTime = gl.getUniformLocation(program, "u_time");
      const uMouse = gl.getUniformLocation(program, "u_mouse");
      const uBg = gl.getUniformLocation(program, "u_bg");
      const uSurface = gl.getUniformLocation(program, "u_surface");
      const uAccent = gl.getUniformLocation(program, "u_accent");

      let targetMouse: [number, number] = [0.68, 0.65];
      let currentMouse: [number, number] = [0.68, 0.65];
      let curBg = hexToRgbTuple(isDarkRef.current ? "#0b0d10" : "#f7f5f0");
      let curSurf = hexToRgbTuple(isDarkRef.current ? "#14171c" : "#efece4");
      let curAcc = hexToRgbTuple(isDarkRef.current ? "#e8985a" : "#c96b2b");

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
        const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        gl.viewport(0, 0, w, h);
      };

      const onPointerMove = (e: PointerEvent) => {
        const rect = canvas.getBoundingClientRect();
        targetMouse = [
          (e.clientX - rect.left) / Math.max(rect.width, 1),
          1 - (e.clientY - rect.top) / Math.max(rect.height, 1),
        ];
      };

      resize();
      window.addEventListener("resize", resize, { passive: true });
      window.addEventListener("pointermove", onPointerMove, { passive: true });

      const start = performance.now();
      let revealed = !isMobile;

      const lerpVec = (
        a: [number, number, number],
        b: [number, number, number],
        f: number,
      ): [number, number, number] => [
        a[0] + (b[0] - a[0]) * f,
        a[1] + (b[1] - a[1]) * f,
        a[2] + (b[2] - a[2]) * f,
      ];

      const render = (now: number) => {
        if (disposed) return;
        const elapsed = (now - start) / 1000;
        currentMouse = [
          currentMouse[0] + (targetMouse[0] - currentMouse[0]) * 0.05,
          currentMouse[1] + (targetMouse[1] - currentMouse[1]) * 0.05,
        ];

        const dark = isDarkRef.current;
        curBg = lerpVec(
          curBg,
          hexToRgbTuple(dark ? "#0b0d10" : "#f7f5f0"),
          0.08,
        );
        curSurf = lerpVec(
          curSurf,
          hexToRgbTuple(dark ? "#14171c" : "#efece4"),
          0.08,
        );
        curAcc = lerpVec(
          curAcc,
          hexToRgbTuple(dark ? "#e8985a" : "#c96b2b"),
          0.08,
        );

        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform1f(uTime, elapsed);
        gl.uniform2f(uMouse, currentMouse[0], currentMouse[1]);
        gl.uniform3f(uBg, curBg[0], curBg[1], curBg[2]);
        gl.uniform3f(uSurface, curSurf[0], curSurf[1], curSurf[2]);
        gl.uniform3f(uAccent, curAcc[0], curAcc[1], curAcc[2]);

        gl.drawArrays(gl.TRIANGLES, 0, 6);
        if (!revealed) {
          revealed = true;
          canvas.style.opacity = "1";
        }
        rafId = window.requestAnimationFrame(render);
      };

      rafId = window.requestAnimationFrame(render);

      cleanupWebGL = () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onPointerMove);
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      };
    };

    if (isMobile) {
      canvas.style.opacity = "0";
      canvas.style.transition = "opacity 420ms ease-out";
      const win = window as Window & {
        requestIdleCallback?: (
          cb: IdleRequestCallback,
          opts?: IdleRequestOptions,
        ) => number;
        cancelIdleCallback?: (id: number) => void;
      };
      if (typeof win.requestIdleCallback === "function") {
        idleId = win.requestIdleCallback(initWebGL, { timeout: 1200 });
      } else {
        timeoutId = window.setTimeout(initWebGL, 220);
      }
    } else {
      initWebGL();
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      const win = window as Window & {
        cancelIdleCallback?: (id: number) => void;
      };
      if (idleId !== null && typeof win.cancelIdleCallback === "function") {
        win.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
      if (cleanupWebGL) {
        cleanupWebGL();
      }
    };
  }, []);

  return (
    <section
      ref={heroRef}
      aria-label="Hero showcase"
      className="hero-fallback-light dark:hero-fallback-dark relative flex min-h-[100svh] items-end overflow-hidden border-b border-line pb-14 pt-28 md:pb-20"
    >
      {!fallback ? (
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        />
      ) : null}

      <div className="agency-container relative z-10 w-full">
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Eyebrow + Oversized Headline */}
          <div className="lg:col-span-7">
            <p className="hero-stagger meta-mono mb-6 flex items-center gap-2.5 text-ink-muted">
              <span
                className="h-2 w-2 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span>{SITE_CONFIG.hero.eyebrow}</span>
            </p>
            <h1 className="hero-stagger font-display-tight text-[clamp(3rem,7.2vw,6.75rem)] font-bold text-ink">
              <span className="block">{SITE_CONFIG.hero.headlineLines[0]}</span>
              <span className="block">{SITE_CONFIG.hero.headlineLines[1]}</span>
              <span className="block text-accent">
                {SITE_CONFIG.hero.headlineLines[2]}
              </span>
            </h1>
            <p className="hero-stagger mt-6 max-w-[48ch] text-base leading-relaxed text-ink-muted md:text-lg">
              {SITE_CONFIG.hero.subcopy}
            </p>
            <div className="hero-stagger mt-7 flex flex-wrap items-center gap-3">
              <OpenInquiryButton className="group pressable inline-flex min-h-[52px] shrink-0 items-center gap-2 whitespace-nowrap rounded-[6px] bg-accent px-6 text-sm font-semibold text-accent-ink hover:opacity-90">
                <span>{SITE_CONFIG.hero.primaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </OpenInquiryButton>
              <Link
                href={SITE_CONFIG.hero.secondaryCta.href}
                className="pressable inline-flex min-h-[52px] shrink-0 items-center gap-2 whitespace-nowrap rounded-[6px] border border-line-strong bg-surface/85 px-6 text-sm font-medium text-ink hover:border-accent"
              >
                <span>{SITE_CONFIG.hero.secondaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right: Editorial Visual Showcase Collage */}
          <div className="hero-stagger lg:col-span-5">
            <div className="grid grid-cols-12 gap-3 md:gap-4">
              {/* Primary flagship showcase frame */}
              <Link
                href="/work/meridian-treasury-platform"
                className="group col-span-12 block overflow-hidden rounded-[14px] border border-line bg-surface/90 p-2 shadow-[0_18px_40px_rgba(17,19,23,0.12)] transition-transform duration-300 ease-out hover:-translate-y-1 dark:shadow-[0_18px_44px_rgba(0,0,0,0.45)]"
                aria-label="View Meridian Treasury case study"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-bg">
                  <Image
                    src="/images/hero-showcase.jpg"
                    alt="Minimalist architectural design studio display showcasing Glode2Web flagship web craft"
                    width={1600}
                    height={1000}
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </Link>

              {/* Secondary left shot */}
              <Link
                href="/work/volta-commerce-flagship"
                className="group col-span-7 block overflow-hidden rounded-[14px] border border-line bg-surface/90 p-2 shadow-[0_14px_30px_rgba(17,19,23,0.1)] transition-transform duration-300 ease-out hover:-translate-y-1 dark:shadow-[0_14px_34px_rgba(0,0,0,0.4)]"
                aria-label="View Volta Timepieces case study"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-bg">
                  <Image
                    src="/images/goadcy-promo-watch.jpg"
                    alt="Luxury matte-black watch photographed in dark studio lighting with warm amber rim glow"
                    width={800}
                    height={500}
                    sizes="(max-width: 1024px) 58vw, 24vw"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </Link>

              {/* Secondary right shot */}
              <Link
                href="/work/kestrel-ui-system"
                className="group col-span-5 block overflow-hidden rounded-[14px] border border-line bg-surface/90 p-2 shadow-[0_14px_30px_rgba(17,19,23,0.1)] transition-transform duration-300 ease-out hover:-translate-y-1 dark:shadow-[0_14px_34px_rgba(0,0,0,0.4)]"
                aria-label="View Kestrel Design System case study"
              >
                <div className="relative aspect-[4/3] h-full w-full overflow-hidden rounded-[6px] bg-bg">
                  <Image
                    src="/images/work-kestrel.jpg"
                    alt="Kestrel brand identity stationery flatlay with embossed paper and vermilion detail"
                    width={600}
                    height={450}
                    sizes="(max-width: 1024px) 42vw, 16vw"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
