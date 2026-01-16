# 🚀 Guía de Instalación en CasaOS

## Opción 1: Desde la Interfaz Web de CasaOS (Recomendado)

### Paso 1: Acceder a CasaOS
1. Abre tu navegador y ve a `http://tu-ip-casaos`
2. Inicia sesión con tus credenciales

### Paso 2: Ir a la Tienda de Aplicaciones
1. En el panel izquierdo, haz clic en **"Apps"** o **"App Store"**
2. Busca **"Custom App"** o **"Docker Compose"**

### Paso 3: Configurar la Aplicación
1. Haz clic en **"Install"** o **"Add App"**
2. Completa los siguientes campos:

```
Nombre: CineNexus
Descripción: Web de descarga de películas futurista
Icono: https://cdn-icons-png.flaticon.com/512/2866/2866338.png
```

### Paso 4: Configurar Docker Compose
En la sección de configuración, pega esto:

```yaml
version: '3.8'

services:
  cinenexus:
    image: nginx:alpine
    container_name: cinenexus
    restart: unless-stopped
    ports:
      - "8080:80"
    volumes:
      - ./cinenexus:/usr/share/nginx/html:ro
    environment:
      - TZ=America/Mexico_City
    labels:
      - "com.casaos.appinfo.name=CineNexus"
      - "com.casaos.appinfo.description=Web de películas futurista"
      - "com.casaos.appinfo.icon=https://cdn-icons-png.flaticon.com/512/2866/2866338.png"
```

### Paso 5: Montar los Archivos
1. En la sección **"Volumes"** o **"Mounts"**:
   - Host Path: `/path/a/tu/carpeta/cinenexus`
   - Container Path: `/usr/share/nginx/html`
   
2. Asegúrate de que la ruta del host apiente a donde copiaste la carpeta `cinenexus`

### Paso 6: Instalar
1. Haz clic en **"Deploy"** o **"Install"**
2. Espera a que el contenedor se inicie (unos 10-30 segundos)
3. ¡Listo! Tu app estará disponible en `http://tu-ip-casaos:8080`

---

## Opción 2: Desde Terminal SSH

### Paso 1: Conectar por SSH
```bash
ssh tu-usuario@tu-ip-casaos
```

### Paso 2: Navegar a la carpeta de apps
```bash
cd /var/lib/casaos/apps
# o la ruta donde CasaOS almacena las apps
```

### Paso 3: Crear carpeta para CineNexus
```bash
mkdir -p cinenexus
cd cinenexus
```

### Paso 4: Copiar los archivos
Si estás en tu máquina local:
```bash
scp -r cinenexus/* tu-usuario@tu-ip-casaos:/var/lib/casaos/apps/cinenexus/
```

O directamente en el servidor:
```bash
# Pegar el contenido de los archivos manualmente
nano docker-compose.yml
# pegar el contenido y guardar con Ctrl+O, Enter, Ctrl+X
```

### Paso 5: Levantar el contenedor
```bash
docker-compose up -d
# o
docker compose up -d
```

### Paso 6: Verificar que está corriendo
```bash
docker ps | grep cinenexus
```

---

## Opción 3: App Personalizada con Dockerfile

### Paso 1: Crear la imagen Docker
```bash
cd cinenexus
docker build -t cinenexus:latest .
```

### Paso 2: Ejecutar el contenedor
```bash
docker run -d \
  --name cinenexus \
  -p 8080:80 \
  --restart unless-stopped \
  --label com.casaos.appinfo.name="CineNexus" \
  --label com.casaos.appinfo.description="Web de películas futurista" \
  --label com.casaos.appinfo.icon="https://cdn-icons-png.flaticon.com/512/2866/2866338.png" \
  cinenexus:latest
```

---

## 📋 Estructura Final de Carpetas

```
/path/a/tu/casaos/apps/
└── cinenexus/
    ├── Dockerfile
    ├── docker-compose.yml
    ├── nginx.conf
    ├── index.html
    ├── styles.css
    ├── app.js
    ├── data.js
    └── README.md
```

---

## 🔧 Configuración Adicional

### Cambiar el Puerto
Si el 8080 está ocupado, cambia en docker-compose.yml:
```yaml
ports:
  - "9090:80"  # Usar puerto 9090 en el host
```

### Acceso desde Internet (Opcional)
1. Configura port forwarding en tu router
2. Usa un dominio con Cloudflare
3. Configura HTTPS con Let's Encrypt

### Actualizar la App
1. Edita los archivos (`index.html`, `styles.css`, etc.)
2. Reinicia el contenedor:
```bash
docker-compose restart
# o desde CasaOS: click derecho -> Restart
```

---

## 🐛 Solución de Problemas

### La app no carga
```bash
# Ver logs del contenedor
docker logs cinenexus

# Verificar que el contenedor está corriendo
docker ps -a | grep cinenexus

# Reiniciar el contenedor
docker restart cinenexus
```

### Error de permisos
```bash
# Dar permisos a los archivos
chmod -R 755 /path/a/cinenexus
chown -R nobody:nogroup /path/a/cinenexus
```

### Puerto ya en uso
```bash
# Ver qué está usando el puerto
sudo lsof -i :8080

# Cambiar a otro puerto en docker-compose.yml
```

---

## 🎯 Acceder a CineNexus

Una vez desplegado, accede desde:
- **Local**: `http://localhost:8080`
- **Red local**: `http://tu-ip-casaos:8080`
- **Desde CasaOS**: Encuentra el icono de CineNexus en el dashboard

---

## 📱 Agregar al Dashboard de CasaOS

1. En el dashboard de CasaOS, haz clic en **"+"** o **"Add Widget"**
2. Busca **"CineNexus"** en la lista de apps
3. Arrástralo a tu dashboard
4. ¡Listo! Acceso directo con un clic

---

## 🔄 Actualizar la App

### Método 1: Desde CasaOS UI
1. Apps → CineNexus → Stop
2. Edita los archivos en tu servidor
3. Apps → CineNexus → Start

### Método 2: Desde Terminal
```bash
cd /path/a/cinenexus
# Editar archivos
nano data.js  # Por ejemplo, agregar más películas
# Reiniciar
docker-compose restart
```

---

## 🎉 ¡Disfruta CineNexus en CasaOS!

Ahora tienes tu propia web de películas futurista ejecutándose 24/7 en tu servidor CasaOS.

### Próximos Pasos Opcionales:
- [ ] Configurar HTTPS con certificado SSL
- [ ] Agregar más películas a `data.js`
- [ ] Personalizar colores en `styles.css`
- [ ] Configurar backups automáticos
- [ ] Agregar dominio personal
- [ ] Integrar con otras apps de CasaOS

---

**¿Necesitas ayuda?** Revisa los logs o usa el comando `docker logs cinenexus`
