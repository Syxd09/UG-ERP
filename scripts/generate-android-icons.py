import cv2
import os

src_icon = 'public/logos/app-icon-512.png'
img = cv2.imread(src_icon, cv2.IMREAD_UNCHANGED)

densities = {
    'mipmap-mdpi': 48,
    'mipmap-hdpi': 72,
    'mipmap-xhdpi': 96,
    'mipmap-xxhdpi': 144,
    'mipmap-xxxhdpi': 192,
}

base_res = 'android/app/src/main/res'
for folder, size in densities.items():
    dir_path = os.path.join(base_res, folder)
    os.makedirs(dir_path, exist_ok=True)
    resized = cv2.resize(img, (size, size), interpolation=cv2.INTER_AREA)
    cv2.imwrite(os.path.join(dir_path, 'ic_launcher.png'), resized)
    cv2.imwrite(os.path.join(dir_path, 'ic_launcher_round.png'), resized)

print('Mipmap icons generated successfully!')
