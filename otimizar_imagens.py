"""
Otimiza as fotos originais para a web (redimensiona + comprime + renomeia).

Uso:
    pip install pillow
    python otimizar_imagens.py <pasta_com_originais>

Gera as imagens em assets/img/. Se quiser trocar uma foto, basta rodar de novo.
"""
import sys
from pathlib import Path
from PIL import Image, ImageOps

DESTINO = Path(__file__).parent / "assets" / "img"
LARGURA_MAX = 1400

# arquivo original  ->  nome final no site
# (use o formato (nome_final, (esq, topo, dir, base)) para cortar em frações 0-1)
MAPA = {
    "1000070135.jpg": "retrato.jpg",
    "1000092425.webp": "joinha.jpg",
    "1000070149.jpg": "palco.jpg",
    "1000088696.jpg": "quadra-01.jpg",
    "1000089939.jpg": "quadra-02.jpg",
    "1000089942.jpg": "quadra-03.jpg",
    "1000089943.jpg": "ataque.jpg",
    "1000093449.jpg": "camisa9.jpg",
    # --- fotos de eventos e esportes (2ª leva) ---
    "IMG_20261014_115723_-_Copia.jpg": "hpe-neon.jpg",
    "IMG-20260712-WA0020_-_Copia.jpg": "corrida.jpg",
    "IMG-20260810-WA0024_-_Copia.jpg": "areia.jpg",
    "IMG-20261108-WA0005_-_Copia.jpg": ("parque.jpg", (0, 0.085, 1, 0.915)),  # tira as barras pretas
    "IMG-20261110-WA0077_-_Copia.jpg": ("equipe-fatec.jpg", (0, 0.28, 1, 0.78)),
    "IMG-20261125-WA0020_-_Copia.jpg": "workshop-apresentando.jpg",
    "IMG-20261125-WA0055.jpg": ("workshop-equipe.jpg", (0, 0.2, 1, 0.68)),
    "AGISHPE_-_MODERNIZAÇÃO_DA_VIRTUALIZAÇÃO-7868_-_Copia.jpg": "agis-hpe-1.jpg",
    "AGISHPE_-_MODERNIZAÇÃO_DA_VIRTUALIZAÇÃO-7941_-_Copia.jpg": "agis-hpe-2.jpg",
}


def otimizar(origem: Path, destino: Path, corte=None) -> None:
    img = ImageOps.exif_transpose(Image.open(origem)).convert("RGB")
    if corte:
        l, t, r, b = corte
        img = img.crop((round(l * img.width), round(t * img.height), round(r * img.width), round(b * img.height)))
    if img.width > LARGURA_MAX:
        altura = round(img.height * LARGURA_MAX / img.width)
        img = img.resize((LARGURA_MAX, altura), Image.LANCZOS)
    img.save(destino, "JPEG", quality=82, optimize=True, progressive=True)
    print(f"✔ {origem.name:<22} → {destino.name:<14} {img.width}x{img.height}")


def main() -> None:
    if len(sys.argv) < 2:
        sys.exit("Informe a pasta com as fotos originais.")
    pasta = Path(sys.argv[1])
    DESTINO.mkdir(parents=True, exist_ok=True)
    for original, novo in MAPA.items():
        corte = None
        if isinstance(novo, tuple):
            novo, corte = novo
        arq = pasta / original
        if arq.exists():
            otimizar(arq, DESTINO / novo, corte)
        else:
            print(f"✘ não encontrado: {original}")


if __name__ == "__main__":
    main()
