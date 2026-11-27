import cv2
import numpy as np

img_path = r'C:/Users/Syed Matheen/.gemini/antigravity/brain/ea777d59-eb72-437c-ba71-63cc399a0027/.user_uploaded/media_1795810324970_97bc4f1b.jpg'
bgr = cv2.imread(img_path)
h, w, c = bgr.shape

# Convert to grayscale to detect white background
gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)

# Find background connected to edges using floodFill
# Mask must be 2 pixels wider and taller than the image
mask = np.zeros((h + 2, w + 2), np.uint8)

# Flood fill from all 4 corners and borders where pixel is bright (> 230)
# We fill onto a temporary mask
bg_mask = np.zeros((h, w), np.uint8)

# Any pixel with R>235, G>235, B>235 that is connected to the outer boundary
# Seed points: every point on the 4 borders
seed_points = []
for x in range(0, w, 20):
    seed_points.append((x, 0))
    seed_points.append((x, h - 1))
for y in range(0, h, 20):
    seed_points.append((0, y))
    seed_points.append((w - 1, y))

# Binary threshold for high brightness background
_, thresh = cv2.threshold(gray, 238, 255, cv2.THRESH_BINARY)

# Find connected component from the seeds
h_thresh, w_thresh = thresh.shape
# Create a mask for floodFill
flood_mask = np.zeros((h + 2, w + 2), np.uint8)
# Floodfill on thresh
for sx, sy in seed_points:
    if thresh[sy, sx] == 255:
        cv2.floodFill(thresh, flood_mask, (sx, sy), 128)

# The filled region with 128 is the outer background!
is_outer_bg = (thresh == 128)

# To give smooth anti-aliased edges, we feather the boundary between outer background and the logo
# Create an alpha channel: 0 where outer_bg, 255 inside
alpha = np.where(is_outer_bg, 0, 255).astype(np.uint8)

# Slight blur / feathering on the alpha channel around the edges (radius 1-2)
# To avoid dark halo, we erode the background slightly or use guided filter
alpha_blurred = cv2.GaussianBlur(alpha, (3, 3), 0)

# Merge BGR with Alpha
rgba = cv2.cvtColor(bgr, cv2.COLOR_BGR2BGRA)
rgba[:, :, 3] = alpha

# Also crop transparent margins to give a neat centered logo
# Find non-zero alpha bounding box
coords = cv2.findNonZero((alpha > 10).astype(np.uint8))
x, y, bw, bh = cv2.boundingRect(coords)

# Add small padding (e.g. 20px)
pad = 20
x0 = max(0, x - pad)
y0 = max(0, y - pad)
x1 = min(w, x + bw + pad)
y1 = min(h, y + bh + pad)

cropped_rgba = rgba[y0:y1, x0:x1]

# Save outputs
cv2.imwrite('public/logos/main-logo.png', cropped_rgba)
cv2.imwrite('public/logos/ug-logo-transparent.png', cropped_rgba)
# Also create a square icon version
max_dim = max(cropped_rgba.shape[0], cropped_rgba.shape[1])
square_icon = np.zeros((max_dim, max_dim, 4), dtype=np.uint8)
ox = (max_dim - cropped_rgba.shape[1]) // 2
oy = (max_dim - cropped_rgba.shape[0]) // 2
square_icon[oy:oy+cropped_rgba.shape[0], ox:ox+cropped_rgba.shape[1]] = cropped_rgba
cv2.imwrite('public/logos/symbol-logo.png', square_icon)

print(f'Successfully processed! Original: {w}x{h}, Cropped: {bw}x{bh}, BBox: x={x}, y={y}, w={bw}, h={bh}')
