# Dibujo Técnico — Portal Web Educativo

Sitio web estático multipágina dedicado al estudio del **Dibujo Técnico**, su fundamentación geométrica, su evolución dentro de la **Historia del Arte**, una **Galería** interactiva de láminas normalizadas y sus **Aplicaciones** en arquitectura, ingeniería y diseño industrial.

El proyecto está construido sin frameworks ni herramientas de compilación (*zero-build*), combinando **HTML5 semántico**, **CSS3 con variables de tema** y **JavaScript puro (ES6+)**.

---

## Tabla de contenidos

1. [Arquitectura del proyecto](#arquitectura-del-proyecto)
2. [Estructura de directorios y archivos](#estructura-de-directorios-y-archivos)
3. [Páginas y módulos funcionales](#páginas-y-módulos-funcionales)
4. [Sistema de diseño y temas](#sistema-de-diseño-y-temas)
5. [Lógica JavaScript (`js/main.js`)](#lógica-javascript-jsmainjs)
6. [Recursos multimedia (`assets/img/`)](#recursos-multimedia-assetsimg)
7. [Ejecución y visualización local](#ejecución-y-visualización-local)
8. [Normativa técnica de referencia](#normativa-técnica-de-referencia)

---

## Arquitectura del proyecto

El sitio sigue una arquitectura **multipágina estática (MPA)** con separación estricta de responsabilidades:

- **Capa de estructura (`*.html`):** Cuatro documentos HTML5 independientes, uno por cada sección del menú principal (`Home`, `Galería`, `Historia del Arte` y `Aplicaciones`). Comparten barra de navegación fija, controles de tema, menú móvil y pie de página con mapa del sitio y glosario rápido.
- **Capa de presentación (`css/styles.css`):** Hoja de estilos única compartida por todas las páginas. Gestiona la retícula milimetrada de fondo, los tokens de color para los modos *Papel Técnico* y *Blueprint*, las tarjetas con marcas de registro en las esquinas (`.tech-card`) y la adaptación responsiva.
- **Capa de comportamiento (`js/main.js`):** Script único que inicializa de forma segura cada widget únicamente cuando detecta sus elementos en el DOM de la página actual. No realiza peticiones `fetch()` ni usa módulos ES, por lo que funciona tanto bajo protocolo `http://` como abriendo los archivos directamente con `file:///`.
- **Capa de activos (`assets/img/`):** Estrategia multimedia híbrida que combina **6 imágenes raster (`.jpg`)** y **6 láminas vectoriales (`.svg`)** escalables sin pérdida de nitidez.

---

## Estructura de directorios y archivos

```text
dibujo-tecnico-web/
├── index.html                        # Página Home (Hero, pilares, DIN A0-A4, líneas ISO y calculadora)
├── galeria.html                      # Galería filtrable con modal lightbox y ficha técnica
├── historia.html                     # Línea de tiempo cronológica de Historia del Arte y Geometría
├── aplicaciones.html                 # Visor por pestañas de disciplinas y matriz comparativa
├── README.md                         # Documentación técnica del proyecto
├── css/
│   └── styles.css                    # Estilos globales, temas (Papel / Blueprint) y media queries
├── js/
│   └── main.js                       # Tema persistente, navegación móvil e interactividad por página
└── assets/
    └── img/
        ├── hero-drafting.jpg         # Imagen editorial de mesa de dibujo técnico (Home)
        ├── gal-diedrico-soporte.jpg  # Lámina de vistas diédricas de soporte en L (Galería)
        ├── gal-isometrico-valvula.jpg# Lámina isométrica en corte de válvula bridada (Galería)
        ├── gal-plano-casa.jpg        # Planta arquitectónica de vivienda minimalista (Galería)
        ├── gal-corte-engranaje.jpg   # Corte mecánico A-A de engranaje y eje (Galería / Aplicaciones)
        ├── gal-isometrico-cubo.jpg   # Bloque escalonado en axonometría isométrica (Galería / Aplicaciones)
        ├── gal-fachada-edificio.svg  # Alzado y sección vectorial de pabellón (Galería)
        ├── hist-renacimiento.svg     # Estudio de perspectiva cónica central (Historia)
        ├── hist-geometria-monge.svg  # Sistema diédrico de Gaspard Monge (Historia)
        ├── app-arquitectura-bim.svg  # Transición plano CAD 2D a modelo BIM 3D (Historia / Aplicaciones)
        ├── app-topografia-curvas.svg # Plano topográfico con curvas de nivel y trazado vial (Aplicaciones)
        └── app-electronica-pcb.svg   # Esquemático electrónico IEC y pistas PCB (Aplicaciones)
```

---

## Páginas y módulos funcionales

### 1. Home (`index.html`)
- **Hero principal:** Presentación del dibujo técnico como lenguaje gráfico universal, botones hacia Galería e Historia, resumen de especificaciones clave y fotografía técnica (`hero-drafting.jpg`).
- **Mapa de pilares:** Tres tarjetas de acceso rápido hacia `galeria.html`, `historia.html` y `aplicaciones.html`.
- **Explorador interactivo de formatos DIN (ISO 216 / DIN 476):** Selector de botones `A0`, `A1`, `A2`, `A3` y `A4` que resalta dinámicamente la región correspondiente en un diagrama SVG proporcional (relación $1:\sqrt{2}$) y actualiza dimensiones en milímetros, superficie y uso habitual.
- **Guía de tipos de líneas (ISO 128):** Muestra visual en SVG de línea continua gruesa, continua fina, trazos interrumpidos y trazo y punto fina.
- **Calculadora interactiva de escalas:** Calcula en tiempo real la medida resultante sobre el plano a partir de la medida real, la unidad (`mm`, `cm`, `m`) y escalas normalizadas (`5:1`, `2:1`, `1:1`, `1:2`, `1:5`, `1:10`, `1:20`, `1:50`, `1:100`), indicando si corresponde a escala natural, de reducción o de ampliación.

### 2. Galería (`galeria.html`)
- **Barra de filtros por categoría:** Permite alternar entre `Todos`, `Vistas Diédricas`, `Perspectiva Isométrica`, `Planos Arquitectónicos` y `Piezas Mecánicas / Cortes`, actualizando el contador dinámico (`#galleryCount`).
- **Láminas documentadas (6):** Cada tarjeta `.plate-card` almacena metadatos técnicos en atributos `data-*` (`data-category`, `data-label`, `data-title`, `data-desc`, `data-system`, `data-scale`, `data-norm`, `data-tools`).
- **Modal Lightbox (`#plateModal`):** Al pulsar *Ver ficha*, muestra la imagen ampliada junto con su descripción y tabla técnica. Se cierra mediante el botón `×`, clic en el fondo oscuro o la tecla `Escape`.

### 3. Historia del Arte (`historia.html`)
- **Filtros por época:** Botones para consultar toda la cronología o aislar una etapa (`Antigüedad`, `Renacimiento`, `Siglo XVIII`, `Siglo XX (ISO/DIN)`, `Era Digital CAD/BIM`).
- **Línea de tiempo cronológica (5 hitos):**
  1. *Antigüedad clásica (2400 a.C. – s. I a.C.):* Retículas egipcias, Euclides y Vitruvio (*ichnographia*, *orthographia*, *scaenographia*).
  2. *Renacimiento (ss. XV – XVI):* Perspectiva lineal con Brunelleschi, Alberti, Leonardo da Vinci y Alberto Durero (con `hist-renacimiento.svg`).
  3. *Revolución Industrial (1795 – 1799):* Gaspard Monge y la *Géométrie Descriptive* / sistema diédrico (con `hist-geometria-monge.svg`).
  4. *Normalización del siglo XX (1917 – 1947):* Nacimiento de DIN e ISO y estandarización industrial.
  5. *Era Digital (1963 – actualidad):* De *Sketchpad* al CAD paramétrico 3D y la metodología BIM (con `app-arquitectura-bim.svg`).

### 4. Aplicaciones (`aplicaciones.html`)
- **Visor interactivo por especialidad:** Cinco pestañas (`Arquitectura y Construcción`, `Ingeniería Mecánica`, `Ingeniería Civil y Topografía`, `Diseño Industrial y Producto`, `Electricidad y Electrónica`) que muestran descripción, entregables clave, escalas/normativas habituales, etiquetas de software profesional y lámina ilustrativa.
- **Matriz comparativa:** Cuadrícula resumen inferior con las cuatro grandes áreas operativas (Edificación, Fabricación, Infraestructura y Sistemas/Producto).

---

## Sistema de diseño y temas

Definido en `css/styles.css`:

- **Modo Claro — *Papel Técnico* (por defecto):** Fondo `#f8fafc` con cuadrícula menor cada `20px` y mayor cada `100px`, superficies `#ffffff`, texto `#0f172a` y acento azul cobalto `#1d4ed8`.
- **Modo Oscuro — *Blueprint* (`[data-theme="blueprint"]`):** Fondo cianotipo profundo `#071426`, superficies `#0d213d`, líneas de cuadrícula cian translúcidas y acento `#38bdf8`.
- **Tipografía:** `Space Grotesk` para títulos, `Inter` para cuerpo de texto y `JetBrains Mono` para cotas, escalas, etiquetas técnicas y tablas (cargadas desde Google Fonts con respaldo automático de fuentes del sistema).
- **Responsividad:**
  - `<= 960px`: Las cuadrículas multicolumna (`.hero-grid`, `.pillars-grid`, `.fundamentals-layout`, `.gallery-grid`, `.timeline-grid`, `.app-showcase`, `.apps-grid`, `.modal-dialog`, `.footer-grid`) pasan a una sola columna.
  - `<= 760px`: Se activa el menú móvil desplegable (`.mobile-menu-btn` y `.nav-links.open`) y se apilan los controles de calculadora y formatos DIN.

---

## Lógica JavaScript (`js/main.js`)

Al dispararse `DOMContentLoaded`, `main.js` ejecuta seis funciones independientes:

| Función | Responsabilidad |
| :--- | :--- |
| `initTheme()` / `applyTheme()` | Lee y guarda la preferencia en `localStorage` bajo la clave `dt-theme` (`paper` o `blueprint`) y actualiza el atributo `data-theme` en `<html>`. |
| `initMobileNav()` | Alterna la clase `.open` en `#navLinks`, actualiza `aria-expanded` y cierra el menú al seleccionar un enlace. |
| `initHomeWidgets()` | Gestiona los botones `[data-din]`, resalta los rectángulos `[data-din-rect]` del SVG y calcula en tiempo real la escala en `#scaleResult`. |
| `initGallery()` | Filtra tarjetas `.plate-card` según `[data-filter]`, actualiza `#galleryCount` y controla la apertura/cierre del modal `#plateModal`. |
| `initHistoryTabs()` | Filtra los hitos `.timeline-item` según el atributo `data-era` al pulsar botones `[data-era-filter]`. |
| `initApplicationsTabs()` | Conmuta la visibilidad de los paneles `[data-app-panel]` al seleccionar pestañas `[data-app-tab]`. |

---

## Recursos multimedia (`assets/img/`)

- **Imágenes raster (`.jpg`):** Cubren la fotografía editorial principal (`hero-drafting.jpg`) y cinco láminas técnicas detalladas de vistas diédricas, perspectivas isométricas, planta residencial y corte mecánico.
- **Gráficos vectoriales (`.svg`):** Cubren el alzado y sección arquitectónica (`gal-fachada-edificio.svg`), los diagramas históricos de perspectiva y geometría descriptiva (`hist-renacimiento.svg`, `hist-geometria-monge.svg`) y los esquemas de aplicaciones BIM, topografía y electrónica PCB (`app-arquitectura-bim.svg`, `app-topografia-curvas.svg`, `app-electronica-pcb.svg`).

---

## Ejecución y visualización local

Al ser un proyecto estático sin dependencias ni paso de compilación:

1. **Apertura directa en navegador (recomendado para uso inmediato):**
   Abre `index.html` directamente en Chrome, Edge o Firefox (`file:///.../dibujo-tecnico-web/index.html`). Todas las páginas, estilos, scripts, filtros, calculadora y tema persistente funcionarán sin necesidad de servidor.
2. **Mediante servidor local (opcional):**
   Puedes servir la carpeta raíz `dibujo-tecnico-web/` con cualquier servidor estático (por ejemplo, la extensión *Live Server* en VS Code).
3. **Nota sobre conexión:** El sitio funciona completamente sin conexión a internet; únicamente la carga tipográfica externa de Google Fonts requiere red, degradando limpiamente a fuentes locales del sistema en modo offline.

---

## Normativa técnica de referencia

El contenido didáctico y las fichas de láminas hacen referencia a estándares internacionales empleados en dibujo técnico:

- **ISO 128:** Principios generales de representación (tipos de líneas, grosores, vistas, cortes y secciones).
- **ISO 129:** Indicación de dimensiones y tolerancias (reglas de acotación).
- **ISO 216 / DIN 476:** Serie normalizada de formatos de papel (`A0` a `A4`).
- **ISO 286:** Sistema ISO de tolerancias y ajustes dimensionales (eje-agujero).
- **ISO 5456:** Métodos de proyección (ortogonal y axonométrica).
- **IEC 60617:** Símbolos gráficos para esquemas eléctricos y electrónicos.
