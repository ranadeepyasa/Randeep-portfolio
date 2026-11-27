import cv2
import numpy as np

def clean_portrait_matting():
    portrait_path = r"C:\Users\ranad\.gemini\antigravity\brain\f5041082-cda9-4504-ad02-c3f24cd752bc\.user_uploaded\media_1795687116165_9d9f1cd9.jpg"
    portrait = cv2.imread(portrait_path)
    
    # In portrait (1024x1024):
    # Head and neck: y: 20 to 570, x: 260 to 765
    crop = portrait[20:570, 260:765]
    h, w, _ = crop.shape

    # Studio background is almost neutral dark gray ~45,45,45
    # Calculate distance from background color
    bg_color = np.array([45, 45, 45], dtype=np.float32)
    diff = np.linalg.norm(crop.astype(np.float32) - bg_color, axis=2)

    # Foreground has skin (high R, G) or hair (darker, but has warm tone & highlights)
    # Inside the head region, distance is high
    # Let's use GrabCut with precise seeds:
    mask = np.zeros((h, w), np.uint8)
    # Background seed: outer 15 pixels
    mask[:, :] = cv2.GC_BGD
    # Probably foreground: center box
    mask[30:h-10, 30:w-30] = cv2.GC_PR_FGD
    # Definite foreground: face center
    mask[150:400, 120:380] = cv2.GC_FGD

    bgd_model = np.zeros((1, 65), np.float64)
    fgd_model = np.zeros((1, 65), np.float64)
    cv2.grabCut(crop, mask, None, bgd_model, fgd_model, 6, cv2.GC_INIT_WITH_MASK)

    alpha = np.where((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)

    # Refine hair edges using guided filter or bilateral filter on alpha
    alpha = cv2.medianBlur(alpha, 3)
    alpha_soft = cv2.GaussianBlur(alpha, (5, 5), 1.0).astype(np.float32) / 255.0

    # Soft V-neck shape at bottom
    for row in range(h - 70, h):
        progress = (row - (h - 70)) / 70.0
        # V-shape factor
        for col in range(w):
            dist_from_center = abs(col - w // 2) / (w // 2)
            if dist_from_center > (1.0 - progress * 0.7):
                alpha_soft[row, col] *= max(0.0, 1.0 - progress)

    rgba = np.zeros((h, w, 4), dtype=np.uint8)
    rgba[:, :, :3] = crop
    rgba[:, :, 3] = (alpha_soft * 255).astype(np.uint8)

    cv2.imwrite("clean_head_alpha.png", rgba)
    print("Clean head alpha saved!")

if __name__ == '__main__':
    clean_portrait_matting()
