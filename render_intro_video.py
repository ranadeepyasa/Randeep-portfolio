import os
import subprocess
import cv2
import numpy as np
import imageio_ffmpeg
from scipy.io import wavfile

def main():
    print("Re-rendering calibrated 10-second 3D Animated Video...")

    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
    audio_mp3 = "public/intro_10s_exact.mp3"
    temp_wav = "temp_render_audio.wav"

    subprocess.run(
        [ffmpeg_exe, "-y", "-i", audio_mp3, "-ar", "22050", "-ac", "1", temp_wav],
        check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE
    )

    sr, audio_samples = wavfile.read(temp_wav)
    audio_duration = len(audio_samples) / sr
    print(f"Audio: {audio_duration:.2f} seconds ({len(audio_samples)} samples)")

    fps = 30
    total_duration = 10.0
    total_frames = int(total_duration * fps) # 300 frames
    width = 1080
    height = 1920

    char_img_path = "public/ranadeep_3d_pixar_character.jpg"
    raw_img = cv2.imread(char_img_path)
    if raw_img is None:
        raise FileNotFoundError(f"Could not load {char_img_path}")

    # Scale character: 768x1376 -> 1005x1800
    scale = 1800.0 / raw_img.shape[0]
    scaled_w = int(raw_img.shape[1] * scale)
    scaled_h = int(raw_img.shape[0] * scale)
    char_base = cv2.resize(raw_img, (scaled_w, scaled_h), interpolation=cv2.INTER_LANCZOS4)

    bg_color = [242, 247, 250] # Cream background

    # Calibrated facial landmark coordinates on scaled character:
    # Original: left_eye=(362, 195), right_eye=(420, 195), mouth=(391, 246)
    face_cx = int(391 * scale) # 511
    left_eye_x = int(362 * scale) # 473
    right_eye_x = int(420 * scale) # 549
    eye_y = int(195 * scale) # 255
    mouth_y = int(246 * scale) # 321

    eye_rx = int(22 * scale)
    eye_ry = int(14 * scale)
    mouth_rx = int(26 * scale)
    mouth_ry = int(10 * scale)

    # Compute audio volume envelope for lip sync
    samples_per_frame = sr / fps
    frame_volumes = []
    for f in range(total_frames):
        start_idx = int(f * samples_per_frame)
        end_idx = int((f + 1) * samples_per_frame)
        if start_idx < len(audio_samples):
            chunk = audio_samples[start_idx:min(end_idx, len(audio_samples))]
            vol = np.sqrt(np.mean(chunk.astype(np.float32) ** 2)) if len(chunk) > 0 else 0
        else:
            vol = 0
        frame_volumes.append(vol)

    max_vol = max(frame_volumes) if max(frame_volumes) > 0 else 1.0
    norm_volumes = [v / max_vol for v in frame_volumes]
    kernel = np.ones(3) / 3.0
    smooth_volumes = np.convolve(norm_volumes, kernel, mode='same')

    temp_raw_video = "temp_raw_video.mp4"
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    writer = cv2.VideoWriter(temp_raw_video, fourcc, fps, (width, height))

    print(f"Generating {total_frames} frames with calibrated facial animation...")

    for f in range(total_frames):
        t = f / fps

        # A. Breathing & Micro-sway
        breath = np.sin(t * 2.2) * 0.005
        sway_x = int(np.sin(t * 0.9) * 4)

        # B. Speech Choreography & Head Nods
        tilt_deg = 0.0
        nod_y = 0
        lean_scale = 1.0

        if t < 2.0:
            # "Hi" -> polite nod, friendly engagement
            nod_y = int(np.sin(t * np.pi) * 8)
            tilt_deg = np.sin(t * np.pi) * 1.5
        elif t < 4.0:
            # "I'm Ranadeep Reddy Yasa" -> chest nod
            phase = (t - 2.0) * 0.5 * np.pi
            nod_y = int(np.sin(phase) * 6)
            tilt_deg = -np.sin(phase) * 1.2
        elif t < 6.0:
            # "an AI and Full Stack Developer" -> weight shift & presentation tilt
            phase = (t - 4.0) * 0.5 * np.pi
            sway_x += int(np.sin(phase) * 10)
            tilt_deg = np.sin(phase) * 2.0
        elif t < 8.0:
            # "Welcome to my portfolio" -> forward lean & warm nod
            phase = (t - 6.0) * 0.5 * np.pi
            lean_scale = 1.0 + np.sin(phase) * 0.012
            nod_y = int(np.sin(phase) * 8)
        else:
            # "Scroll down to see my work" -> gentle side tilt & settle
            phase = (t - 8.0) * 0.5 * np.pi
            sway_x -= int(np.sin(phase) * 8)
            tilt_deg = np.sin(phase) * 1.0

        # C. Blink Logic
        is_blinking = False
        blink_amt = 0.0
        for b_time in [1.2, 4.5, 4.8, 7.8]:
            if 0 <= (t - b_time) <= 0.16:
                is_blinking = True
                blink_amt = np.sin(((t - b_time) / 0.16) * np.pi)
                break

        # D. Lip Sync & Mouth Shape
        vol = smooth_volumes[f] if f < len(smooth_volumes) else 0
        mouth_open = min(1.0, max(0.0, vol * 1.8))

        frame = np.full((height, width, 3), bg_color, dtype=np.uint8)
        curr_char = char_base.copy()

        # E. Accurate Eyelid Blinking
        if is_blinking and blink_amt > 0.05:
            for ex in [left_eye_x, right_eye_x]:
                x1 = max(0, ex - eye_rx)
                x2 = min(curr_char.shape[1], ex + eye_rx)
                y1 = max(0, eye_y - eye_ry)
                y2 = min(curr_char.shape[0], eye_y + eye_ry)

                skin_color = curr_char[eye_y - eye_ry - 4, ex].tolist()
                patch = curr_char[y1:y2, x1:x2].astype(np.float32)
                eyelid = np.full_like(patch, skin_color)
                # Delicate curved eyelash line
                cv2.ellipse(eyelid, (eyelid.shape[1] // 2, eyelid.shape[0] // 2), (eye_rx - 4, 3), 0, 0, 180, (40, 25, 20), 2)
                alpha = blink_amt * 0.95
                curr_char[y1:y2, x1:x2] = cv2.addWeighted(patch, 1.0 - alpha, eyelid, alpha, 0).astype(np.uint8)

        # F. Accurate Lip-Sync & Natural Visemes
        if mouth_open > 0.04 and t < 9.6:
            open_px = int(mouth_open * 11)
            # Center of mouth
            mc = (face_cx, mouth_y)
            # Create a smooth elliptical mouth opening overlay
            overlay = curr_char.copy()
            # Oral cavity
            cv2.ellipse(overlay, mc, (mouth_rx, max(2, open_px + 2)), 0, 0, 360, (25, 20, 60), -1)
            # Natural teeth glimpse
            if open_px > 3:
                cv2.rectangle(overlay, (face_cx - mouth_rx // 2, mouth_y - 2), (face_cx + mouth_rx // 2, mouth_y + open_px // 2), (235, 235, 240), -1)
            # Gentle lip rim
            cv2.ellipse(overlay, mc, (mouth_rx + 2, max(3, open_px + 4)), 0, 0, 360, (75, 75, 150), 2)

            # Feathered alpha blend around the mouth region so it blends smoothly with skin
            mask = np.zeros((curr_char.shape[0], curr_char.shape[1]), dtype=np.float32)
            cv2.ellipse(mask, mc, (mouth_rx + 6, open_px + 8), 0, 0, 360, 1.0, -1)
            mask = cv2.GaussianBlur(mask, (15, 15), 0)
            mask_3c = np.stack([mask] * 3, axis=-1)

            curr_char = (curr_char * (1.0 - mask_3c) + overlay * mask_3c).astype(np.uint8)

        # Apply breathing & leaning scale
        cur_h = int(curr_char.shape[0] * (1.0 + breath) * lean_scale)
        cur_w = int(curr_char.shape[1] * (1.0 + breath * 0.5) * lean_scale)
        scaled_char = cv2.resize(curr_char, (cur_w, cur_h), interpolation=cv2.INTER_LINEAR)

        # Rotation tilt
        if abs(tilt_deg) > 0.1:
            M = cv2.getRotationMatrix2D((cur_w // 2, int(cur_h * 0.18)), tilt_deg, 1.0)
            scaled_char = cv2.warpAffine(scaled_char, M, (cur_w, cur_h), borderMode=cv2.BORDER_REPLICATE)

        # Placement in 1080x1920 frame
        pos_x = (width - cur_w) // 2 + sway_x
        pos_y = height - cur_h - 40 + nod_y

        x_start = max(0, pos_x)
        x_end = min(width, pos_x + cur_w)
        y_start = max(0, pos_y)
        y_end = min(height, pos_y + cur_h)

        cx_start = max(0, -pos_x)
        cx_end = cx_start + (x_end - x_start)
        cy_start = max(0, -pos_y)
        cy_end = cy_start + (y_end - y_start)

        if cx_end > cx_start and cy_end > cy_start:
            frame[y_start:y_end, x_start:x_end] = scaled_char[cy_start:cy_end, cx_start:cx_end]

        # Contact shadow
        shadow_y = min(height - 30, pos_y + cur_h)
        shadow_w = int(cur_w * 0.35)
        shadow_h = 18
        cv2.ellipse(frame, (width // 2 + sway_x, shadow_y), (shadow_w, shadow_h), 0, 0, 360, (200, 205, 210), -1)

        writer.write(frame)

    writer.release()
    print("Video frames generated successfully!")

    final_output = "public/ranadeep_animated_intro_10s.mp4"
    print(f"Muxing final video with audio into {final_output}...")

    mux_cmd = [
        ffmpeg_exe, "-y",
        "-i", temp_raw_video,
        "-i", audio_mp3,
        "-c:v", "libx264",
        "-pix_fmt", "yuv420p",
        "-preset", "fast",
        "-crf", "18",
        "-c:a", "aac",
        "-b:a", "192k",
        "-shortest",
        final_output
    ]
    subprocess.run(mux_cmd, check=True)

    if os.path.exists(temp_wav):
        os.remove(temp_wav)
    if os.path.exists(temp_raw_video):
        os.remove(temp_raw_video)

    out_size = os.path.getsize(final_output)
    print(f"SUCCESS! Calibrated video saved to {final_output} ({out_size / 1024 / 1024:.2f} MB)")

if __name__ == '__main__':
    main()
