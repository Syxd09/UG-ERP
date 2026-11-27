import os
from PIL import Image

src_icon = 'public/logos/app-icon-512.png'
if os.path.exists(src_icon):
    img = Image.open(src_icon)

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
        resized = img.resize((size, size), Image.Resampling.LANCZOS)
        resized.save(os.path.join(dir_path, 'ic_launcher.png'), 'PNG')
        resized.save(os.path.join(dir_path, 'ic_launcher_round.png'), 'PNG')

    print('Mipmap icons generated successfully with PIL!')
else:
    print(f'Source icon not found at {src_icon}')
