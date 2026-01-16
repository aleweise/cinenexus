#!/usr/bin/env python3
"""
CineNexus Backend - API REST para películas
Escanea /DATA/Storage/Juegos2/Peliculas1 y sirve los datos
"""

import os
import re
import json
import logging
from pathlib import Path
from typing import List, Optional, Dict
from datetime import datetime
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel
import uvicorn

# Configuración
MOVIES_PATH = Path("/DATA/Storage/Juegos2/Peliculas1")
FRONTEND_PATH = Path(__file__).parent
CACHE_FILE = Path(__file__).parent / "movies_cache.json"
PORT = 8080

# Configuración de logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Crear app FastAPI
app = FastAPI(
    title="CineNexus API",
    description="Backend para streaming de películas",
    version="1.0.0"
)

# Habilitar CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Movie(BaseModel):
    """Modelo de datos para una película"""
    id: int
    title: str
    filename: str
    path: str
    size: str
    size_bytes: int
    year: Optional[int] = None
    quality: Optional[str] = None
    genre: List[str] = []
    rating: float = 7.0
    downloads: int = 0
    description: Optional[str] = None
    poster: Optional[str] = None
    created_at: str
    modified_at: str


class MovieStats(BaseModel):
    """Modelo de estadísticas"""
    total_movies: int
    total_size: str
    total_size_bytes: int
    genres_count: Dict[str, int]
    quality_count: Dict[str, int]


def format_size(size_bytes: int) -> str:
    """Formatear bytes a formato legible"""
    for unit in ['B', 'KB', 'MB', 'GB', 'TB']:
        if size_bytes < 1024.0:
            return f"{size_bytes:.1f} {unit}"
        size_bytes /= 1024.0
    return f"{size_bytes:.1f} PB"


def extract_year(filename: str) -> Optional[int]:
    """Extraer año del nombre del archivo"""
    year_match = re.search(r'(19|20)\d{2}', filename)
    if year_match:
        return int(year_match.group())
    return None


def extract_quality(filename: str) -> Optional[str]:
    """Extraer calidad del nombre del archivo"""
    quality_keywords = {
        '2160p': '4k',
        '4K': '4k',
        'UHD': '4k',
        '1080p': '1080p',
        '720p': '720p',
        '480p': '480p'
    }
    
    filename_upper = filename.upper()
    for keyword, quality in quality_keywords.items():
        if keyword in filename_upper:
            return quality
    return '1080p'


def detect_genre(filename: str) -> List[str]:
    """Detectar género basado en palabras clave"""
    genres_map = {
        'action': [
            'action', 'accion', 'avengers', 'fast', 'furious', 
            'transformers', 'mission', 'impossible', 'john wick', 'bond'
        ],
        'scifi': [
            'scifi', 'sci-fi', 'science fiction', 'star', 'trek', 'wars', 
            'matrix', 'interstellar', 'inception', 'tron'
        ],
        'horror': [
            'horror', 'saw', 'conjuring', 'it', 'halloween', 
            'friday', 'nightmare'
        ],
        'thriller': [
            'thriller', 'suspense', 'mystery', 'gone girl', 'shutter island'
        ],
        'comedy': [
            'comedy', 'comedia', 'hangover', 'ted', 'step brothers'
        ],
        'drama': [
            'drama', 'green book', 'forrest gump'
        ],
        'adventure': [
            'adventure', 'aventura', 'jumanji', 'indiana', 'jones'
        ],
        'animation': [
            'animation', 'animacion', 'disney', 'pixar', 
            'toy story', 'frozen', 'moana', 'coco'
        ]
    }
    
    detected_genres = []
    filename_lower = filename.lower()
    
    for genre, keywords in genres_map.items():
        if any(keyword in filename_lower for keyword in keywords):
            detected_genres.append(genre)
    
    return detected_genres if detected_genres else ['action']


def clean_title(filename: str) -> str:
    """Limpiar nombre del archivo para usar como título"""
    # Eliminar extensión
    title = Path(filename).stem
    
    # Eliminar años entre paréntesis o corchetes
    title = re.sub(r'[\[\(]\d{4}[\]\)]', '', title)
    
    # Eliminar etiquetas comunes
    remove_patterns = [
        r'\[.*?\]',  # [BR-1080p], [x264], etc
        r'\(.*?\)',  # (2023), (Dual), etc
        r'\..{3,4}$',  # Extensión
        r'1080p|720p|480p|2160p',
        r'x264|x265|h264|h265',
        r'BluRay|BDRip|WEBRip|DVDRip',
        r'DTS|AC3|MP3',
        r'YIFY|YTS|RARBG'
    ]
    
    for pattern in remove_patterns:
        title = re.sub(pattern, '', title, flags=re.IGNORECASE)
    
    # Limpiar puntos, guiones y espacios extras
    title = re.sub(r'[._\-]+', ' ', title)
    title = re.sub(r'\s+', ' ', title).strip()
    
    # Capitalizar palabras
    title = title.title()
    
    return title


def scan_movies_directory() -> List[Movie]:
    """Escanear directorio de películas"""
    movies = []
    
    if not MOVIES_PATH.exists():
        logger.error(f"❌ Directorio no encontrado: {MOVIES_PATH}")
        return movies
    
    logger.info(f"📁 Escaneando: {MOVIES_PATH}")
    
    # Extensiones de video soportadas
    video_extensions = {
        '.mp4', '.mkv', '.avi', '.mov', '.wmv', 
        '.flv', '.webm', '.m4v', '.mpg', '.mpeg'
    }
    
    movie_id = 1
    
    # Recorrer directorio recursivamente
    for file_path in MOVIES_PATH.rglob('*'):
        if file_path.is_file() and file_path.suffix.lower() in video_extensions:
            try:
                # Obtener información del archivo
                stat = file_path.stat()
                size_bytes = stat.st_size
                size = format_size(size_bytes)
                
                # Extraer metadatos del nombre
                filename = file_path.name
                title = clean_title(filename)
                year = extract_year(filename)
                quality = extract_quality(filename)
                genres = detect_genre(filename)
                
                # Ruta relativa para la API
                relative_path = str(file_path.relative_to(MOVIES_PATH))
                
                movie = Movie(
                    id=movie_id,
                    title=title,
                    filename=filename,
                    path=relative_path,
                    size=size,
                    size_bytes=size_bytes,
                    year=year,
                    quality=quality,
                    genre=genres,
                    rating=round(7.0 + (movie_id % 3), 1),
                    downloads=0,
                    description="Película escaneada desde tu colección",
                    poster=None,
                    created_at=datetime.fromtimestamp(stat.st_ctime).isoformat(),
                    modified_at=datetime.fromtimestamp(stat.st_mtime).isoformat()
                )
                
                movies.append(movie)
                movie_id += 1
                
                logger.info(f"  ✓ {title} ({quality})")
                
            except Exception as e:
                logger.error(f"  ✗ Error procesando {file_path}: {e}")
    
    logger.info(f"✅ Total de películas encontradas: {len(movies)}")
    return movies


def save_movies_to_cache(movies: List[Movie]):
    """Guardar películas en caché"""
    try:
        with open(CACHE_FILE, 'w', encoding='utf-8') as f:
            json.dump([m.dict() for m in movies], f, indent=2, ensure_ascii=False)
        logger.info(f"✅ Guardadas {len(movies)} películas en caché")
    except Exception as e:
        logger.error(f"Error guardando caché: {e}")


def load_movies_from_cache() -> List[Movie]:
    """Cargar películas desde caché"""
    if CACHE_FILE.exists():
        try:
            with open(CACHE_FILE, 'r', encoding='utf-8') as f:
                data = json.load(f)
                movies = [Movie(**m) for m in data]
                logger.info(f"✅ Cargadas {len(movies)} películas desde caché")
                return movies
        except Exception as e:
            logger.error(f"Error cargando caché: {e}")
    return []


def get_or_scan_movies(force_refresh: bool = False) -> List[Movie]:
    """Obtener películas (desde caché o escaneando)"""
    if force_refresh or not CACHE_FILE.exists():
        logger.info("🔄 Escaneando películas...")
        movies = scan_movies_directory()
        save_movies_to_cache(movies)
        return movies
    return load_movies_from_cache()


# ========================================
# ENDPOINTS DE LA API
# ========================================

@app.on_event("startup")
async def startup_event():
    """Ejecutar al iniciar"""
    logger.info("🚀 Iniciando CineNexus Backend...")
    logger.info(f"📁 Ruta de películas: {MOVIES_PATH}")
    
    if MOVIES_PATH.exists():
        # Escanear películas al inicio
        get_or_scan_movies(force_refresh=True)
    else:
        logger.warning(f"⚠️ Directorio no encontrado: {MOVIES_PATH}")
        logger.warning("Por favor, verifica la ruta:")
        logger.warning(f"  ls -la {MOVIES_PATH}")


@app.get("/")
async def root():
    """Servir frontend"""
    index_path = FRONTEND_PATH / "index.html"
    if index_path.exists():
        return FileResponse(index_path)
    return {"message": "CineNexus API - Backend funcionando"}


@app.get("/styles.css")
async def serve_css():
    """Servir archivo CSS"""
    css_path = FRONTEND_PATH / "styles.css"
    if css_path.exists():
        return FileResponse(css_path, media_type="text/css")
    raise HTTPException(status_code=404, detail="CSS no encontrado")


@app.get("/app.js")
async def serve_app_js():
    """Servir archivo JavaScript principal"""
    js_path = FRONTEND_PATH / "app.js"
    if js_path.exists():
        return FileResponse(js_path, media_type="application/javascript")
    raise HTTPException(status_code=404, detail="JS no encontrado")


@app.get("/data.js")
async def serve_data_js():
    """Servir archivo de datos JavaScript"""
    js_path = FRONTEND_PATH / "data.js"
    if js_path.exists():
        return FileResponse(js_path, media_type="application/javascript")
    raise HTTPException(status_code=404, detail="JS no encontrado")


@app.get("/api/movies", response_model=List[Movie])
async def get_movies(
    genre: Optional[str] = Query(None, description="Filtrar por género"),
    year: Optional[int] = Query(None, description="Filtrar por año"),
    quality: Optional[str] = Query(None, description="Filtrar por calidad"),
    search: Optional[str] = Query(None, description="Buscar por título"),
    sort: Optional[str] = Query("title", description="Ordenar por: title, year, size, rating")
):
    """Obtener lista de películas con filtros"""
    movies = get_or_scan_movies()
    
    # Aplicar filtros
    if genre:
        movies = [m for m in movies if genre in m.genre]
    
    if year:
        movies = [m for m in movies if m.year == year]
    
    if quality:
        movies = [m for m in movies if m.quality == quality.lower()]
    
    if search:
        search_lower = search.lower()
        movies = [m for m in movies if search_lower in m.title.lower()]
    
    # Ordenar
    if sort == "year":
        movies.sort(key=lambda x: x.year or 0, reverse=True)
    elif sort == "size":
        movies.sort(key=lambda x: x.size_bytes, reverse=True)
    elif sort == "rating":
        movies.sort(key=lambda x: x.rating, reverse=True)
    else:  # title
        movies.sort(key=lambda x: x.title.lower())
    
    return movies


@app.get("/api/movies/{movie_id}", response_model=Movie)
async def get_movie(movie_id: int):
    """Obtener detalles de una película"""
    movies = get_or_scan_movies()
    
    for movie in movies:
        if movie.id == movie_id:
            return movie
    
    raise HTTPException(status_code=404, detail="Película no encontrada")


@app.get("/api/stats", response_model=MovieStats)
async def get_stats():
    """Obtener estadísticas de la colección"""
    movies = get_or_scan_movies()
    
    total_size_bytes = sum(m.size_bytes for m in movies)
    
    genres_count = {}
    quality_count = {}
    
    for movie in movies:
        for genre in movie.genre:
            genres_count[genre] = genres_count.get(genre, 0) + 1
        
        quality = movie.quality or 'unknown'
        quality_count[quality] = quality_count.get(quality, 0) + 1
    
    return MovieStats(
        total_movies=len(movies),
        total_size=format_size(total_size_bytes),
        total_size_bytes=total_size_bytes,
        genres_count=genres_count,
        quality_count=quality_count
    )


@app.post("/api/refresh")
async def refresh_movies():
    """Forzar re-escaneo de películas"""
    movies = scan_movies_directory()
    save_movies_to_cache(movies)
    return {"message": f"Escaneadas {len(movies)} películas", "count": len(movies)}


@app.get("/api/stream/{movie_id}")
async def stream_movie(movie_id: int):
    """Obtener ruta para streaming de película"""
    movies = get_or_scan_movies()
    
    movie = next((m for m in movies if m.id == movie_id), None)
    if not movie:
        raise HTTPException(status_code=404, detail="Película no encontrada")
    
    # Ruta completa al archivo
    movie_path = MOVIES_PATH / movie.path
    
    if not movie_path.exists():
        raise HTTPException(status_code=404, detail="Archivo no encontrado")
    
    return FileResponse(
        movie_path,
        media_type='video/mp4',
        filename=movie.filename
    )


@app.get("/api/download/{movie_id}")
async def download_movie(movie_id: int):
    """Descargar película"""
    return await stream_movie(movie_id)


# Montar archivos estáticos del frontend
app.mount("/static", StaticFiles(directory=str(FRONTEND_PATH)), name="static")


if __name__ == "__main__":
    logger.info("╔══════════════════════════════════════════════════════════════╗")
    logger.info("║              🎬 CINENEXUS BACKEND - API REST                  ║")
    logger.info("╚══════════════════════════════════════════════════════════════╝")
    logger.info(f"📁 Ruta de películas: {MOVIES_PATH}")
    logger.info(f"🌐 Puerto: {PORT}")
    logger.info(f"📊 Caché: {CACHE_FILE}")
    logger.info("")
    
    uvicorn.run(
        "procesador:app",
        host="0.0.0.0",
        port=PORT,
        reload=True,
        log_level="info"
    )