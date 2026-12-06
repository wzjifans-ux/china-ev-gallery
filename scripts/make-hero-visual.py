from pathlib import Path
from collections import deque

import numpy as np
from PIL import Image, ImageFilter, ImageOps


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "assets" / "models" / "tesla-model-3.webp"
OUTPUT_DIR = ROOT / "assets" / "hero"


def largest_connected_component(mask: np.ndarray) -> np.ndarray:
    height, width = mask.shape
    visited = np.zeros_like(mask, dtype=bool)
    largest = []

    for start_y, start_x in zip(*np.nonzero(mask)):
        if visited[start_y, start_x]:
            continue

        component = []
        queue = deque([(int(start_y), int(start_x))])
        visited[start_y, start_x] = True

        while queue:
            y, x = queue.popleft()
            component.append((y, x))
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1):
                    if dy == 0 and dx == 0:
                        continue
                    next_y, next_x = y + dy, x + dx
                    if (
                        0 <= next_y < height
                        and 0 <= next_x < width
                        and mask[next_y, next_x]
                        and not visited[next_y, next_x]
                    ):
                        visited[next_y, next_x] = True
                        queue.append((next_y, next_x))

        if len(component) > len(largest):
            largest = component

    result = np.zeros_like(mask, dtype=bool)
    if largest:
        ys, xs = zip(*largest)
        result[np.asarray(ys), np.asarray(xs)] = True
    return result


def border_connected_region(mask: np.ndarray) -> np.ndarray:
    height, width = mask.shape
    visited = np.zeros_like(mask, dtype=bool)
    queue = deque()

    for x in range(width):
        for y in (0, height - 1):
            if mask[y, x] and not visited[y, x]:
                visited[y, x] = True
                queue.append((y, x))
    for y in range(height):
        for x in (0, width - 1):
            if mask[y, x] and not visited[y, x]:
                visited[y, x] = True
                queue.append((y, x))

    while queue:
        y, x = queue.popleft()
        for dy, dx in ((-1, 0), (1, 0), (0, -1), (0, 1)):
            next_y, next_x = y + dy, x + dx
            if (
                0 <= next_y < height
                and 0 <= next_x < width
                and mask[next_y, next_x]
                and not visited[next_y, next_x]
            ):
                visited[next_y, next_x] = True
                queue.append((next_y, next_x))
    return visited


def remove_white_studio_background(image: Image.Image) -> Image.Image:
    rgb = image.convert("RGB")
    vehicle = np.asarray(rgb.convert("L")) < 180
    vehicle = largest_connected_component(vehicle)
    outside = border_connected_region(~vehicle)
    alpha = Image.fromarray(((vehicle | ~outside) * 255).astype(np.uint8), mode="L")
    alpha = alpha.filter(ImageFilter.GaussianBlur(0.7))

    result = rgb.convert("RGBA")
    result.putalpha(alpha)
    return result


def crop_to_visible_vehicle(image: Image.Image) -> Image.Image:
    alpha = image.getchannel("A")
    bounds = alpha.getbbox()
    if not bounds:
        raise RuntimeError("No visible vehicle remained in the source image")

    padding = 24
    left, top, right, bottom = bounds
    return image.crop(
        (
            max(0, left - padding),
            max(0, top - padding),
            min(image.width, right + padding),
            min(image.height, bottom + padding),
        )
    )


def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    opened = Image.open(SOURCE)
    source = opened.convert("RGBA") if "A" in opened.getbands() else remove_white_studio_background(opened)
    transparent = crop_to_visible_vehicle(source)

    desktop = ImageOps.contain(transparent, (1400, 820), Image.Resampling.LANCZOS)
    desktop.save(OUTPUT_DIR / "hero-car.png", "PNG", optimize=True, compress_level=9)

    mobile = ImageOps.contain(transparent, (900, 620), Image.Resampling.LANCZOS)
    mobile.save(OUTPUT_DIR / "hero-car-mobile.png", "PNG", optimize=True, compress_level=9)

    print(f"Created {desktop.width}x{desktop.height} desktop hero car")
    print(f"Created {mobile.width}x{mobile.height} mobile hero car")


if __name__ == "__main__":
    main()
