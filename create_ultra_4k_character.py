import cv2
import numpy as np

def main():
    print("Compositing Ultra-Clear 4K Character Cutout...")

    # Load 4K body cutout
    body_path = "public/ranadeep_character_cutout_4k.png"
    body = cv2.imread(body_path, cv2.IMREAD_UNCHANGED)
    h_body, w_body, _ = body.shape

    # Load ultra-sharp segmented head (505 x 490)
    head = cv2.imread("segmented_head.png", cv2.IMREAD_UNCHANGED)

    # In 4096x2304 body, where does the head sit?
    # Old head in 4K body is roughly:
    # y: 140 to 570 (height ~430)
    # x: 1870 to 2230 (width ~360)
    target_head_w = 405
    target_head_h = int(head.shape[0] * (target_head_w / head.shape[1])) # ~417
    scaled_head = cv2.resize(head, (target_head_w, target_head_h), interpolation=cv2.INTER_LANCZOS4)

    # Target placement on 4096x2304 canvas
    paste_x = 1845
    paste_y = 125

    # Alpha composite
    head_rgb = scaled_head[:, :, :3]
    head_alpha = scaled_head[:, :, 3] / 255.0

    # Soften outer edge of alpha to blend with collar and shirt
    head_alpha = cv2.GaussianBlur(head_alpha, (5, 5), 1.0)
    head_alpha_3c = np.stack([head_alpha] * 3, axis=-1)

    y1 = paste_y
    y2 = paste_y + target_head_h
    x1 = paste_x
    x2 = paste_x + target_head_w

    bg_rgb = body[y1:y2, x1:x2, :3]
    bg_a = body[y1:y2, x1:x2, 3] / 255.0

    blended_rgb = (head_rgb * head_alpha_3c + bg_rgb * (1.0 - head_alpha_3c)).astype(np.uint8)
    blended_a = np.clip(head_alpha + bg_a * (1.0 - head_alpha), 0, 1.0) * 255.0

    body[y1:y2, x1:x2, :3] = blended_rgb
    body[y1:y2, x1:x2, 3] = blended_a.astype(np.uint8)

    # Save final 4K cutout
    out_4k_path = "public/ranadeep_character_cutout_4k.png"
    cv2.imwrite(out_4k_path, body, [cv2.IMWRITE_PNG_COMPRESSION, 4])
    print(f"Saved ultra-crisp 4K cutout to {out_4k_path} ({w_body}x{h_body})")

    # Generate exact 4K blink and mouth overlays from this exact head position!
    # On the 4096x2304 canvas:
    # Left eye center on paste: x = 1845 + int(160 * scale), y = 125 + int(260 * scale)
    # Let's inspect eye & lip positions in the composite
    comp_head = body[paste_y:paste_y + target_head_h, paste_x:paste_x + target_head_w]
    cv2.imwrite("debug_comp_head.png", comp_head)
    print("Saved debug_comp_head.png for overlay alignment check")

if __name__ == '__main__':
    main()
