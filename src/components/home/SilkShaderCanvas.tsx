"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// GPU domain-warped liquid silk shader in Royal Plum, Sindoor Crimson, Peacock Teal & Zari Gold
const FRAGMENT_SHADER = `
  precision mediump float;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_scroll;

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
    for (int i = 0; i < 3; i++) {
      v += a * noise(p);
      p = rot * p * 2.04;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

    vec2 mouse = vec2((u_mouse.x - 0.5) * aspect, (1.0 - u_mouse.y) - 0.5);
    float distMouse = length(p - mouse);
    float ripple = exp(-distMouse * 3.4) * 0.24;

    float t = u_time * 0.14 + u_scroll * 0.65;
    vec2 q = vec2(
      fbm(p * 1.85 + vec2(t * 0.35, -t * 0.22)),
      fbm(p * 1.85 + vec2(-t * 0.28, t * 0.31) + 4.2)
    );
    vec2 r = vec2(
      fbm(p * 2.2 + 2.4 * q + vec2(1.7, 9.2) + ripple),
      fbm(p * 2.2 + 2.4 * q + vec2(8.3, 2.8) - ripple)
    );
    float f = fbm(p * 2.0 + 2.6 * r + t * 0.15);

    // Rich Indian Couture Jewel Silk Palette
    vec3 deepPlum = vec3(0.11, 0.03, 0.08);
    vec3 crimson = vec3(0.49, 0.08, 0.21);
    vec3 peacock = vec3(0.05, 0.31, 0.34);
    vec3 zariGold = vec3(0.86, 0.66, 0.28);

    vec3 col = mix(deepPlum, crimson, smoothstep(0.18, 0.68, f));
    col = mix(col, peacock, smoothstep(0.28, 0.85, r.x) * 0.68);

    // Specular silk crest & shimmering zari highlight
    float crest = smoothstep(0.62, 0.94, f + r.y * 0.28);
    col += zariGold * crest * 0.36;

    // Warm pointer light bloom
    col += zariGold * exp(-distMouse * 2.6) * 0.16;

    // Subtle vignette for crisp editorial typography contrast
    float vig = 1.0 - smoothstep(0.45, 1.35, length(p));
    col *= mix(0.72, 1.05, vig);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export default function SilkShaderCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      powerPreference: "high-performance",
    });
    if (!gl) return;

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
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, "u_resolution");
    const timeLoc = gl.getUniformLocation(program, "u_time");
    const mouseLoc = gl.getUniformLocation(program, "u_mouse");
    const scrollLoc = gl.getUniformLocation(program, "u_scroll");

    let w = 1;
    let h = 1;
    let mx = 0.6;
    let my = 0.45;
    let targetMx = 0.6;
    let targetMy = 0.45;
    let scrollVal = 0;
    let rafId = 0;
    let isInView = true;
    const startTime = performance.now();

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      // Smooth painterly silk needs at most 1x pixel density; saves >50% GPU fill rate on Retina displays
      const scale = Math.min(window.devicePixelRatio || 1, 1);
      w = Math.max(1, Math.floor(rect.width * scale));
      h = Math.max(1, Math.floor(rect.height * scale));
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    };

    const render = (now: number) => {
      mx += (targetMx - mx) * 0.06;
      my += (targetMy - my) * 0.06;
      const heroH = Math.max(window.innerHeight, 1);
      const targetScroll = Math.min(1, Math.max(0, window.scrollY / heroH));
      scrollVal += (targetScroll - scrollVal) * 0.12;

      gl.uniform2f(resLoc, w, h);
      gl.uniform1f(timeLoc, (now - startTime) * 0.001);
      gl.uniform2f(mouseLoc, mx, my);
      gl.uniform1f(scrollLoc, scrollVal);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const tick = (now: number) => {
      if (!isInView) {
        rafId = 0;
        return;
      }
      if (!document.hidden) render(now);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!prefersReduced && isInView && rafId === 0) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        isInView = entries[0]?.isIntersecting ?? true;
        if (isInView) startLoop();
        else stopLoop();
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    const onPointerMove = (e: PointerEvent) => {
      if (!isInView || e.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetMx = (e.clientX - rect.left) / rect.width;
      targetMy = (e.clientY - rect.top) / rect.height;
    };

    resize();
    render(performance.now());

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    startLoop();

    return () => {
      stopLoop();
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      gl.deleteBuffer(buf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        display: "block",
        pointerEvents: "none",
      }}
    />
  );
}
