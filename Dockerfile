# CineNexus - Backend con FastAPI + Frontend
FROM python:3.11-slim

# Establecer directorio de trabajo
WORKDIR /app

# Instalar dependencias del sistema
RUN apt-get update && apt-get install -y --no-install-recommends \
    && rm -rf /var/lib/apt/lists/*

# Copiar requirements e instalar dependencias Python
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copiar archivos del proyecto
COPY procesador.py .
COPY index.html .
COPY styles.css .
COPY app.js .
COPY data.js .

# Exponer puerto
EXPOSE 8080

# Variables de entorno
ENV PYTHONUNBUFFERED=1

# Comando de inicio
CMD ["python", "procesador.py"]
