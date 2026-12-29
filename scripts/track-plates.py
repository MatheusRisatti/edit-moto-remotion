import json
import os
import subprocess
import tempfile
import cv2
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS = os.path.join(ROOT, "assets")
FFMPEG = os.path.join(
    ROOT, "node_modules", "@remotion", "compositor-win32-x64-msvc", "ffmpeg.exe"
)
OUT_JSON = os.path.join(ROOT, "src", "data", "plate-tracks.json")

W, H = 540, 960
FPS = 30

# Exact verified start/end corners (in % 0..100) for each rear shot
SHOTS = {
    "efv2-intro-dark-rear": {
        "file": "VID_20261228_232829.mp4",
        "startSec": 29.0,
        "durationSec": 2.77,
        "startCorners": [[29.4, 43.4], [39.0, 43.0], [36.0, 47.4], [26.6, 48.0]],
        "endCorners": [[34.2, 44.8], [43.4, 44.4], [40.6, 48.6], [31.2, 49.2]],
        "headerBg": "#10285e",
        "ledGlow": False,
        "softnessPx": 1.1,
    },
    "efv2-block2-garage-rear-hazard": {
        "file": "VID_20261228_233709.mp4",
        "startSec": 2.0,
        "durationSec": 1.85,
        "startCorners": [[20.0, 49.8], [31.8, 49.0], [26.6, 55.2], [13.4, 56.0]],
        "endCorners": [[16.8, 47.9], [29.4, 46.9], [24.3, 53.2], [11.2, 54.1]],
        "headerBg": "#112f75",
        "ledGlow": True,
        "softnessPx": 0.9,
    },
    "efv2-outro-dark-taillight": {
        "file": "VID_20261228_232719.mp4",
        "startSec": 33.0,
        "durationSec": 1.85,
        "startCorners": [[35.2, 53.3], [46.0, 52.6], [46.5, 56.8], [35.8, 57.5]],
        "endCorners": [[37.8, 48.8], [49.0, 48.1], [49.2, 52.4], [38.3, 53.1]],
        "headerBg": "#1c2654",
        "ledGlow": True,
        "softnessPx": 1.1,
    },
}


def pct_to_px(corners_pct):
    return np.array(
        [[x / 100.0 * W, y / 100.0 * H] for x, y in corners_pct], dtype=np.float32
    )


def px_to_pct(corners_px):
    return [
        [round(float(x / W * 100.0), 3), round(float(y / H * 100.0), 3)]
        for x, y in corners_px
    ]


def sample_plate_appearance(frame_bgr, corners_px):
    """Measure real plate background RGB (75th percentile inside plate to ignore dark letters)."""
    mask = np.zeros((H, W), dtype=np.uint8)
    poly = corners_px.astype(np.int32).reshape((-1, 1, 2))
    cv2.fillPoly(mask, [poly], 255)
    pixels = frame_bgr[mask == 255]
    if len(pixels) < 10:
        return "#80848a", 0.7
    # Use 72nd percentile per channel so dark letters don't pull the metal bg too dark
    b, g, r = np.percentile(pixels, 72, axis=0)
    # Slightly clamp so it stays realistic
    r_i = int(np.clip(r * 0.96, 22, 195))
    g_i = int(np.clip(g * 0.96, 22, 195))
    b_i = int(np.clip(b * 0.96, 24, 200))
    hex_col = f"#{r_i:02x}{g_i:02x}{b_i:02x}"
    luma = (0.299 * r + 0.587 * g + 0.114 * b) / 255.0
    # Slight brightness factor
    fb = round(float(np.clip(0.55 + luma * 0.65, 0.35, 1.05)), 3)
    return hex_col, fb


def track_shot(shot_id, cfg):
    video_path = os.path.join(ASSETS, cfg["file"])
    num_frames = int(round(cfg["durationSec"] * FPS)) + 2

    with tempfile.TemporaryDirectory() as tmp:
        pattern = os.path.join(tmp, "f_%04d.png")
        subprocess.run(
            [
                FFMPEG,
                "-y",
                "-v",
                "error",
                "-ss",
                f"{cfg['startSec']:.3f}",
                "-t",
                f"{cfg['durationSec'] + 0.15:.3f}",
                "-i",
                video_path,
                "-vf",
                f"scale={W}:{H}",
                "-r",
                str(FPS),
                pattern,
            ],
            check=True,
        )

        frame_files = sorted(f for f in os.listdir(tmp) if f.endswith(".png"))
        frames = [cv2.imread(os.path.join(tmp, f)) for f in frame_files[:num_frames]]

    if len(frames) < 2:
        raise RuntimeError(f"Not enough frames extracted for {shot_id}")

    grays = [cv2.cvtColor(f, cv2.COLOR_BGR2GRAY) for f in frames]
    cur_corners = pct_to_px(cfg["startCorners"])
    end_target = pct_to_px(cfg["endCorners"])

    raw_track = [cur_corners.copy()]

    lk_params = dict(
        winSize=(25, 25),
        maxLevel=3,
        criteria=(cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 30, 0.01),
    )

    for i in range(len(grays) - 1):
        g0, g1 = grays[i], grays[i + 1]
        # Build ROI around current plate + rear tail assembly (rigidly attached to plate)
        xs = cur_corners[:, 0]
        ys = cur_corners[:, 1]
        pad_x = max(50, (xs.max() - xs.min()) * 1.1)
        pad_y = max(60, (ys.max() - ys.min()) * 1.3)
        x0 = int(max(0, xs.min() - pad_x))
        x1 = int(min(W, xs.max() + pad_x))
        y0 = int(max(0, ys.min() - pad_y))
        y1 = int(min(H, ys.max() + pad_y))

        roi_mask = np.zeros_like(g0)
        roi_mask[y0:y1, x0:x1] = 255

        p0 = cv2.goodFeaturesToTrack(
            g0, mask=roi_mask, maxCorners=120, qualityLevel=0.01, minDistance=5
        )

        if p0 is not None and len(p0) >= 6:
            p1, st1, _ = cv2.calcOpticalFlowPyrLK(g0, g1, p0, None, **lk_params)
            p0_back, st2, _ = cv2.calcOpticalFlowPyrLK(g1, g0, p1, None, **lk_params)
            fb_err = np.linalg.norm(p0 - p0_back, axis=2).ravel()
            good = (st1.ravel() == 1) & (st2.ravel() == 1) & (fb_err < 1.5)

            if np.sum(good) >= 4:
                src_pts = p0[good].reshape(-1, 2)
                dst_pts = p1[good].reshape(-1, 2)
                M, _ = cv2.estimateAffinePartial2D(
                    src_pts, dst_pts, method=cv2.RANSAC, ransacReprojThreshold=2.0
                )
                if M is not None:
                    ones = np.ones((4, 1), dtype=np.float32)
                    cur_corners = (np.hstack([cur_corners, ones]) @ M.T).astype(
                        np.float32
                    )

        raw_track.append(cur_corners.copy())

    # Apply smooth linear drift correction so frame 0 matches startCorners and final frame matches endCorners
    # while keeping 100% of the real frame-to-frame handheld motion in between!
    n = len(raw_track)
    drift = end_target - raw_track[-1]
    corrected = []
    for i, c in enumerate(raw_track):
        alpha = i / max(1, n - 1)
        corrected.append(c + drift * alpha)

    # Light temporal smoothing (3-frame moving average) to remove sub-pixel jitter
    smoothed = []
    for i in range(n):
        if i == 0 or i == n - 1:
            smoothed.append(corrected[i])
        else:
            smoothed.append((corrected[i - 1] + 2 * corrected[i] + corrected[i + 1]) / 4.0)

    keyframes = []
    for i in range(n):
        hex_bg, fb = sample_plate_appearance(frames[i], smoothed[i])
        keyframes.append(
            {
                "atSec": round(i / FPS, 4),
                "corners": px_to_pct(smoothed[i]),
                "plateBg": hex_bg,
                "faceBrightness": fb,
            }
        )

    print(
        f"{shot_id}: tracked {n} frames | max end-drift corrected: {np.linalg.norm(drift, axis=1).mean():.1f}px"
    )
    return {
        "topText": "MPK",
        "bottomText": "777",
        "headerBg": cfg["headerBg"],
        "ledGlow": cfg["ledGlow"],
        "softnessPx": cfg["softnessPx"],
        "keyframes": keyframes,
    }


def main():
    result = {}
    for shot_id, cfg in SHOTS.items():
        result[shot_id] = track_shot(shot_id, cfg)

    with open(OUT_JSON, "w", encoding="utf-8") as f:
        json.dump(result, f, indent=2)
    print(f"Saved frame-accurate plate tracks to {OUT_JSON}")


if __name__ == "__main__":
    main()
