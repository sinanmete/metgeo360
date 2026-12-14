"""MetGeo360 katalog kontrolü. tours.json dosyasını hiçbir zaman değiştirmez."""
import json
import math
from pathlib import Path
import re
import sys
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent
SITE = ROOT / "site" if (ROOT / "site" / "index.html").is_file() else ROOT

def required(test, message):
    if not test:
        raise ValueError(message)

def check():
    source = SITE / "tours.json"
    data = json.loads(source.read_text(encoding="utf-8-sig"))
    required(isinstance(data, list) and data, "Tur listesi bos veya liste biciminde degil.")
    used_ids, links = set(), set()
    for i, row in enumerate(data, 1):
        line = f"{i}. tur - "
        required(isinstance(row, dict), line + "Kayit bicimi hatali.")
        required(isinstance(row.get("isim"), str) and row["isim"].strip(), line + "Ad eksik.")
        for key in ("url", "resim"):
            parsed = urlparse(row.get(key, ""))
            required(parsed.scheme == "https" and parsed.hostname and not parsed.username, line + key + " icin HTTPS adresi gerekli.")
        slug = row.get("id") or urlparse(row["url"]).path.strip("/").split("/")[0]
        required(re.fullmatch(r"[a-zA-Z0-9_-]+", slug) and slug not in used_ids, line + "Tur kimligi hatali veya tekrarlanmis.")
        required(row["url"] not in links, line + "Tur adresi tekrarlanmis.")
        used_ids.add(slug)
        links.add(row["url"])
        for key, limit in [("lat", 90), ("lng", 180)]:
            value = float(row[key])
            required(math.isfinite(value) and abs(value) <= limit, line + key + " aralik disi.")
        if row.get("kart"):
            card = row["kart"]
            required(re.fullmatch(r"assets/[a-zA-Z0-9_/-]+\.(?:webp|png|jpe?g|avif)", card) and (SITE / card).is_file(), line + "Yerel kart bulunamadi.")
        if row.get("panorama"):
            p = row["panorama"]
            required(re.fullmatch(r"assets/[a-zA-Z0-9_/-]+", p["klasor"]), line + "Panorama yolu hatali.")
            required(all(math.isfinite(p[x]) for x in ["yon", "egim", "aci"]), line + "Panorama acilari hatali.")
            for n in range(6):
                required((SITE / p["klasor"] / f"{n}.webp").is_file(), line + "Eksik panorama dosyasi.")
    text = "window.ornekTurlar = " + json.dumps(data, ensure_ascii=False, allow_nan=False, indent=2) + ";\n"
    dest = SITE / "assets" / "ornek.js"
    required((SITE / "assets" / "site.js").is_file(), "Yeni site dosyalari eksik. Once site klasoru icerigini kopyalayin.")
    if not dest.exists() or dest.read_text(encoding="utf8") != text:
        temp = dest.with_name("ornek.js.tmp")
        temp.write_text(text, encoding="utf8")
        temp.replace(dest)
    print(f"{len(data)} tur kontrol edildi. Yerel onizleme listesi guncel. tours.json korundu.")

if __name__ == "__main__":
    try:
        check()
    except (OSError, ValueError, TypeError, AttributeError, KeyError) as exc:
        print(f"Katalog kontrolu durduruldu: {exc}")
        sys.exit(1)
