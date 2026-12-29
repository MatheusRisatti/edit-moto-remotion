import type { PlateTrackConfig } from "../components/LicensePlateOverlay";
import plateTracksRaw from "./plate-tracks.json";
import type { TimelineShot } from "./timeline-default";
import { VIDEO2_BEAT_SEC } from "./timeline-video2";

const plateTracks = plateTracksRaw as unknown as Record<string, PlateTrackConfig>;

/**
 * Video 2 — CleanPunch Parte 1 ("Eu adoro sacanagem")
 * Music: track-2.mp3 starting at 11.37s -> exact heavy drop at 14.07s (6 beats intro).
 * Aesthetic: 100% BRIGHT / WELL-LIT UNIFORM EXPOSURE (luma ~70..85), zero purple cast,
 * opening with SKY -> FRONT OF MOTORCYCLE tilt-down and 4-beat cohesive blocks with mid-clip punch-glitch.
 */
export const V2_PARTE1_MUSIC_START_SEC = 11.37;

export const V2_CLEANPUNCH_PARTE1: TimelineShot[] = [
  {
    id: "v2p1-intro-sky-to-bike",
    type: "video",
    file: "VID_20261228_233017.mp4",
    section: "intro",
    startFromSec: 3.9, // Sky -> straight down onto the front of the R3
    durationSec: 6 * VIDEO2_BEAT_SEC, // 2.70s -> hits drop at 14.07s!
    playbackRate: 1.0,
    baseScale: 1.04,
    brightness: 1.0,
    label: "Intro (6 beats) — Câmera desce do CÉU para a MOTO de frente",
  },
  {
    id: "v2p1-block1-side-street",
    type: "video",
    file: "VID_20261228_232719.mp4",
    section: "drop",
    startFromSec: 19.8,
    durationSec: 4 * VIDEO2_BEAT_SEC, // 1.80s
    playbackRate: 1.05,
    baseScale: 1.05,
    brightness: 1.0,
    impactGlitch: true,
    midImpacts: [{ atSec: 2 * VIDEO2_BEAT_SEC, glitch: true }],
    label: "Bloco 1 (4 beats) — Perfil lateral iluminado na rua + punch no meio",
  },
  {
    id: "v2p1-block2-closeup-forks",
    type: "video",
    file: "VID_20261228_232956.mp4",
    section: "drop",
    startFromSec: 4.5,
    durationSec: 4 * VIDEO2_BEAT_SEC, // 1.80s
    playbackRate: 1.05,
    baseScale: 1.05,
    brightness: 0.98,
    impactGlitch: false,
    midImpacts: [{ atSec: 2 * VIDEO2_BEAT_SEC, glitch: true }],
    label: "Bloco 2 (4 beats) — Close frontal carenagem e bengalas douradas + punch",
  },
  {
    id: "v2p1-block3-front-low-street",
    type: "video",
    file: "VID_20261228_232829.mp4",
    section: "drop",
    startFromSec: 7.5,
    durationSec: 4 * VIDEO2_BEAT_SEC, // 1.80s
    playbackRate: 1.05,
    baseScale: 1.05,
    brightness: 1.0,
    impactGlitch: false,
    midImpacts: [{ atSec: 2 * VIDEO2_BEAT_SEC, glitch: true }],
    label: "Bloco 3 (4 beats) — Ângulo baixo 3/4 frente na rua + punch no meio",
  },
  {
    id: "v2p1-block4-garage-front-hazard",
    type: "video",
    file: "VID_20261228_233709.mp4",
    section: "drop",
    startFromSec: 12.6,
    durationSec: 4 * VIDEO2_BEAT_SEC, // 1.80s
    playbackRate: 1.0,
    baseScale: 1.05,
    brightness: 1.1,
    impactGlitch: false,
    midImpacts: [{ atSec: 2 * VIDEO2_BEAT_SEC, glitch: true }],
    label: "Bloco 4 (4 beats) — Garagem frente pisca-alerta âmbar + punch no meio",
  },
  {
    id: "v2p1-outro-street-orbit",
    type: "video",
    file: "VID_20261228_232829.mp4",
    section: "outro",
    startFromSec: 14.0,
    durationSec: 4 * VIDEO2_BEAT_SEC, // 1.80s
    playbackRate: 1.0,
    baseScale: 1.04,
    brightness: 0.98,
    label: "Encerramento (4 beats) — Órbita lateral iluminada na rua",
  },
];

/**
 * Video 2 — CleanPunch Parte 2 ("Então fala pra mim... vamo no beco", starting ~45s)
 * Music: track-2.mp3 starting at 45.66s -> 10 beats (4.50s) vocal + dramatic pause ->
 * hits the massive drop at 50.16s!
 * Aesthetic: 100% DARK NIGHT UNIFORM EXPOSURE + frame-accurate blurred plate on all rear shots.
 */
export const V2_PARTE2_MUSIC_START_SEC = 45.66;

export const V2_CLEANPUNCH_PARTE2_45S: TimelineShot[] = [
  {
    id: "v2p2-intro-1-garage-rear",
    type: "video",
    file: "VID_20261228_233709.mp4",
    section: "intro",
    startFromSec: 2.0,
    durationSec: 4 * VIDEO2_BEAT_SEC, // 1.80s (45.66s -> 47.46s: "Então fala pra mim...")
    playbackRate: 1.0,
    baseScale: 1.05,
    brightness: 0.64,
    plateTrack: plateTracks["efv2-block2-garage-rear-hazard"],
    label: "Intro 1 (4 beats) — Garagem traseira pisca-alerta (placa borrada)",
  },
  {
    id: "v2p2-intro-2-dark-rear-pause",
    type: "video",
    file: "VID_20261228_232829.mp4",
    section: "intro",
    startFromSec: 29.0,
    durationSec: 6 * VIDEO2_BEAT_SEC, // 2.70s (47.46s -> 50.16s: pausa dramática -> DROP!)
    playbackRate: 1.0,
    baseScale: 1.04,
    brightness: 1.08,
    plateTrack: plateTracks["efv2-intro-dark-rear"],
    label: "Intro 2 (6 beats) — Traseira dark na pausa vocal até o DROP",
  },
  {
    id: "v2p2-block1-street-leds",
    type: "video",
    file: "VID_20261228_232719.mp4",
    section: "drop",
    startFromSec: 5.2,
    durationSec: 4 * VIDEO2_BEAT_SEC, // 1.80s
    playbackRate: 1.05,
    baseScale: 1.05,
    brightness: 1.12,
    impactGlitch: true,
    midImpacts: [{ atSec: 2 * VIDEO2_BEAT_SEC, glitch: true }],
    label: "DROP (4 beats) — Rua dark faróis LED acesos + punch no meio",
  },
  {
    id: "v2p2-block2-garage-front-hazard",
    type: "video",
    file: "VID_20261228_233709.mp4",
    section: "drop",
    startFromSec: 12.6,
    durationSec: 4 * VIDEO2_BEAT_SEC, // 1.80s
    playbackRate: 1.0,
    baseScale: 1.05,
    brightness: 0.54,
    impactGlitch: false,
    midImpacts: [{ atSec: 2 * VIDEO2_BEAT_SEC, glitch: true }],
    label: "Bloco 2 (4 beats) — Garagem frente pisca-alerta dark + punch no meio",
  },
  {
    id: "v2p2-block3-street-front-low",
    type: "video",
    file: "VID_20261228_232829.mp4",
    section: "drop",
    startFromSec: 7.5,
    durationSec: 4 * VIDEO2_BEAT_SEC, // 1.80s
    playbackRate: 1.05,
    baseScale: 1.05,
    brightness: 0.62,
    impactGlitch: false,
    midImpacts: [{ atSec: 2 * VIDEO2_BEAT_SEC, glitch: true }],
    label: "Bloco 3 (4 beats) — Frente 3/4 na rua (vermelho limpo) + punch no meio",
  },
  {
    id: "v2p2-block4-dark-taillight",
    type: "video",
    file: "VID_20261228_232719.mp4",
    section: "drop",
    startFromSec: 33.0,
    durationSec: 4 * VIDEO2_BEAT_SEC, // 1.80s
    playbackRate: 1.0,
    baseScale: 1.05,
    brightness: 1.05,
    impactGlitch: false,
    midImpacts: [{ atSec: 2 * VIDEO2_BEAT_SEC, glitch: true }],
    plateTrack: plateTracks["efv2-outro-dark-taillight"],
    label: "Bloco 4 (4 beats) — Traseira dark lanterna vermelha (placa borrada) + punch",
  },
  {
    id: "v2p2-outro-dark-sweep",
    type: "video",
    file: "VID_20261228_232829.mp4",
    section: "outro",
    startFromSec: 77.5,
    durationSec: 4 * VIDEO2_BEAT_SEC, // 1.80s
    playbackRate: 1.0,
    baseScale: 1.04,
    brightness: 0.98,
    label: "Encerramento (4 beats) — Saída dark suave na rua",
  },
];
