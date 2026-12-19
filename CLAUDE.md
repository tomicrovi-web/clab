# CLAB — sitio web

Sitio de **CLAB**, agencia boutique de marketing para emprendimientos y pymes (Argentina), formada por tres socios.
Lema: *"Pensamos tu marca. Impulsamos tu negocio."* — firma del footer: *Estrategia × Creatividad*.

Esta carpeta **es** el sitio: lo que está acá se publica tal cual con **GitHub Pages** (rama `main`, carpeta raíz).
Origen: se armó en el artefacto de Claude "CLAB vista previa" y se bajó a esta carpeta el 15/12/2026. A partir de ahora, la fuente de verdad es esta carpeta (no el artefacto).

## Stack
- Sitio estático puro: HTML + CSS + JS vanilla. **Sin build, sin frameworks, sin dependencias, sin CDN.**
- Las tipografías están embebidas dentro de `assets/styles.css` (por eso pesa ~270 KB). No hace falta Google Fonts.
- Todas las rutas son **relativas** (`assets/...`, `../assets/...`, `servicios/index.html`). Mantenerlo así: hoy el sitio va en la raíz de `clabagency.com.ar`, pero se mantienen relativas para que también funcione en local y en `tomicrovi-web.github.io/clab/`. Nunca usar rutas que empiecen con `/`.
- `.nojekyll` en la raíz evita que GitHub procese el sitio con Jekyll. No borrarlo.
- Archivos en UTF-8 sin BOM.

## Estructura
```
index.html              Inicio
servicios/index.html    Servicios
nosotros/index.html     Nosotros
contacto/index.html     Contacto (único formulario del sitio)
diagnostico/index.html  Diagnóstico gratuito (sin formulario; sus CTA van a ../contacto/index.html?motivo=diagnostico)
assets/styles.css       Estilos de todo el sitio + fuentes embebidas
assets/site.js          Todo el JS (ver abajo)
assets/favicon.svg
assets/img/*.jpg        Fotos
assets/img/comp/*.webp  Composiciones de arte (collages con bloques violeta/verde y rayas)
.claude/serve.ps1       Servidor local para probar (PowerShell, sin Python ni Node)
.claude/launch.json     Config para abrir el preview desde Claude Code
```
El **header y el footer están repetidos en cada página**: cualquier cambio de menú, links o datos de contacto hay que hacerlo en las 5.

## Contenido por página
- **Inicio**: hero "Pensamos tu marca / Impulsamos tu negocio." con animación del logo → bloque Diagnóstico gratuito → "Todo se piensa junto." (los 5 servicios) → "Tres socios, un equipo presente en cada desafío." → "Hablemos."
- **Servicios**: "Lo que hacemos, pensado para tu negocio." Lista + panel por servicio, cada uno con "Qué incluye": Social Media, Paid Media (con "Plataformas en las que trabajamos"), Diseño Web, Posicionamiento en buscadores, Análisis y reportes. Cierra con "¿No sabés por dónde empezar?".
- **Nosotros**: "Detrás de cada proyecto, estamos nosotros." → "Cómo trabajamos." → proceso en 4 pasos: Escuchamos, Planificamos, Ejecutamos, Medimos → CTA "Contanos en qué está tu negocio."
- **Diagnóstico**: "Mirá tu negocio con otros ojos." Reunión inicial gratuita → "Qué conversamos." → "Con qué te vas." → "Cómo solicitarla." en 4 pasos: Completá el formulario, Coordinamos la reunión, Nos reunimos, Trabajamos en tu propuesta.
- **Contacto**: "Hablemos." Formulario con campos `nombre`, `email`, `marca`, `motivo`, `descripcion` + anti-spam `_gotcha`. El `motivo` se precompleta desde la URL (`?motivo=diagnostico`).

## JavaScript (`assets/site.js`)
- Menú de celular (botón "Menú"/"Cerrar").
- Inicio: las letras del logo pasan de versión apilada a horizontal al hacer scroll (la C gira alrededor de la L); las imágenes del hero pierden foco al deslizar.
- Servicios: lista de pestañas + panel.
- Contacto: envío del formulario por `fetch` POST a la URL de `data-endpoint`, con `Accept: application/json` (compatible con Formspree). Si `data-endpoint` está vacío, muestra un aviso y no envía nada.
- Respeta `prefers-reduced-motion`.

## Identidad visual
Variables en `:root` de `assets/styles.css` — usar siempre las variables, no colores sueltos:
| Variable | Color | Uso |
|---|---|---|
| `--violet` | `#732871` | Color principal de marca, acentos, punto del logo |
| `--sage` | `#A4B792` | Verde salvia, color secundario |
| `--mauve` / `--mauve-light` | `#BAA4B9` / `#EADFE9` | Variaciones del violeta |
| `--sage-light` | `#CDD6C3` | Variación del verde |
| `--gray` / `--mist` / `--paper` | `#D9D9D9` / `#EEECEE` / `#F9F9F9` | Fondos |
| `--muted` / `--line` | `#55505A` / `#CFCBD0` | Texto secundario y bordes |
| `--black` | `#000000` | Texto |

- Tipografías: **Bricolage Grotesque** para títulos (`var(--display)`), **Raleway** para texto.
- Los títulos terminan con un punto en violeta ("Hablemos.", "Cómo trabajamos.").
- Estética: editorial, mucho aire, fotos sobrias (texturas, arquitectura, luz y sombra, blanco y negro) y collages con bloques translúcidos violeta/verde y rayas.
- Breakpoints usados: 600, 640, 760, 1000/1001 y 1100 px.
- Espaciados: `--gutter` y `--section` (con `clamp`).

## Tono de voz
- Español rioplatense con voseo: "agendá", "escribinos", "contanos", "mirá".
- Cercano, claro y directo; frases cortas. Enfoque en pymes y emprendimientos, en resultados concretos.
- Para cualquier pieza visual o de contenido de CLAB fuera de la web, está el skill `clab-diseno`.

## Convenciones al editar
- Página nueva: copiar la estructura de una existente, ajustar rutas relativas (`../`), `<title>`, `meta description` y `og:*`, y sumarla al menú y al footer de **todas** las páginas.
- Imágenes nuevas: preferir `.webp`, livianas (idealmente < 200 KB), con `alt` descriptivo en español.
- No agregar librerías ni pasos de compilación sin que Tomás lo pida.
- Después de cambiar algo, probar en local antes de publicar.

## Probar en local
```
powershell -ExecutionPolicy Bypass -File .claude/serve.ps1
```
y abrir http://localhost:8000/. Revisar las 5 páginas, el menú en celular, la animación del logo y los links.
(También sirve `python -m http.server 8000` o `npx serve .` si se instalan.)

## Publicar
- Repo: https://github.com/tomicrovi-web/clab (público, cuenta `tomicrovi-web`)
- GitHub Pages desde `main` / raíz → **https://clabagency.com.ar/** (dominio propio, archivo `CNAME` en la raíz: no borrarlo). La vieja `https://tomicrovi-web.github.io/clab/` redirige sola.
- Dominio: `clabagency.com.ar`, registrado en NIC Argentina a nombre de Tomás (vence 17/12/2027, renovar en nic.ar con Clave Fiscal). NIC solo delega: el DNS está en **Cloudflare** (plan Free, nameservers `damien.ns.cloudflare.com` y `sreeni.ns.cloudflare.com`) con 4 registros A `@` → 185.199.108.153 / .109.153 / .110.153 / .111.153 y CNAME `www` → `tomicrovi-web.github.io`, todos en "DNS only" (nube gris).
- `gh` y `git` están instalados en `C:\Program Files\GitHub CLI\gh.exe` y `C:\Program Files\Git\cmd\git.exe` (si una terminal vieja no los encuentra, abrir una nueva).
```
git add .
git commit -m "Describir el cambio"
git push
```
Pages se actualiza solo en 1–2 minutos.

## Estado y pendientes
- [x] Archivos bajados del artefacto (46) y verificados.
- [x] `index.html` limpio (sin el envoltorio del visor de Claude) y con título final.
- [x] `.nojekyll`, `.gitignore`, `README.md`.
- [x] Repo en GitHub y Pages activo (publicado el 15/12/2026).
- [x] **Formulario de contacto**: conectado a Formspree (`https://formspree.io/f/mrpkarlv`, form "Contacto web CLAB", cuenta de Formspree de Tomás, plan Free: 50 envíos/mes). Las consultas llegan a info@clabagency.com.ar (grupo de Zoho, les llega a los tres socios) con asunto "Nueva consulta desde la web de CLAB" (campo oculto `_subject`). Para cambiar destinatario o ver envíos: formspree.io → Forms → Contacto web CLAB.
- [x] **og:image**: `assets/og.jpg` (1200×630: logo, lema, bajada y collage `comp/2.webp` sobre `fondo-clab.jpg`) + `og:image`, `og:image:width/height/alt` y `twitter:card` en las 5 páginas. La URL es absoluta (`https://clabagency.com.ar/assets/og.jpg`): si cambia el dominio, actualizarla en las 5 páginas.
- [x] `robots.txt` y `sitemap.xml` con `https://clabagency.com.ar/` (si se agrega una página, sumarla al sitemap).
- [ ] (Opcional) Comprimir las `.jpg` más pesadas: arena (~290 KB), edificio-vidrio (~270 KB), equipo (~220 KB).
- [x] Dominio propio `clabagency.com.ar` activo desde el 18/12/2026 (DNS en Cloudflare, delegado en NIC, configurado en Pages).

## Mail con dominio propio (Zoho Mail)
- Zoho Mail plan Free (hasta 5 usuarios, 5 GB c/u, solo web y app de Zoho; sin IMAP/POP). Configurado el 18/12/2026. Admin: https://mailadmin.zoho.com — webmail: https://mail.zoho.com
- Casillas: `tcrovi@` (Tomás, superadministrador), `jgisbert@` (Juan Pedro Gisbert; alias `juanpedro.gisbert@`), `calvarez@` (Catalina Álvarez). Grupo `info@clabagency.com.ar` → los tres (acepta mails de cualquiera).
- DNS en Cloudflare: MX `mx.zoho.com` (10), `mx2.zoho.com` (20), `mx3.zoho.com` (50); TXT SPF `v=spf1 include:zohomail.com ~all`; TXT `zoho-verification=…`; DKIM TXT `zmail._domainkey`; DMARC TXT `_dmarc` = `v=DMARC1; p=none;`. Todo verificado en Zoho.
- La web todavía muestra clab.agency1@gmail.com como mail de contacto (ver abajo): pasarlo a info@ si Tomás lo pide.

## Datos de contacto en el sitio
- Instagram: @clab.agency
- Email: clab.agency1@gmail.com
- WhatsApp: 11 6450-0484 (`https://wa.me/5491164500484`)
