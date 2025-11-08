from django.urls import path
from . import views

urlpatterns = [
    path("", views.home, name="home"),

    # Solicitudes (turnos SIN horario rígido)
    path("turnos/", views.turnos, name="turnos"),
    path("turnos/crear/", views.crear_turno, name="crear_turno"),

    # Calendario (embed opcional)
    path("turnos/calendario/", views.calendario, name="calendario"),

    # Backoffice simple (kanban)
    path("backoffice/", views.backoffice, name="backoffice"),
]





