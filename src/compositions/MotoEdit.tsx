import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useVideoConfig,
} from "remotion";
import { StyledClip } from "../components/StyledClip";
import {
  DEFAULT_MUSIC_FILE,
  DEFAULT_MUSIC_START_SEC,
  DEFAULT_TIMELINE,
  type TimelineShot,
} from "../data/timeline-default";
import { STYLE_CATALOG, type StyleId } from "../styles/catalog";

export type MotoEditProps = {
  styleId: StyleId;
  /** Audio filename placed inside assets/ (e.g. "eye-funk.mp3") */
  musicFile?: string;
  /** Offset in seconds where the music track starts */
  musicStartFromSec?: number;
  /** Volume of added music track (0..1) */
  musicVolume?: number;
  /** Volume of original motorcycle audio from clips (0..1) */
  originalAudioVolume?: number;
  /** Optional custom timeline override */
  timeline?: TimelineShot[];
};

export interface ComputedShot {
  shot: TimelineShot;
  from: number;
  durationInFrames: number;
}

export function buildSequenceLayout(
  styleId: StyleId,
  fps: number,
  timeline: TimelineShot[] = DEFAULT_TIMELINE
): { items: ComputedShot[]; totalFrames: number } {
  const style = STYLE_CATALOG[styleId];
  const activeShots = style.usePhotoFlashes
    ? timeline
    : timeline.filter((s) => s.type === "video");

  const items: ComputedShot[] = [];
  let cursor = 0;

  activeShots.forEach((shot, index) => {
    // Keep exact beat-synced durations for hard-cut rhythmic styles;
    // gently stretch only slow cinematic/reveal styles.
    const useExactBeats = style.crossfadeFrames === 0;
    const scaledDurationSec =
      shot.section === "drop" && !useExactBeats
        ? shot.durationSec * style.dropPaceMultiplier
        : shot.durationSec;

    const durationInFrames = Math.max(8, Math.round(scaledDurationSec * fps));
    const overlap =
      index > 0
        ? Math.min(style.crossfadeFrames, Math.floor(durationInFrames / 3))
        : 0;
    const from = Math.max(0, cursor - overlap);

    items.push({
      shot,
      from,
      durationInFrames,
    });

    cursor = from + durationInFrames;
  });

  return {
    items,
    totalFrames: Math.max(fps, cursor),
  };
}

export const MotoEdit: React.FC<MotoEditProps> = ({
  styleId,
  musicFile = DEFAULT_MUSIC_FILE,
  musicStartFromSec = DEFAULT_MUSIC_START_SEC,
  musicVolume = 0.9,
  originalAudioVolume = 0.08,
  timeline = DEFAULT_TIMELINE,
}) => {
  const { fps, durationInFrames: compDuration } = useVideoConfig();
  const style = STYLE_CATALOG[styleId];
  const { items } = buildSequenceLayout(styleId, fps, timeline);

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {items.map((item, idx) => (
        <Sequence
          key={`${styleId}-${item.shot.id}-${idx}`}
          from={item.from}
          durationInFrames={item.durationInFrames}
          name={item.shot.label}
        >
          <StyledClip
            shot={item.shot}
            style={style}
            isFirst={idx === 0}
            isLast={idx === items.length - 1}
            durationInFrames={item.durationInFrames}
            originalAudioVolume={originalAudioVolume}
          />
        </Sequence>
      ))}

      {musicFile ? (
        <Audio
          src={staticFile(musicFile)}
          startFrom={Math.round(musicStartFromSec * fps)}
          volume={(f) =>
            interpolate(
              f,
              [0, 10, Math.max(12, compDuration - 20), compDuration],
              [0, musicVolume, musicVolume, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            )
          }
        />
      ) : null}
    </AbsoluteFill>
  );
};
