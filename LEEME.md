# Montecarlo Minero — versión offline (PWA)

Esta carpeta contiene tu app (`app/`, sin modificar) ejecutándose con **stlite** (Streamlit dentro del navegador).
Una vez instalada, abre en Android **sin internet**.

## Publicar gratis en GitHub Pages
1. En GitHub crea un repositorio nuevo (ej. `montecarlo-offline`) y sube **todo el contenido de esta carpeta** a la raíz
   (o a una carpeta `docs/` dentro de MC_V2).
2. Settings → Pages → *Deploy from a branch* → rama `main`, carpeta `/ (root)` (o `/docs`) → Save.
3. Espera 1–2 min. La URL será `https://TU_USUARIO.github.io/NOMBRE_REPO/`.

## Instalar en el celular
1. Abre la URL en **Chrome** con internet y espera: la primera carga puede tardar varios minutos (descarga Python y librerías, ~100 MB; usa Wi‑Fi).
2. Abajo verás "Preparando modo sin internet… %". Cuando diga "✓ Listo para usar sin internet", ya está guardado.
3. Menú ⋮ de Chrome → **Instalar app** / *Añadir a pantalla de inicio*.
4. Prueba: activa modo avión y abre el ícono "Montecarlo".

## Si cambias el código
Copia los archivos nuevos a `app/`, ejecuta `python generar_listas.py`, cambia `VERSION` en `sw.js` (ej. `mc-v2-2`) y vuelve a subir.
