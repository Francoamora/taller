// Pocha's Auto Shop - interactions and motion
(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const onReady = (fn) => {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn, { once: true });
    } else {
      fn();
    }
  };

  const rafThrottle = (fn) => {
    let queued = false;
    return (...args) => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        fn(...args);
      });
    };
  };

  onReady(() => {
    const yearEl = document.getElementById("y");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    const header = document.querySelector("header.sticky");
    const progress = document.getElementById("header-progress");
    let lastScroll = window.scrollY;

    const updateChrome = rafThrottle(() => {
      const currentScroll = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

      if (header) {
        header.classList.toggle("is-scrolled", currentScroll > 20);
        if (!prefersReducedMotion && currentScroll > 120) {
          header.style.transform = currentScroll > lastScroll ? "translateY(-100%)" : "translateY(0)";
        } else {
          header.style.transform = "translateY(0)";
        }
      }

      if (progress) {
        progress.style.width = `${Math.min(100, Math.max(0, (currentScroll / maxScroll) * 100))}%`;
      }

      lastScroll = currentScroll;
    });

    updateChrome();
    window.addEventListener("scroll", updateChrome, { passive: true });

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (event) {
        const href = this.getAttribute("href");
        if (!href || href === "#") return;
        const target = document.querySelector(href);
        if (!target) return;

        event.preventDefault();
        const headerHeight = header?.offsetHeight || 64;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: prefersReducedMotion ? "auto" : "smooth"
        });
      });
    });

    const heroSection = document.querySelector("#inicio");
    if (heroSection && !prefersReducedMotion) {
      const heroTitle = heroSection.querySelector("h1");
      const heroImage = heroSection.querySelector("img");
      const updateHero = rafThrottle(() => {
        const scrollY = window.scrollY;
        if (scrollY >= window.innerHeight) return;
        if (heroTitle) {
          heroTitle.style.transform = `translate3d(0, ${scrollY * 0.14}px, 0)`;
          heroTitle.style.opacity = String(Math.max(0, 1 - scrollY / 520));
        }
        if (heroImage) {
          heroImage.style.transform = `translate3d(0, ${scrollY * -0.08}px, 0) scale(${1 + scrollY * 0.00016})`;
        }
      });
      updateHero();
      window.addEventListener("scroll", updateHero, { passive: true });
    }

    if (!prefersReducedMotion) {
      document.querySelectorAll('a[class*="bg-sky"], a[class*="bg-amber"], button').forEach((button) => {
        button.addEventListener("click", (event) => {
          const ripple = document.createElement("span");
          const rect = button.getBoundingClientRect();
          const size = Math.max(rect.width, rect.height);
          ripple.className = "ui-ripple";
          ripple.style.width = `${size}px`;
          ripple.style.height = `${size}px`;
          ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
          ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
          button.style.position = "relative";
          button.style.overflow = "hidden";
          button.appendChild(ripple);
          window.setTimeout(() => ripple.remove(), 620);
        });
      });
    }

    (function revealServiceCards() {
      const cards = [...document.querySelectorAll('.service-card-premium')];
      if (!cards.length) return;

      if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        cards.forEach(card => card.classList.add('is-visible'));
        return;
      }

      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = cards.indexOf(entry.target);
          window.setTimeout(() => entry.target.classList.add('is-visible'), Math.max(0, index) * 55);
          obs.unobserve(entry.target);
        });
      }, { threshold: 0.08, rootMargin: '120px 0px -20px 0px' });

      cards.forEach(card => observer.observe(card));
      window.setTimeout(() => cards.forEach(card => card.classList.add('is-visible')), 1400);
    })();

    function initGSAP() {
      if (prefersReducedMotion || !window.gsap || !window.ScrollTrigger) return false;

      gsap.registerPlugin(ScrollTrigger);

      const heroH1 = document.querySelector("#inicio h1");
      if (heroH1) {
        gsap.from(heroH1, { opacity: 0, y: 28, duration: 1, ease: "power3.out", clearProps: "opacity,transform" });
      }

      ["#auxilio > div", "#contacto > div"].forEach((selector) => {
        const el = document.querySelector(selector);
        if (!el) return;
        gsap.from(el, {
          opacity: 0,
          y: 30,
          duration: 0.85,
          ease: "power2.out",
          clearProps: "opacity,transform",
          scrollTrigger: { trigger: el, start: "top 84%", once: true }
        });
      });

      return true;
    }

    function waitForGSAP(attempt = 0) {
      if (initGSAP()) return;
      if (attempt < 20) window.setTimeout(() => waitForGSAP(attempt + 1), 80);
    }

    if (document.readyState === "complete") waitForGSAP();
    else window.addEventListener("load", () => waitForGSAP(), { once: true });

    (function enhanceFormAttributes() {
      const byId = id => document.getElementById(id);
      const nombre = byId("id_nombre");
      if (nombre) nombre.setAttribute("autocomplete", "name");

      const tel = byId("id_telefono");
      if (tel) {
        tel.setAttribute("type", "tel");
        tel.setAttribute("inputmode", "tel");
        tel.setAttribute("autocomplete", "tel");
        tel.setAttribute("pattern", "[0-9+()\\s-]{7,18}");
        tel.addEventListener("input", () => { tel.value = tel.value.replace(/[^\d\s+()-]/g, ""); });
      }

      const email = byId("id_email");
      if (email) email.setAttribute("autocomplete", "email");

      const patente = byId("id_vehiculo_patente");
      if (patente) {
        patente.setAttribute("pattern", "^[A-Z0-9-\\s]{5,10}$");
        patente.addEventListener("input", () => { patente.value = patente.value.toUpperCase(); });
      }

      const anio = byId("id_vehiculo_anio");
      if (anio) {
        const year = new Date().getFullYear();
        anio.setAttribute("inputmode", "numeric");
        anio.setAttribute("pattern", "^[12][0-9]{3}$");
        anio.setAttribute("min", String(year - 40));
        anio.setAttribute("max", String(year + 1));
      }

      const fecha = byId("id_fecha_pref");
      if (fecha) {
        const now = new Date();
        const iso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
        fecha.setAttribute("min", iso);
      }

      const direccion = byId("id_direccion");
      if (direccion) direccion.setAttribute("autocomplete", "street-address");
    })();

    (function whatsappPrefill() {
      const waBtn = document.querySelector('#reserva a[href*="wa.me"]');
      if (!waBtn) return;

      const getSelectText = (name) => {
        const el = document.querySelector(`select[name="${name}"]`);
        return el ? (el.options[el.selectedIndex]?.text || "") : "";
      };
      const getModalidadTexto = () => {
        const radio = document.querySelector('input[name="modalidad"]:checked');
        return (radio?.closest("label")?.textContent || radio?.value || "").trim();
      };
      const getServicios = () => [...document.querySelectorAll('input[name="servicios"]:checked')]
        .map(cb => cb.closest("label")?.textContent?.trim() || cb.value || "")
        .filter(Boolean);
      const getNumber = (href) => /wa\.me\/(\d+)/.exec(href || "")?.[1] || "";

      waBtn.addEventListener("click", () => {
        const baseNumber = getNumber(waBtn.getAttribute("href"));
        if (!baseNumber) return;

        const value = (id) => document.getElementById(id)?.value?.trim() || "";
        const lines = ["Hola, quiero coordinar un turno:"];
        const nombre = value("id_nombre");
        const tel = value("id_telefono");
        const email = value("id_email");
        const vehiculo = [value("id_vehiculo_marca"), value("id_vehiculo_modelo"), value("id_vehiculo_anio") && `(${value("id_vehiculo_anio")})`, value("id_vehiculo_patente")].filter(Boolean).join(" ");
        const servicios = getServicios();
        const prefs = [value("id_fecha_pref") && `fecha ${value("id_fecha_pref")}`, getSelectText("franja"), getSelectText("prioridad")].filter(Boolean).join(" · ");

        if (nombre) lines.push(`- Nombre: ${nombre}`);
        if (tel) lines.push(`- Telefono: ${tel}`);
        if (email) lines.push(`- Email: ${email}`);
        if (vehiculo) lines.push(`- Vehiculo: ${vehiculo}`);
        if (servicios.length) lines.push(`- Servicios: ${servicios.join(", ")}`);
        if (getModalidadTexto()) lines.push(`- Modalidad: ${getModalidadTexto()}`);
        if (value("id_direccion")) lines.push(`- Direccion: ${value("id_direccion")}`);
        if (prefs) lines.push(`- Preferencias: ${prefs}`);
        lines.push("Gracias.");

        waBtn.setAttribute("href", `https://wa.me/${baseNumber}?text=${encodeURIComponent(lines.join("\n"))}`);
      });
    })();
  });
})();
