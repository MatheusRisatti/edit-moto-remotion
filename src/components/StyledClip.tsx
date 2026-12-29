import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { TimelineShot } from "../data/timeline-default";
import type { EditStylePreset } from "../styles/catalog";
import { LicensePlateOverlay } from "./LicensePlateOverlay";

interface StyledClipProps {
  shot: TimelineShot;
  style: EditStylePreset;
  isFirst: boolean;
  isLast: boolean;
  durationInFrames: number;
  originalAudioVolume: number;
}

export const StyledClip: React.FC<StyledClipProps> = ({
  shot,
  style,
  isFirst,
  isLast,
  durationInFrames,
  originalAudioVolume,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isDrop = shot.section === "drop";
  const impactFrames = 9;

  // Determine the active impact window: either cut start (frame 0) or a mid-clip beat hit
  let impactAge = frame;
  let forceGlitch = Boolean(shot.impactGlitch);
  let isMidHit = false;

  if (shot.midImpacts && shot.midImpacts.length > 0) {
    for (const hit of shot.midImpacts) {
      const hitFrame = Math.round(hit.atSec * fps);
      if (frame >= hitFrame && frame - hitFrame < impactAge) {
        impactAge = frame - hitFrame;
        forceGlitch = Boolean(hit.glitch);
        isMidHit = true;
      }
    }
  }

  const triggerImpact = isDrop || isMidHit;

  const effectivePunchScale = forceGlitch
    ? Math.max(style.cutPunchScale, 1.18)
    : isMidHit
    ? Math.max(style.cutPunchScale, 1.09)
    : style.cutPunchScale;
  const effectiveRgbSplitPx = forceGlitch
    ? Math.max(style.rgbSplitPx, 9)
    : style.rgbSplitPx;
  const effectiveCutBlurPx = forceGlitch
    ? Math.max(style.cutBlurPx, 8)
    : style.cutBlurPx;
  const effectiveShakePx = forceGlitch
    ? Math.max(style.shakePx, 9)
    : style.shakePx;
  const effectiveFlashColor = forceGlitch
    ? style.cutFlashColor ?? "#ffffff"
    : style.cutFlashColor;
  const effectiveFlashOpacity = forceGlitch
    ? Math.max(style.cutFlashOpacity, 0.22)
    : style.cutFlashOpacity;

  // 1. Scale: baseScale + punch-in on drop cuts / mid-clip hits + continuous smooth drift zoom
  const punchDelta =
    triggerImpact && effectivePunchScale > 1
      ? interpolate(impactAge, [0, impactFrames], [effectivePunchScale - 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;

  const driftDelta = interpolate(
    frame,
    [0, Math.max(1, durationInFrames)],
    [0, style.driftZoom],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const totalScale = (shot.baseScale ?? 1.02) + punchDelta + driftDelta;

  // 2. Damped camera shake on drop cuts / mid-clip hits
  let shakeX = 0;
  let shakeY = 0;
  if (triggerImpact && effectiveShakePx > 0 && impactAge < impactFrames + 3) {
    const decay = interpolate(impactAge, [0, impactFrames + 3], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    shakeX = Math.sin(impactAge * 2.7) * effectiveShakePx * decay;
    shakeY = Math.cos(impactAge * 3.4) * effectiveShakePx * 0.7 * decay;
  }

  // 3. Blur: rack-focus on intro OR impact motion blur on drop cuts / mid-clip hits
  let blurPx = 0;
  if (isFirst && style.introEffect === "rack-focus") {
    blurPx = interpolate(frame, [0, style.introFrames], [18, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    });
  } else if (triggerImpact && effectiveCutBlurPx > 0) {
    blurPx = interpolate(impactAge, [0, 7], [effectiveCutBlurPx, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
  }

  // 4. Opacity: crossfade / intro fade / outro fade
  let opacity = 1;
  if (isFirst && (style.introEffect === "black-fade" || style.introEffect === "dark-glow-fade")) {
    opacity = interpolate(frame, [0, style.introFrames], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    });
  } else if (!isFirst && style.crossfadeFrames > 0) {
    opacity = interpolate(frame, [0, style.crossfadeFrames], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  if (isLast) {
    const outroFade = interpolate(
      frame,
      [Math.max(0, durationInFrames - 15), durationInFrames],
      [1, 0],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );
    opacity *= outroFade;
  }

  // 5. RGB split / chromatic aberration intensity (active on cut or mid-clip hit)
  const rgbOffset =
    triggerImpact && effectiveRgbSplitPx > 0 && impactAge < impactFrames
      ? interpolate(impactAge, [0, impactFrames], [effectiveRgbSplitPx, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.quad),
        })
      : 0;

  // 6. Impact flash overlay
  const flashOpacity =
    triggerImpact && effectiveFlashColor && effectiveFlashOpacity > 0
      ? interpolate(impactAge, [0, 6], [effectiveFlashOpacity, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.quad),
        })
      : 0;

  const shotBrightness =
    shot.brightness !== undefined && shot.brightness !== 1
      ? `brightness(${shot.brightness.toFixed(2)}) `
      : "";

  const baseFilter = `${shotBrightness}${style.colorGrade}`;

  const transformStr = `translate3d(${shakeX.toFixed(2)}px, ${shakeY.toFixed(2)}px, 0) scale(${totalScale.toFixed(4)})`;
  const filterStr = blurPx > 0.2 ? `${baseFilter} blur(${blurPx.toFixed(2)}px)` : baseFilter;

  const mediaStyle: React.CSSProperties = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  };

  const src = staticFile(shot.file);
  const playbackRate = shot.playbackRate ?? style.basePlaybackRate;
  const startFrom = Math.round((shot.startFromSec ?? 0) * fps);

  const renderMedia = (extraStyle?: React.CSSProperties, muted?: boolean) =>
    shot.type === "video" ? (
      <OffthreadVideo
        src={src}
        startFrom={startFrom}
        playbackRate={playbackRate}
        volume={muted ? 0 : originalAudioVolume}
        style={{ ...mediaStyle, ...extraStyle }}
      />
    ) : (
      <Img src={src} style={{ ...mediaStyle, ...extraStyle }} />
    );

  // Pulsing ambient bottom glow for dark/night styles
  const glowPulse = style.ambientGlowColor
    ? 0.75 + 0.25 * Math.sin((frame / fps) * Math.PI * 1.4)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000", opacity, overflow: "hidden" }}>
      {/* Main Media + Tracked Plate Layer (shares exact same scale, shake & grading) */}
      <AbsoluteFill style={{ transform: transformStr, filter: filterStr }}>
        {renderMedia()}
        {shot.plateTrack ? <LicensePlateOverlay track={shot.plateTrack} /> : null}
      </AbsoluteFill>

      {/* RGB Split / Chromatic Aberration Ghost Layers on Impact */}
      {rgbOffset > 0.6 && (
        <>
          <AbsoluteFill
            style={{
              opacity: 0.42,
              mixBlendMode: "screen",
              transform: `translate3d(${rgbOffset.toFixed(1)}px, 0, 0)`,
            }}
          >
            <AbsoluteFill
              style={{
                transform: transformStr,
                filter: `${style.colorGrade} sepia(1) hue-rotate(-50deg) saturate(4)`,
              }}
            >
              {renderMedia(undefined, true)}
              {shot.plateTrack ? <LicensePlateOverlay track={shot.plateTrack} /> : null}
            </AbsoluteFill>
          </AbsoluteFill>
          <AbsoluteFill
            style={{
              opacity: 0.42,
              mixBlendMode: "screen",
              transform: `translate3d(${(-rgbOffset).toFixed(1)}px, 0, 0)`,
            }}
          >
            <AbsoluteFill
              style={{
                transform: transformStr,
                filter: `${style.colorGrade} sepia(1) hue-rotate(155deg) saturate(4)`,
              }}
            >
              {renderMedia(undefined, true)}
              {shot.plateTrack ? <LicensePlateOverlay track={shot.plateTrack} /> : null}
            </AbsoluteFill>
          </AbsoluteFill>
        </>
      )}

      {/* Atmospheric Night Glow (Estilo 1 / 3) */}
      {style.ambientGlowColor && (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            opacity: glowPulse,
            background: `radial-gradient(ellipse 90% 45% at 50% 95%, ${style.ambientGlowColor} 0%, rgba(0,0,0,0) 72%)`,
            mixBlendMode: "screen",
          }}
        />
      )}

      {/* Vignette */}
      {style.vignetteStrength > 0 && (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            background: `radial-gradient(circle at 50% 48%, rgba(0,0,0,0) 46%, rgba(0,0,0,${style.vignetteStrength}) 100%)`,
          }}
        />
      )}

      {/* Impact Flash */}
      {flashOpacity > 0.01 && effectiveFlashColor && (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            backgroundColor: effectiveFlashColor,
            opacity: flashOpacity,
            mixBlendMode: "screen",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
