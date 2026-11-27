import cv2
import numpy as np

src_path = r'C:/Users/Syed Matheen/.gemini/antigravity/brain/ea777d59-eb72-437c-ba71-63cc399a0027/.user_uploaded/media_1795810324970_97bc4f1b.jpg'
bgr = cv2.imread(src_path)
h, w, _ = bgr.shape

# Calculate color differences to detect the colorful wing
b = bgr[:, :, 0].astype(float)
g = bgr[:, :, 1].astype(float)
r = bgr[:, :, 2].astype(float)
color_diff = np.maximum(np.maximum(np.abs(r - g), np.abs(g - b)), np.abs(b - r))
is_color = color_diff > 25

# Grayscale for luminance
gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY).astype(float)

# In the original, the background is white (255)
# In non-color areas: alpha is proportional to (255 - gray)
# In color areas: alpha is 255 (fully opaque)
# For smooth antialiasing:
alpha = np.zeros((h, w), dtype=float)

# Background is ~255. Dark stroke is ~0-80.
# Where it is NOT colorful:
# Linear alpha from 245 (alpha 0) down to 140 (alpha 255)
non_color_alpha = np.clip((245.0 - gray) / (245.0 - 140.0), 0.0, 1.0) * 255.0

# In colorful areas, the wing has colored pixels on white background.
# To remove white from the colored wing antialiasing:
# For colorful pixels, the white background contribution can be unmixed:
# When background is white (255, 255, 255), color C = alpha * Foreground + (1 - alpha) * 255
# For colorful wing, we can estimate alpha from min(r, g, b) relative to max(r, g, b):
# Actually the wing is solid vibrant colors (saturation is high, min RGB is dark compared to max):
wing_mask = cv2.GaussianBlur(is_color.astype(float), (3, 3), 0)
alpha = np.maximum(non_color_alpha, wing_mask * 255.0)

# Smooth alpha with a small bilateral or gaussian filter for pristine edges
alpha = np.clip(alpha, 0, 255).astype(np.uint8)

# Clean up very faint background noise:
alpha[alpha < 15] = 0

# Create RGBA for Light Backgrounds (Black stroke + colorful wing):
rgba_dark_stroke = np.zeros((h, w, 4), dtype=np.uint8)
rgba_dark_stroke[:, :, 0] = bgr[:, :, 0]
rgba_dark_stroke[:, :, 1] = bgr[:, :, 1]
rgba_dark_stroke[:, :, 2] = bgr[:, :, 2]
rgba_dark_stroke[:, :, 3] = alpha

# Crop transparent margins
coords = cv2.findNonZero((alpha > 20).astype(np.uint8))
x, y, bw, bh = cv2.boundingRect(coords)
pad = 20
x0 = max(0, x - pad)
y0 = max(0, y - pad)
x1 = min(w, x + bw + pad)
y1 = min(h, y + bh + pad)

cropped_dark_stroke = rgba_dark_stroke[y0:y1, x0:x1]

# Create RGBA for Dark Backgrounds (White stroke + colorful wing):
# In non-color areas, invert the black stroke to bright white (255, 255, 255) while keeping the colorful wing intact!
rgba_white_stroke = np.copy(cropped_dark_stroke)
# Mask for non-color areas in cropped image:
cr_b = cropped_dark_stroke[:, :, 0].astype(float)
cr_g = cropped_dark_stroke[:, :, 1].astype(float)
cr_r = cropped_dark_stroke[:, :, 2].astype(float)
cr_color = np.maximum(np.maximum(np.abs(cr_r - cr_g), np.abs(cr_g - cr_b)), np.abs(cr_b - cr_r)) > 25

# For pixels that are part of the stroke (not color, alpha > 0):
stroke_mask = (~cr_color) & (cropped_dark_stroke[:, :, 3] > 0)
# Make stroke pixels crisp clean white (#FFFFFF)
rgba_white_stroke[stroke_mask, 0] = 255
rgba_white_stroke[stroke_mask, 1] = 255
rgba_white_stroke[stroke_mask, 2] = 255

# Save files:
# 1. Main logo (dark stroke for light backgrounds, e.g. bills/documents/white cards)
cv2.imwrite('public/logos/main-logo.png', cropped_dark_stroke)
cv2.imwrite('public/logos/main-logo-light-bg.png', cropped_dark_stroke)
cv2.imwrite('public/logos/ug-logo-transparent.png', cropped_dark_stroke)

# 2. White stroke for dark backgrounds (dark app shell, login, dark theme)
cv2.imwrite('public/logos/main-logo-dark-bg.png', rgba_white_stroke)

# 3. Square app icon (512x512) for Android APK & PWA
icon_size = 512
# Sleek modern dark container with subtle rounded corners:
app_icon = np.zeros((icon_size, icon_size, 4), dtype=np.uint8)
# Deep slate/black background with subtle border:
cv2.circle(app_icon, (icon_size//2, icon_size//2), icon_size//2 - 4, (15, 23, 42, 255), -1) # Slate 900
cv2.circle(app_icon, (icon_size//2, icon_size//2), icon_size//2 - 4, (51, 65, 85, 255), 4) # Slate 700 border

# Scale white stroke logo to fit nicely in icon (e.g. 380px width)
target_w = 380
scale = target_w / rgba_white_stroke.shape[1]
target_h = int(rgba_white_stroke.shape[0] * scale)
resized_logo = cv2.resize(rgba_white_stroke, (target_w, target_h), interpolation=cv2.INTER_AREA)

# Center onto app_icon:
ox = (icon_size - target_w) // 2
oy = (icon_size - target_h) // 2

# Alpha blend resized_logo onto app_icon:
l_alpha = (resized_logo[:, :, 3].astype(float) / 255.0)[:, :, np.newaxis]
for c in range(3):
    app_icon[oy:oy+target_h, ox:ox+target_w, c] = (
        l_alpha[:, :, 0] * resized_logo[:, :, c] +
        (1 - l_alpha[:, :, 0]) * app_icon[oy:oy+target_h, ox:ox+target_w, c]
    ).astype(np.uint8)

cv2.imwrite('public/logos/symbol-logo.png', app_icon)
cv2.imwrite('public/logos/symbol-logo.jpeg', cv2.cvtColor(app_icon[:, :, :3], cv2.COLOR_BGR2RGB))
cv2.imwrite('public/logos/app-icon-512.png', app_icon)

# Also create 192x192 version
app_icon_192 = cv2.resize(app_icon, (192, 192), interpolation=cv2.INTER_AREA)
cv2.imwrite('public/logos/app-icon-192.png', app_icon_192)

print(f'Logos processed successfully! Cropped size: {cropped_dark_stroke.shape[1]}x{cropped_dark_stroke.shape[0]}')
