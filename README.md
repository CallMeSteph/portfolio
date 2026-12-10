# CallMeSteph — Web Developer

Portafolio profesional de **CallMeSteph**, desarrollador web independiente.

> *Design with purpose. Built to make an impact.*

Sitio multipágina con estética dark premium (negro carbón + violeta eléctrico), diseño editorial y orientación a captar clientes.

## Tecnologías

- [Next.js 16](https://nextjs.org) (App Router, Cache Components, Server Actions)
- React 19 y TypeScript en modo estricto
- Tailwind CSS 4
- [Lucide](https://lucide.dev) para la iconografía
- [Resend](https://resend.com) (SDK oficial) para el formulario de contacto
- `next/font` (Geist, Geist Mono e Instrument Serif) y `next/og` para la imagen social

No se usan otras dependencias de ejecución.

## Rutas

| Ruta | Contenido |
| --- | --- |
| `/` | Portada breve: hero (CTA a `/contact` y a `/projects`), proyectos destacados (uno horizontal a todo el ancho y dos debajo) con tecnologías y enlaces al caso y al sitio, presentación compacta de servicios (sección clara, enlaza a `/services`) y CTA final. La filosofía vive en `/about`; los servicios en detalle y el proceso, en `/services` |
| `/projects` | Galería editorial de NOVA COFFEE, ATELIER y FORME con capturas reales, índice y enlaces a cada caso |
| `/projects/[slug]` | Caso de estudio: cabecera con datos y enlaces, portada, concepto y objetivo, dirección visual (paleta y tipografía reales del proyecto), vista móvil, funcionalidades, navegación anterior/siguiente y CTA. Slugs: `nova-coffee`, `atelier-studio`, `forme-store` |
| `/services` | Los cinco servicios (qué es, para quién, qué resuelve, qué recibes, capacidades), con CTA que preselecciona el servicio en el formulario, y el proceso completo |
| `/about` | Presentación, filosofía, forma de trabajar y valores |
| `/contact` | Formulario (Resend o, si no está configurado, continuación en WhatsApp), WhatsApp directo, perfiles públicos y próximos pasos. Acepta `?servicio=<slug>` para preseleccionar el tipo de proyecto |
| 404 | Página propia. Los slugs desconocidos de `/projects/[slug]` devuelven un 404 real |

Además: `sitemap.xml` (todas las páginas y casos), `robots.txt`, imagen Open Graph/Twitter, metadatos propios por página (título, descripción, canónica, Open Graph y Twitter) y datos estructurados JSON-LD (`Person` + `WebSite`) generados desde `src/config/site.ts`.

Los proyectos son **conceptos de portafolio** (marcas ficticias) y así se indica en las tarjetas, en la galería y en cada caso de estudio.

## Sistema de diseño

- **Color**: carbón `#101014` como base, superficies elevadas (`carbon-850/800`), una superficie clara (`paper #F5F5F7` con tinta `#101014`) usada de forma selectiva para dar ritmo, violeta `#8B5CF6` como acento y azul `#3B82F6` solo como detalle. Tokens en `src/app/globals.css`.
- **Tipografía** (tres familias con funciones fijas): Geist para titulares, texto e interfaz; Instrument Serif en itálica para acentos editoriales dentro de titulares; Geist Mono para etiquetas y metadatos. Escala en las clases `t-display`, `t-h1`, `t-h2`, `t-h3`, `t-lead` y `t-body` (tamaños fluidos con `clamp`).
- **Presentación de proyectos**: cada proyecto se muestra sobre un *escenario* construido con su propia paleta (`stage` en `src/data/projects.ts`, componente `ProjectStage`): NOVA COFFEE sobre una superficie espresso con grano y filete editorial; ATELIER sobre lienzo con retícula de plano y cota; FORME sobre un showroom marfil con línea de horizonte y sombra de contacto. Los marcos (`Frames.tsx`) muestran las capturas completas, sin recortes ni deformaciones: navegador con cromo claro u oscuro según el escenario y teléfono a la proporción real de la captura, dimensionado con unidades de contenedor (`cqw`).
- **Contraste**: los textos secundarios (`haze #828290`) cumplen WCAG AA (≥ 4,5:1) sobre carbón y superficies elevadas.
- **Movimiento**: revelados suaves al hacer scroll (un único `IntersectionObserver`, que se reinicia en cada ruta) y transiciones de hover y foco. Todo se desactiva con `prefers-reduced-motion`.

## Estructura

```
src/
├── app/                   # Rutas, layout, metadatos, sitemap, robots, imagen OG, 404
│   ├── projects/[slug]/   # Casos de estudio (generateStaticParams)
│   └── services/ about/ contact/
├── assets/projects/       # Capturas reales de los proyectos (WebP)
├── components/
│   ├── layout/            # Navbar (estado activo por ruta), Footer, CTA fijo en móvil
│   ├── home/              # Secciones de la portada
│   ├── projects/          # Tarjetas, galería, escenarios por proyecto, marcos de navegador y móvil
│   ├── contact/           # Formulario y tarjeta de WhatsApp
│   └── ui/                # Botones, cabeceras de página, CTA, tipografía…
├── config/site.ts         # Marca, navegación, perfiles, WhatsApp y URL del sitio
├── data/                  # Proyectos, servicios, proceso y principios
└── lib/
    ├── contact/           # Validación, Server Action, envío con Resend, plantilla del correo y mensaje para WhatsApp
    ├── metadata.ts        # Metadatos por página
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
npm run lint       # ESLint
npm run typecheck  # genera los tipos de rutas y ejecuta tsc
```

## Configuración

| Variable | Ámbito | Uso |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Público | Dominio definitivo. Se usa en la URL canónica, Open Graph, robots y sitemap |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Público | `true` para permitir la indexación. Solo tiene efecto si también existe `NEXT_PUBLIC_SITE_URL` |
| `RESEND_API_KEY` | Solo servidor | Clave API de Resend |
| `CONTACT_TO_EMAIL` | Solo servidor | Correo privado que recibe los mensajes. Nunca se muestra en el sitio |
| `CONTACT_FROM_EMAIL` | Solo servidor | Remitente de un dominio verificado en Resend, p. ej. `CallMeSteph <contacto@tu-dominio.com>` |

Las variables se leen durante el build (la página `/contact` se prerenderiza): después de cambiarlas, vuelve a desplegar el sitio. La Server Action vuelve a comprobarlas en cada envío.

Nunca subas valores reales al repositorio: `.env.example` solo contiene nombres y valores de ejemplo, y los archivos `.env*` reales están ignorados por Git.

### Indexación

Por defecto el sitio **no se indexa**: `robots.txt` bloquea todo y las páginas llevan `noindex, nofollow`. Cuando el dominio definitivo esté configurado y el sitio listo para producción, define `NEXT_PUBLIC_SITE_URL` y `NEXT_PUBLIC_ALLOW_INDEXING=true`.

### Contacto

**WhatsApp.** El número público y el mensaje precargado están en `src/config/site.ts` (`whatsapp`). El enlace usa `https://wa.me/<número>?text=<mensaje codificado>` (`buildWhatsappUrl`) y se muestra en la navbar, el menú móvil, el CTA fijo en móvil, el CTA final de cada página, el pie de página, `/contact` y los mensajes de estado del formulario. Solo abre el chat: el envío lo decide siempre la persona.

**CTA fijo en móvil** (`MobileCtaBar`). Por debajo de 1024 px aparece una barra inferior con «Hablemos de tu proyecto» y WhatsApp tras el primer pantallazo. Se oculta en `/contact` y cuando el CTA final (`[data-cta-zone]`) o el pie de página están a la vista.

**Formulario (Resend).** Flujo: validación en el navegador → Server Action `submitContact` (`src/lib/contact/actions.ts`) → validación en servidor → envío con Resend (`src/lib/contact/provider.ts`).

- Campos: nombre completo, correo, tipo de proyecto, presupuesto aproximado (opcional) y descripción.
- Solo se muestra «Mensaje enviado» cuando Resend confirma el envío con un id. Ante cualquier error se muestra un aviso y **se conservan los datos**. El formulario solo se limpia tras un envío confirmado.
- Si falta alguna de las tres variables de Resend, el formulario **continúa en WhatsApp**: valida los datos y abre `wa.me` con un mensaje ya redactado (nombre, correo, tipo de proyecto, presupuesto y descripción; `src/lib/contact/whatsapp.ts`). Nunca muestra «enviado»: indica que el mensaje se envía desde el chat y conserva los datos. Si Resend está configurado pero falla un envío, el aviso de error ofrece enviar ese mismo mensaje por WhatsApp.
- El correo recibido (`src/lib/contact/email.ts`) incluye nombre, correo de respuesta, servicio, presupuesto, descripción y fecha/hora (hora de Lima), en HTML con la identidad de CallMeSteph y versión de texto plano. Todo dato del visitante se escapa.
- `Reply-To` es el correo del visitante: al responder, la respuesta le llega directamente.
- Antispam básico: campo trampa (honeypot), validación estricta en servidor, límites de longitud, rechazo de caracteres de control y máximo de 3 enlaces por mensaje.
- Privacidad: no se almacena nada; los logs solo registran códigos técnicos de error, nunca datos del visitante ni claves.

#### Puesta en marcha

1. **Resend**: crea una cuenta, añade y verifica tu dominio (registros DNS SPF/DKIM) y genera una API key con permiso de envío.
2. **Vercel** → Project → Settings → Environment Variables (entorno *Production*, y *Preview* si quieres probar ahí): define `RESEND_API_KEY`, `CONTACT_TO_EMAIL` (tu correo privado de recepción) y `CONTACT_FROM_EMAIL` (una dirección del dominio verificado).
3. Vuelve a desplegar y envía un mensaje de prueba desde el sitio publicado. Comprueba que llega y que «Responder» se dirige al correo del visitante.

En local, copia `.env.example` a `.env.local` y rellena los valores reales.

### Añadir proyectos y perfiles

- **Proyectos**: añade un objeto en `src/data/projects.ts` y sus capturas en `src/assets/projects/` (escritorio 1920 × 1200 y móvil 780 × 1688, en WebP). La galería, el caso de estudio (`/projects/<slug>`), la navegación entre proyectos, el pie de página y el sitemap se generan solos. En la galería, `layout: "split"` alterna imagen y texto y `layout: "wide"` muestra la imagen a todo el ancho. Las capturas se importan de forma estática, así que `next/image` genera variantes AVIF/WebP y un placeholder difuminado.
- **Perfiles**: edita `socials` en `src/config/site.ts`. Solo se muestran los que existen.

## Accesibilidad y rendimiento

- HTML semántico, enlace «Saltar al contenido», etiquetas y mensajes de error asociados a los campos, `aria-live` y `aria-busy` para el estado del formulario.
- Navegación completa por teclado con estados `focus-visible`.
- Respeta `prefers-reduced-motion`; sin JavaScript el contenido sigue siendo visible.
- Todas las rutas se prerenderizan como estáticas; la interactividad se limita a la navbar, el formulario y un único `IntersectionObserver`.
- Cabeceras de seguridad en `next.config.ts` (nosniff, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS y una CSP mínima sin nonces).
- `partialPrefetching` está desactivado a propósito para que los slugs desconocidos respondan con un 404 real (con Cache Components no existe `dynamicParams`).
- Capturas de proyectos optimizadas (WebP de origen, AVIF/WebP responsive con `sizes` y carga diferida); el resto de visuales se construye con CSS.

---

Crafted by CallMeSteph.
