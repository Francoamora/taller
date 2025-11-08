from django.conf import settings

def extras(request):
    return {
        'BRAND_NAME': getattr(settings, 'BRAND_NAME', 'Pocha’s'),
        'ADDRESS_STR': getattr(settings, 'ADDRESS_STR', ''),
        'WA_NUMBER': getattr(settings, 'WA_NUMBER', ''),
        'CAL_URL': getattr(settings, 'CALENDLY_URL', '') or getattr(settings, 'CALCOM_URL', ''),
    }
