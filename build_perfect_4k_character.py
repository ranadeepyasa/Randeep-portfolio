import cv2
import numpy as np

def unsharp_mask(image, sigma=1.0, strength=1.5):
    blurred = cv2.GaussianBlur(image, (0, 0), sigma)
    sharpened = cv2.addWeighted(image, 1.0 + strength, blurred, -strength, 0)
    return np.clip(sharpened, 0, 255).astype(np.uint8)

def main():
    print("Building Ultra-Sharp 4K DSLR Character Cutout...")

    # 1. Load original high-res portrait (1024 x 1024)
    portrait_path = r"C:\Users\ranad\.gemini\antigravity\brain\f5041082-cda9-4504-ad02-c3f24cd752bc\.user_uploaded\media_1795687116165_9d9f1cd9.jpg"
    portrait = cv2.imread(portrait_path)
    
    # Crop head and full neck down to the clavicle V-neck
    # y: 15 to 585 (570px high), x: 260 to 760 (500px wide)
    head_crop = portrait[15:585, 260:760]
    h, w, _ = head_crop.shape

    # GrabCut to segment from dark studio background
    mask = np.zeros((h, w), np.uint8)
    bgd_model = np.zeros((1, 65), np.float64)
    fgd_model = np.zeros((1, 65), np.float64)
    rect = (15, 10, w - 30, h - 20)
    cv2.grabCut(head_crop, mask, rect, bgd_model, fgd_model, 6, cv2.GC_INIT_WITH_RECT)
    fg_mask = np.where((mask == 2) | (mask == 0), 0, 1).astype('uint8')

    # Feather alpha edge
    alpha = cv2.GaussianBlur((fg_mask * 255).astype(np.uint8), (5, 5), 1.5).astype(np.float32) / 255.0

    # Soft transition at base of neck (last 45 pixels)
    neck_fade = np.linspace(1.0, 0.0, 45)
    alpha[-45:, :] *= neck_fade[:, None]

    head_rgba = np.zeros((h, w, 4), dtype=np.uint8)
    head_rgba[:, :, :3] = head_crop
    head_rgba[:, :, 3] = (alpha * 255).astype(np.uint8)

    # 2. Load and upscale body to 4096 x 2304
    orig_cutout = cv2.imread("public/ranadeep_character_cutout.png", cv2.IMREAD_UNCHANGED)
    target_w = 4096
    target_h = 2304

    b_b, b_g, b_r, b_a = cv2.split(orig_cutout)
    body_bgr = cv2.merge([b_b, b_g, b_r])
    upscaled_body_bgr = cv2.resize(body_bgr, (target_w, target_h), interpolation=cv2.INTER_LANCZOS4)
    upscaled_body_a = cv2.resize(b_a, (target_w, target_h), interpolation=cv2.INTER_LANCZOS4)

    # Enhance body details (shirt fabric, trouser pleats, shoes)
    sharp_body_bgr = unsharp_mask(upscaled_body_bgr, sigma=1.2, strength=1.3)
    body_4k = cv2.merge([sharp_body_bgr[:, :, 0], sharp_body_bgr[:, :, 1], sharp_body_bgr[:, :, 2], upscaled_body_a])

    # 3. Scale and composite high-res head
    # Scaled width ~ 475px, height proportional (~541px)
    new_head_w = 475
    new_head_h = int(h * (new_head_w / w))
    scaled_head = cv2.resize(head_rgba, (new_head_w, new_head_h), interpolation=cv2.INTER_LANCZOS4)

    # Head placement: centered at x=2015, chin/neck meeting collar around y=580
    paste_x = 2015 - new_head_w // 2 # 1777
    paste_y = 575 - new_head_h        # ~ 34

    h_rgb = scaled_head[:, :, :3]
    h_a = scaled_head[:, :, 3] / 255.0
    h_a_3c = np.stack([h_a] * 3, axis=-1)

    y1 = paste_y
    y2 = paste_y + new_head_h
    x1 = paste_x
    x2 = paste_x + new_head_w

    bg_rgb = body_4k[y1:y2, x1:x2, :3]
    bg_a = body_4k[y1:y2, x1:x2, 3] / 255.0

    blended_rgb = (h_rgb * h_a_3c + bg_rgb * (1.0 - h_a_3c)).astype(np.uint8)
    blended_a = np.clip(h_a + bg_a * (1.0 - h_a), 0, 1.0) * 255.0

    body_4k[y1:y2, x1:x2, :3] = blended_rgb
    body_4k[y1:y2, x1:x2, 3] = blended_a.astype(np.uint8)

    # 4. Save 4K Master Cutout
    out_4k_path = "public/ranadeep_character_cutout_4k.png"
    cv2.imwrite(out_4k_path, body_4k, [cv2.IMWRITE_PNG_COMPRESSION, 4])
    print(f"SUCCESS: 4K Master Cutout saved to {out_4k_path}")

    # Inspect head blend region
    crop_preview = body_4k[0:750, 1700:2350]
    cv2.imwrite("debug_perfect_head.png", crop_preview)
    print("Saved debug_perfect_head.png")

if __name__ == '__main__':
    main()
