import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export type Point2D = [number, number]; // [x%, y%] in 0..100 video coordinates
export type QuadCorners = [Point2D, Point2D, Point2D, Point2D]; // [TL, TR, BR, BL]

export interface PlateKeyframe {
  /** Time in seconds from clip start */
  atSec: number;
  /** 4 corners [TL, TR, BR, BL] in percentage (0..100) of video frame */
  corners: QuadCorners;
  /** Real sampled plate background hex color at this frame */
  plateBg?: string;
  /** Plate face brightness multiplier at this frame */
  faceBrightness?: number;
}

export interface PlateTrackConfig {
  mode?: "blur" | "plate";
  topText: string;
  bottomText: string;
  keyframes: PlateKeyframe[];
  /** Fallback base plate metal tint */
  plateBg?: string;
  /** Blue header tint */
  headerBg?: string;
  /** Add subtle top-center blue LED plate-light glow */
  ledGlow?: boolean;
  /** Extra blur (px) to match camera softness */
  softnessPx?: number;
  /** Extra padding around tracked corners (e.g. 0.18 = +18% each side) to prevent any leak */
  paddingRatio?: number;
}

function solve8x8(A: number[][], b: number[]): number[] {
  const n = 8;
  const M = A.map((row, i) => [...row, b[i]]);

  for (let col = 0; col < n; col++) {
    let pivot = col;
    for (let r = col + 1; r < n; r++) {
      if (Math.abs(M[r][col]) > Math.abs(M[pivot][col])) {
        pivot = r;
      }
    }
    [M[col], M[pivot]] = [M[pivot], M[col]];

    const div = M[col][col] || 1e-12;
    for (let j = col; j <= n; j++) M[col][j] /= div;

    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const factor = M[r][col];
      for (let j = col; j <= n; j++) {
        M[r][j] -= factor * M[col][j];
      }
    }
  }

  return M.map((row) => row[n]);
}

function computeMatrix3d(
  srcW: number,
  srcH: number,
  dst: [Point2D, Point2D, Point2D, Point2D]
): string {
  const src: Point2D[] = [
    [0, 0],
    [srcW, 0],
    [srcW, srcH],
    [0, srcH],
  ];

  const A: number[][] = [];
  const b: number[] = [];

  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i];
    const [u, v] = dst[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]);
    b.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]);
    b.push(v);
  }

  const [h11, h12, h13, h21, h22, h23, h31, h32] = solve8x8(A, b);

  const m = [
    h11,
    h21,
    0,
    h31,
    h12,
    h22,
    0,
    h32,
    0,
    0,
    1,
    0,
    h13,
    h23,
    0,
    1,
  ];
  return `matrix3d(${m.map((v) => v.toFixed(6)).join(",")})`;
}

function expandQuad(corners: QuadCorners, padRatio: number): QuadCorners {
  const cx = (corners[0][0] + corners[1][0] + corners[2][0] + corners[3][0]) / 4;
  const cy = (corners[0][1] + corners[1][1] + corners[2][1] + corners[3][1]) / 4;
  const scale = 1 + padRatio;
  return corners.map(([x, y]) => [
    cx + (x - cx) * scale,
    cy + (y - cy) * scale,
  ]) as QuadCorners;
}

function sampleTrackAtTime(
  keyframes: PlateKeyframe[],
  timeSec: number
): QuadCorners {
  if (keyframes.length === 1) {
    return keyframes[0].corners;
  }

  let k0 = keyframes[0];
  let k1 = keyframes[keyframes.length - 1];

  if (timeSec <= keyframes[0].atSec) {
    k0 = keyframes[0];
    k1 = keyframes[0];
  } else if (timeSec >= keyframes[keyframes.length - 1].atSec) {
    k0 = keyframes[keyframes.length - 1];
    k1 = keyframes[keyframes.length - 1];
  } else {
    for (let i = 0; i < keyframes.length - 1; i++) {
      if (timeSec >= keyframes[i].atSec && timeSec <= keyframes[i + 1].atSec) {
        k0 = keyframes[i];
        k1 = keyframes[i + 1];
        break;
      }
    }
  }

  const span = Math.max(0.0001, k1.atSec - k0.atSec);
  const t = interpolate(timeSec, [k0.atSec, k0.atSec + span], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return [0, 1, 2, 3].map((idx) => [
    k0.corners[idx][0] + (k1.corners[idx][0] - k0.corners[idx][0]) * t,
    k0.corners[idx][1] + (k1.corners[idx][1] - k0.corners[idx][1]) * t,
  ]) as QuadCorners;
}

interface LicensePlateOverlayProps {
  track: PlateTrackConfig;
}

const BOX_W = 220;
const BOX_H = 165;

export const LicensePlateOverlay: React.FC<LicensePlateOverlayProps> = ({
  track,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const timeSec = frame / fps;

  const rawCorners = sampleTrackAtTime(track.keyframes, timeSec);
  // Generous +28% safety margin around the tracked plate so zero characters ever leak
  const paddedCorners = expandQuad(rawCorners, track.paddingRatio ?? 0.28);

  const dstPixels = paddedCorners.map(([xPct, yPct]) => [
    (xPct / 100) * width,
    (yPct / 100) * height,
  ]) as [Point2D, Point2D, Point2D, Point2D];

  const matrix = computeMatrix3d(BOX_W, BOX_H, dstPixels);

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: BOX_W,
        height: BOX_H,
        transformOrigin: "0 0",
        transform: matrix,
        borderRadius: 28,
        backdropFilter: "blur(26px) brightness(0.88)",
        WebkitBackdropFilter: "blur(26px) brightness(0.88)",
        backgroundColor: "rgba(18, 20, 24, 0.22)",
        pointerEvents: "none",
      }}
    />
  );
};
