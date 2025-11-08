from django import forms
from .models import Turno, SERVICIO_CHOICES, FRANJA_CHOICES, MODALIDAD_CHOICES, PRIORIDAD_CHOICES

class TurnoForm(forms.ModelForm):
    # múltiple selección de servicios
    servicios = forms.MultipleChoiceField(
        choices=[(s, s) for s, _ in SERVICIO_CHOICES],
        widget=forms.CheckboxSelectMultiple,
        required=False,
        label="Servicios requeridos",
    )

    franja = forms.ChoiceField(choices=FRANJA_CHOICES, initial="indiferente")
    modalidad = forms.ChoiceField(choices=MODALIDAD_CHOICES, initial="deja_auto")
    prioridad = forms.ChoiceField(choices=PRIORIDAD_CHOICES, initial="normal")

    class Meta:
        model = Turno
        fields = [
            "nombre", "telefono", "email",
            "vehiculo_marca", "vehiculo_modelo", "vehiculo_patente", "vehiculo_anio", "vehiculo_combustible",
            "servicios", "sintomas",
            "fecha_pref", "franja", "modalidad", "direccion",
            "prioridad",
        ]
        widgets = {
            "fecha_pref": forms.DateInput(attrs={"type": "date"}),
            "sintomas": forms.Textarea(attrs={"rows": 3}),
        }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)

        # Aplicamos clases Tailwind/propias sin usar filtros en template
        for name, field in self.fields.items():
            w = field.widget
            base = w.attrs.get("class", "")

            if name in ("franja", "modalidad", "prioridad"):
                w.attrs["class"] = (base + " select").strip()
            elif name == "sintomas":
                w.attrs["class"] = (base + " textarea").strip()
            elif name == "servicios":
                # contenedor de checkboxes
                w.attrs["class"] = (base + " checkbox-group").strip()
            else:
                w.attrs["class"] = (base + " input").strip()
