# Sitio web académico de Javier Emmanuel Anguiano Pita

Sitio en español (`/es/`) e inglés (`/`), hecho con Jekyll para GitHub Pages. No hay que instalar nada: al guardar un cambio en GitHub, el sitio se actualiza solo.

## Cambiar el contenido

Todo está en `_data/`. Cada archivo explica al principio cómo se llena.

| Quiero cambiar | Archivo |
| --- | --- |
| Perfil, foto, correo, enlaces | `profile.yml` |
| Publicaciones | `publications.yml` |
| Líneas de investigación | `research.yml` |
| Presentaciones | `talks.yml` |
| Cursos y materiales | `materials.yml` |
| Funciones de R (sección R!) | `r.yml` |
| Resto del CV | `cv.yml` |

Los PDF del CV están en `files/`: súbelos con el mismo nombre para reemplazarlos.

## Publicar

1. En *Settings > General > Danger Zone*, cambia el repositorio a público. Con el plan gratuito, GitHub Pages solo funciona con repositorios públicos.
2. En *Settings > Pages*, elige *Deploy from a branch*, la rama `main` y la carpeta `/ (root)`.
3. El sitio aparece en unos minutos en https://emmanuel-anguianopita.github.io

Los archivos de los cursos están en `docs/`.

## Dominio propio

1. En *Settings > Pages > Custom domain*, escribe el dominio y guarda.
2. En tu proveedor, crea cuatro registros A para el dominio: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; y un CNAME de `www` a `emmanuel-anguianopita.github.io`.
3. Cuando GitHub lo permita (hasta 24 horas), activa *Enforce HTTPS*.

Guía oficial: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site
