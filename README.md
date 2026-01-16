<div align="center">

# 🎬 CineNexus

### Tu Plataforma de Películas Personal con Estilo Futurista

[![License: MIT](https://img.shields.io/badge/License-MIT-cyan.svg)](https://opensource.org/licenses/MIT)
[![Python](https://img.shields.io/badge/Python-3.11+-blue.svg)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115+-green.svg)](https://fastapi.tiangolo.com)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED.svg)](https://docker.com)
[![CasaOS](https://img.shields.io/badge/CasaOS-Compatible-orange.svg)](https://casaos.io)

<img src="https://img.icons8.com/nolan/256/movie-projector.png" alt="CineNexus Logo" width="180"/>

**Escanea tu colección de películas local y disfrútalas con una interfaz moderna y elegante**

[🚀 Inicio Rápido](#-inicio-rápido) • [✨ Características](#-características) • [📦 Instalación](#-instalación) • [🐳 Docker](#-docker) • [📖 API](#-api)

</div>

---

## 🌟 Vista Previa

<div align="center">

| Interfaz Principal | Modal de Película |
|:------------------:|:-----------------:|
| Diseño futurista con gradientes y animaciones | Detalles completos con descarga directa |

</div>

---

## ✨ Características

<table>
<tr>
<td width="50%">

### 🎥 Gestión de Películas

- ✅ Escaneo automático de tu colección
- ✅ Detección de portadas (`folder.jpg`, `poster.jpg`)
- ✅ Extracción de metadatos (año, calidad, género)
- ✅ Caché inteligente para rendimiento

</td>
<td width="50%">

### 🎨 Interfaz Futurista

- ✅ Diseño cyberpunk con gradientes neón
- ✅ Animaciones fluidas y partículas
- ✅ Totalmente responsivo
- ✅ Modo oscuro por defecto

</td>
</tr>
<tr>
<td>

### 🔍 Búsqueda y Filtros

- ✅ Búsqueda en tiempo real
- ✅ Filtros por género, año y calidad
- ✅ Ordenamiento múltiple
- ✅ Contador de resultados

</td>
<td>

### 📥 Streaming y Descarga

- ✅ Streaming directo de video
- ✅ Descarga con un clic
- ✅ Soporte multi-formato (MP4, MKV, AVI...)
- ✅ API REST completa

</td>
</tr>
</table>

---

## 🚀 Inicio Rápido

### Opción 1: Docker (Recomendado)

```bash
# Clonar el repositorio
git clone https://github.com/aleweise/cinenexus.git
cd cinenexus

# Editar la ruta de películas en docker-compose.yml
nano docker-compose.yml

# Iniciar
docker-compose up -d

# Acceder en http://localhost:8080
```

### Opción 2: Python Directo

```bash
# Clonar e instalar dependencias
git clone https://github.com/aleweise/cinenexus.git
cd cinenexus
pip install -r requirements.txt

# Editar la ruta de películas en procesador.py
nano procesador.py  # Cambiar MOVIES_PATH

# Ejecutar
python procesador.py

# Acceder en http://localhost:8080
```

---

## 📦 Instalación

### Requisitos Previos

| Requisito | Versión |
|-----------|---------|
| Python | 3.11+ |
| Docker | 20.0+ (opcional) |
| Sistema | Linux, Windows, macOS |

### Dependencias Python

```
fastapi>=0.115.0
uvicorn>=0.30.0
python-multipart>=0.0.9
pydantic>=2.9.0
```

---

## 🐳 Docker

### docker-compose.yml

```yaml
version: '3.8'

services:
  cinenexus:
    build: .
    container_name: cinenexus
    restart: unless-stopped
    ports:
      - "8080:8080"
    volumes:
      # ⚠️ Cambiar esta ruta a tu carpeta de películas
      - /ruta/a/tus/peliculas:/DATA/Storage/Juegos2/Peliculas1:ro
    environment:
      - TZ=America/Mexico_City
```

### Comandos Docker

```bash
# Construir e iniciar
docker-compose up -d --build

# Ver logs
docker logs cinenexus

# Detener
docker-compose down

# Reconstruir sin caché
docker-compose build --no-cache
```

---

## 🏠 CasaOS

CineNexus es compatible con **CasaOS**. Simplemente:

1. Copia la carpeta del proyecto a tu servidor
2. Ajusta la ruta de películas en `docker-compose.yml`
3. Ejecuta `docker-compose up -d`
4. Accede desde el panel de CasaOS

---

## 📖 API

### Endpoints Disponibles

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/` | Interfaz web principal |
| `GET` | `/api/movies` | Lista de películas (con filtros) |
| `GET` | `/api/movies/{id}` | Detalles de una película |
| `GET` | `/api/poster/{id}` | Imagen de portada |
| `GET` | `/api/backdrop/{id}` | Imagen de fondo |
| `GET` | `/api/stream/{id}` | Streaming de video |
| `GET` | `/api/download/{id}` | Descarga directa |
| `GET` | `/api/stats` | Estadísticas de la colección |
| `POST` | `/api/refresh` | Re-escanear películas |

### Parámetros de Filtro

```
GET /api/movies?genre=action&year=2024&quality=1080p&search=batman&sort=rating
```

| Parámetro | Valores |
|-----------|---------|
| `genre` | action, scifi, horror, thriller, comedy, drama, adventure |
| `year` | Cualquier año (ej: 2024) |
| `quality` | 4k, 1080p, 720p, 480p |
| `sort` | title, year, rating, size |
| `search` | Texto de búsqueda |

---

## 📁 Estructura de Carpetas

```
cinenexus/
├── 📄 procesador.py      # Backend FastAPI
├── 📄 app.js             # Frontend JavaScript
├── 📄 index.html         # Página principal
├── 📄 styles.css         # Estilos CSS
├── 📄 data.js            # Datos de ejemplo
├── 🐳 Dockerfile         # Imagen Docker
├── 🐳 docker-compose.yml # Configuración Docker
├── 📄 requirements.txt   # Dependencias Python
├── 📄 LICENSE            # Licencia MIT
└── 📄 README.md          # Este archivo
```

### Estructura de Películas (Recomendada)

```
/tu/carpeta/peliculas/
├── Pelicula 1/
│   ├── pelicula.mp4
│   ├── folder.jpg        # ← Portada (detectada automáticamente)
│   └── backdrop.jpg      # ← Fondo (opcional)
├── Pelicula 2/
│   ├── pelicula.mkv
│   └── poster.jpg
└── ...
```

---

## ⚙️ Configuración

### Cambiar Ruta de Películas

Edita `procesador.py` línea 21:

```python
MOVIES_PATH = Path("/tu/ruta/de/peliculas")
```

### Cambiar Puerto

Edita `procesador.py` línea 24:

```python
PORT = 8080  # Cambiar a tu puerto preferido
```

---

## 🎨 Personalización

### Colores (styles.css)

```css
:root {
    --primary: #00d4ff;       /* Cyan principal */
    --secondary: #ff00ff;     /* Magenta */
    --bg-dark: #0a0a0f;       /* Fondo oscuro */
    --bg-card: #12121a;       /* Fondo tarjetas */
}
```

---

## 🤝 Contribuir

¡Las contribuciones son bienvenidas!

1. Fork el proyecto
2. Crea tu rama (`git checkout -b feature/nueva-caracteristica`)
3. Commit tus cambios (`git commit -m 'Agregar nueva característica'`)
4. Push a la rama (`git push origin feature/nueva-caracteristica`)
5. Abre un Pull Request

---

## 📄 Licencia

Este proyecto está bajo la **Licencia MIT**. Ver el archivo [LICENSE](LICENSE) para más detalles.

---

<div align="center">

### ⭐ ¡Si te gusta el proyecto, dale una estrella

**Hecho con ❤️ y ☕**

[⬆️ Volver arriba](#-cinenexus)

</div>
