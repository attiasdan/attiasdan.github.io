/* ============================================================
   Comportamentos do site
   - Aplica dados editáveis (data.js + ajustes do painel)
   - Menu, animações, galeria, lightbox
   - Formulário de orçamento -> WhatsApp
   - Eventos de analytics (dataLayer / GA4, quando configurado)
   ============================================================ */
(function () {
  "use strict";

  var DATA = window.SITE_DATA || { profile: {}, services: [], gallery: [], packages: [] };
  var CONFIG = window.SITE_CONFIG || {};
  var OVERRIDE_KEY = "attias.site.overrides.v1";
  var QUOTES_KEY = "attias.site.quotes.v1";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- Ajustes salvos pelo painel ---------- */
  function readOverrides() {
    try {
      var raw = localStorage.getItem(OVERRIDE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  var overrides = readOverrides() || {};

  function getProfile() {
    return Object.assign({}, DATA.profile, overrides.profile || {});
  }

  function getServices() {
    var patches = overrides.services || {};
    // Aceita tanto um mapa por id quanto a lista completa exportada pelo painel.
    if (Array.isArray(patches)) {
      patches = patches.reduce(function (map, item) {
        if (item && item.id) map[item.id] = item;
        return map;
      }, {});
    }
    return (DATA.services || []).map(function (service) {
      var patch = patches[service.id] || {};
      return Object.assign({}, service, patch);
    });
  }

  function getGallery() {
    return Array.isArray(overrides.gallery) && overrides.gallery.length
      ? overrides.gallery
      : (DATA.gallery || []);
  }

  /* ---------- Utilidades ---------- */
  function onlyDigits(value) {
    return String(value || "").replace(/\D+/g, "");
  }

  function waLink(message) {
    var profile = getProfile();
    var number = onlyDigits(profile.whatsapp);
    return "https://wa.me/" + number + (message ? "?text=" + encodeURIComponent(message) : "");
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function track(event, payload) {
    var detail = Object.assign({ event: event }, payload || {});
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(detail);
    if (typeof window.gtag === "function") {
      window.gtag("event", event, payload || {});
    }
  }

  function formatPhone(value) {
    var digits = onlyDigits(value).slice(0, 11);
    if (digits.length <= 2) return digits;
    if (digits.length <= 6) return "(" + digits.slice(0, 2) + ") " + digits.slice(2);
    if (digits.length <= 10) return "(" + digits.slice(0, 2) + ") " + digits.slice(2, 6) + "-" + digits.slice(6);
    return "(" + digits.slice(0, 2) + ") " + digits.slice(2, 7) + "-" + digits.slice(7);
  }

  function showToast(message) {
    var toast = $("#admin-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(function () { toast.classList.remove("is-visible"); }, 2600);
  }

  /* ---------- Analytics (GA4 opcional) ---------- */
  if (CONFIG.gaMeasurementId) {
    var ga = document.createElement("script");
    ga.async = true;
    ga.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(CONFIG.gaMeasurementId);
    document.head.appendChild(ga);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", CONFIG.gaMeasurementId, { anonymize_ip: true });
  }

  /* ---------- Dados comerciais na página ---------- */
  function applyProfile() {
    var profile = getProfile();

    $$("[data-wa]").forEach(function (link) {
      var message = link.getAttribute("data-wa-message") || "";
      link.setAttribute("href", waLink(message));
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener");
    });

    $$("[data-profile]").forEach(function (node) {
      var key = node.getAttribute("data-profile");
      if (profile[key]) node.textContent = profile[key];
    });

    $$("[data-wa-display]").forEach(function (node) {
      node.textContent = profile.whatsappDisplay || "";
    });

    $$("[data-profile-href]").forEach(function (node) {
      var key = node.getAttribute("data-profile-href");
      if (key === "whatsapp") node.setAttribute("href", waLink("Olá! Vim pelo site e gostaria de falar sobre um serviço."));
      else if (profile[key]) node.setAttribute("href", profile[key]);
    });

    $$("[data-email-row]").forEach(function (row) {
      if (!profile.email) { row.hidden = true; return; }
      var link = $("a", row);
      if (link) { link.href = "mailto:" + profile.email; link.textContent = profile.email; }
    });

    $$("[data-hours]").forEach(function (node) { node.textContent = profile.hours || ""; });
    $$("[data-service-area]").forEach(function (node) { node.textContent = profile.serviceArea || ""; });

    var notice = $("#site-notice");
    if (notice) {
      if (profile.notice) {
        $("p", notice).textContent = profile.notice;
        notice.style.display = "block";
      } else {
        notice.style.display = "none";
      }
    }

    // Links de contato no rodapé
    $$("[data-current-year]").forEach(function (node) { node.textContent = new Date().getFullYear(); });
  }

  /* ---------- Serviços: preço, disponibilidade e links diretos ---------- */
  function applyServices() {
    var services = getServices();

    services.forEach(function (service) {
      var priceNodes = $$('[data-service-price="' + service.id + '"]');
      priceNodes.forEach(function (node) {
        node.textContent = service.price ? service.price : "Sob orçamento";
        node.setAttribute("data-configured-price", service.price ? "true" : "false");
      });

      var cards = $$('[data-service="' + service.id + '"]');
      cards.forEach(function (card) {
        card.setAttribute("data-unavailable", service.available === false ? "true" : "false");
        var note = $("[data-unavailable-note]", card);
        if (note) note.hidden = service.available !== false;
      });

      $$('[data-service-link="' + service.id + '"]').forEach(function (link) {
        var message = "Olá, Daniel! Vim pelo site e gostaria de um orçamento para: " + service.name + ".";
        link.setAttribute("href", waLink(message));
        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener");
      });
    });

    // Select do formulário de orçamento
    var select = $("#quote-service");
    if (select && select.options.length <= 1) {
      services.forEach(function (service) {
        if (service.available === false) return;
        var option = document.createElement("option");
        option.value = service.id;
        option.textContent = service.name;
        select.appendChild(option);
      });
      var other = document.createElement("option");
      other.value = "outro";
      other.textContent = "Outro serviço / não sei identificar";
      select.appendChild(other);
    }
  }

  /* ---------- Menu ---------- */
  function initMenu() {
    var toggle = $(".menu-toggle");
    var nav = $("#site-nav");
    if (!toggle || !nav) return;

    function close() {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menu");
    }

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    });

    $$("a", nav).forEach(function (link) { link.addEventListener("click", close); });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        close();
        toggle.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 820) close();
    });
  }

  function initHeader() {
    var header = $(".site-header");
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Reveal ---------- */
  function initReveal() {
    var items = $$(".reveal");
    if (!items.length) return;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (item) { item.classList.add("is-visible"); });
      return;
    }
    document.documentElement.classList.add("js-reveal");
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px" });
    items.forEach(function (item) { observer.observe(item); });
  }

  /* ---------- Galeria ---------- */
  var galleryState = { items: [], filtered: [], index: 0, trigger: null };

  function renderGallery() {
    var grid = $("#gallery");
    if (!grid) return;

    galleryState.items = getGallery();
    var params = new URLSearchParams(window.location.search);
    var initial = params.get("cat") || "todos";
    var categories = { todos: "Todos" };
    galleryState.items.forEach(function (item) {
      if (!categories[item.category]) {
        categories[item.category] = {
          manutencao: "Manutenção",
          diagnostico: "Diagnóstico",
          upgrade: "Upgrade",
          aulas: "Aulas",
          sistemas: "Sistemas e conteúdo"
        }[item.category] || item.category;
      }
    });

    if (!Object.prototype.hasOwnProperty.call(categories, initial)) initial = "todos";

    var filters = $("#gallery-filters");
    if (filters) {
      filters.innerHTML = Object.keys(categories).map(function (key) {
        return '<button type="button" class="filter" data-filter="' + key + '" aria-pressed="' +
          (key === initial ? "true" : "false") + '">' + escapeHtml(categories[key]) + "</button>";
      }).join("");
      filters.addEventListener("click", function (event) {
        var button = event.target.closest("[data-filter]");
        if (!button) return;
        $$(".filter", filters).forEach(function (item) {
          item.setAttribute("aria-pressed", String(item === button));
        });
        applyFilter(button.getAttribute("data-filter"));
      });
    }

    grid.innerHTML = galleryState.items.map(function (item) {
      return '<button class="gallery-item" type="button" data-id="' + escapeHtml(item.id) + '" ' +
        'data-category="' + escapeHtml(item.category) + '" aria-label="Ampliar: ' + escapeHtml(item.title) + '">' +
        '<img src="' + escapeHtml(item.thumb || item.image) + '" alt="' + escapeHtml(item.alt || item.title) + '" loading="lazy" decoding="async" width="640" height="480">' +
        "<figcaption><span>" + escapeHtml(item.title) + "</span><em>Ampliar +</em></figcaption>" +
        "</button>";
    }).join("") + '<p class="gallery-empty" hidden>Nenhum trabalho nesta categoria.</p>';

    $$(".gallery-item", grid).forEach(function (button) {
      button.addEventListener("click", function () {
        openLightbox(button.getAttribute("data-id"), button);
      });
    });

    applyFilter(initial);
  }

  function applyFilter(key) {
    var grid = $("#gallery");
    if (!grid) return;
    var count = 0;
    $$(".gallery-item", grid).forEach(function (button) {
      var show = key === "todos" || button.getAttribute("data-category") === key;
      button.classList.toggle("is-hidden", !show);
      if (show) count += 1;
    });
    galleryState.filtered = $$(".gallery-item", grid).filter(function (button) {
      return !button.classList.contains("is-hidden");
    });
    var empty = $(".gallery-empty", grid);
    if (empty) empty.hidden = count !== 0;
    var counter = $("#gallery-count");
    if (counter) counter.textContent = count + (count === 1 ? " trabalho" : " trabalhos");
  }

  function openLightbox(id, trigger) {
    var lightbox = $("#lightbox");
    if (!lightbox) return;
    var index = galleryState.filtered.findIndex(function (button) {
      return button.getAttribute("data-id") === id;
    });
    if (index < 0) index = 0;
    galleryState.index = index;
    galleryState.trigger = trigger;
    updateLightbox();
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    var close = $(".lightbox-close", lightbox);
    if (close) close.focus();
    track("view_work", { work_id: id });
  }

  function updateLightbox() {
    var items = getGallery();
    var button = galleryState.filtered[galleryState.index];
    if (!button) return;
    var id = button.getAttribute("data-id");
    var item = items.find(function (entry) { return entry.id === id; });
    if (!item) return;

    var image = $("#lightbox-image");
    var description = $("#lightbox-description");
    var title = $("#lightbox-title");
    image.src = item.image;
    image.alt = item.alt || item.title;
    title.textContent = item.title;
    if (description) description.textContent = item.description || "";
    var counter = $("#lightbox-counter");
    if (counter) counter.textContent = (galleryState.index + 1) + " / " + galleryState.filtered.length;
  }

  function initLightbox() {
    var lightbox = $("#lightbox");
    if (!lightbox) return;

    function close() {
      lightbox.hidden = true;
      document.body.classList.remove("lightbox-open");
      var image = $("#lightbox-image");
      if (image) image.removeAttribute("src");
      if (galleryState.trigger) galleryState.trigger.focus();
    }

    function step(direction) {
      if (!galleryState.filtered.length) return;
      galleryState.index = (galleryState.index + direction + galleryState.filtered.length) % galleryState.filtered.length;
      updateLightbox();
    }

    $(".lightbox-close", lightbox).addEventListener("click", close);
    $(".lightbox-prev", lightbox).addEventListener("click", function () { step(-1); });
    $(".lightbox-next", lightbox).addEventListener("click", function () { step(1); });
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) close();
    });
    document.addEventListener("keydown", function (event) {
      if (lightbox.hidden) return;
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
    });
  }

  /* ---------- Formulário de orçamento ---------- */
  function saveQuote(quote) {
    try {
      var list = JSON.parse(localStorage.getItem(QUOTES_KEY) || "[]");
      list.unshift(quote);
      localStorage.setItem(QUOTES_KEY, JSON.stringify(list.slice(0, 100)));
    } catch (e) { /* armazenamento indisponível */ }
  }

  function initQuoteForm() {
    var form = $("#quote-form");
    if (!form) return;

    var phoneInput = $("#quote-phone");
    if (phoneInput) {
      phoneInput.addEventListener("input", function () {
        phoneInput.value = formatPhone(phoneInput.value);
      });
    }

    var fileInput = $("#quote-files");
    var preview = $("#file-preview");
    if (fileInput && preview) {
      fileInput.addEventListener("change", function () {
        preview.innerHTML = "";
        if (fileInput.files.length > 3) {
          setError(fileInput, true);
          return;
        }
        setError(fileInput, false);
        var files = Array.prototype.slice.call(fileInput.files || []);
        files.forEach(function (file) {
          if (!/^image\//.test(file.type)) return;
          var img = document.createElement("img");
          var previewUrl = URL.createObjectURL(file);
          img.alt = "Prévia de " + file.name;
          img.onload = img.onerror = function () { URL.revokeObjectURL(previewUrl); };
          img.src = previewUrl;
          preview.appendChild(img);
        });
      });
    }

    function setError(field, show) {
      var wrapper = field.closest(".field");
      if (!wrapper) return;
      wrapper.classList.toggle("has-error", show);
      field.setAttribute("aria-invalid", show ? "true" : "false");
    }

    function validate() {
      var name = $("#quote-name");
      var phone = $("#quote-phone");
      var service = $("#quote-service");
      var message = $("#quote-message");
      var consent = $("#quote-consent");
      var ok = true;

      if (!name.value.trim() || name.value.trim().length < 2) { setError(name, true); ok = false; } else setError(name, false);
      if (phone.value.trim() && onlyDigits(phone.value).length < 10) { setError(phone, true); ok = false; } else setError(phone, false);
      if (!service.value) { setError(service, true); ok = false; } else setError(service, false);
      if (!message.value.trim() || message.value.trim().length < 10) { setError(message, true); ok = false; } else setError(message, false);
      if (fileInput) {
        var tooManyFiles = fileInput.files.length > 3;
        setError(fileInput, tooManyFiles);
        if (tooManyFiles) ok = false;
      }

      if (!consent.checked) {
        consent.focus();
        var consentStatus = $("#form-status");
        consentStatus.className = "form-status is-error";
        consentStatus.setAttribute("role", "alert");
        consentStatus.textContent = "Para continuar, autorize o contato pelo WhatsApp.";
        return false;
      }

      if (!ok) {
        var status = $("#form-status");
        status.className = "form-status is-error";
        status.textContent = "Confira os campos destacados para continuar.";
        status.setAttribute("role", "alert");
        var firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
      }
      return ok;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var status = $("#form-status");
      if (!validate()) {
        status.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
        return;
      }

      var profile = getProfile();
      var name = $("#quote-name").value.trim();
      var phone = $("#quote-phone").value.trim();
      var serviceSelect = $("#quote-service");
      var serviceName = serviceSelect.options[serviceSelect.selectedIndex].textContent;
      var equipment = $("#quote-equipment").value;
      var device = $("#quote-device").value.trim();
      var message = $("#quote-message").value.trim();
      var files = $("#quote-files").files;
      var hasFiles = files && files.length > 0;

      var lines = [
        "Olá, Daniel! Vim pelo site e gostaria de solicitar um orçamento.",
        "",
        "Nome: " + name,
        "Serviço: " + serviceName
      ];
      if (phone) lines.push("WhatsApp: " + phone);
      if (equipment) lines.push("Equipamento: " + equipment);
      if (device) lines.push("Modelo: " + device);
      lines.push("", "Descrição do problema:", message);

      if (hasFiles) {
        lines.push("", "Tenho " + files.length + (files.length === 1 ? " foto do equipamento" : " fotos do equipamento") + " para enviar nesta conversa.");
      }
      lines.push("", "Pedido preparado no site.");

      var text = lines.join("\n");
      var quote = {
        at: new Date().toISOString(),
        name: name,
        phone: phone,
        service: serviceName,
        equipment: equipment,
        device: device,
        message: message,
        hasFiles: hasFiles
      };

      var remember = $("#quote-remember");
      if (remember && remember.checked) saveQuote(quote);
      track("quote_request", { service: serviceName, has_files: hasFiles });

      var whatsappUrl = waLink(text);
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      status.className = "form-status is-success";
      status.setAttribute("role", "status");
      status.innerHTML = "<strong>Mensagem pronta!</strong> Se o WhatsApp não abriu, " +
        "<a href=\"" + escapeHtml(whatsappUrl) + "\" target=\"_blank\" rel=\"noopener noreferrer\">abra a conversa</a>." +
        (hasFiles ? " Anexe as fotos na conversa antes de enviar." : "");
      form.reset();
      if (preview) preview.innerHTML = "";

      if (CONFIG.formEndpoint) {
        fetch(CONFIG.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(quote)
        }).catch(function () { /* o WhatsApp continua sendo o canal principal */ });
      }
    });
  }

  /* ---------- FAQ: uma pergunta aberta por vez ---------- */
  function initFaq() {
    var items = $$(".faq-list details");
    items.forEach(function (item) {
      item.addEventListener("toggle", function () {
        if (!item.open) return;
        items.forEach(function (other) { if (other !== item) other.open = false; });
      });
    });
  }

  /* ---------- Serviço pré-selecionado via ?servico= ---------- */
  function preselectService() {
    var select = $("#quote-service");
    if (!select) return;
    var id = new URLSearchParams(window.location.search).get("servico");
    if (!id) return;
    if ($$("option", select).some(function (option) { return option.value === id; })) {
      select.value = id;
    }
  }

  /* ---------- Inicialização ---------- */
  applyProfile();
  applyServices();
  initMenu();
  initHeader();
  initReveal();
  renderGallery();
  initLightbox();
  initQuoteForm();
  preselectService();
  initFaq();

  // Delegação de eventos de clique para WhatsApp (analytics)
  document.addEventListener("click", function (event) {
    var link = event.target.closest('a[href*="wa.me"]');
    if (!link) return;
    track("whatsapp_click", { location: link.getAttribute("data-wa-location") || "site" });
  });

  // Expõe utilitários para o painel
  window.SiteApp = {
    getProfile: getProfile,
    getServices: getServices,
    getGallery: getGallery,
    showToast: showToast,
    escapeHtml: escapeHtml,
    OVERRIDE_KEY: OVERRIDE_KEY,
    QUOTES_KEY: QUOTES_KEY
  };
})();
