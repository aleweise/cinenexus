# 🎬 CineNexus - Web de Descarga de Películas Futurista

Una plataforma web moderna con diseño futurista para la descarga de películas, construida con las mejores prácticas de CSS, JavaScript vanilla y un diseño responsive.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Características

### 🎨 Diseño
- **Estética Cyberpunk/Futurista** con colores neón y efectos de brillo
- **Glassmorphism** en tarjetas y elementos UI
- **Animaciones fluidas** y transiciones suaves
- **Fondo animado** con partículas y grid en movimiento
- **Diseño responsive** que se adapta a todos los dispositivos
- **Efectos 3D** en las tarjetas de películas

### 🎯 Funcionalidades
- **Grid de películas** con cards interactivas
- **Sistema de filtrado** por:
  - Género (Acción, Sci-Fi, Thriller, Drama, etc.)
  - Año de lanzamiento
  - Calidad (4K, 1080p, 720p)
  - Búsqueda en tiempo real
- **Ordenamiento** por:
  - Mejor valoradas
  - Más recientes
  - Más descargadas
  - Orden alfabético
- **Modal de detalles** con información completa
- **Sistema de descarga** simulado con:
  - Barra de progreso animada
  - Controles de pausa/reanudar
  - Velocidad de descarga en tiempo real
  - Múltiples opciones de calidad

### 🛠️ Tecnologías

- **HTML5**: Estructura semántica
- **CSS3**:
  - Variables CSS para personalización
  - Grid y Flexbox para layout
  - Animaciones y transiciones
  - Backdrop-filter para efectos glass
  - Transformaciones 3D
- **JavaScript Vanilla**:
  - ES6+ (async/await, destructuring, spread operator)
  - Manejo del DOM
  - Event listeners
  - Manipulación de arrays
  - Sistema de estado

## 📁 Estructura del Proyecto

```
cinenexus/
├── index.html          # Estructura principal
├── styles.css          # Estilos futuristas
├── app.js             # Lógica de la aplicación
├── data.js            # Base de datos de películas
└── README.md          # Documentación
```

## 🚀 Instalación y Uso

### 1. Clonar o descargar el proyecto

```bash
git clone <repository-url>
cd cinenexus
```

### 2. Abrir en navegador

Simplemente abre el archivo `index.html` en tu navegador favorito:

```bash
# Opción 1: Abrir directamente
open index.html

# Opción 2: Usar un servidor local (recomendado)
python -m http.server 8000
# o
npx serve
```

### 3. Disfrutar

Explora las películas, usa los filtros y prueba el sistema de descarga simulado.

## 🎨 Personalización

### Colores

Edita las variables CSS en `styles.css`:

```css
:root {
    --primary: #00f0ff;        /* Cyan neón */
    --secondary: #bf00ff;      /* Purple neón */
    --accent: #ffe600;         /* Yellow neón */
    --bg-dark: #0a0a0f;        /* Fondo principal */
    --bg-darker: #050508;      /* Fondo más oscuro */
}
```

### Películas

Agrega o modifica películas en `data.js`:

```javascript
{
    id: 1,
    title: "Título de la película",
    titleEs: "Título en español",
    year: 2024,
    genre: ["scifi", "action"],
    quality: "4k",
    duration: "2h 30min",
    rating: 9.0,
    downloads: 100000,
    director: "Nombre del director",
    cast: ["Actor 1", "Actor 2"],
    language: "Inglés, Español",
    description: "Descripción de la película...",
    poster: "URL de la imagen",
    backdrop: "URL del fondo",
    size: "4.5 GB",
    downloadLinks: [
        { quality: "4K UHD", size: "4.5 GB", server: "MEGA", speed: "50 MB/s" },
        { quality: "1080p", size: "2.2 GB", server: "Google Drive", speed: "45 MB/s" }
    ]
}
```

## 📱 Responsive Design

El diseño se adapta a:

- **Desktop**: > 1024px (Grid completo con todas las características)
- **Tablet**: 768px - 1024px (Layout adaptado)
- **Mobile**: < 768px (Diseño simplificado, navegación optimizada)
- **Small Mobile**: < 480px (Stack layout)

## 🎯 Mejores Prácticas Implementadas

### CSS
- ✅ Variables CSS para consistencia
- ✅ BEM naming convention (parcial)
- ✅ Flexbox y Grid para layouts
- ✅ Animaciones aceleradas por hardware
- ✅ Backdrop-filter para efectos modernos
- ✅ Transiciones suaves (cubic-bezier)
- ✅ Media queries para responsive
- ✅ Scrollbars personalizados

### JavaScript
- ✅ Separación de concerns
- ✅ Sistema de estado centralizado
- ✅ Funciones puras cuando es posible
- ✅ Event delegation
- ✅ DOM manipulation optimizada
- ✅ Código modular y reusable
- ✅ Comentarios descriptivos
- ✅ Manejo de errores

### HTML
- ✅ Estructura semántica
- ✅ Meta tags para SEO
- ✅ Atributos ARIA para accesibilidad
- ✅ Open Graph tags para social media
- ✅ Optimización de imágenes (lazy loading)

## 🔧 Características Técnicas

### Performance
- Lazy loading de imágenes
- Animaciones con transform y opacity (GPU accelerated)
- Debouncing en búsqueda
- Event listeners optimizados

### Accesibilidad
- Navegación por teclado
- Atributos alt en imágenes
- Contraste de colores adecuado
- Focus visible en elementos interactivos

### UX/UI
- Microinteracciones en hover
- Feedback visual en acciones
- Transiciones suaves
- Loading states
- Empty states

## 🌟 Efectos Destacados

### 1. Grid de Fondo Animado
Grid tridimensional que se mueve constantemente creando profundidad.

### 2. Partículas Flotantes
Partículas que suben desde abajo con animaciones CSS.

### 3. Cards 3D
Las tarjetas de películas tienen efecto de perspectiva al hacer hover.

### 4. Glassmorphism
Efecto de vidrio esmerilado en modales y tarjetas.

### 5. Gradientes Animados
Textos con gradientes que brillan y pulsan.

### 6. Loading Spinner
Spinner triple con animación rotatoria.

## 📊 Estadísticas del Proyecto

- **12 películas** de ejemplo con datos completos
- **7 géneros** diferentes
- **3 calidades** de video
- **4 opciones** de ordenamiento
- **100% responsive**
- **0 dependencias** (JavaScript vanilla)

## 🎓 Conceptos Aplicados

1. **Grid System**: Layout flexible y responsive
2. **CSS Variables**: Personalización fácil
3. **CSS Transforms**: Efectos 3D y animaciones
4. **Backdrop Filter**: Efectos de vidrio
5. **Event Bubbling**: Manejo eficiente de eventos
6. **Array Methods**: filter, map, sort, reduce
7. **Template Literals**: Strings dinámicos
8. **Arrow Functions**: Sintaxis moderna
9. **Destructuring**: Extracción de propiedades
10. **Spread Operator**: Copia de arrays y objetos

## 🚀 Mejoras Futuras

- [ ] Backend con Python/Node.js
- [ ] Base de datos real (MongoDB/PostgreSQL)
- [ ] Sistema de autenticación
- [ ] Carrito de descargas
- [ ] Sistema de comentarios
- [ ] Recomendaciones por IA
- [ ] Reproductor de trailers integrado
- [ ] Modo offline con Service Workers
- [ ] PWA (Progressive Web App)
- [ ] Integración con APIs de películas (TMDB, IMDB)

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la Licencia MIT.

## 👨‍💻 Autor

Creado con ❤️ y mucho café por el equipo de CineNexus.

---

**⚡ ¿Listo para explorar el futuro del cine?**

¡Abre `index.html` y comienza la experiencia!
