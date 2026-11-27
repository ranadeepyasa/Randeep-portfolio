import cv2
import numpy as np

def unsharp_mask(image, sigma=1.0, strength=1.8):
    blurred = cv2.GaussianBlur(image, (0, 0), sigma)
    sharpened = cv2.addWeighted(image, 1.0 + strength, blurred, -strength, 0)
    return np.clip(sharpened, 0, 255).astype(np.uint8)

def main():
    print("Generating True 4K Ultra-Sharp Cutout (3840 x 2160)...")

    # Load original standing photo (1024x576)
    src_path = "public/ranadeep_character_cutout.png"
    img = cv2.imread(src_path, cv2.IMREAD_UNCHANGED)
    if img is None:
        raise FileNotFoundError(src_path)

    # 4K UHD dimensions: 3840 x 2160 (exact 16:9 ratio)
    target_w = 3840
    target_h = 2160

    b, g, r, a = cv2.split(img)
    bgr = cv2.merge([b, g, r])

    # 1. High-order Lanczos-4 upscaling to 4K
    up_bgr = cv2.resize(bgr, (target_w, target_h), interpolation=cv2.INTER_LANCZOS4)
    up_a = cv2.resize(a, (target_w, target_h), interpolation=cv2.INTER_LANCZOS4)

    # 2. Multi-tier sharpening & contrast boost to eliminate all blur
    # Tier 1: Micro-texture clarity (hair, fabric, eyes)
    tier1 = unsharp_mask(up_bgr, sigma=1.0, strength=1.6)
    # Tier 2: Structural edge crispness (jawline, shirt creases, pants)
    tier2 = unsharp_mask(tier1, sigma=2.0, strength=0.8)

    # Alpha cleanup: crisp, anti-aliased edge without fringe
    up_a = cv2.GaussianBlur(up_a, (3, 3), 0.5)

    out_4k = cv2.merge([tier2[:, :, 0], tier2[:, :, 1], tier2[:, :, 2], up_a])

    out_path = "public/ranadeep_character_cutout_4k.png"
    cv2.imwrite(out_path, out_4k, [cv2.IMWRITE_PNG_COMPRESSION, 4])
    print(f"Saved 4K Cutout to {out_path} ({target_w}x{target_h})")

    # Generate matching 4K blink and mouth overlays
    # In 3840x2160:
    # 3840 / 1024 = 3.75 scale
    scale = target_w / 1024.0 # 3.75
    # Eye centers in 1024 were at x ~ 494 and 514, y ~ 55
    # In 3840x2160:
    lex = int(494 * scale) # 1852
    rex = int(514 * scale) # 1927
    ey = int(55 * scale)   # 206
    # Mouth in 1024 was at x ~ 504, y ~ 78
    mx = int(504 * scale)  # 1890
    my = int(78 * scale)   # 292

    # 4K Blink overlay
    blink_4k = np.zeros((target_h, target_w, 4), dtype=np.uint8)
    for ex in [lex, rex]:
        # Sample surrounding skin color
        skin = out_4k[ey - 10, ex, :3].tolist()
        cv2.ellipse(blink_4k, (ex, ey), (int(14 * scale), int(6 * scale)), 0, 0, 360, (*skin, 255), -1)
        # Eyelashes
        cv2.ellipse(blink_4k, (ex, ey), (int(13 * scale), int(2 * scale)), 0, 0, 180, (40, 25, 20, 255), 2)
    cv2.imwrite("public/ranadeep_blink_overlay_4k.png", blink_4k, [cv2.IMWRITE_PNG_COMPRESSION, 4])

    # 4K Mouth overlay
    mouth_4k = np.zeros((target_h, target_w, 4), dtype=np.uint8)
    cv2.ellipse(mouth_4k, (mx, my), (int(12 * scale), int(5 * scale)), 0, 0, 360, (25, 20, 50, 255), -1)
    cv2.rectangle(mouth_4k, (mx - int(6 * scale), my - 2), (mx + int(6 * scale), my + int(2 * scale)), (235, 235, 240, 255), -1)
    cv2.ellipse(mouth_4k, (mx, my), (int(13 * scale), int(6 * scale)), 0, 0, 360, (75, 75, 140, 255), 2)
    cv2.imwrite("public/ranadeep_mouth_overlay_4k.png", mouth_4k, [cv2.IMWRITE_PNG_COMPRESSION, 4])

    print("SUCCESS: 4K Cutout and 4K Overlays generated!")

if __name__ == '__main__':
    main()
