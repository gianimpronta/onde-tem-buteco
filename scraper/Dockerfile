# Imagem do scraper para rodar na VPS, ao lado do Postgres.
#
# Desde a migração do Supabase para o Postgres da VPS (2026-08-22), o banco só
# escuta na rede interna do servidor. Um runner do GitHub Actions não alcança
# esse banco, então o scraper roda como container na própria VPS, agendado
# por timer, na mesma rede do Postgres e do FlareSolverr.
#
# A URL do banco (POSTGRES_URL_NON_POOLING) e a do FlareSolverr
# (FLARESOLVERR_URL) chegam por variável de ambiente no `docker run`/compose.
# Nenhum segredo entra na imagem.
FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1

WORKDIR /app

# requirements-lock.txt fixa cada dependência (inclusive as transitivas) com
# hash, e --only-binary impede rodar setup.py de pacote baixado. Regenerar
# quando o requirements.txt mudar:
#   pip-compile --generate-hashes --allow-unsafe --strip-extras \
#     --no-emit-index-url --output-file requirements-lock.txt requirements.txt
COPY requirements-lock.txt .
RUN pip install --require-hashes --only-binary :all: -r requirements-lock.txt

COPY main.py .

# Usuário sem privilégios: o scraper só faz HTTP de saída e fala com o banco.
RUN useradd --create-home --uid 10001 scraper
USER scraper

ENTRYPOINT ["python", "main.py"]
CMD ["--backfill-missing-geocodes"]
