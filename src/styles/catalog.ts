export type StyleId =
  | "night-reveal"
  | "cinematic-flow"
  | "energy-surge"
  | "punch-glitch"
  | "clean-beat-cuts"
  | "clean-punch";

export interface EditStylePreset {
  id: StyleId;
  compositionId: string;
  name: string;
  referenceUrl: string;
  description: string;
  /** CSS filter applied to video/photo layer */
  colorGrade: string;
  /** Vignette opacity 0..1 */
  vignetteStrength: number;
  /** Intro transition type on the very first clip */
  introEffect: "black-fade" | "rack-focus" | "dark-glow-fade";
  /** Duration of intro effect in frames (at 30fps) */
  introFrames: number;
  /** Scale punch at the start of drop clips (1.0 = none, 1.18 = strong) */
  cutPunchScale: number;
  /** Continuous slow zoom delta over clip duration */
  driftZoom: number;
  /** Chromatic aberration / RGB split intensity in px on drop cuts */
  rgbSplitPx: number;
  /** Blur burst (px) at the start of drop cuts */
  cutBlurPx: number;
  /** Camera shake amplitude (px) on drop cuts */
  shakePx: number;
  /** Flash color on drop cuts (null = disabled) */
  cutFlashColor: string | null;
  /** Flash peak opacity 0..1 */
  cutFlashOpacity: number;
  /** Atmospheric bottom glow color (null = disabled) */
  ambientGlowColor: string | null;
  /** Crossfade frames between clips (0 = hard cut) */
  crossfadeFrames: number;
  /** Default playback rate multiplier for video clips */
  basePlaybackRate: number;
  /** Whether to include rapid photo flash cuts in the drop */
  usePhotoFlashes: boolean;
  /** Duration multiplier for drop clips (smaller = faster cuts) */
  dropPaceMultiplier: number;
}

export const STYLE_CATALOG: Record<StyleId, EditStylePreset> = {
  "night-reveal": {
    id: "night-reveal",
    compositionId: "Estilo1-NightReveal",
    name: "Night Reveal (Dramático)",
    referenceUrl: "https://www.instagram.com/reel/Dhf-09ZzrE2/",
    description:
      "Revelação noturna sombria com alto contraste, vinheta forte e glow vermelho/âmbar atmosférico.",
    colorGrade: "contrast(1.24) brightness(0.90) saturate(1.14)",
    vignetteStrength: 0.72,
    introEffect: "dark-glow-fade",
    introFrames: 36,
    cutPunchScale: 1.03,
    driftZoom: 0.08,
    rgbSplitPx: 0,
    cutBlurPx: 0,
    shakePx: 0,
    cutFlashColor: null,
    cutFlashOpacity: 0,
    ambientGlowColor: "rgba(255, 42, 24, 0.34)",
    crossfadeFrames: 12,
    basePlaybackRate: 0.85,
    usePhotoFlashes: false,
    dropPaceMultiplier: 1.45,
  },
  "cinematic-flow": {
    id: "cinematic-flow",
    compositionId: "Estilo2-CinematicFlow",
    name: "Cinematic Flow (Rack-Focus + Gimbal)",
    referenceUrl: "https://www.instagram.com/reel/DfU51Dks2wI/",
    description:
      "Showcase automotivo limpo e fluido com abertura em rack-focus, câmera lenta suave e movimento contínuo.",
    colorGrade: "contrast(1.12) saturate(0.88) brightness(1.03)",
    vignetteStrength: 0.32,
    introEffect: "rack-focus",
    introFrames: 38,
    cutPunchScale: 1.0,
    driftZoom: 0.07,
    rgbSplitPx: 0,
    cutBlurPx: 0,
    shakePx: 0,
    cutFlashColor: null,
    cutFlashOpacity: 0,
    ambientGlowColor: null,
    crossfadeFrames: 14,
    basePlaybackRate: 0.8,
    usePhotoFlashes: false,
    dropPaceMultiplier: 1.55,
  },
  "energy-surge": {
    id: "energy-surge",
    compositionId: "Estilo3-EnergySurge",
    name: "Energy Surge (Alta Energia)",
    referenceUrl: "https://www.instagram.com/reel/DgzgLq2ymNx/",
    description:
      "Edição agressiva noturna com speed ramps acelerados, flashes carmesim, zoom blur e camera shake.",
    colorGrade: "contrast(1.28) saturate(1.26) brightness(0.96)",
    vignetteStrength: 0.55,
    introEffect: "black-fade",
    introFrames: 12,
    cutPunchScale: 1.22,
    driftZoom: 0.06,
    rgbSplitPx: 6,
    cutBlurPx: 10,
    shakePx: 14,
    cutFlashColor: "#ff1428",
    cutFlashOpacity: 0.38,
    ambientGlowColor: "rgba(255, 20, 45, 0.25)",
    crossfadeFrames: 0,
    basePlaybackRate: 1.35,
    usePhotoFlashes: true,
    dropPaceMultiplier: 0.85,
  },
  "punch-glitch": {
    id: "punch-glitch",
    compositionId: "Estilo4-PunchGlitch",
    name: "Punch & Glitch (CapCut / AE)",
    referenceUrl: "https://www.instagram.com/reel/DgYhVfCh3J2/",
    description:
      "Intro estável seguida de cortes rápidos na batida com punch-in elástico, RGB split e zoom blur.",
    colorGrade: "contrast(1.18) saturate(1.12) brightness(1.02)",
    vignetteStrength: 0.38,
    introEffect: "black-fade",
    introFrames: 10,
    cutPunchScale: 1.18,
    driftZoom: 0.04,
    rgbSplitPx: 9,
    cutBlurPx: 8,
    shakePx: 9,
    cutFlashColor: "#ffffff",
    cutFlashOpacity: 0.24,
    ambientGlowColor: null,
    crossfadeFrames: 0,
    basePlaybackRate: 1.15,
    usePhotoFlashes: true,
    dropPaceMultiplier: 1.0,
  },
  "clean-beat-cuts": {
    id: "clean-beat-cuts",
    compositionId: "Estilo5-CleanBeatCuts",
    name: "Clean Beat Cuts (Urbano Limpo)",
    referenceUrl: "https://www.instagram.com/reel/DgYQMKxhsmM/",
    description:
      "Fade-in do preto, intro suave e cortes secos precisos sem glitch, destacando a nitidez do 4K.",
    colorGrade: "contrast(1.14) saturate(1.10) brightness(1.03)",
    vignetteStrength: 0.28,
    introEffect: "black-fade",
    introFrames: 18,
    cutPunchScale: 1.06,
    driftZoom: 0.04,
    rgbSplitPx: 0,
    cutBlurPx: 0,
    shakePx: 0,
    cutFlashColor: null,
    cutFlashOpacity: 0,
    ambientGlowColor: null,
    crossfadeFrames: 0,
    basePlaybackRate: 1.0,
    usePhotoFlashes: true,
    dropPaceMultiplier: 1.05,
  },
  "clean-punch": {
    id: "clean-punch",
    compositionId: "Estilo6-CleanPunch",
    name: "CleanPunch (Assinatura — Blocos Longos + Mid-Clip Glitch)",
    referenceUrl: "Custom Hybrid (Estilo 4 + Estilo 5)",
    description:
      "Base limpa com blocos longos de 4 batidas mantendo a mesma estética e punch-glitch no meio do mesmo clipe sem trocar de cena.",
    colorGrade: "contrast(1.14) saturate(1.10) brightness(1.03)",
    vignetteStrength: 0.28,
    introEffect: "black-fade",
    introFrames: 18,
    cutPunchScale: 1.06,
    driftZoom: 0.04,
    rgbSplitPx: 0,
    cutBlurPx: 0,
    shakePx: 0,
    cutFlashColor: null,
    cutFlashOpacity: 0,
    ambientGlowColor: null,
    crossfadeFrames: 0,
    basePlaybackRate: 1.0,
    usePhotoFlashes: false,
    dropPaceMultiplier: 1.0,
  },
};

export const STYLE_LIST = Object.values(STYLE_CATALOG);
