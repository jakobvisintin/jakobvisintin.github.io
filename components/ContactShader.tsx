"use client";

import { useEffect, useRef } from "react";

const VERTEX = `
attribute vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const FRAGMENT = `
precision highp float;

uniform vec2 uResolution;
uniform float uTime;

const int AMOUNT = 2;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

float warpA(vec2 p) {
  float time = 10.0 + uTime;
  vec2 coord = 2.0 * p;
  float len = 0.0;
  for (int i = 0; i < AMOUNT; i++) {
    len = length(coord);
    coord.x += cos(coord.y - sin(len)) - cos(time / 9.1);
    coord.y += sin(coord.y + cos(len)) + sin(time / 12.0);
  }
  return len;
}

float warpB(vec2 p) {
  float time = 20.0 + uTime / 8.0;
  vec2 coord = 2.0 * p;
  float len = 0.0;
  for (int i = 0; i < AMOUNT; i++) {
    len = length(coord);
    coord.x += sin(coord.y + cos(len) * cos(len)) + sin(time / 10.0);
    coord.y -= cos(coord.y + sin(len) * sin(len)) + cos(time / 10.0);
  }
  return len;
}

float warpC(vec2 p) {
  float time = 30.0 + uTime / 10.0;
  vec2 coord = 2.0 * p;
  float len = 0.0;
  for (int i = 0; i < AMOUNT; i++) {
    len = length(coord);
    coord.y += sin(coord.y + cos(len)) + sin(time / 2.0);
  }
  return len;
}

float warpD(vec2 p) {
  float time = 40.0 + uTime / 5.0;
  vec2 coord = 2.0 * p;
  float len = 0.0;
  for (int i = 0; i < AMOUNT; i++) {
    len = length(coord);
    coord.x -= cos(coord.y + sin(len)) + cos(time / 5.0);
  }
  return len;
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 p = (frag - 0.5 * uResolution) / min(uResolution.x, uResolution.y);

  float len = warpA(p);
  float len2 = warpB(p);
  float len3 = warpC(p);
  float len4 = warpD(p);

  // Flowing light fields, mapped to black, greys and bone white.
  vec3 blue = vec3(0.133, 0.369, 0.882) + cos(len) * 0.25 + 0.25;
  vec3 turquoise = vec3(0.157, 0.843, 0.749) + cos(len2) * 0.5 + 0.75;
  vec3 pink = vec3(0.675, 0.325, 0.812) + cos(len3) * 0.5 + 0.75;
  vec3 peach = vec3(0.906, 0.639, 0.612) + cos(len4) * 0.75 + 0.95;

  float pinkValue = clamp(1.2 - pink.r / 1.2, 0.0, 1.0);
  float peachValue = clamp(1.5 - peach.r / 1.2, 0.0, 1.0);
  float turquoiseValue = clamp(1.5 - turquoise.b / 1.1, 0.0, 1.0);

  vec3 blend = blue;
  blend = mix(blend, turquoise, turquoiseValue);
  blend = mix(blend, peach, peachValue);
  blend = mix(blend, pink, pinkValue);

  // Bright ribbons of light over deep shadow.
  float ribbon = 1.0 - smoothstep(0.22, 0.78, blend.r);
  float glow = 1.0 - smoothstep(0.34, 0.9, blend.b);
  float value = clamp(ribbon + glow * 0.16, 0.0, 1.0);

  // Sink the edges into the page.
  vec2 uv = frag / uResolution;
  float vignette = smoothstep(0.26, 0.92, length((uv - 0.5) * vec2(1.05, 1.0)));
  value *= mix(1.0, 0.28, vignette);

  // Film grain.
  float grain = (hash(frag + floor(uTime * 2.4) * 0.017) - 0.5) * 0.11;
  value = clamp(value + grain * (0.25 + value), 0.0, 1.0);

  vec3 col = vec3(0.031) + pow(value, 1.2) * vec3(0.85, 0.84, 0.80);
  gl_FragColor = vec4(col, 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/**
 * Monochrome flowing-light shader background for the contact page.
 */
export default function ContactShader() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
    const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
    if (!vertex || !fragment) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const position = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uResolution = gl.getUniformLocation(program, "uResolution");
    const uTime = gl.getUniformLocation(program, "uTime");

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = reducedQuery.matches;
    let raf = 0;
    let last = performance.now();
    let time = 200;

    const resize = () => {
      // clientWidth/clientHeight ignore the page-transition scale transform,
      // so the first layout frame does not lock in a blurry 0.96x resolution.
      const dpr = Math.min(window.devicePixelRatio || 1, 1.35);
      const width = Math.max(1, Math.round((canvas.clientWidth || window.innerWidth) * dpr));
      const height = Math.max(1, Math.round((canvas.clientHeight || window.innerHeight) * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const draw = () => {
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform1f(uTime, time);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      time += dt * 10;
      draw();
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      resize();
      if (reduced) {
        draw();
        return;
      }
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const onReducedChange = () => {
      reduced = reducedQuery.matches;
      start();
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onContextRestored = () => {
      start();
    };

    const onResize = () => {
      resize();
      if (reduced) draw();
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reduced) draw();
    });

    window.addEventListener("resize", onResize);
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);
    reducedQuery.addEventListener("change", onReducedChange);
    resizeObserver.observe(canvas);
    start();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      reducedQuery.removeEventListener("change", onReducedChange);
      resizeObserver.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return <canvas ref={canvasRef} className="contact-shader" aria-hidden="true" />;
}
