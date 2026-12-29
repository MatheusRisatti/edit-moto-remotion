import type { PlateTrackConfig } from "../components/LicensePlateOverlay";
import plateTracksRaw from "./plate-tracks.json";
import { BEAT_SEC, type TimelineShot } from "./timeline-default";

const plateTracks = plateTracksRaw as unknown as Record<string, PlateTrackConfig>;

/**
 * EyeFunk V2 — Longer, more cohesive clips (4 beats = 1.85s each) where
 * mid-clip punch-glitch hits fire on the beat WITHOUT cutting away from the scene.
 * Includes frame-by-frame optical-flow tracked Mercosul plate ("MPK / 777") with
 * real-time per-frame color & luminance matching on all rear shots.
 */
export const EYEFUNK_V2_TIMELINE: TimelineShot[] = [
  {
    id: "efv2-intro-dark-rear",
    type: "video",
    file: "VID_20261228_232829.mp4",
    section: "intro",
    startFromSec: 29.0,
    durationSec: 6 * BEAT_SEC, // 2.77s -> hits drop at 22.15s!
    playbackRate: 1.0,
    baseScale: 1.04,
    brightness: 1.08,
    plateTrack: plateTracks["efv2-intro-dark-rear"],
    label: "Build-up dark (6 beats) — Traseira sombreada",
  },
  {
    id: "efv2-block1-street-leds",
    type: "video",
    file: "VID_20261228_232719.mp4",
    section: "drop",
    startFromSec: 5.2,
    durationSec: 4 * BEAT_SEC, // 1.85s continuous clip!
    playbackRate: 1.05,
    baseScale: 1.05,
    brightness: 1.12,
    impactGlitch: true, // Punch glitch at DROP start
    midImpacts: [
      { atSec: 2 * BEAT_SEC, glitch: true }, // Punch glitch on same clip at beat 2!
    ],
    label: "Bloco 1 (4 beats) — Rua dark faróis LED + punch no meio",
  },
  {
    id: "efv2-block2-garage-rear-hazard",
    type: "video",
    file: "VID_20261228_233709.mp4",
    section: "drop",
    startFromSec: 2.0,
    durationSec: 4 * BEAT_SEC, // 1.85s continuous garage rear shot!
    playbackRate: 1.0,
    baseScale: 1.05,
    brightness: 0.64,
    impactGlitch: false,
    midImpacts: [
      { atSec: 2 * BEAT_SEC, glitch: true }, // Punch glitch mid-clip keeping garage vibe!
    ],
    plateTrack: plateTracks["efv2-block2-garage-rear-hazard"],
    label: "Bloco 2 (4 beats) — Garagem traseira pisca-alerta + punch no meio",
  },
  {
    id: "efv2-block3-street-front-low",
    type: "video",
    file: "VID_20261228_232829.mp4",
    section: "drop",
    startFromSec: 7.5,
    durationSec: 4 * BEAT_SEC, // 1.85s continuous front 3/4 street shot (clean red, no purple cast)
    playbackRate: 1.05,
    baseScale: 1.05,
    brightness: 0.62,
    impactGlitch: false,
    midImpacts: [
      { atSec: 2 * BEAT_SEC, glitch: true }, // Punch glitch mid-clip on same angle!
    ],
    label: "Bloco 3 (4 beats) — Frente 3/4 na rua (vermelho limpo) + punch no meio",
  },
  {
    id: "efv2-block4-garage-front-hazard",
    type: "video",
    file: "VID_20261228_233709.mp4",
    section: "drop",
    startFromSec: 12.6,
    durationSec: 4 * BEAT_SEC, // 1.85s continuous garage front hazard shot!
    playbackRate: 1.0,
    baseScale: 1.05,
    brightness: 0.54,
    impactGlitch: false,
    midImpacts: [
      { atSec: 2 * BEAT_SEC, glitch: true }, // Punch glitch mid-clip keeping garage front!
    ],
    label: "Bloco 4 (4 beats) — Garagem frente pisca-alerta + punch no meio",
  },
  {
    id: "efv2-outro-dark-taillight",
    type: "video",
    file: "VID_20261228_232719.mp4",
    section: "outro",
    startFromSec: 33.0,
    durationSec: 4 * BEAT_SEC, // 1.85s smooth dark outro
    playbackRate: 1.0,
    baseScale: 1.04,
    brightness: 1.05,
    plateTrack: plateTracks["efv2-outro-dark-taillight"],
    label: "Encerramento (4 beats) — Traseira dark lanterna vermelha",
  },
];
