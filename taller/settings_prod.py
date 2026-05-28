import os

from django.core.exceptions import ImproperlyConfigured

from pochas_site.settings import *  # noqa: F403
from pochas_site.settings import _env_bool, _env_list  # noqa: F401 — no van con import *

DEBUG = False

_allowed = _env_list('ALLOWED_HOSTS')  # noqa: F405
if not _allowed:
    raise ImproperlyConfigured(
        'ALLOWED_HOSTS es obligatorio en producción (hosts separados por coma).'
    )
ALLOWED_HOSTS = _allowed

_csrf = _env_list('CSRF_TRUSTED_ORIGINS')  # noqa: F405
if _csrf:
    CSRF_TRUSTED_ORIGINS = _csrf
else:
    CSRF_TRUSTED_ORIGINS = [
        f'https://{host}' for host in ALLOWED_HOSTS if not host.startswith('http')
    ]

_secret = os.environ.get('SECRET_KEY', '').strip()
if not _secret:
    raise ImproperlyConfigured('SECRET_KEY es obligatorio en producción.')
SECRET_KEY = _secret

STATIC_ROOT = BASE_DIR / 'staticfiles'  # noqa: F405
MEDIA_ROOT = BASE_DIR / 'media'
STATICFILES_STORAGE = 'whitenoise.storage.CompressedManifestStaticFilesStorage'

SESSION_COOKIE_SECURE = _env_bool('SESSION_COOKIE_SECURE', default=True)  # noqa: F405
CSRF_COOKIE_SECURE = _env_bool('CSRF_COOKIE_SECURE', default=True)  # noqa: F405
SECURE_SSL_REDIRECT = _env_bool('SECURE_SSL_REDIRECT', default=False)  # noqa: F405
SECURE_PROXY_SSL_HEADER = ('HTTP_X_FORWARDED_PROTO', 'https')
