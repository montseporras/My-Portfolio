# Montserrat Porras · Portafolio

[🇬🇧 English](README.md) · 🇦🇷 Español

Portafolio personal de **Montserrat Porras**, analista en sistemas y desarrolladora web radicada en Nueva Zelanda. Construyo productos web full-stack, me enfoco en automatizar procesos con IA y mi objetivo es especializarme en **ciberseguridad**.

![Vista previa del portafolio](docs/preview.webp)

## Qué incluye

- **Tres idiomas** (español, inglés y portugués), con cambio instantáneo; recuerda la elección.
- **Sin frameworks ni compilación:** HTML, CSS y JavaScript puro. Carga rápido y se puede alojar en cualquier lado (por ejemplo, GitHub Pages).
- Fondo animado de **lluvia de código** dibujado en un canvas y **efecto de tipeo** en el nombre. Ambos respetan `prefers-reduced-motion`.
- Diseño responsive, foco visible para teclado y HTML semántico.
- Imágenes livianas (WebP, menos de 80 KB cada una).

## Proyectos destacados

| Proyecto | Qué es | Tecnologías | Estado |
|---|---|---|---|
| **Castro Tornería** | Sistema de gestión para una tornería industrial: cotizaciones, órdenes de trabajo y control de costos reales vs. planificados. Arquitectura modular, tests automatizados y desarrollo asistido por agentes de IA. | NestJS, TypeScript, Prisma, PostgreSQL, React, Docker, GitHub Actions, Python | En desarrollo |
| **A un click** | Directorio de comercios y servicios locales de Córdoba: búsqueda tolerante a errores de tipeo, mapa geolocalizado, novedades, portal para dueños y panel administrativo. | Next.js, React, TypeScript, NestJS, Prisma, PostgreSQL + PostGIS, Docker | Dic 2026 |
| **Vitto Club** | Plataforma de fidelización para un restaurante: puntos, niveles, misiones mensuales y canje de recompensas, con paneles para clientes, cajeros y administradores. | NestJS, TypeScript, Prisma, PostgreSQL, React, Tailwind CSS, GitHub Actions, Vercel | Dic 2026 |
| **FS** | Sitio web con CMS a medida para una marca de coaching: la clienta gestiona servicios, recursos, preguntas frecuentes, medios y SEO sin tocar código. | Next.js, React, TypeScript, Tailwind CSS, Supabase | Jun 2026 |
| **El Pana** | Aplicación full-stack de pedidos para un negocio de comida: catálogo, carrito, envío calculado por barrio o distancia en un mapa, pedido por WhatsApp y panel de administración. | React, Vite, Node.js, Express | Dic 2025 |

> El código fuente de estos proyectos no forma parte de este repositorio, y las capturas pertenecen a sus respectivos dueños.

## Estructura

```
.
├── index.html            # Sitio de una sola página
├── css/
│   └── styles.css        # Todos los estilos
├── js/
│   ├── main.js           # Traducciones, cambio de idioma y efectos de scroll
│   ├── background.js     # Fondo de lluvia de código (canvas)
│   └── typing.js         # Efecto de tipeo del nombre
├── assets/
│   ├── documents/        # CV (PDF)
│   ├── images/
│   │   ├── profile/      # Foto de perfil
│   │   └── projects/     # Capturas de los proyectos (WebP)
│   └── logos/            # Favicon
└── docs/
    └── preview.webp      # Imagen usada en este README
```

## Cómo verlo en tu computadora

No hace falta instalar nada. Abre `index.html` en el navegador, o sirve la carpeta:

```bash
python -m http.server 8000
# luego entra a http://localhost:8000
```

## Agregar o editar un proyecto

1. Guarda una captura en `assets/images/projects/` (WebP, de unos 1400 px de ancho).
2. En `index.html`, duplica un `<article class="project-card">` dentro de `#portfolio` y cambia la imagen, el título y los iconos.
3. Para los tres idiomas, agrega las claves `projectNType` y `projectNDescription` en `js/main.js` y referencialas con `data-i18n`.

## Contacto

- LinkedIn: [montserrat-porras](https://www.linkedin.com/in/montserrat-porras-493411218/)
- GitHub: [@montseporras](https://github.com/montseporras)
- Email: montseporrasss@gmail.com

© 2026 Montserrat Porras. Todos los derechos reservados.
