# Pocha’s — Taller mecánico (Django)

## Cómo correr
```bash
python -m venv .venv
. .venv/Scripts/activate  # Windows PowerShell: .venv\Scripts\Activate.ps1
pip install -r requirements.txt
cp .env.example .env  # o creá tu .env
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Abrí: http://127.0.0.1:8000/

- Admin: http://127.0.0.1:8000/admin/ (gestiona Turnos)
- Turnos: http://127.0.0.1:8000/turnos/
- Calendario: http://127.0.0.1:8000/turnos/calendario/

## Configuración
Editá `.env`:
- `SECRET_KEY`: uno largo/aleatorio para producción.
- `DEBUG`: 0 en producción.
- `ALLOWED_HOSTS`: tu dominio o IP.
- `WA_NUMBER`: número de WhatsApp en formato internacional **549...**.
- `CALENDLY_URL` o `CALCOM_URL`: URL del calendario embebible.
- `ADDRESS_STR`, `BRAND_NAME`.

## Deploy rápido (static)
- `whitenoise` ya configurado.
- Ejecutá `python manage.py collectstatic` en producción.
- Serví con `gunicorn`/`uvicorn` detrás de Nginx o usá un PaaS (Railway/Render/PythonAnywhere).
