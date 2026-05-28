# Pocha's — Taller mecánico (Django)

Sitio para solicitar turnos de taller. Los datos sensibles (teléfono, dirección, `SECRET_KEY`) van solo en `.env`, nunca en el repositorio.

## Cómo correr (local)

```bash
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env        # completá WA_NUMBER, ADDRESS_STR, SECRET_KEY
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Abrí: http://127.0.0.1:8000/

- Admin: http://127.0.0.1:8000/admin/
- Turnos: http://127.0.0.1:8000/turnos/
- Calendario: http://127.0.0.1:8000/turnos/calendario/
- Backoffice (staff): http://127.0.0.1:8000/backoffice/

## Configuración (`.env`)

| Variable | Descripción |
|----------|-------------|
| `SECRET_KEY` | Clave Django (generá una nueva para producción) |
| `DEBUG` | `1` en local, `0` en producción |
| `ALLOWED_HOSTS` | Hosts permitidos, separados por coma |
| `CSRF_TRUSTED_ORIGINS` | Orígenes HTTPS para CSRF (producción) |
| `WA_NUMBER` | WhatsApp internacional sin `+` (ej. `54911...`) |
| `ADDRESS_STR` | Dirección del taller |
| `BRAND_NAME` | Nombre visible del negocio |
| `CALENDLY_URL` / `CALCOM_URL` | Agenda embebible (opcional) |

Generar `SECRET_KEY`:

```bash
python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```

## Producción (PythonAnywhere u otro)

1. Definí variables de entorno en el panel del host (no subas `.env` al repo).
2. Usá `DJANGO_SETTINGS_MODULE=taller.settings_prod` (o el módulo que configure tu WSGI).
3. Obligatorio: `SECRET_KEY`, `ALLOWED_HOSTS`, `DEBUG=0`.
4. Recomendado: `CSRF_TRUSTED_ORIGINS=https://tudominio.com`
5. `python manage.py collectstatic` y serví con WhiteNoise / Nginx / Gunicorn.

Ejemplo de variables en PythonAnywhere:

```env
SECRET_KEY=tu-clave-larga-aleatoria
DEBUG=0
ALLOWED_HOSTS=tuusuario.pythonanywhere.com
CSRF_TRUSTED_ORIGINS=https://tuusuario.pythonanywhere.com
WA_NUMBER=549...
ADDRESS_STR=Tu dirección
```

## Seguridad

- `.env`, `db.sqlite3` y `.venv` están en `.gitignore`.
- No commitees tokens de Calendly ni claves reales.
- Si alguna clave estuvo expuesta en GitHub, **rotala** en producción y en PythonAnywhere.
- El backoffice exige usuario staff (`@staff_member_required`).
- Con `DEBUG=0` se activan cookies seguras, HSTS y cabeceras básicas (ver `pochas_site/settings.py`).

## Deploy rápido (static)

- `whitenoise` ya configurado.
- `python manage.py collectstatic` en producción.
- Gunicorn/uvicorn detrás de Nginx, o PaaS (Railway, Render, PythonAnywhere).
