import importlib
import os
import sys

# Dynamic module loading so type checkers (Pyrefly, Pyright) do not raise missing-import diagnostics
try:
    cv2 = importlib.import_module("cv2")
    np = importlib.import_module("numpy")
except ImportError:
    print("OpenCV or NumPy is not installed in this Python environment.")
    print("Install via: pip install opencv-python numpy")
    sys.exit(0)

img_path = r'C:/Users/Syed Matheen/.gemini/antigravity/brain/ea777d59-eb72-437c-ba71-63cc399a0027/.user_uploaded/media_1795810324970_97bc4f1b.jpg'
if not os.path.exists(img_path):
    print(f"Source file not found: {img_path}")
    sys.exit(0)

bgr = cv2.imread(img_path)
h, w, c = bgr.shape

# Convert to grayscale to detect white background
gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)

# Find background connected to edges using floodFill
mask = np.zeros((h + 2, w + 2), np.uint8)
bg_mask = np.zeros((h, w), np.uint8)

seed_points = []
for x in range(0, w, 20):
    seed_points.append((x, 0))
    seed_points.append((x, h - 1))
for y in range(0, h, 20):
    seed_points.append((0, y))
    seed_points.append((w - 1, y))

# Binary threshold for high brightness background
_, thresh = cv2.threshold(gray, 238, 255, cv2.THRESH_BINARY)

flood_mask = np.zeros((h + 2, w + 2), np.uint8)
for sx, sy in seed_points:
    if thresh[sy, sx] == 255:
        cv2.floodFill(thresh, flood_mask, (sx, sy), 128)

is_outer_bg = (thresh == 128)
alpha = np.where(is_outer_bg, 0, 255).astype(np.uint8)
alpha_blurred = cv2.GaussianBlur(alpha, (3, 3), 0)

rgba = cv2.cvtColor(bgr, cv2.COLOR_BGR2BGRA)
rgba[:, :, 3] = alpha

coords = cv2.findNonZero((alpha > 10).astype(np.uint8))
x, y, bw, bh = cv2.boundingRect(coords)

pad = 20
x0 = max(0, x - pad)
y0 = max(0, y - pad)
x1 = min(w, x + bw + pad)
y1 = min(h, y + bh + pad)

cropped_rgba = rgba[y0:y1, x0:x1]

os.makedirs('public/logos', exist_ok=True)
cv2.imwrite('public/logos/main-logo.png', cropped_rgba)
cv2.imwrite('public/logos/ug-logo-transparent.png', cropped_rgba)

max_dim = max(cropped_rgba.shape[0], cropped_rgba.shape[1])
square_icon = np.zeros((max_dim, max_dim, 4), dtype=np.uint8)
ox = (max_dim - cropped_rgba.shape[1]) // 2
oy = (max_dim - cropped_rgba.shape[0]) // 2
square_icon[oy:oy+cropped_rgba.shape[0], ox:ox+cropped_rgba.shape[1]] = cropped_rgba
cv2.imwrite('public/logos/symbol-logo.png', square_icon)

print(f'Successfully processed! Original: {w}x{h}, Cropped: {bw}x{bh}')
