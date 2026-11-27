import cv2
import numpy as np

def segment_head():
    # Load original portrait
    portrait_path = r"C:\Users\ranad\.gemini\antigravity\brain\f5041082-cda9-4504-ad02-c3f24cd752bc\.user_uploaded\media_1795687116165_9d9f1cd9.jpg"
    portrait = cv2.imread(portrait_path)
    if portrait is None:
        raise FileNotFoundError(portrait_path)

    # Crop head and neck region
    head_crop = portrait[15:520, 270:760] # ~490x505
    h, w, _ = head_crop.shape

    # GrabCut to segment foreground head from dark background
    mask = np.zeros((h, w), np.uint8)
    bgd_model = np.zeros((1, 65), np.float64)
    fgd_model = np.zeros((1, 65), np.float64)

    # Rect bounding head
    rect = (15, 10, w - 30, h - 20)
    cv2.grabCut(head_crop, mask, rect, bgd_model, fgd_model, 5, cv2.GC_INIT_WITH_RECT)

    mask2 = np.where((mask == 2) | (mask == 0), 0, 1).astype('uint8')
    # Soft feather
    feathered_mask = cv2.GaussianBlur((mask2 * 255).astype(np.uint8), (7, 7), 2) / 255.0

    segmented_head = np.zeros((h, w, 4), dtype=np.uint8)
    segmented_head[:, :, :3] = head_crop
    segmented_head[:, :, 3] = (feathered_mask * 255).astype(np.uint8)

    cv2.imwrite("segmented_head.png", segmented_head)
    print(f"Segmented head saved: {segmented_head.shape}")

if __name__ == '__main__':
    segment_head()
