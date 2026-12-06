from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parents[1]
IMAGE_DIR = ROOT / "assets" / "models"
OUTPUT = ROOT / "contact-sheet.jpg"

images = sorted(IMAGE_DIR.glob("*.webp"))
columns = 4
thumb_width = 360
thumb_height = 203
label_height = 34
padding = 12

rows = (len(images) + columns - 1) // columns
sheet = Image.new(
    "RGB",
    (
        columns * (thumb_width + padding) + padding,
        rows * (thumb_height + label_height + padding) + padding,
    ),
    "#070b13",
)
draw = ImageDraw.Draw(sheet)
font = ImageFont.load_default()

for index, image_path in enumerate(images):
    row, column = divmod(index, columns)
    x = padding + column * (thumb_width + padding)
    y = padding + row * (thumb_height + label_height + padding)
    with Image.open(image_path) as image:
        image = image.convert("RGB")
        image.thumbnail((thumb_width, thumb_height), Image.Resampling.LANCZOS)
        frame = Image.new("RGB", (thumb_width, thumb_height), "#101723")
        frame.paste(
            image,
            ((thumb_width - image.width) // 2, (thumb_height - image.height) // 2),
        )
    sheet.paste(frame, (x, y))
    draw.text((x + 4, y + thumb_height + 8), image_path.stem, fill="#ecf4ff", font=font)

sheet.save(OUTPUT, quality=90)
print(OUTPUT)
