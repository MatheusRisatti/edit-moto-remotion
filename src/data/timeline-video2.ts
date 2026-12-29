import type { TimelineShot } from "./timeline-default";

/** 133.3 BPM = 0.450s per beat */
export const VIDEO2_BPM = 133.3;
export const VIDEO2_BEAT_SEC = 0.45;
/** Music starts 6 beats (2.70s) before the heavy drop at 14.07s */
export const VIDEO2_MUSIC_FILE = "track-2.mp3";
export const VIDEO2_MUSIC_START_SEC = 11.37;

/**
 * Video 2 timeline — 100% BRIGHT / WELL-LIT UNIFORM EXPOSURE (luma ~70..85).
 * Opens with the exact SKY -> FRONT OF MOTORCYCLE tilt-down (VID_20261228_233017 @ 3.9s)
 * and stays consistently well-lit across every cut so brightness never jumps.
 */
export const VIDEO2_TIMELINE: TimelineShot[] = [
  {
    id: "v2-intro-sky-to-bike",
    type: "video",
    file: "VID_20261228_233017.mp4",
    section: "intro",
    startFromSec: 3.9, // Starts at night sky (4.0s) and tilts down straight onto the front of the R3 (5.0s-6.6s)
    durationSec: 6 * VIDEO2_BEAT_SEC, // 2.70s -> hits drop at 14.07s!
    playbackRate: 1.0,
    baseScale: 1.04,
    brightness: 1.0,
    label: "Intro: câmera desce do CÉU para a MOTO de frente",
  },
  {
    id: "v2-drop-1-side-profile",
    type: "video",
    file: "VID_20261228_232719.mp4",
    section: "drop",
    startFromSec: 20.0,
    durationSec: 2 * VIDEO2_BEAT_SEC, // 0.90s
    playbackRate: 1.15,
    baseScale: 1.05,
    brightness: 1.0,
    label: "DROP — Perfil lateral iluminado com farol",
  },
  {
    id: "v2-drop-2-closeup-forks",
    type: "video",
    file: "VID_20261228_232956.mp4",
    section: "drop",
    startFromSec: 4.8,
    durationSec: 2 * VIDEO2_BEAT_SEC,
    playbackRate: 1.15,
    baseScale: 1.05,
    brightness: 0.98,
    label: "Close frontal — carenagem e bengalas douradas",
  },
  {
    id: "v2-drop-3-low-angle-34",
    type: "video",
    file: "VID_20261228_232829.mp4",
    section: "drop",
    startFromSec: 7.5,
    durationSec: 2 * VIDEO2_BEAT_SEC,
    playbackRate: 1.15,
    baseScale: 1.05,
    brightness: 1.0,
    label: "Ângulo baixo 3/4 na rua iluminada",
  },
  {
    id: "v2-drop-4-front-hazard",
    type: "video",
    file: "VID_20261228_233709.mp4",
    section: "drop",
    startFromSec: 13.5,
    durationSec: 2 * VIDEO2_BEAT_SEC,
    playbackRate: 1.1,
    baseScale: 1.05,
    brightness: 1.12,
    label: "Frente iluminada com pisca-alerta âmbar + LED",
  },
  {
    id: "v2-drop-5-street-orbit",
    type: "video",
    file: "VID_20261228_232829.mp4",
    section: "drop",
    startFromSec: 14.0,
    durationSec: 2 * VIDEO2_BEAT_SEC,
    playbackRate: 1.15,
    baseScale: 1.05,
    brightness: 1.0,
    label: "Órbita lateral na rua iluminada",
  },
  {
    id: "v2-drop-6-top-fairing",
    type: "video",
    file: "VID_20261228_232956.mp4",
    section: "drop",
    startFromSec: 8.5,
    durationSec: 2 * VIDEO2_BEAT_SEC,
    playbackRate: 1.15,
    baseScale: 1.05,
    brightness: 1.12,
    label: "Frontal de cima da R3 vermelha",
  },
  {
    id: "v2-drop-7-rear-hazard",
    type: "video",
    file: "VID_20261228_233709.mp4",
    section: "drop",
    startFromSec: 7.5,
    durationSec: 2 * VIDEO2_BEAT_SEC,
    playbackRate: 1.1,
    baseScale: 1.05,
    brightness: 1.12,
    label: "Traseira com lanterna + pisca-alerta",
  },
  {
    id: "v2-drop-8-street-bright",
    type: "video",
    file: "VID_20261228_232719.mp4",
    section: "drop",
    startFromSec: 42.0,
    durationSec: 2 * VIDEO2_BEAT_SEC,
    playbackRate: 1.15,
    baseScale: 1.05,
    brightness: 0.94,
    label: "Passada lateral iluminada",
  },
  {
    id: "v2-outro-street-lit",
    type: "video",
    file: "VID_20261228_232829.mp4",
    section: "outro",
    startFromSec: 23.0,
    durationSec: 4 * VIDEO2_BEAT_SEC, // 1.80s
    playbackRate: 1.0,
    baseScale: 1.04,
    brightness: 0.92,
    label: "Encerramento suave na mesma claridade",
  },
];
