# Vivir Costa del Sol
Web estática hecha con Astro. Los contenidos son archivos de texto en `src/content`.

    npm ci
    npm run dev      # ver en local
    npm run build    # genera dist/ y valida las fichas

## Alojamiento
Cloudflare Workers con archivos estáticos (`wrangler.jsonc`). Compilar: `npm run build`. Publicar: `npx wrangler deploy`. Activar la compilación de ramas para tener una vista previa por petición de cambios.
El sitio se debe recompilar una vez al día para que la portada sustituya los actos que terminaron. Entre medias, el navegador ya los esconde.

## Antes de lanzar
- [ ] Marca revisada y dominio comprado
- [ ] Titular, NIF, domicilio y correo en Aviso legal
- [ ] Privacidad completa y enlace de alta en `src/sitio.js`
- [ ] Responsable editorial en Quiénes somos
- [ ] `indexar: true` en `src/sitio.js`
