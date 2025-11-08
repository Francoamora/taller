# taller/settings_prod.py
from .settings import *
import os

DEBUG = False

# Dominio(s) de producción separados por coma (ej: "tuusuario.pythonanywhere.com,midominio.com")
ALLOWED_HOSTS = os.getenv("ALLOWED_HOSTS", "tuusuario.pythonanywhere.com").split(",")

# Necesario para usar {{ request }} en templates (por si en base no lo tenés)
if "django.template.context_processors.request" not in TEMPLATES[0]["OPTIONS"]["context_processors"]:
    TEMPLATES[0]["OPTIONS"]["context_processors"].append("django.template.context_processors.request")

# Seguridad y CSRF
CSRF_TRUSTED_ORIGINS = [f"https://{h.strip()}" for h in ALLOWED_HOSTS if h.strip()]
SECURE_SSL_REDIRECT = os.getenv("SECURE_SSL_REDIRECT", "1") == "1"
SESSION_COOKIE_SECURE = True
CSRF_COOKIE_SECURE = True
SECURE_HSTS_SECONDS = 31536000 if SECURE_SSL_REDIRECT else 0
SECURE_HSTS_INCLUDE_SUBDOMAINS = SECURE_SSL_REDIRECT
SECURE_HSTS_PRELOAD = False
SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")

# Static con WhiteNoise
STATIC_URL = "static/"
STATIC_ROOT = BASE_DIR / "staticfiles"
STATICFILES_STORAGE = "whitenoise.storage.CompressedManifestStaticFilesStorage"

# Zona horaria/idioma
TIME_ZONE = "America/Argentina/Cordoba"
LANGUAGE_CODE = "es-ar"  # Si tu build no trae locale, podés usar "es"

# Logging mínimo (útil en PA)
LOGGING = {
    "version": 1,
    "disable_existing_loggers": False,
    "handlers": {"console": {"class": "logging.StreamHandler"}},
    "root": {"handlers": ["console"], "level": "INFO"},
}
