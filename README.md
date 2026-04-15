# Gath Session

Landing page para construir comunidades, diseñada con un enfoque mobile-first y adaptable a todos los dispositivos.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![Sass](https://img.shields.io/badge/Sass-CC6699?style=for-the-badge&logo=sass&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

## Características

- Header fijo con navegación responsive
- Menú hamburguesa para dispositivos móviles y tablets
- Diseño mobile-first
- Arquitectura Sass con patrón 7-1
- Transiciones y animaciones fluidas

## Tecnologías

- **HTML5** - Estructura semántica
- **Sass** - Preprocesador CSS con arquitectura 7-1
- **Vite** - Bundler y servidor de desarrollo
- **Remix Icon** - Biblioteca de iconos
- **Google Fonts** - Tipografía (Merriweather, Poppins)

## Estructura del Proyecto

```
gath_session/
├── assets/              # Recursos estáticos (imágenes, SVGs)
├── public/              # Archivos públicos (favicon, icons)
├── sass/                # Estilos Sass
│   ├── abstracts/        # Variables, mixins, funciones
│   ├── base/            # Reset, tipografía, fuentes
│   ├── components/      # Componentes reutilizables
│   ├── layout/          # Header, footer, hero, etc.
│   ├── pages/           # Estilos específicos de páginas
│   ├── themes/          # Temas de la aplicación
│   └── vendors/         # Librerías externas (Normalize)
├── src/                 # Código JavaScript
├── index.html           # Punto de entrada HTML
├── package.json         # Dependencias y scripts
└── vite.config.js       # Configuración de Vite
```

## Scripts Disponibles

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Compila los archivos para producción |
| `npm run preview` | Vista previa de la build de producción |
| `npm run deploy` | Despliega a GitHub Pages |

## Instalación

```bash
# Clonar el repositorio
git clone <repository-url>

# Instalar dependencias
npm install

# Iniciar desarrollo
npm run dev
```

## Créditos

- [Remix Icon](https://remixicon.com/) - Iconos
- [Google Fonts](https://fonts.google.com/) - Tipografía
