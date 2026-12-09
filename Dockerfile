FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PORT=7860 \
    PYTHAINLP_DATA_DIR=/tmp/pythainlp-data

# libgomp1 is required by LightGBM (OpenMP runtime) on Debian slim images
RUN apt-get update \
    && apt-get install -y --no-install-recommends libgomp1 \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir --upgrade pip \
    && pip install --no-cache-dir -r requirements.txt

# UID 1000 ensures compatibility with Hugging Face Spaces Docker runtime
RUN useradd --create-home --uid 1000 --shell /bin/bash appuser

COPY --chown=appuser:appuser config.yaml ./config.yaml
COPY --chown=appuser:appuser src ./src
COPY --chown=appuser:appuser data/raw/transactions.csv ./data/raw/transactions.csv
COPY --chown=appuser:appuser models_artifacts ./models_artifacts
COPY --chown=appuser:appuser outputs/metrics ./outputs/metrics

USER appuser

EXPOSE 7860

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
    CMD python -c "import os, urllib.request; port = os.environ.get('PORT', '7860'); resp = urllib.request.urlopen(f'http://127.0.0.1:{port}/health', timeout=3); assert resp.status == 200"

CMD ["sh", "-c", "uvicorn src.api.main:app --host 0.0.0.0 --port ${PORT:-7860}"]
