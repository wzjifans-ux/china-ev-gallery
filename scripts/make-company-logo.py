from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter


ROOT = Path(__file__).resolve().parent.parent
SOURCE = Path(r"C:\Users\FJ\AppData\Local\Temp\codex-clipboard-856310bc-8d97-4f54-b708-6049ce3976cf.png")
OUTPUT_DIR = ROOT / "assets" / "brand"


def largest_component(mask: np.ndarray) -> np.ndarray:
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

        if len(component) > len(largest):
            largest = component

    result = np.zeros_like(mask, dtype=bool)
    if largest:
        ys, xs = zip(*largest)
        result[np.asarray(ys), np.asarray(xs)] = True
    return result


def border_region(mask: np.ndarray) -> np.ndarray:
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


def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    source = Image.open(SOURCE).convert("RGB")
    pixels = np.asarray(source)

    red = (
        (pixels[:, :, 0] > 185)
        & (pixels[:, :, 1] < 105)
        & (pixels[:, :, 2] < 105)
    )
    red = largest_component(red)
    ys, xs = np.nonzero(red)
    if len(xs) == 0:
        raise RuntimeError("No red company mark found")

    pad = 20
    box = (
        max(0, int(xs.min()) - pad),
        max(0, int(ys.min()) - pad),
        min(source.width, int(xs.max()) + pad),
        min(source.height, int(ys.max()) + pad),
    )
    cropped = source.crop(box)
    red_crop = red[box[1]:box[3], box[0]:box[2]]
    outside = border_region(~red_crop)
    alpha = Image.fromarray(((red_crop | ~outside) * 255).astype(np.uint8), mode="L")
    alpha = alpha.filter(ImageFilter.GaussianBlur(0.55))

    transparent = cropped.convert("RGBA")
    transparent.putalpha(alpha)
    square = Image.new("RGBA", (max(transparent.width, transparent.height),) * 2, (0, 0, 0, 0))
    square.alpha_composite(transparent, ((square.width - transparent.width) // 2, (square.height - transparent.height) // 2))
    square.resize((512, 512), Image.Resampling.LANCZOS).save(
        OUTPUT_DIR / "company-mark.png",
        "PNG",
        optimize=True,
    )
    square.resize((192, 192), Image.Resampling.LANCZOS).save(
        OUTPUT_DIR / "company-mark-192.png",
        "PNG",
        optimize=True,
    )
    square.resize((64, 64), Image.Resampling.LANCZOS).save(
        OUTPUT_DIR / "favicon.png",
        "PNG",
        optimize=True,
    )

    print(f"Created company mark from {transparent.width}x{transparent.height} crop")


if __name__ == "__main__":
    main()
