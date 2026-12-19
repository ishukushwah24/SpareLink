FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt && useradd --create-home sparelink
COPY app.py postgres_db.py index.html sample.csv ui.js style.css parts.png font.woff2 *.txt ./
COPY ai/ ai/
COPY maps/ maps/
USER sparelink
ENV PYTHONUNBUFFERED=1
CMD ["python","app.py"]
