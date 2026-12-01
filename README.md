# CallMeSteph — Web Developer

Portafolio profesional de **CallMeSteph**, desarrollador web independiente.

> *Design with purpose. Built to make an impact.*

Sitio de una sola página con estética dark premium (negro carbón + violeta eléctrico), diseño editorial y orientación a captar clientes.

## Tecnologías

- [Next.js 16](https://nextjs.org) (App Router, Cache Components, Server Actions)
- React 19 y TypeScript en modo estricto
- Tailwind CSS 4
- [Lucide](https://lucide.dev) para la iconografía
- [Resend](https://resend.com) (SDK oficial) para el formulario de contacto
- `next/font` (Geist, Geist Mono e Instrument Serif) y `next/og` para la imagen social

No se usan otras dependencias de ejecución.

## Secciones

| Sección | Contenido |
| --- | --- |
| Navbar | Logotipo tipográfico, navegación por secciones con indicador activo, acceso a WhatsApp, CTA «Hablemos», menú móvil accesible (Escape, foco atrapado, bloqueo de scroll) |
| Hero | Titular, descripción, CTAs «Ver proyectos» y «Hablemos», composición visual diseño + código e indicador de scroll |
| Proyectos | Tres casos publicados — **NOVA COFFEE** (gastronomía), **ATELIER** (arquitectura e interiorismo) y **FORME** (e-commerce) — con capturas reales en escritorio y móvil, categoría, funcionalidades, tecnologías y enlaces al sitio y al código. Identificados como proyectos conceptuales. Datos en `src/data/projects.ts` |
| Servicios | Landing pages, websites para negocios, tiendas online, rediseño web y webs personales |
| Filosofía | Diseño premium, experiencia de usuario y enfoque comercial |
| Proceso | Descubrimiento, diseño, desarrollo y lanzamiento |
| Sobre mí | Presentación de CallMeSteph y enlace a GitHub |
| Contacto | Formulario real con Resend (validación en cliente y servidor) y acceso directo a WhatsApp |
| Footer | Marca, navegación secundaria, perfiles, derechos y «Crafted by CallMeSteph» |

## Estructura

```
src/
├── app/                 # layout, página, robots, sitemap, imagen OG, icono
├── components/
│   ├── layout/          # Navbar, Footer
│   ├── sections/        # Hero, Projects, Services, Philosophy, Process, About, Contact
│   └── ui/              # Logo, ButtonLink, WhatsappLink, SectionHeading, RevealObserver…
├── config/site.ts       # Marca, navegación, perfiles, WhatsApp y URL del sitio
├── data/                # Proyectos, servicios, pilares y proceso
└── lib/
    ├── contact/         # Validación, Server Action, envío con Resend y plantilla del correo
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

| Variable | Ámbito | Uso |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Público | Dominio definitivo. Se usa en la URL canónica, Open Graph, robots y sitemap |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Público | `true` para permitir la indexación. Solo tiene efecto si también existe `NEXT_PUBLIC_SITE_URL` |
| `RESEND_API_KEY` | Solo servidor | Clave API de Resend |
| `CONTACT_TO_EMAIL` | Solo servidor | Correo privado que recibe los mensajes. Nunca se muestra en el sitio |
| `CONTACT_FROM_EMAIL` | Solo servidor | Remitente de un dominio verificado en Resend, p. ej. `CallMeSteph <contacto@tu-dominio.com>` |

Las variables se leen durante el build (la sección de contacto se prerenderiza): después de cambiarlas, vuelve a desplegar el sitio. La Server Action vuelve a comprobarlas en cada envío.

Nunca subas valores reales al repositorio: `.env.example` solo contiene nombres y valores de ejemplo, y los archivos `.env*` reales están ignorados por Git.

### Indexación

Por defecto el sitio **no se indexa**: `robots.txt` bloquea todo y las páginas llevan `noindex, nofollow`. Cuando el dominio definitivo esté configurado y el sitio listo para producción, define `NEXT_PUBLIC_SITE_URL` y `NEXT_PUBLIC_ALLOW_INDEXING=true`.

### Contacto

**WhatsApp.** El número público y el mensaje precargado están en `src/config/site.ts` (`whatsapp`). El enlace usa `https://wa.me/<número>?text=<mensaje codificado>` y se muestra en la navbar, el menú móvil, la sección de contacto y los mensajes de estado del formulario. Solo abre el chat: el envío lo decide siempre la persona.

**Formulario (Resend).** Flujo: validación en el navegador → Server Action `submitContact` (`src/lib/contact/actions.ts`) → validación en servidor → envío con Resend (`src/lib/contact/provider.ts`).

- Campos: nombre completo, correo, tipo de proyecto, presupuesto aproximado (opcional) y descripción.
- Solo se muestra «Mensaje enviado» cuando Resend confirma el envío con un id. Ante cualquier error se muestra un aviso y **se conservan los datos**. El formulario solo se limpia tras un envío confirmado.
- Si falta alguna de las tres variables de Resend, el sitio informa de que el envío por correo aún no está habilitado, no simula éxito y ofrece WhatsApp.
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

- **Proyectos**: añade un objeto en `src/data/projects.ts` y sus capturas en `src/assets/projects/` (escritorio 1920 × 1200 y móvil 780 × 1688, en WebP). La sección se adapta sola: `layout: "split"` alterna imagen y texto; `layout: "wide"` muestra la imagen a todo el ancho. Las capturas se importan de forma estática, así que `next/image` genera variantes AVIF/WebP y un placeholder difuminado.
- **Perfiles**: edita `socials` en `src/config/site.ts`. Solo se muestran los que existen.

## Accesibilidad y rendimiento

- HTML semántico, enlace «Saltar al contenido», etiquetas y mensajes de error asociados a los campos, `aria-live` y `aria-busy` para el estado del formulario.
- Navegación completa por teclado con estados `focus-visible`.
- Respeta `prefers-reduced-motion`; sin JavaScript el contenido sigue siendo visible.
- Página prerenderizada como estática; la interactividad se limita a la navbar, el formulario y un único `IntersectionObserver`.
- Capturas de proyectos optimizadas (WebP de origen, AVIF/WebP responsive con `sizes` y carga diferida); el resto de visuales se construye con CSS.

---

Crafted by CallMeSteph.
