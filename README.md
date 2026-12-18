# MundoExplorer

Web interactiva para buscar países y consultar sus datos principales (capital, región, población y bandera) usando la API de REST Countries v5 a través de un proxy serverless en Vercel.

- **Repositorio GitHub:** https://github.com/Ellfhelm/explorador-paises-web
- **Despliegue en Vercel:** https://explorador-paises-web.vercel.app

# Tabla Técnica de Planificación

| Requisito | Respuesta |
| :--- | :--- |
| **Temática** | Explorador web informativo y catálogo interactivo de países del mundo. |
| **Objetivo** | Permitir al usuario consultar datos actualizados de países (capital, región, población y bandera), filtrar en tiempo real por nombre o región, visualizar una tabla resumen y enviar sugerencias mediante formulario. |
| **Target** | Estudiantes, curiosos de la geografía, viajeros y público general interesado en datos demográficos y culturales. |
| **Alcance** | Global (datos de países de todo el mundo). |
| **Nombre del sitio** | MundoExplorer |
| **Logo del sitio** | `assets/logo.svg` (logotipo en formato SVG usado también como favicon). |
| **Paleta de colores** | Azul principal (`#2563eb`), azul oscuro (`#1d4ed8`), acento naranja/ámbar (`#f59e0b`), fondo claro (`#f3f4f6`), fondo oscuro (`#111827`) y texto (`#1f2937`). |
| **Nombre y URL API externa** | **REST Countries API v5** (consumida de forma segura mediante el proxy serverless `/api/countries` en Vercel para proteger la clave API). |
| **Tipografía principal** | Sans-serif del sistema (`system-ui`, `-apple-system`, `Segoe UI`, `Roboto`). Títulos: H1 `1.75rem`–`2rem`, H2 `1.5rem`, H3 `1.125rem`. |
| **Tipografía secundaria** | Sans-serif del sistema (`system-ui`, `Segoe UI`, `Roboto`). Cuerpo de texto: `16px` (`1rem`), ajustable con los botones `A-` / `A+`. |
| **Repositorio GitHub** | https://github.com/Ellfhelm/explorador-paises-web |
| **Despliegue Vercel** | https://explorador-paises-web.vercel.app |

# Qué incluye
- Diseño adaptado a móvil y escritorio (Mobile-First) con CSS Grid, Flexbox y variables en `:root`.
- Carga de datos en tiempo real con `fetch`, `async/await` y manejo de errores con `try/catch`.
- Proxy serverless en Vercel (`/api/countries.js`) para ocultar la clave API (`RESTCOUNTRIES_API_KEY`) y adaptar la respuesta de la v5 (`data.objects`).
- Buscador por nombre y filtro por región sin recargar la página.
- Botón para ocultar/mostrar filtros, modo oscuro y ajuste de tamaño de letra (`A-` / `A+`).
- Formulario de sugerencias con validación nativa en HTML5 y mensajes dinámicos en JavaScript.

# Archivos del proyecto
- `index.html`: estructura semántica de la página.
- `css/styles.css`: estilos, tema oscuro y media queries.
- `js/main.js`: conexión con la API, filtros y controles de la interfaz.
- `api/countries.js`: función serverless en Vercel que actúa como proxy autenticado hacia REST Countries API v5.
- `assets/logo.svg`: logotipo e icono de la pestaña.

# Planificación

| Fase | Qué se hizo | Tecnologías | Estado |
| :--- | :--- | :--- | :--- |
| 1 | Idea inicial y bocetos | Papel/bocetos, GitHub | Hecho |
| 2 | Estructura base | HTML5, SVG | Hecho |
| 3 | Estilos y responsive | CSS3, Grid, Flexbox | Hecho |
| 4 | Lógica y consumo de API | JavaScript Vanilla, REST Countries API v5 | Hecho |
| 5 | Publicación y documentación | Vercel (serverless + variables de entorno), `README.md` | Hecho |

# Declaración de uso de IA
Para hacer este proyecto he usado Gemini bastante durante el proceso, sobre todo como apoyo para resolver dudas, buscar errores cuando algo no funcionaba y revisar que el código estuviera limpio y cumpliera lo que pedía el enunciado. También me ayudó a aclarar cómo hacer el despliegue en Vercel, configurar el proxy serverless y el flujo de commits en GitHub. Todo lo que he subido al repositorio lo he probado y revisado yo antes de entregarlo.
