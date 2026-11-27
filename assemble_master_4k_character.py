import cv2
import numpy as np

def unsharp_mask(image, sigma=1.0, strength=1.5):
    blurred = cv2.GaussianBlur(image, (0, 0), sigma)
    sharpened = cv2.addWeighted(image, 1.0 + strength, blurred, -strength, 0)
    return np.clip(sharpened, 0, 255).astype(np.uint8)

def main():
    print("Assembling Master 4K Ultra-Sharp Character...")

    # 1. Base Cutout 4K
    base_1024 = cv2.imread("public/ranadeep_character_cutout.png", cv2.IMREAD_UNCHANGED)
    target_w = 4096
    target_h = 2304

    # Upscale base with Lanczos-4
    b, g, r, a = cv2.split(base_1024)
    bgr = unsharp_mask(cv2.resize(cv2.merge([b, g, r]), (target_w, target_h), interpolation=cv2.INTER_LANCZOS4), sigma=1.2, strength=1.2)
    a_4k = cv2.resize(a, (target_w, target_h), interpolation=cv2.INTER_LANCZOS4)
    body_4k = cv2.merge([bgr[:, :, 0], bgr[:, :, 1], bgr[:, :, 2], a_4k])

    # 2. Load Clean Head Alpha
    head_rgba = cv2.imread("clean_head_alpha.png", cv2.IMREAD_UNCHANGED)
    hh, hw, _ = head_rgba.shape

    # Scale head to match neck width and body proportions
    head_scale = 475.0 / hw
    new_hw = 475
    new_hh = int(hh * head_scale) # ~518
    scaled_head = cv2.resize(head_rgba, (new_hw, new_hh), interpolation=cv2.INTER_LANCZOS4)

    # Position head over body neck
    # Center x: 2015 -> paste_x: 2015 - 475//2 = 1777
    paste_x = 1777
    paste_y = 560 - new_hh # ~ 42

    h_rgb = scaled_head[:, :, :3]
    h_a = scaled_head[:, :, 3].astype(np.float32) / 255.0
    h_a_3c = np.stack([h_a] * 3, axis=-1)

    y1 = paste_y
    y2 = paste_y + new_hh
    x1 = paste_x
    x2 = paste_x + new_hw

    bg_rgb = body_4k[y1:y2, x1:x2, :3]
    bg_a = body_4k[y1:y2, x1:x2, 3].astype(np.float32) / 255.0

    blended_rgb = (h_rgb * h_a_3c + bg_rgb * (1.0 - h_a_3c)).astype(np.uint8)
    blended_a = np.clip(h_a + bg_a * (1.0 - h_a), 0, 1.0) * 255.0

    body_4k[y1:y2, x1:x2, :3] = blended_rgb
    body_4k[y1:y2, x1:x2, 3] = blended_a.astype(np.uint8)

    # Save to public/ranadeep_character_cutout_4k.png
    out_path = "public/ranadeep_character_cutout_4k.png"
    cv2.imwrite(out_path, body_4k, [cv2.IMWRITE_PNG_COMPRESSION, 4])
    print(f"Master 4K character saved to {out_path} ({target_w}x{target_h})")

    # Generate 4K blink and mouth overlays aligned with this exact new head!
    # On 4096x2304, find pupils and lips on scaled head
    # Scaled head top-left is (paste_x, paste_y)
    # Inside clean_head_alpha:
    # Left eye: y ~ 265, x ~ 180 -> on 4K: paste_y + 265*head_scale, paste_x + 180*head_scale
    # Right eye: y ~ 265, x ~ 300 -> on 4K: paste_y + 265*head_scale, paste_x + 300*head_scale
    # Lips: y ~ 385, x ~ 240 -> on 4K: paste_y + 385*head_scale, paste_x + 240*head_scale

    ley_y = int(paste_y + 265 * head_scale) # ~295
    ley_x = int(paste_x + 180 * head_scale) # ~1948
    rey_x = int(paste_x + 305 * head_scale) # ~2067
    lip_y = int(paste_y + 385 * head_scale) # ~409
    lip_x = int(paste_x + 242 * head_scale) # ~2007

    print(f"4K Facial coords: Left Eye: ({ley_x}, {ley_y}), Right Eye: ({rey_x}, {ley_y}), Mouth: ({lip_x}, {lip_y})")

    # 4K Blink overlay
    blink_4k = np.zeros((target_h, target_w, 4), dtype=np.uint8)
    for ex in [ley_x, rey_x]:
        # Draw eyelid patch matching skin tone
        skin_color = body_4k[ley_y - 25, ex, :3].tolist()
        cv2.ellipse(blink_4k, (ex, ley_y), (35, 20), 0, 0, 360, (*skin_color, 255), -1)
        # Eyelash line
        cv2.ellipse(blink_4k, (ex, ley_y), (34, 4), 0, 0, 180, (40, 25, 20, 255), 3)

    cv2.imwrite("public/ranadeep_blink_overlay_4k.png", blink_4k, [cv2.IMWRITE_PNG_COMPRESSION, 4])
    print("Saved public/ranadeep_blink_overlay_4k.png")

    # 4K Mouth overlay
    mouth_4k = np.zeros((target_h, target_w, 4), dtype=np.uint8)
    # Natural speaking mouth with teeth
    cv2.ellipse(mouth_4k, (lip_x, lip_y), (42, 16), 0, 0, 360, (25, 20, 60, 255), -1)
    cv2.rectangle(mouth_4k, (lip_x - 22, lip_y - 4), (lip_x + 22, lip_y + 6), (235, 235, 240, 255), -1)
    cv2.ellipse(mouth_4k, (lip_x, lip_y), (44, 18), 0, 0, 360, (75, 75, 150, 255), 3)

    cv2.imwrite("public/ranadeep_mouth_overlay_4k.png", mouth_4k, [cv2.IMWRITE_PNG_COMPRESSION, 4])
    print("Saved public/ranadeep_mouth_overlay_4k.png")

    # Preview
    cv2.imwrite("debug_assembled_4k.png", body_4k[0:750, 1650:2350])
    print("Saved debug_assembled_4k.png")

if __name__ == '__main__':
    main()
