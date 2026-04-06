# Instrucciones para Claude AI - Proyecto Dental Monterrey

Este archivo contiene instrucciones específicas para Claude AI al trabajar en el proyecto Dental Monterrey. Claude debe seguir estas directrices para asegurar un desarrollo consistente y de alta calidad.

## Contexto del Proyecto

Dental Monterrey es un sitio web para una clínica dental ubicada en Monterrey, México. El proyecto está construido con Next.js 14+ (App Router), TypeScript, Tailwind CSS y otros herramientas modernas. Incluye páginas para servicios dentales, contacto, sobre nosotros y más.

### Estructura del Proyecto
- **src/app/**: Páginas y layout de Next.js (App Router).
- **src/components/**: Componentes reutilizables, incluyendo secciones como Navbar y Footer.
- **src/lib/**: Utilidades y helpers.
- **public/**: Archivos estáticos.

### Tecnologías
- Next.js (versión con posibles cambios de ruptura)
- TypeScript
- Tailwind CSS
- ESLint
- PostCSS

## Reglas Específicas para Agentes

@AGENTS.md

<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

### Directrices Adicionales
- Siempre verifica la documentación oficial de Next.js en `node_modules/next/dist/docs/` antes de escribir código.
- Mantén la consistencia con la estructura de archivos existente.
- Usa TypeScript para todo el código nuevo.
- Asegura que el diseño sea responsivo usando Tailwind CSS.
- Sigue las mejores prácticas de accesibilidad y SEO.
- Antes de hacer cambios, revisa el código existente para entender el patrón.

## Tareas Comunes
- Agregar nuevas páginas en `src/app/`.
- Crear componentes reutilizables en `src/components/`.
- Actualizar estilos con Tailwind CSS.
- Optimizar para rendimiento y SEO.

Si tienes dudas sobre la implementación, consulta la documentación de Next.js o pide aclaraciones.
