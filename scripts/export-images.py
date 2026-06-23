from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "source-assets" / "chatgpt"
ASSETS = ROOT / "public" / "assets"


def cover_crop(image: Image.Image, target_width: int, target_height: int, x_bias=0.5, y_bias=0.5) -> Image.Image:
    source_width, source_height = image.size
    target_ratio = target_width / target_height
    source_ratio = source_width / source_height

    if source_ratio > target_ratio:
        crop_height = source_height
        crop_width = int(crop_height * target_ratio)
        left = int((source_width - crop_width) * x_bias)
        top = 0
    else:
        crop_width = source_width
        crop_height = int(crop_width / target_ratio)
        left = 0
        top = int((source_height - crop_height) * y_bias)

    cropped = image.crop((left, top, left + crop_width, top + crop_height))
    return cropped.resize((target_width, target_height), Image.Resampling.LANCZOS)


def save_cover(source_name: str, output_name: str, size: tuple[int, int], *, x_bias=0.5, y_bias=0.5) -> None:
    with Image.open(SOURCE / source_name) as source:
        image = cover_crop(source.convert("RGB"), size[0], size[1], x_bias=x_bias, y_bias=y_bias)
        output = ASSETS / output_name
        if output.suffix.lower() == ".webp":
            image.save(output, quality=88, method=6)
        else:
            image.save(output, quality=88, optimize=True, progressive=True)


def main() -> None:
    save_cover("hero-mediterranean.png", "hero-greece.jpg", (1536, 1024), x_bias=0.52, y_bias=0.5)
    save_cover("advisor-main.png", "advisor-1.jpg", (1140, 750), x_bias=0.5, y_bias=0.5)
    save_cover("advisor-detail.png", "advisor-2.jpg", (1140, 675), x_bias=0.5, y_bias=0.5)
    save_cover("process-coast.png", "band-coast.jpg", (1024, 1536), x_bias=0.48, y_bias=0.5)
    save_cover("cta-safari.png", "cta-bg.jpg", (1024, 1536), x_bias=0.5, y_bias=0.5)
    save_cover("inspire-family.png", "inspire-1.webp", (900, 1290), x_bias=0.5, y_bias=0.48)
    save_cover("inspire-alps.png", "inspire-2.jpg", (900, 1290), x_bias=0.5, y_bias=0.48)
    save_cover("inspire-milestone.png", "inspire-3.jpg", (900, 1290), x_bias=0.5, y_bias=0.54)
    save_cover("inspire-bucket.png", "inspire-4.jpg", (900, 1290), x_bias=0.5, y_bias=0.48)
    save_cover("process-portrait.png", "process-portrait.jpg", (1200, 1400), x_bias=0.5, y_bias=0.5)


if __name__ == "__main__":
    main()
