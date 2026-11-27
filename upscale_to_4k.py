import cv2
import numpy as np

def unsharp_mask(image, sigma=1.0, strength=1.5):
    blurred = cv2.GaussianBlur(image, (0, 0), sigma)
    sharpened = cv2.addWeighted(image, 1.0 + strength, blurred, -strength, 0)
    return np.clip(sharpened, 0, 255).astype(np.uint8)

def main():
    print("Upscaling character cutout to 4K Ultra-Sharp resolution (4096 x 2304)...")

    # Load 1024x576 source cutout
    src_path = "public/ranadeep_character_cutout.png"
    img = cv2.imread(src_path, cv2.IMREAD_UNCHANGED)
    if img is None:
        raise FileNotFoundError(src_path)

    # 4K target: 4096 x 2304 (exact 16:9 4K UHD)
    target_w = 4096
    target_h = 2304

    # Separate color and alpha
    b, g, r, a = cv2.split(img)
    bgr = cv2.merge([b, g, r])

    # 1. High-order Lanczos-4 upscaling for color channels
    upscaled_bgr = cv2.resize(bgr, (target_w, target_h), interpolation=cv2.INTER_LANCZOS4)

    # 2. Multi-scale detail enhancement & unsharp masking
    # Fine details (hair curls, eyes, skin texture, fabric weave)
    fine_sharp = unsharp_mask(upscaled_bgr, sigma=1.2, strength=1.4)
    # Edge definition (jawline, shirt collar, trousers)
    edge_sharp = unsharp_mask(fine_sharp, sigma=2.5, strength=0.6)

    # 3. High-quality alpha channel upscaling with edge antialiasing
    upscaled_a = cv2.resize(a, (target_w, target_h), interpolation=cv2.INTER_LANCZOS4)
    # Clean up alpha thresholding to avoid fringe
    upscaled_a = cv2.GaussianBlur(upscaled_a, (3, 3), 0.5)

    # 4. Merge back to 4K RGBA
    b_out, g_out, r_out = cv2.split(edge_sharp)
    out_4k = cv2.merge([b_out, g_out, r_out, upscaled_a])

    out_path = "public/ranadeep_character_cutout_4k.png"
    cv2.imwrite(out_path, out_4k, [cv2.IMWRITE_PNG_COMPRESSION, 4])
    print(f"SUCCESS: Saved 4K character cutout to {out_path} ({target_w}x{target_h})")

    # Also upscale the blink and mouth overlays to exact 4K
    for ov_name in ['ranadeep_blink_overlay', 'ranadeep_mouth_overlay']:
        ov_path = f"public/{ov_name}.png"
        ov_img = cv2.imread(ov_path, cv2.IMREAD_UNCHANGED)
        if ov_img is not None:
            ov_4k = cv2.resize(ov_img, (target_w, target_h), interpolation=cv2.INTER_LANCZOS4)
            # Sharpen overlay details
            ob, og, or_, oa = cv2.split(ov_4k)
            obgr = unsharp_mask(cv2.merge([ob, og, or_]), sigma=1.0, strength=1.2)
            ob2, og2, or2 = cv2.split(obgr)
            ov_out = cv2.merge([ob2, og2, or2, oa])
            cv2.imwrite(f"public/{ov_name}_4k.png", ov_out, [cv2.IMWRITE_PNG_COMPRESSION, 4])
            print(f"Saved 4K overlay: public/{ov_name}_4k.png")

if __name__ == '__main__':
    main()
