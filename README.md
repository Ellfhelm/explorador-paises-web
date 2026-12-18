# MundoExplorer

Web para buscar países y ver sus datos principales (capital, región, población y bandera) usando la API de REST Countries v5.

- **Repositorio GitHub:** https://github.com/Ellfhelm/explorador-paises-web
- **Despliegue en Vercel:** https://explorador-paises-web.vercel.app

# Tabla Técnica de Planificación

| Requisito | Respuesta |
| :--- | :--- |
| **Temática** | Buscador y catálogo de países del mundo. |
| **Objetivo** | Ver datos de países (capital, región, población y bandera), filtrar por nombre o región, consultar una tabla resumen y enviar sugerencias en un formulario. |
| **Target** | Estudiantes, viajeros y cualquier persona interesada en geografía. |
| **Alcance** | Global (países de todo el mundo). |
| **Nombre del sitio** | MundoExplorer |
| **Logo del sitio** | `assets/logo.svg` (también usado como icono de la pestaña). |
| **Paleta de colores** | Azul principal (`#2563eb`), azul oscuro (`#1d4ed8`), naranja (`#f59e0b`), fondo claro (`#f3f4f6`), fondo oscuro (`#111827`) y texto (`#1f2937`). |
| **Nombre y URL API externa** | REST Countries API v5 (conectada a través de `/api/countries` en Vercel para no exponer la clave API). |
| **Tipografía principal** | Sans-serif del sistema (`system-ui`, `Segoe UI`, `Roboto`). Títulos: H1 `1.75rem`–`2rem`, H2 `1.5rem`, H3 `1.125rem`. |
| **Tipografía secundaria** | Sans-serif del sistema (`system-ui`, `Segoe UI`, `Roboto`). Texto normal: `16px` (`1rem`), ajustable con los botones `A-` / `A+`. |
| **Repositorio GitHub** | https://github.com/Ellfhelm/explorador-paises-web |
| **Despliegue Vercel** | https://explorador-paises-web.vercel.app |

# Qué incluye
- Diseño adaptado a móvil y ordenador (Mobile-First) con CSS Grid, Flexbox y variables en `:root`.
- Datos cargados al momento con `fetch`, `async/await` y control de errores con `try/catch`.
- Archivo `/api/countries.js` en Vercel para proteger la clave de la API (`RESTCOUNTRIES_API_KEY`).
- Buscador por nombre y filtro por región sin recargar la página.
- Botón para ocultar/mostrar filtros, modo oscuro y botones para cambiar el tamaño de letra (`A-` / `A+`).
- Formulario de sugerencias con validación en HTML5 y mensajes en JavaScript.

# Archivos del proyecto
- `index.html`: estructura de la página.
- `css/styles.css`: estilos, tema oscuro y diseño responsive.
- `js/main.js`: conexión con la API, filtros y botones de la interfaz.
- `api/countries.js`: puente en Vercel para pedir los datos a la API sin mostrar la clave en el navegador.
- `assets/logo.svg`: logo e icono de la pestaña.

# Planificación

| Fase | Qué se hizo | Tecnologías | Estado |
| :--- | :--- | :--- | :--- |
| 1 | Idea inicial y bocetos | Papel/bocetos, GitHub | Hecho |
| 2 | Estructura base | HTML5, SVG | Hecho |
| 3 | Estilos y responsive | CSS3, Grid, Flexbox | Hecho |
| 4 | Lógica y consumo de API | JavaScript, REST Countries API v5 | Hecho |
| 5 | Publicación y documentación | Vercel, `README.md` | Hecho |

# Declaración de uso de IA
Para hacer este proyecto he usado Gemini durante el proceso como apoyo para resolver dudas, encontrar errores cuando algo no funcionaba y revisar que el código estuviera bien. También me ayudó a entender cómo conectar la API en Vercel y subir los cambios a GitHub. Todo lo que he subido al repositorio lo he probado y revisado yo antes de entregarlo.
