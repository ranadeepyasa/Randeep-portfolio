import cv2
import numpy as np

def main():
    # Load original 1024x576 cutout
    orig = cv2.imread("public/ranadeep_character_cutout.png", cv2.IMREAD_UNCHANGED)
    
    # 4K upscale
    target_w = 4096
    target_h = 2304
    body_4k = cv2.resize(orig, (target_w, target_h), interpolation=cv2.INTER_LANCZOS4)
    
    # Load segmented crisp head
    head = cv2.imread("segmented_head.png", cv2.IMREAD_UNCHANGED)
    
    # In the 4K body, old head is roughly y: [80, 560], x: [1800, 2300]
    # Let's clear the old head region above the collar line y=500
    # Clear region y: 0 to 520, x: 1750 to 2350
    body_4k[0:500, 1750:2350] = 0

    # Scale new head to fit naturally: width ~ 480, height matches aspect
    scale = 475.0 / head.shape[1]
    nh_w = 475
    nh_h = int(head.shape[0] * scale) # ~489
    scaled_head = cv2.resize(head, (nh_w, nh_h), interpolation=cv2.INTER_LANCZOS4)

    # Paste position: centered around x=2015, resting on collar around y=500
    paste_x = 2015 - nh_w // 2 # ~ 1777
    paste_y = 515 - nh_h        # ~ 26

    # Alpha composite
    head_rgb = scaled_head[:, :, :3]
    head_alpha = (scaled_head[:, :, 3] / 255.0)
    # Smooth bottom edge into shirt collar
    grad = np.linspace(1.0, 0.0, 40)
    head_alpha[-40:, :] *= grad[:, None]

    head_alpha_3c = np.stack([head_alpha] * 3, axis=-1)

    y1 = paste_y
    y2 = paste_y + nh_h
    x1 = paste_x
    x2 = paste_x + nh_w

    bg_rgb = body_4k[y1:y2, x1:x2, :3]
    bg_a = body_4k[y1:y2, x1:x2, 3] / 255.0

    blended_rgb = (head_rgb * head_alpha_3c + bg_rgb * (1.0 - head_alpha_3c)).astype(np.uint8)
    blended_a = np.clip(head_alpha + bg_a * (1.0 - head_alpha), 0, 1.0) * 255.0

    body_4k[y1:y2, x1:x2, :3] = blended_rgb
    body_4k[y1:y2, x1:x2, 3] = blended_a.astype(np.uint8)

    # Save
    out_path = "public/ranadeep_character_cutout_4k.png"
    cv2.imwrite(out_path, body_4k, [cv2.IMWRITE_PNG_COMPRESSION, 4])
    print(f"Saved clean 4K cutout: {out_path}")

    # Inspect crop
    cv2.imwrite("debug_clean_head.png", body_4k[0:700, 1700:2350])
    print("Saved debug_clean_head.png")

if __name__ == '__main__':
    main()
