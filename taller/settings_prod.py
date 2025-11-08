# /home/PochasOcampo25/taller/taller/settings_prod.py

from pochas_site.settings import *  # Importa tu settings base correcto
import os
from pathlib import Path

# Producción
DEBUG = False

ALLOWED_HOSTS = ["pochasocampo25.pythonanywhere.com"]
CSRF_TRUSTED_ORIGINS = ["https://pochasocampo25.pythonanywhere.com"]

# Static/Media (PythonAnywhere usa mapeo de estáticos, pero igual definimos ROOTs para collectstatic)
STATIC_ROOT = BASE_DIR / "staticfiles"   # BASE_DIR viene del settings base importado
MEDIA_ROOT  = BASE_DIR / "media"

# Whitenoise (opcional si servís estáticos vía PA; no molesta)
STATICFILES_STORAGE = "whitenoise.storage.CompressedManifestStaticFilesStorage"

# SECRET_KEY desde variable de entorno (definila en Web > Environment)
if "SECRET_KEY" in os.environ:
    SECRET_KEY = os.environ["SECRET_KEY"]

# Si usás HTTP en el plan free, mantené sin forzar redirect a HTTPS
SECURE_SSL_REDIRECT = False
SESSION_COOKIE_SECURE = False
CSRF_COOKIE_SECURE = False

# Cabecera si estás detrás de proxy (no obligatorio en PA)
SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
