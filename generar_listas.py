"""Regenera app/files.json y precache.json. Ejecutar cada vez que cambies el código de la carpeta app/ o actualices stlite/."""
import json, pathlib
raiz = pathlib.Path(__file__).parent
app = raiz / "app"
archivos = sorted(p.relative_to(app).as_posix() for p in app.rglob("*")
                  if p.is_file() and p.name != "files.json" and "__pycache__" not in p.parts)
(app / "files.json").write_text(json.dumps(archivos, indent=1), encoding="utf-8")
pre = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "app/files.json"]
pre += [f"app/{a}" for a in archivos]
pre += sorted(p.relative_to(raiz).as_posix() for p in (raiz / "stlite").rglob("*") if p.is_file())
(raiz / "precache.json").write_text(json.dumps(pre), encoding="utf-8")
print(len(archivos), "archivos de app;", len(pre), "en precache")
