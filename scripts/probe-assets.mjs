import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const ASSETS_DIR = path.join(ROOT, "assets");
const OUT_MANIFEST = path.join(ROOT, "src", "data", "assets-manifest.json");

const compositorDir = path.join(
  ROOT,
  "node_modules",
  "@remotion",
  "compositor-win32-x64-msvc"
);
const FFPROBE = path.join(compositorDir, "ffprobe.exe");
const FFMPEG = path.join(compositorDir, "ffmpeg.exe");

const previewsFlagIdx = process.argv.indexOf("--previews");
const PREVIEWS_DIR =
  previewsFlagIdx !== -1 ? process.argv[previewsFlagIdx + 1] : null;

function probeFile(filePath) {
  const out = execFileSync(
    FFPROBE,
    [
      "-v",
      "error",
      "-print_format",
      "json",
      "-show_format",
      "-show_streams",
      filePath,
    ],
    { encoding: "utf8" }
  );
  return JSON.parse(out);
}

function parseFps(rateStr) {
  if (!rateStr || !rateStr.includes("/")) return 30;
  const [n, d] = rateStr.split("/").map(Number);
  if (!d) return 30;
  return Math.round((n / d) * 100) / 100;
}

function getEffectiveDimensions(stream) {
  let width = stream.width || 0;
  let height = stream.height || 0;
  let rotation = 0;

  if (stream.tags?.rotate) {
    rotation = Number(stream.tags.rotate) || 0;
  } else if (Array.isArray(stream.side_data_list)) {
    const rotData = stream.side_data_list.find(
      (s) => typeof s.rotation === "number"
    );
    if (rotData) rotation = rotData.rotation;
  }

  if (Math.abs(rotation) === 90 || Math.abs(rotation) === 270) {
    [width, height] = [height, width];
  }

  return { width, height, rotation };
}

const files = fs.readdirSync(ASSETS_DIR).sort();
const videos = [];
const photos = [];
const audio = [];

for (const file of files) {
  const fullPath = path.join(ASSETS_DIR, file);
  const stat = fs.statSync(fullPath);
  if (!stat.isFile()) continue;

  const ext = path.extname(file).toLowerCase();

  if ([".mp4", ".mov", ".webm", ".mkv"].includes(ext)) {
    const data = probeFile(fullPath);
    const vStream = data.streams.find((s) => s.codec_type === "video");
    const aStream = data.streams.find((s) => s.codec_type === "audio");
    const { width, height, rotation } = getEffectiveDimensions(vStream || {});
    const durationSec = Number(data.format?.duration || vStream?.duration || 0);
    const fps = parseFps(vStream?.r_frame_rate || vStream?.avg_frame_rate);

    videos.push({
      id: path.basename(file, ext),
      filename: file,
      sizeMB: Math.round((stat.size / (1024 * 1024)) * 10) / 10,
      width,
      height,
      orientation: height >= width ? "vertical" : "horizontal",
      rotation,
      fps,
      durationSec: Math.round(durationSec * 100) / 100,
      hasAudio: Boolean(aStream),
      codec: vStream?.codec_name || "unknown",
    });
  } else if ([".jpg", ".jpeg", ".png", ".webp"].includes(ext)) {
    const data = probeFile(fullPath);
    const vStream = data.streams.find((s) => s.codec_type === "video");
    const { width, height, rotation } = getEffectiveDimensions(vStream || {});
    photos.push({
      id: path.basename(file, ext),
      filename: file,
      isMotionPhoto: file.startsWith("MVIMG_"),
      sizeMB: Math.round((stat.size / (1024 * 1024)) * 10) / 10,
      width,
      height,
      orientation: height >= width ? "vertical" : "horizontal",
      rotation,
    });
  } else if ([".mp3", ".wav", ".m4a", ".aac", ".ogg"].includes(ext)) {
    const data = probeFile(fullPath);
    audio.push({
      id: path.basename(file, ext),
      filename: file,
      durationSec: Math.round(Number(data.format?.duration || 0) * 100) / 100,
    });
  }
}

fs.mkdirSync(path.dirname(OUT_MANIFEST), { recursive: true });
const manifest = {
  generatedAt: new Date().toISOString(),
  assetsDir: "assets",
  videos,
  photos,
  audio,
};
fs.writeFileSync(OUT_MANIFEST, JSON.stringify(manifest, null, 2));

console.log(`Manifest written to ${OUT_MANIFEST}`);
console.log(
  `Found ${videos.length} videos, ${photos.length} photos, ${audio.length} audio files.`
);
for (const v of videos) {
  console.log(
    `  VIDEO ${v.filename}: ${v.width}x${v.height} (${v.orientation}) | ${v.fps}fps | ${v.durationSec}s | ${v.sizeMB}MB | audio=${v.hasAudio}`
  );
}
for (const p of photos) {
  console.log(
    `  PHOTO ${p.filename}: ${p.width}x${p.height} (${p.orientation}) | ${p.sizeMB}MB`
  );
}

if (PREVIEWS_DIR) {
  fs.mkdirSync(PREVIEWS_DIR, { recursive: true });
  const fractions = [0.1, 0.35, 0.65, 0.88];
  for (const v of videos) {
    const input = path.join(ASSETS_DIR, v.filename);
    fractions.forEach((frac, i) => {
      const ts = Math.max(0.2, Math.round(v.durationSec * frac * 10) / 10);
      const outImg = path.join(PREVIEWS_DIR, `${v.id}_f${i + 1}_${ts}s.jpg`);
      execFileSync(FFMPEG, [
        "-y",
        "-ss",
        String(ts),
        "-i",
        input,
        "-vf",
        "scale=270:-1",
        "-frames:v",
        "1",
        "-q:v",
        "6",
        outImg,
      ], { stdio: "ignore" });
    });
    console.log(`  Extracted 4 preview frames for ${v.filename}`);
  }
}
