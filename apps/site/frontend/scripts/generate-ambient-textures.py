"""Gera duas luzes PNG transparentes, usando apenas a biblioteca padrão do Python.

As cores vêm dos tokens do site. Gaussianas sobrepostas criam a suavidade;
quantização com ruído determinístico evita faixas regulares no canal alfa.
Execute na raiz: python3 apps/site/frontend/scripts/generate-ambient-textures.py
"""

import math
from pathlib import Path
import random
import re
import struct
import zlib


SIZE = 512
SITE_ROOT = Path(__file__).resolve().parents[1]
TOKENS = SITE_ROOT / "src/styles/tokens.css"
DESTINATION = SITE_ROOT / "src/assets/ambient"
# Centro, largura, altura, rotação e peso de cada mancha gaussiana.
LIGHTS = {
    "blue": [
        (-0.08, -0.08, 0.20, 0.13, -0.6, 0.60),
        (0.14, 0.10, 0.23, 0.16, 0.3, 0.50),
        (-0.20, 0.18, 0.14, 0.22, 0.8, 0.28),
    ],
    "purple": [
        (0.03, -0.09, 0.18, 0.23, 0.5, 0.60),
        (-0.14, 0.13, 0.22, 0.15, -0.4, 0.50),
        (0.21, 0.14, 0.11, 0.17, 0.2, 0.25),
    ],
}


def png_chunk(kind, data):
    checksum = zlib.crc32(kind + data) & 0xFFFFFFFF
    return struct.pack(">I", len(data)) + kind + data + struct.pack(">I", checksum)


def encode_png(color, alpha):
    rows = bytearray()
    for row in range(SIZE):
        rows.append(1)  # Filtro Sub: diferenças entre pixels comprimem melhor o alfa.
        previous = 0
        for column in range(SIZE):
            value = alpha[row * SIZE + column]
            rows.append((value - previous) & 255)
            previous = value
    # Uma cor com 256 níveis de alfa evita repetir RGB sem perder transparência.
    header = struct.pack(">IIBBBBB", SIZE, SIZE, 8, 3, 0, 0, 0)
    return (
        b"\x89PNG\r\n\x1a\n"
        + png_chunk(b"IHDR", header)
        + png_chunk(b"PLTE", bytes(color) * 256)
        + png_chunk(b"tRNS", bytes(range(256)))
        + png_chunk(b"IDAT", zlib.compress(rows, level=9))
        + png_chunk(b"IEND", b"")
    )


def light_alpha(shapes, seed):
    field = []
    rotated = [(*shape[:4], math.cos(shape[4]), math.sin(shape[4]), shape[5]) for shape in shapes]
    for row in range(SIZE):
        y = row / (SIZE - 1) - 0.5
        for column in range(SIZE):
            x = column / (SIZE - 1) - 0.5
            value = 0.0
            for cx, cy, sx, sy, cosine, sine, weight in rotated:
                dx, dy = x - cx, y - cy
                u = (dx * cosine + dy * sine) / sx
                v = (-dx * sine + dy * cosine) / sy
                value += weight * math.exp(-0.5 * (u * u + v * v))
            # Uma borda totalmente transparente evita revelar o retângulo da imagem.
            edge = min(1.0, (0.5 - abs(x)) / 0.14, (0.5 - abs(y)) / 0.14)
            field.append(value * edge * edge * (3.0 - 2.0 * edge))
    peak = max(field)
    noise = random.Random(seed)
    return [min(255, int(value / peak * 255 + noise.random())) for value in field]


def main():
    tokens = TOKENS.read_text()
    DESTINATION.mkdir(parents=True, exist_ok=True)
    for index, (name, shapes) in enumerate(LIGHTS.items()):
        match = re.search(rf"--site-brand-{name}:\s*#([0-9a-fA-F]{{6}})\s*;", tokens)
        if match is None:
            raise ValueError(f"Cor não encontrada nos tokens: {name}")
        color = tuple(bytes.fromhex(match[1]))
        image = encode_png(color, light_alpha(shapes, seed=4851 + index))
        target = DESTINATION / f"{name}-light.png"
        target.write_bytes(image)
        print(f"{target.relative_to(SITE_ROOT)}: {SIZE} × {SIZE}, {len(image)} bytes")


if __name__ == "__main__":
    main()
