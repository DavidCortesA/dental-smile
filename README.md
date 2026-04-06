# Dental Monterrey

Sitio web para la clínica dental Dental Monterrey, ubicado en Monterrey, México. Este proyecto es una aplicación web construida con Next.js, Tailwind CSS y TypeScript, diseñada para proporcionar información sobre servicios dentales, contacto y más.

## Características

- **Página de Inicio**: Información general sobre la clínica.
- **Servicios**: Detalles de los servicios dentales ofrecidos.
- **Sobre Nosotros**: Información sobre la clínica y su equipo.
- **Contacto**: Formulario de contacto y detalles de ubicación.
- **Diseño Responsivo**: Optimizado para dispositivos móviles y de escritorio.
- **Componentes Reutilizables**: Navbar, Footer y otros componentes UI.

## Tecnologías Utilizadas

- **Next.js**: Framework de React para aplicaciones web.
- **TypeScript**: Lenguaje de programación con tipado estático.
- **Tailwind CSS**: Framework de CSS para estilos.
- **ESLint**: Herramienta de linting para JavaScript/TypeScript.
- **PostCSS**: Herramienta para procesar CSS.

## Instalación

1. Clona el repositorio:
   ```bash
   git clone https://github.com/DavidCortesA/dental-smile.git
   cd dental-smile
   ```

2. Instala las dependencias:
   ```bash
   npm install
   # o
   yarn install
   # o
   pnpm install
   ```

3. Ejecuta el servidor de desarrollo:
   ```bash
   npm run dev
   # o
   yarn dev
   # o
   pnpm dev
   ```

4. Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver el sitio.

## Uso

- Modifica los archivos en `src/app/` para cambiar el contenido de las páginas.
- Los componentes se encuentran en `src/components/`.
- Utiliza `src/lib/utils.ts` para utilidades comunes.

## Estructura del Proyecto

```
dental-monterrey/
├── public/                 # Archivos estáticos
├── src/
│   ├── app/                # Páginas y layout de Next.js
│   │   ├── globals.css     # Estilos globales
│   │   ├── layout.tsx      # Layout principal
│   │   ├── page.tsx        # Página de inicio
│   │   ├── contacto/       # Página de contacto
│   │   ├── servicios/      # Página de servicios
│   │   └── sobre-nosotros/ # Página sobre nosotros
│   ├── components/         # Componentes reutilizables
│   │   ├── sections/       # Secciones como Navbar y Footer
│   │   └── ui/             # Componentes de UI
│   └── lib/                # Utilidades
├── package.json            # Dependencias y scripts
├── tailwind.config.ts      # Configuración de Tailwind
├── tsconfig.json           # Configuración de TypeScript
└── README.md               # Este archivo
```

## Contribución

Si deseas contribuir a este proyecto:

1. Haz un fork del repositorio.
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`).
3. Haz commit de tus cambios (`git commit -am 'Agrega nueva funcionalidad'`).
4. Haz push a la rama (`git push origin feature/nueva-funcionalidad`).
5. Abre un Pull Request.

## Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo [LICENSE](LICENSE) para más detalles.

## Despliegue

El despliegue se puede realizar fácilmente en Vercel o cualquier plataforma que soporte Next.js. Para Vercel:

1. Conecta tu repositorio de GitHub a Vercel.
2. Configura el build command como `npm run build`.
3. Despliega automáticamente con cada push a la rama principal.

Para más información, consulta la [documentación de Next.js sobre despliegue](https://nextjs.org/docs/app/building-your-application/deploying).
