from django.conf import settings
from django.shortcuts import render, redirect
from django.utils.http import urlencode
from django.contrib.admin.views.decorators import staff_member_required
from .forms import TurnoForm
from .models import Turno

SERVICIOS = [
    { "title": "Alineación 3D y balanceo", "desc": "Medición precisa y corrección milimétrica para prolongar la vida de tus neumáticos." },
    { "title": "Frenos y suspensión", "desc": "Reparación, rectificado y cambio de pastillas, amortiguadores y bujes." },
    { "title": "Aceite y filtros", "desc": "Cambios programados con insumos de calidad para un motor protegido." },
    { "title": "Inyección electrónica", "desc": "Scanner y diagnóstico por computadora para detectar fallas y optimizar consumo." },
    { "title": "Mantenimiento de motor", "desc": "Servicios preventivos, correas de distribución y puesta a punto." },
    { "title": "Diagnóstico por computadora", "desc": "Lectura de códigos, test de sensores y reporte de estado del vehículo." },
]

def home(request):
    return render(request, "index.html", {"servicios": SERVICIOS})

def turnos(request):
    form = TurnoForm()
    return render(request, "turnos.html", {"form": form})

def crear_turno(request):
    if request.method != "POST":
        return redirect("turnos")
    form = TurnoForm(request.POST)
    if form.is_valid():
        turno = form.save()
        # Mensaje para WhatsApp
        servicios_txt = ", ".join(turno.servicios or [])
        msg = "\n".join([
            "Hola Pocha’s, quiero solicitar un turno (sin horario rígido):",
            "",
            f"• Nombre: {turno.nombre}",
            f"• Teléfono: {turno.telefono}",
            f"• Email: {turno.email or '-'}",
            f"• Vehículo: {turno.vehiculo_marca} {turno.vehiculo_modelo} — Patente {turno.vehiculo_patente} — Año {turno.vehiculo_anio} — {turno.vehiculo_combustible}",
            f"• Servicios: {servicios_txt or '-'}",
            f"• Síntomas: {turno.sintomas or '-'}",
            f"• Fecha preferida: {turno.fecha_pref or '-'} — Franja: {turno.get_franja_display()}",
            f"• Modalidad: {turno.get_modalidad_display()} — Dirección: {turno.direccion or '-'}",
            f"• Prioridad: {turno.get_prioridad_display()}",
        ])
        wa = f"https://wa.me/{settings.WA_NUMBER}?" + urlencode({"text": msg})
        return render(request, "turno_enviado.html", {"wa_url": wa})
    return render(request, "turnos.html", {"form": form})

def calendario(request):
    # Opcional: Calendly o Cal.com como “agenda de referencia”, sin webhooks.
    cal_url = settings.CALENDLY_URL or settings.CALCOM_URL
    return render(request, "calendario.html", {"cal_url": cal_url})

@staff_member_required
def backoffice(request):
    # Kanban simple agrupado por estado
    columnas = [
        ("nuevo", "Nuevo"),
        ("contactado", "Contactado"),
        ("diagnostico", "Diagnóstico"),
        ("en_curso", "En curso"),
        ("espera_repuesto", "Espera repuesto"),
        ("para_entrega", "Para entrega"),
        ("entregado", "Entregado"),
        ("cancelado", "Cancelado"),
    ]
    data = [(eid, nombre, Turno.objects.filter(estado=eid).order_by("creado")) for eid, nombre in columnas]
    return render(request, "backoffice.html", {"columnas": data})
