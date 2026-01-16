#!/bin/bash

# ========================================
# Script de Despliegue Rápido - CineNexus
# ========================================

echo "🎬 CineNexus - Script de Despliegue para CasaOS"
echo "================================================"
echo ""

# Colores
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Verificar que Docker está instalado
if ! command -v docker &> /dev/null; then
    echo -e "${RED}❌ Docker no está instalado${NC}"
    echo "Por favor instala Docker primero"
    exit 1
fi

echo -e "${GREEN}✅ Docker detectado${NC}"

# Verificar que docker-compose está instalado
if ! command -v docker-compose &> /dev/null && ! docker compose version &> /dev/null; then
    echo -e "${RED}❌ docker-compose no está instalado${NC}"
    echo "Por favor instala docker-compose primero"
    exit 1
fi

echo -e "${GREEN}✅ docker-compose detectado${NC}"
echo ""

# Preguntar por el puerto
read -p "🔌 ¿Qué puerto quieres usar? (por defecto: 8080): " PORT
PORT=${PORT:-8080}

echo ""
echo "📋 Configuración:"
echo "   Puerto: ${PORT}"
echo ""

# Crear docker-compose.yml personalizado
cat > docker-compose-cinenexus.yml <<EOF
version: '3.8'

services:
  cinenexus:
    image: nginx:alpine
    container_name: cinenexus
    restart: unless-stopped
    ports:
      - "${PORT}:80"
    volumes:
      - ./index.html:/usr/share/nginx/html/index.html:ro
      - ./styles.css:/usr/share/nginx/html/styles.css:ro
      - ./app.js:/usr/share/nginx/html/app.js:ro
      - ./data.js:/usr/share/nginx/html/data.js:ro
    environment:
      - TZ=${TZ:-America/Mexico_City}
    labels:
      - "com.casaos.appinfo.name=CineNexus"
      - "com.casaos.appinfo.description=Web de descarga de películas futurista"
      - "com.casaos.appinfo.icon=https://cdn-icons-png.flaticon.com/512/2866/2866338.png"
      - "com.casaos.appinfo.port=${PORT}"
EOF

echo -e "${YELLOW}📝 Archivo docker-compose-cinenexus.yml creado${NC}"
echo ""

# Preguntar si quiere desplegar
read -p "🚀 ¿Quieres desplegar ahora? (y/n): " DEPLOY
if [[ "${DEPLOY,,}" == "y" ]]; then
    echo ""
    echo "🔄 Desplegando CineNexus..."
    
    # Detener contenedor anterior si existe
    if docker ps -a | grep -q cinenexus; then
        echo "⏹️  Deteniendo contenedor anterior..."
        docker stop cinenexus 2>/dev/null
        docker rm cinenexus 2>/dev/null
    fi
    
    # Iniciar nuevo contenedor
    docker-compose -f docker-compose-cinenexus.yml up -d
    
    echo ""
    echo -e "${GREEN}✅ ¡CineNexus desplegado exitosamente!${NC}"
    echo ""
    echo "🌐 Accede desde:"
    echo "   http://localhost:${PORT}"
    echo "   http://$(hostname -I | awk '{print $1}'):${PORT}"
    echo ""
    echo "📊 Comandos útiles:"
    echo "   Ver logs: docker logs -f cinenexus"
    echo "   Detener: docker stop cinenexus"
    echo "   Reiniciar: docker restart cinenexus"
    echo "   Eliminar: docker rm -f cinenexus"
    echo ""
else
    echo ""
    echo -e "${YELLOW}⏸️  Despliegue cancelado${NC}"
    echo "Para desplegar manualmente, usa:"
    echo "   docker-compose -f docker-compose-cinenexus.yml up -d"
    echo ""
fi
