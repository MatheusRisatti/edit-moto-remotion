import type { PlateTrackConfig } from "../components/LicensePlateOverlay";

export interface MidImpact {
  /** Time in seconds from the start of this clip when a beat punch fires */
  atSec: number;
  /** If true, fires full punch-in + RGB split + blur + shake on the same clip */
  glitch?: boolean;
}

export interface TimelineShot {
  id: string;
  type: "video" | "photo";
  /** Filename inside assets/ (publicDir) */
  file: string;
  /** Role of the shot in the edit narrative */
  section: "intro" | "drop" | "outro";
  /** Start offset in seconds for video clips */
  startFromSec?: number;
  /** Duration in seconds (beat-synced) */
  durationSec: number;
  /** Optional playback rate override */
  playbackRate?: number;
  /** Optional focal zoom crop */
  baseScale?: number;
  /** Optional per-shot brightness multiplier to match exposure across cuts */
  brightness?: number;
  /** Force punch-in + RGB glitch impact on this specific cut (even in clean styles) */
  impactGlitch?: boolean;
  /** Optional mid-clip beat punches without changing the video clip */
  midImpacts?: MidImpact[];
  /** Optional 3D-tracked replacement license plate */
  plateTrack?: PlateTrackConfig;
  /** Description for easy editing */
  label: string;
}

/** 130 BPM = 0.461538s per beat */
export const TRACK_BPM = 130;
export const BEAT_SEC = 60 / TRACK_BPM;
/** Music starts 6 beats (2.77s) before the drop at 22.15s */
export const DEFAULT_MUSIC_FILE = "eye-funk.mp3";
export const DEFAULT_MUSIC_START_SEC = 19.38;
export const DROP_TIME_SEC = 6 * BEAT_SEC; // 2.769s into video

/**
 * Video 1 timeline (EyeFunk) — Dark uniform exposure + aesthetic garage hazard-light shots
 * (exposure-matched down to dark night mood) + selective Punch-Glitch hits on key beats.
 */
export const DEFAULT_TIMELINE: TimelineShot[] = [
  {
    id: "v1-intro-dark-rear",
    type: "video",
    file: "VID_20261228_232829.mp4",
    section: "intro",
    startFromSec: 29.0,
    durationSec: 6 * BEAT_SEC, // 2.77s -> hits drop at 22.15s!
    playbackRate: 1.0,
    baseScale: 1.04,
    brightness: 1.08,
    label: "Build-up dark (6 beats) — Traseira sombreada",
  },
  {
    id: "v1-drop-1-front-leds",
    type: "video",
    file: "VID_20261228_232719.mp4",
    section: "drop",
    startFromSec: 5.5,
    durationSec: 2 * BEAT_SEC,
    playbackRate: 1.15,
    baseScale: 1.06,
    brightness: 1.12,
    impactGlitch: true,
    label: "DROP (Punch Glitch) — Frontal dark com LEDs acesos",
  },
  {
    id: "v1-drop-2-garage-hazard-rear",
    type: "video",
    file: "VID_20261228_233709.mp4",
    section: "drop",
    startFromSec: 2.4,
    durationSec: 2 * BEAT_SEC,
    playbackRate: 1.05,
    baseScale: 1.05,
    brightness: 0.64,
    label: "Garagem dark — Traseira com pisca-alerta + capacete",
  },
  {
    id: "v1-drop-3-taillight-dark",
    type: "video",
    file: "VID_20261228_232719.mp4",
    section: "drop",
    startFromSec: 33.5,
    durationSec: 2 * BEAT_SEC,
    playbackRate: 1.15,
    baseScale: 1.05,
    brightness: 1.05,
    label: "Traseira dark na rua com lanterna vermelha",
  },
  {
    id: "v1-drop-4-front-led-2",
    type: "video",
    file: "VID_20261228_233017.mp4",
    section: "drop",
    startFromSec: 22.5,
    durationSec: 2 * BEAT_SEC,
    playbackRate: 1.15,
    baseScale: 1.06,
    brightness: 1.05,
    impactGlitch: true,
    label: "Frontal dark LED (Punch Glitch)",
  },
  {
    id: "v1-drop-5-garage-hazard-front",
    type: "video",
    file: "VID_20261228_233709.mp4",
    section: "drop",
    startFromSec: 13.2,
    durationSec: 2 * BEAT_SEC,
    playbackRate: 1.05,
    baseScale: 1.05,
    brightness: 0.54,
    label: "Garagem dark — Frente com pisca-alerta âmbar + LED",
  },
  {
    id: "v1-drop-6-leds-dark-2",
    type: "video",
    file: "VID_20261228_232719.mp4",
    section: "drop",
    startFromSec: 50.5,
    durationSec: 2 * BEAT_SEC,
    playbackRate: 1.15,
    baseScale: 1.06,
    brightness: 1.15,
    label: "Passada noturna dark",
  },
  {
    id: "v1-drop-7-front-dark-3",
    type: "video",
    file: "VID_20261228_233017.mp4",
    section: "drop",
    startFromSec: 8.5,
    durationSec: 2 * BEAT_SEC,
    playbackRate: 1.15,
    baseScale: 1.06,
    brightness: 1.05,
    impactGlitch: true,
    label: "Frontal 3/4 dark (Punch Glitch)",
  },
  {
    id: "v1-outro-dark-sweep",
    type: "video",
    file: "VID_20261228_232829.mp4",
    section: "outro",
    startFromSec: 77.5,
    durationSec: 4 * BEAT_SEC,
    playbackRate: 1.0,
    baseScale: 1.04,
    brightness: 0.98,
    label: "Encerramento dark suave na rua",
  },
];
