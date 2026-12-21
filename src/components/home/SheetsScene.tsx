"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import { stillRows } from "./SheetsStill";

/*
  The hero's signature piece: a stack of messy spreadsheets (tilted, overlapping, red error cells)
  that snaps into one clean, ordered table. `progress` (0 = messy, 1 = sorted) is written by the
  parent from scroll position or a click; this scene only eases toward it and never touches scrolling.
*/

type Palette = Record<"surface" | "surface2" | "fg" | "muted" | "subtle" | "line" | "mark" | "markFg" | "good" | "bad", string>;

function readPalette(): Palette {
  const cs = getComputedStyle(document.documentElement);
  const v = (n: string) => cs.getPropertyValue(n).trim();
  return {
    surface: v("--surface"),
    surface2: v("--surface-2"),
    fg: v("--fg"),
    muted: v("--muted"),
    subtle: v("--subtle"),
    line: v("--line"),
    mark: v("--mark"),
    markFg: v("--mark-fg"),
    good: v("--good"),
    bad: v("--bad"),
  };
}

function monoFont() {
  const fam = getComputedStyle(document.documentElement).getPropertyValue("--font-geist-mono").trim();
  return fam || "ui-monospace, monospace";
}

const W = 1024;
const H = 768;
const SHEET_W = 4;
const SHEET_H = (SHEET_W * H) / W;

/** A messy sheet: uneven columns, a stray tab name, highlighted cells and a few red errors. */
function drawMessy(p: Palette, seed: number, font: string) {
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!;
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);

  g.fillStyle = p.surface;
  g.fillRect(0, 0, W, H);
  // Tab bar
  g.fillStyle = p.surface2;
  g.fillRect(0, 0, W, 64);
  const tabs = ["Sheet1 (2)", "FINAL_v3", "copy of copy", "PO tracker OLD", "Inventory - DO NOT EDIT"];
  g.font = `500 26px ${font}`;
  g.fillStyle = p.muted;
  g.fillText(tabs[seed % tabs.length], 28, 42);

  const cols = [0, 70 + rnd() * 40];
  while (cols[cols.length - 1] < W) cols.push(cols[cols.length - 1] + 110 + rnd() * 150);
  const rowH = 52 + Math.round(rnd() * 10);
  const top = 64;

  for (let y = top, r = 0; y < H; y += rowH, r++) {
    for (let ci = 0; ci < cols.length - 1; ci++) {
      const x = cols[ci];
      const w = cols[ci + 1] - x;
      const roll = rnd();
      if (r > 0 && roll < 0.07) {
        g.fillStyle = "rgba(220, 60, 50, 0.18)";
        g.fillRect(x, y, w, rowH);
        g.fillStyle = p.bad;
        g.font = `600 24px ${font}`;
        g.fillText(roll < 0.035 ? "#REF!" : "#N/A", x + 12, y + rowH / 2 + 9);
        continue;
      }
      if (r > 0 && roll < 0.14) {
        g.fillStyle = p.mark;
        g.globalAlpha = 0.55;
        g.fillRect(x, y, w, rowH);
        g.globalAlpha = 1;
      }
      if (r === 0) {
        g.fillStyle = p.surface2;
        g.fillRect(x, y, w, rowH);
      }
      // Text stands in as bars of uneven length.
      if (rnd() > 0.18) {
        g.fillStyle = r === 0 ? p.fg : p.subtle;
        g.globalAlpha = r === 0 ? 0.7 : 0.55;
        g.fillRect(x + 12, y + rowH / 2 - 6, Math.max(18, (w - 24) * (0.3 + rnd() * 0.7)), 12);
        g.globalAlpha = 1;
      }
    }
  }
  // Grid lines
  g.strokeStyle = p.line;
  g.lineWidth = 2;
  for (const x of cols) {
    g.beginPath();
    g.moveTo(x, top);
    g.lineTo(x, H);
    g.stroke();
  }
  for (let y = top; y < H; y += rowH) {
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(W, y);
    g.stroke();
  }
  edge(g, p);
  return c;
}

function edge(g: CanvasRenderingContext2D, p: Palette) {
  g.strokeStyle = p.subtle;
  g.globalAlpha = 0.6;
  g.lineWidth = 6;
  g.strokeRect(3, 3, W - 6, H - 6);
  g.globalAlpha = 1;
}

/** The clean table: the same rows as the still drawing, so the 3D ends where the fallback starts. */
function drawClean(p: Palette, font: string) {
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!;
  g.fillStyle = p.surface;
  g.fillRect(0, 0, W, H);
  g.fillStyle = p.mark;
  g.fillRect(0, 0, W, 104);
  const x = [60, 300, 600, 750];
  g.font = `600 28px ${font}`;
  g.fillStyle = p.markFg;
  ["ORDER", "GRADE", "TINS", "STATUS"].forEach((h, i) => g.fillText(h, x[i], 64));
  const rowH = (H - 104) / stillRows.length;
  stillRows.forEach((r, ri) => {
    const y = 104 + ri * rowH;
    if (ri > 0) {
      g.fillStyle = p.line;
      g.fillRect(0, y, W, 2);
    }
    g.font = `500 30px ${font}`;
    r.forEach((cell, ci) => {
      g.fillStyle = ci === 0 ? p.fg : p.muted;
      g.fillText(cell, x[ci] + (ci === 3 ? 34 : 0), y + rowH / 2 + 10);
    });
    g.fillStyle = p.good;
    g.beginPath();
    g.arc(x[3] + 10, y + rowH / 2, 9, 0, Math.PI * 2);
    g.fill();
  });
  edge(g, p);
  return c;
}

const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/** Where each sheet sits when messy: position, rotation (radians). */
const MESSY: { p: [number, number, number]; r: [number, number, number] }[] = [
  { p: [-1.15, 0.85, -0.6], r: [0.12, 0.42, 0.16] },
  { p: [1.05, 0.6, -0.3], r: [-0.18, -0.35, -0.12] },
  { p: [-0.75, -0.75, 0.1], r: [0.22, 0.25, -0.2] },
  { p: [0.95, -0.55, 0.35], r: [-0.1, -0.2, 0.22] },
  { p: [0.05, 0.1, 0.7], r: [0.08, 0.1, -0.08] },
];

function Sheets({ progress, reduce }: { progress: MutableRefObject<number>; reduce: boolean }) {
  const group = useRef<THREE.Group>(null);
  const meshes = useRef<(THREE.Group | null)[]>([]);
  const cleanMat = useRef<THREE.MeshBasicMaterial>(null);
  const topMessyMat = useRef<THREE.MeshBasicMaterial>(null);
  const current = useRef(progress.current);
  const pointer = useRef({ x: 0, y: 0 });
  const { gl, invalidate } = useThree();
  const [palette, setPalette] = useState<Palette>(() => readPalette());

  // Redraw the textures when the theme changes.
  useEffect(() => {
    const mo = new MutationObserver(() => {
      setPalette(readPalette());
      invalidate();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, [invalidate]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const textures = useMemo(() => {
    const font = monoFont();
    const make = (canvas: HTMLCanvasElement) => {
      const t = new THREE.CanvasTexture(canvas);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
      return t;
    };
    return {
      messy: MESSY.map((_, i) => make(drawMessy(palette, i + 3, font))),
      clean: make(drawClean(palette, font)),
    };
  }, [palette, gl]);

  useEffect(() => () => {
    textures.messy.forEach((t) => t.dispose());
    textures.clean.dispose();
  }, [textures]);

  const geometry = useMemo(() => new THREE.PlaneGeometry(SHEET_W, SHEET_H), []);
  const shadowGeo = useMemo(() => new THREE.PlaneGeometry(SHEET_W * 1.02, SHEET_H * 1.03), []);

  useFrame((state, dt) => {
    const target = progress.current;
    current.current = reduce ? target : THREE.MathUtils.damp(current.current, target, 5.5, dt);
    const t = ease(THREE.MathUtils.clamp(current.current, 0, 1));
    const time = state.clock.elapsedTime;

    meshes.current.forEach((m, i) => {
      if (!m) return;
      const from = MESSY[i];
      const sway = (1 - t) * 0.04;
      const z = (i - MESSY.length + 1) * 0.035; // sorted: a neat stack, the last sheet on top
      m.position.set(
        THREE.MathUtils.lerp(from.p[0], 0, t) + Math.sin(time * 0.6 + i) * sway,
        THREE.MathUtils.lerp(from.p[1], 0, t) + Math.cos(time * 0.5 + i * 2) * sway,
        THREE.MathUtils.lerp(from.p[2], z, t),
      );
      m.rotation.set(
        THREE.MathUtils.lerp(from.r[0], 0, t),
        THREE.MathUtils.lerp(from.r[1], 0, t),
        THREE.MathUtils.lerp(from.r[2], 0, t),
      );
    });

    // The top sheet turns into the clean table in the last stretch.
    const swap = THREE.MathUtils.smoothstep(t, 0.55, 0.95);
    if (cleanMat.current) cleanMat.current.opacity = swap;
    if (topMessyMat.current) topMessyMat.current.opacity = 1 - swap;

    const g = group.current;
    if (g) {
      const px = reduce ? 0 : pointer.current.x;
      const py = reduce ? 0 : pointer.current.y;
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, -0.32 + t * 0.12 + px * 0.08, 4, dt);
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.12 - t * 0.04 + py * 0.05, 4, dt);
      // The finished table comes forward to fill the stage, matching the still drawing.
      g.scale.setScalar(THREE.MathUtils.lerp(1, 1.32, t));
    }
  });

  return (
    <group ref={group}>
      {MESSY.map((_, i) => {
        const top = i === MESSY.length - 1;
        return (
          <group
            key={i}
            ref={(el) => {
              meshes.current[i] = el;
            }}
          >
            <mesh geometry={shadowGeo} position={[0.06, -0.08, -0.012]}>
              <meshBasicMaterial color="#000000" transparent opacity={0.16} depthWrite={false} />
            </mesh>
            <mesh geometry={geometry}>
              <meshBasicMaterial
                ref={top ? topMessyMat : undefined}
                map={textures.messy[i]}
                transparent={top}
                side={THREE.DoubleSide}
                toneMapped={false}
              />
            </mesh>
            {top && (
              <mesh geometry={geometry} position={[0, 0, 0.002]}>
                <meshBasicMaterial
                  ref={cleanMat}
                  map={textures.clean}
                  transparent
                  opacity={0}
                  depthWrite={false}
                  toneMapped={false}
                />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

export default function SheetsScene({
  progress,
  reduce,
  active,
  onReady,
}: {
  progress: MutableRefObject<number>;
  reduce: boolean;
  /** False while the hero is off screen, to stop drawing frames. */
  active: boolean;
  onReady: () => void;
}) {
  return (
    <Canvas
      className="hero-canvas"
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      camera={{ position: [0, 0, 9.4], fov: 35 }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        requestAnimationFrame(onReady);
      }}
      aria-hidden="true"
    >
      <Sheets progress={progress} reduce={reduce} />
    </Canvas>
  );
}
