// Pocha's Auto Shop – JavaScript Simplificado y Funcional (reemplazo completo)
document.addEventListener("DOMContentLoaded", () => {
  console.log('%cPocha\'s – Sistema Iniciado', 'color:#0ea5e9; font-weight:bold;');

  // ===== 1. Año en footer =====
  const yearEl = document.getElementById("y");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ===== 2. Header blur + auto-hide al scrollear =====
  const header = document.querySelector("header.sticky");
  let lastScroll = 0;
  const applyScrolled = () => {
    const currentScroll = window.scrollY;
    if (header) {
      header.classList.toggle("is-scrolled", currentScroll > 20);
      if (currentScroll > 100) {
        header.style.transform = (currentScroll > lastScroll) ? 'translateY(-100%)' : 'translateY(0)';
        header.style.transition = 'transform 0.3s ease';
      }
      lastScroll = currentScroll;
    }
  };
  applyScrolled();
  window.addEventListener("scroll", applyScrolled, { passive: true });

  // ===== 3. Smooth scroll para anchors =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const headerHeight = header?.offsetHeight || 64;
        const targetPosition = target.offsetTop - headerHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });

  // ===== 4. Parallax suave en hero (opcional, no intrusivo) =====
  const heroSection = document.querySelector("#inicio");
  if (heroSection) {
    const heroTitle = heroSection.querySelector("h1");
    const heroImage = heroSection.querySelector("img");
    window.addEventListener("scroll", () => {
      const s = window.scrollY;
      if (s < window.innerHeight) {
        if (heroTitle) {
          heroTitle.style.transform = `translateY(${s * 0.2}px)`;
          heroTitle.style.opacity = Math.max(0, 1 - (s / 400));
        }
        if (heroImage) {
          heroImage.style.transform = `translateY(${s * -0.1}px) scale(${1 + s * 0.0002})`;
        }
      }
    }, { passive: true });
  }

  // ===== 5. Fade-in para .glass =====
  const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        entry.target.style.opacity = '0';
        entry.target.style.transform = 'translateY(30px)';
        requestAnimationFrame(() => {
          entry.target.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        });
        entry.target.dataset.animated = 'true';
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.glass').forEach(card => fadeInObserver.observe(card));

  // ===== 6. Ripple sutil en botones =====
  const ensureRippleKeyframes = () => {
    if (!document.querySelector('#ripple-keyframes')) {
      const style = document.createElement('style');
      style.id = 'ripple-keyframes';
      style.textContent = `@keyframes ripple-anim { to { transform: scale(2); opacity: 0; } }`;
      document.head.appendChild(style);
    }
  };
  const createRipple = (event, button) => {
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    ripple.style.cssText = `
      position:absolute;width:${size}px;height:${size}px;left:${x}px;top:${y}px;
      background:rgba(255,255,255,.5);border-radius:50%;transform:scale(0);
      animation:ripple-anim .6s ease-out;pointer-events:none;
    `;
    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  };
  ensureRippleKeyframes();
  document.querySelectorAll('a[class*="bg-sky"], a[class*="bg-amber"], button').forEach(btn => {
    btn.addEventListener('click', function (e) { createRipple(e, this); });
  });

  // ===== 7. Hover lift en cards =====
  document.querySelectorAll('.glass').forEach(card => {
    card.addEventListener('mouseenter', function () {
      this.style.transform = 'translateY(-4px)'; this.style.transition = 'transform .3s ease';
    });
    card.addEventListener('mouseleave', function () { this.style.transform = 'translateY(0)'; });
  });

  // ===== 8. GSAP (opcional) =====
  setTimeout(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce && window.gsap && window.ScrollTrigger) {
      try {
        gsap.registerPlugin(ScrollTrigger);
        gsap.from("#servicios .glass", {
          opacity: 0, y: 40, duration: 0.8, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: "#servicios", start: "top 75%" }
        });
        gsap.from("#auxilio", {
          opacity: 0, y: 30, duration: 1, ease: "power2.out",
          scrollTrigger: { trigger: "#auxilio", start: "top 80%" }
        });
        gsap.from("#contacto", {
          opacity: 0, y: 30, duration: 1, ease: "power2.out",
          scrollTrigger: { trigger: "#contacto", start: "top 80%" }
        });
        const heroH1 = document.querySelector("#inicio h1");
        if (heroH1) gsap.from(heroH1, { opacity: 0, y: 30, duration: 1.2, ease: "power3.out" });
      } catch (e) {
        console.log('GSAP no inicializado:', e);
      }
    }
  }, 100);

  // ===== 9. Accesibilidad: Enter activa links =====
  document.querySelectorAll('a').forEach(link => {
    link.addEventListener('keydown', (e) => { if (e.key === 'Enter') link.click(); });
  });

  // ===== 10. Turnos: mejoras de inputs (UX móvil + validación suave) =====
  (function enhanceFormAttributes () {
    const byId = id => document.getElementById(id);

    const nombre = byId('id_nombre');          if (nombre)  nombre.setAttribute('autocomplete','name');
    const tel    = byId('id_telefono');
    if (tel) {
      tel.setAttribute('type','tel');
      tel.setAttribute('inputmode','numeric');
      tel.setAttribute('autocomplete','tel');
      tel.setAttribute('pattern','\\d{7,15}');
      tel.addEventListener('input', () => { tel.value = tel.value.replace(/[^\d\s+()-]/g,''); });
    }

    const email  = byId('id_email');           if (email)   email.setAttribute('autocomplete','email');
    const pat    = byId('id_vehiculo_patente');
    if (pat) {
      pat.setAttribute('pattern','^[A-Z0-9-\\s]{5,10}$');
      pat.addEventListener('input', () => { pat.value = pat.value.toUpperCase(); });
    }

    const anio   = byId('id_vehiculo_anio');
    if (anio) {
      anio.setAttribute('inputmode','numeric');
      anio.setAttribute('pattern','^[12][0-9]{3}$');
      const y = new Date().getFullYear();
      anio.setAttribute('min', String(y - 40));   // hasta 40 años atrás
      anio.setAttribute('max', String(y + 1));    // 1 año adelante por si acaso
    }

    const fecha  = byId('id_fecha_pref');
    if (fecha) {
      const toISO = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
      fecha.setAttribute('min', toISO(new Date()));
    }

    const dir = byId('id_direccion');          if (dir) dir.setAttribute('autocomplete','street-address');
  })();

  // ===== 11. Turnos: Dirección visible según modalidad (con live region) =====
  (function direccionByModalidad () {
    const dirWrap = document.getElementById('direccion-wrap');
    const ensureLive = () => {
      let live = document.getElementById('form-live');
      if (!live) {
        live = document.createElement('div');
        live.id = 'form-live';
        live.setAttribute('role','status');
        live.setAttribute('aria-live','polite');
        live.style.position = 'absolute';
        live.style.left = '-9999px';
        document.body.appendChild(live);
      }
      return live;
    };
    const live = ensureLive();

    function toggleDireccionByText(txt){
      if (!dirWrap) return;
      const t = (txt||'').toLowerCase();
      const show = t.includes('retiro') || t.includes('auxilio');
      dirWrap.style.display = show ? '' : 'none';
      live.textContent = show ? 'Campo Dirección visible.' : 'Campo Dirección oculto.';
    }
    function toggleDireccion() {
      const modalidadEl = document.querySelector('[name="modalidad"]');
      if (!modalidadEl) return;
      let txt = '';
      if (modalidadEl.tagName === 'SELECT') {
        txt = (modalidadEl.options[modalidadEl.selectedIndex]?.text || '');
      } else {
        const checked = document.querySelector('input[name="modalidad"]:checked');
        txt = (checked?.closest('label')?.textContent || checked?.value || '');
      }
      toggleDireccionByText(txt);
    }

    // radios o select
    document.querySelectorAll('input[name="modalidad"]').forEach(r => r.addEventListener('change', toggleDireccion));
    const sel = document.querySelector('select[name="modalidad"]');
    if (sel) sel.addEventListener('change', toggleDireccion);

    // estado inicial
    toggleDireccion();
  })();

  // ===== 12. WhatsApp: armar mensaje con datos del formulario =====
  (function whatsappPrefill () {
    // Busca el botón WA dentro de la sección de reserva
    const waBtn = document.querySelector('#reserva a[href*="wa.me"]');
    if (!waBtn) return;

    function getLabelText(input) {
      if (!input) return '';
      const label = input.closest('label') ? input.closest('label') : document.querySelector(`label[for="${input.id}"]`);
      return (label && label.textContent) ? label.textContent.trim() : '';
    }

    function getServicios() {
      const items = [];
      document.querySelectorAll('input[name="servicios"]:checked').forEach(cb => {
        // intenta tomar texto de su label
        const lab = cb.closest('label');
        items.push(lab ? lab.textContent.trim() : (cb.value || ''));
      });
      return items;
    }

    function getModalidadTexto() {
      const sel = document.querySelector('select[name="modalidad"]');
      if (sel) return sel.options[sel.selectedIndex]?.text || '';
      const r = document.querySelector('input[name="modalidad"]:checked');
      if (!r) return '';
      return (r.closest('label')?.textContent || r.value || '').trim();
    }

    function getSelectText(name) {
      const el = document.querySelector(`select[name="${name}"]`);
      return el ? (el.options[el.selectedIndex]?.text || '') : '';
    }

    function buildMessage() {
      const nombre   = document.getElementById('id_nombre')?.value?.trim() || '';
      const tel      = document.getElementById('id_telefono')?.value?.trim() || '';
      const email    = document.getElementById('id_email')?.value?.trim() || '';
      const marca    = document.getElementById('id_vehiculo_marca')?.value?.trim() || '';
      const modelo   = document.getElementById('id_vehiculo_modelo')?.value?.trim() || '';
      const patente  = document.getElementById('id_vehiculo_patente')?.value?.trim() || '';
      const anio     = document.getElementById('id_vehiculo_anio')?.value?.trim() || '';
      const combus   = document.getElementById('id_vehiculo_combustible')?.value?.trim() || '';

      const fecha    = document.getElementById('id_fecha_pref')?.value || '';
      const franja   = getSelectText('franja');
      const prioridad= getSelectText('prioridad');
      const modalidad= getModalidadTexto();
      const direccion= document.getElementById('id_direccion')?.value?.trim() || '';

      const servicios = getServicios();

      let msg = [];
      msg.push('Hola, quiero coordinar un turno:');
      if (nombre) msg.push(`• Nombre: ${nombre}`);
      if (tel)    msg.push(`• Teléfono: ${tel}`);
      if (email)  msg.push(`• Email: ${email}`);
      if (marca || modelo || anio || patente) {
        msg.push('• Vehículo: ' + [marca, modelo, anio ? `(${anio})` : '', patente ? `– ${patente}` : ''].filter(Boolean).join(' '));
      }
      if (combus) msg.push(`• Combustible: ${combus}`);
      if (servicios.length) msg.push('• Servicios: ' + servicios.join(', '));
      if (modalidad) msg.push(`• Modalidad: ${modalidad}`);
      if (direccion) msg.push(`• Dirección: ${direccion}`);
      if (fecha || franja || prioridad) {
        msg.push('• Preferencias: ' + [fecha && `fecha ${fecha}`, franja && `franja ${franja}`, prioridad && `prioridad ${prioridad}`].filter(Boolean).join(' · '));
      }
      msg.push('Gracias.');
      return msg.join('\n');
    }

    function getBaseNumberFromHref(href) {
      const m = /wa\.me\/(\d+)/.exec(href || '');
      return m ? m[1] : '';
    }

    waBtn.addEventListener('click', (e) => {
      // Construye el texto y reescribe el href en el momento del click
      const baseHref = waBtn.getAttribute('href') || '';
      const num = getBaseNumberFromHref(baseHref);
      if (!num) return; // no tocamos si no podemos extraer número

      const text = buildMessage();
      const url  = `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
      waBtn.setAttribute('href', url);
    });
  })();

  console.log('%cOK: Todos los sistemas cargados', 'color:#10b981;');
});
