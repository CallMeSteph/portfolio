# CallMeSteph — Web Developer

Portafolio profesional de **CallMeSteph**, desarrollador web independiente.

> *Design with purpose. Built to make an impact.*

Sitio de una sola página con estética dark premium (negro carbón + violeta eléctrico), diseño editorial y orientación a captar clientes.

## Tecnologías

- [Next.js 16](https://nextjs.org) (App Router, Cache Components, Server Actions)
- React 19 y TypeScript en modo estricto
- Tailwind CSS 4
- [Lucide](https://lucide.dev) para la iconografía
- `next/font` (Geist, Geist Mono e Instrument Serif) y `next/og` para la imagen social

No se usan otras dependencias de ejecución.

## Secciones

| Sección | Contenido |
| --- | --- |
| Navbar | Logotipo tipográfico, navegación por secciones con indicador activo, CTA «Hablemos», menú móvil accesible (Escape, foco atrapado, bloqueo de scroll) |
| Hero | Titular, descripción, CTAs «Ver proyectos» y «Hablemos», composición visual diseño + código e indicador de scroll |
| Proyectos | Caso de estudio de **NOVA COFFEE** (proyecto conceptual, publicado) con enlace al sitio real. La lista se genera desde `src/data/projects.ts` |
| Servicios | Landing pages, websites para negocios, tiendas online, rediseño web y webs personales |
| Filosofía | Diseño premium, experiencia de usuario y enfoque comercial |
| Proceso | Descubrimiento, diseño, desarrollo y lanzamiento |
| Sobre mí | Presentación de CallMeSteph y enlace a GitHub |
| Contacto | Formulario con validación en cliente y servidor |
| Footer | Marca, navegación secundaria, perfiles, derechos y «Crafted by CallMeSteph» |

## Estructura

```
src/
├── app/                 # layout, página, robots, sitemap, imagen OG, icono
├── components/
│   ├── layout/          # Navbar, Footer
│   ├── sections/        # Hero, Projects, Services, Philosophy, Process, About, Contact
│   └── ui/              # Logo, ButtonLink, SectionHeading, RevealObserver…
├── config/site.ts       # Marca, navegación, perfiles y URL del sitio
├── data/                # Proyectos, servicios, pilares y proceso
└── lib/
    ├── contact/         # Validación, Server Action y proveedor de envío
    ├── cn.ts
    └── reveal.ts
```

## Instalación

Requiere Node.js 20.9 o superior.

```bash
npm install
cp .env.example .env.local   # opcional
npm run dev                  # http://localhost:3000
```

Scripts disponibles:

```bash
npm run dev     # entorno de desarrollo
npm run build   # build de producción
npm run start   # servir el build
npm run lint    # ESLint
npx tsc --noEmit
```

## Configuración

| Variable | Uso |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Dominio definitivo. Se usa en la URL canónica, Open Graph, robots y sitemap |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `true` para permitir la indexación. Solo tiene efecto si también existe `NEXT_PUBLIC_SITE_URL` |
| `CONTACT_WEBHOOK_URL` | Endpoint que recibe los mensajes del formulario (POST JSON) |
| `CONTACT_WEBHOOK_TOKEN` | Token opcional enviado como `Authorization: Bearer` |

Las variables se leen durante el build: después de cambiarlas, vuelve a generar el sitio.

### Indexación

Por defecto el sitio **no se indexa**: `robots.txt` bloquea todo y las páginas llevan `noindex, nofollow`. Cuando el dominio definitivo esté configurado y el sitio listo para producción, define `NEXT_PUBLIC_SITE_URL` y `NEXT_PUBLIC_ALLOW_INDEXING=true`.

### Formulario de contacto

El formulario valida los datos en el navegador y en el servidor (`src/lib/contact`). Si `CONTACT_WEBHOOK_URL` no está configurada, el sitio lo identifica como **modo demostración** y no simula ningún envío. Para conectarlo:

1. Define `CONTACT_WEBHOOK_URL` con un servicio que acepte `POST` JSON (Formspree, Make, Zapier, una API propia…), o
2. Sustituye `deliverContactMessage` en `src/lib/contact/provider.ts` por el SDK de tu proveedor de correo.

El payload enviado es `{ name, email, projectType, message, source }`. Incluye un campo trampa contra bots.

### Añadir proyectos y perfiles

- **Proyectos**: añade un objeto en `src/data/projects.ts`. La sección se adapta sola y alterna la composición.
- **Perfiles y correo**: edita `socials` y `email` en `src/config/site.ts`. Solo se muestran los que existen.

## Accesibilidad y rendimiento

- HTML semántico, enlace «Saltar al contenido», etiquetas y mensajes de error asociados a los campos, `aria-live` para el estado del formulario.
- Navegación completa por teclado con estados `focus-visible`.
- Respeta `prefers-reduced-motion`; sin JavaScript el contenido sigue siendo visible.
- Página prerenderizada como estática; la interactividad se limita a la navbar, el formulario y un único `IntersectionObserver`.
- Visuales construidos con CSS (sin imágenes pesadas).

---

Crafted by CallMeSteph.
