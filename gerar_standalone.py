"""
Gera 'portfolio-standalone.html': o site inteiro em UM arquivo (CSS, JS e fotos embutidos).
Funciona mesmo sem a pasta assets/, e é bom para enviar por e-mail ou testar rápido.

Uso:
    pip install pillow
    python gerar_standalone.py
"""
import base64
import io
import re
from pathlib import Path
from PIL import Image

RAIZ = Path(__file__).parent
LARGURA, QUALIDADE = 1100, 74


def data_uri(caminho: Path) -> str:
    img = Image.open(caminho).convert("RGB")
    if img.width > LARGURA:
        img = img.resize((LARGURA, round(img.height * LARGURA / img.width)), Image.LANCZOS)
    buf = io.BytesIO()
    img.save(buf, "JPEG", quality=QUALIDADE, optimize=True, progressive=True)
    return "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode()


def main() -> None:
    html = (RAIZ / "index.html").read_text(encoding="utf-8")
    css = (RAIZ / "style.css").read_text(encoding="utf-8")
    js = (RAIZ / "script.js").read_text(encoding="utf-8")

    html = html.replace('<link rel="stylesheet" href="style.css">', f"<style>\n{css}\n</style>")
    html = html.replace('<script src="script.js"></script>', f"<script>\n{js}\n</script>")

    cache: dict[str, str] = {}

    def trocar(m: re.Match) -> str:
        nome = m.group(0)
        if not (RAIZ / nome).exists():  # ex.: caminhos citados só em comentários
            return nome
        if nome not in cache:
            cache[nome] = data_uri(RAIZ / nome)
        return cache[nome]

    html = re.sub(r"assets/img/[\w.-]+\.jpg", trocar, html)
    saida = RAIZ / "portfolio-standalone.html"
    saida.write_text(html, encoding="utf-8")
    print(f"✔ {saida.name}: {len(cache)} imagens embutidas, {saida.stat().st_size / 1e6:.1f} MB")


if __name__ == "__main__":
    main()
