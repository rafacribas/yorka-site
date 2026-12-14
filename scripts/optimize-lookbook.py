from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import subprocess

destination = Path('media/lookbook')
destination.mkdir(parents=True, exist_ok=True)

def optimize(source):
    widths = (640, 1280, 1920) if source.parent.name == 'horizontais' else (320, 640, 960)
    for width in widths:
        subprocess.run(['magick', str(source), '-colorspace', 'sRGB', '-resize', f'{width}x>', '-strip', '-quality', '80', str(destination / f'{source.stem}-{width}.webp')], check=True)
    print(source, flush=True)

photos = list(Path('raw-assets/horizontais').glob('*.png')) + list(Path('raw-assets/verticais').glob('*.png'))
with ThreadPoolExecutor(max_workers=3) as executor:
    list(executor.map(optimize, photos))

for source in Path('raw-assets/desenhos').glob('*.png'):
    subprocess.run(['magick', str(source), '-strip', '-define', 'webp:lossless=true', str(destination / f'{source.stem.replace(" ", "-")}.webp')], check=True)
