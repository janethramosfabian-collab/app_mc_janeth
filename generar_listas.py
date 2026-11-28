"""Regenera app/bundle.json y precache.json. Ejecutar cada vez que cambies el código de app/ o actualices stlite/."""
import json, pathlib
raiz = pathlib.Path(__file__).parent
app = raiz / "app"
bundle = {p.relative_to(app).as_posix(): p.read_text(encoding="utf-8")
          for p in sorted(app.rglob("*")) if p.is_file() and p.suffix in {".py", ".css", ".toml", ".txt"} and "__pycache__" not in p.parts}
(app / "bundle.json").write_text(json.dumps(bundle, ensure_ascii=False), encoding="utf-8")
pre = ["./", "index.html", "diagnostico.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "app/bundle.json"]
pre += sorted(p.relative_to(raiz).as_posix() for p in (raiz / "stlite").rglob("*") if p.is_file())
(raiz / "precache.json").write_text(json.dumps(pre), encoding="utf-8")
print(len(bundle), "archivos en el bundle;", len(pre), "en precache")
