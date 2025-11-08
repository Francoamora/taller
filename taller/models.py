from django.db import models
from django.utils import timezone

SERVICIO_CHOICES = [
    ("Alineación 3D y balanceo", "Alineación 3D y balanceo"),
    ("Frenos y suspensión", "Frenos y suspensión"),
    ("Aceite y filtros", "Aceite y filtros"),
    ("Inyección electrónica", "Inyección electrónica"),
    ("Mantenimiento de motor", "Mantenimiento de motor"),
    ("Diagnóstico por computadora", "Diagnóstico por computadora"),
]

FRANJA_CHOICES = [
    ("maniana", "Mañana"),
    ("tarde", "Tarde"),
    ("indiferente", "Indiferente"),
]

MODALIDAD_CHOICES = [
    ("deja_auto", "Deja el auto"),
    ("espera", "Prefiere esperar"),
    ("retiro_domicilio", "Retiro a domicilio / Auxilio"),
]

PRIORIDAD_CHOICES = [
    ("normal", "Normal"),
    ("urgente", "Urgente"),
]

ESTADO_CHOICES = [
    ("nuevo", "Nuevo"),
    ("contactado", "Contactado"),
    ("diagnostico", "Diagnóstico"),
    ("en_curso", "En curso"),
    ("espera_repuesto", "Espera repuesto"),
    ("para_entrega", "Para entrega"),
    ("entregado", "Entregado"),
    ("cancelado", "Cancelado"),
]

class Turno(models.Model):
    # Cliente
    nombre = models.CharField(max_length=120)
    telefono = models.CharField(max_length=30)
    email = models.EmailField(blank=True, null=True)

    # Vehículo
    vehiculo_marca = models.CharField("Marca", max_length=80, blank=True)
    vehiculo_modelo = models.CharField("Modelo", max_length=80, blank=True)
    vehiculo_patente = models.CharField("Patente", max_length=20, blank=True)
    vehiculo_anio = models.CharField("Año", max_length=10, blank=True)
    vehiculo_combustible = models.CharField("Combustible", max_length=30, blank=True)

    # Solicitud
    servicios = models.JSONField(default=list, blank=True)  # lista de strings
    sintomas = models.TextField(blank=True)

    fecha_pref = models.DateField("Fecha preferida", blank=True, null=True)
    franja = models.CharField(max_length=12, choices=FRANJA_CHOICES, default="indiferente")
    modalidad = models.CharField(max_length=20, choices=MODALIDAD_CHOICES, default="deja_auto")
    direccion = models.CharField("Dirección para retiro/auxilio", max_length=200, blank=True)

    prioridad = models.CharField(max_length=10, choices=PRIORIDAD_CHOICES, default="normal")
    estado = models.CharField(max_length=20, choices=ESTADO_CHOICES, default="nuevo")

    creado = models.DateTimeField(default=timezone.now, editable=False)
    actualizado = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-creado"]

    def __str__(self):
        return f"{self.nombre} — {self.vehiculo_patente or 'sin patente'} — {self.estado}"

    @property
    def servicios_str(self):
        return ", ".join(self.servicios or [])
