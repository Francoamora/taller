from django.contrib import admin
from .models import Turno

@admin.register(Turno)
class TurnoAdmin(admin.ModelAdmin):
    list_display = (
        "creado",
        "nombre",
        "telefono",
        "vehiculo_patente",
        "servicios_str",
        "fecha_pref",
        "franja",
        "modalidad",
        "prioridad",
        "estado",
    )
    list_filter = ("estado", "prioridad", "franja", "modalidad", "fecha_pref", "creado")
    search_fields = ("nombre", "telefono", "vehiculo_patente", "vehiculo_marca", "vehiculo_modelo", "sintomas")
    ordering = ("-creado",)
    list_per_page = 25

    actions = [
        "marcar_contactado",
        "marcar_en_curso",
        "marcar_para_entrega",
        "marcar_entregado",
        "marcar_cancelado",
    ]

    def marcar_contactado(self, request, qs):
        qs.update(estado="contactado")
    marcar_contactado.short_description = "Marcar como Contactado"

    def marcar_en_curso(self, request, qs):
        qs.update(estado="en_curso")
    marcar_en_curso.short_description = "Marcar como En curso"

    def marcar_para_entrega(self, request, qs):
        qs.update(estado="para_entrega")
    marcar_para_entrega.short_description = "Marcar como Para entrega"

    def marcar_entregado(self, request, qs):
        qs.update(estado="entregado")
    marcar_entregado.short_description = "Marcar como Entregado"

    def marcar_cancelado(self, request, qs):
        qs.update(estado="cancelado")
    marcar_cancelado.short_description = "Marcar como Cancelado"
