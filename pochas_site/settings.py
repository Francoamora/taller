from pathlib import Path
import os
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent

# Load .env if present
load_dotenv(BASE_DIR / '.env')

# --- Core ---
SECRET_KEY = os.environ.get('SECRET_KEY', 'dev-insecure-key-change-me')

# DEBUG admite 1/0/true/false
DEBUG = str(os.environ.get('DEBUG', '1')).lower() in ('1', 'true', 'yes', 'on')

# Hosts / CSRF
ALLOWED_HOSTS = [h for h in os.environ.get('ALLOWED_HOSTS', '*').split(',') if h]
# Si definís CSRF_TRUSTED_ORIGINS, separá por coma (ej: https://tudominio.com,https://www.tudominio.com)
_csrf = os.environ.get('CSRF_TRUSTED_ORIGINS', '').strip()
CSRF_TRUSTED_ORIGINS = [u for u in _csrf.split(',') if u] if _csrf else []

INSTALLED_APPS = [
    'whitenoise.runserver_nostatic',
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'taller',
]

MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'pochas_site.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [BASE_DIR / 'taller' / 'templates'],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
                'taller.context.extras',
            ],
        },
    },
]

WSGI_APPLICATION = 'pochas_site.wsgi.application'
ASGI_APPLICATION = 'pochas_site.asgi.application'

# --- Database (sqlite by default) ---
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}

# --- Password validation ---
AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator'},
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator'},
    {'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator'},
    {'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator'},
]

# --- Internationalization ---
LANGUAGE_CODE = 'es-ar'
TIME_ZONE = 'America/Argentina/Cordoba'
USE_I18N = True
USE_TZ = True

# --- Static files ---
STATIC_URL = '/static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'
STATICFILES_DIRS = [BASE_DIR / 'taller' / 'static']
WHITENOISE_MAX_AGE = 31536000
STATICFILES_STORAGE = 'whitenoise.storage.CompressedManifestStaticFilesStorage'

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

# --- Business settings ---
WA_NUMBER   = os.environ.get('WA_NUMBER', '5493482315074')   # +54 9 + área + número (sin 0 ni 15)
CALENDLY_URL = os.environ.get('CALENDLY_URL', '')            # p.ej: https://calendly.com/usuario/turno
CALCOM_URL   = os.environ.get('CALCOM_URL', '')              # p.ej: https://cal.com/usuario/turno

ADDRESS_STR = os.environ.get('ADDRESS_STR', 'Dr. Garro 1245, Villa Ocampo, Santa Fe')
BRAND_NAME  = os.environ.get('BRAND_NAME', "Pocha’s")

# --- Calendly API / Webhooks (opcionales) ---
CALENDLY_TOKEN = os.environ.get('CALENDLY_TOKEN', '')
CALENDLY_WEBHOOK_URL = os.environ.get('CALENDLY_WEBHOOK_URL', '')
CALENDLY_SIGNING_KEY = os.environ.get('CALENDLY_SIGNING_KEY', '')

# --- (Opcional) Seguridad para producción ---
# SECURE_PROXY_SSL_HEADER = ('HTTP_X_FORWARDED_PROTO', 'https')
# SESSION_COOKIE_SECURE = not DEBUG
# CSRF_COOKIE_SECURE = not DEBUG
# SECURE_HSTS_SECONDS = 31536000 if not DEBUG else 0
# SECURE_HSTS_INCLUDE_SUBDOMAINS = not DEBUG
# SECURE_HSTS_PRELOAD = not DEBUG
# SECURE_REFERRER_POLICY = 'strict-origin-when-cross-origin'
