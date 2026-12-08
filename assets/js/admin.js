/* ============================================================
   Painel do site — edição local do conteúdo (data.js)
   Sem backend: salva no navegador e exporta o arquivo para publicar.
   ============================================================ */
(function () {
  "use strict";

  var DATA = window.SITE_DATA || { profile: {}, services: [], gallery: [] };
  var CONFIG = window.SITE_CONFIG || {};
  var OVERRIDE_KEY = "attias.site.overrides.v1";
  var QUOTES_KEY = "attias.site.quotes.v1";
  var SESSION_KEY = "attias.admin.session";

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function toast(message) {
    var node = $("#admin-toast");
    node.textContent = message;
    node.classList.add("is-visible");
    window.clearTimeout(toast._t);
    toast._t = window.setTimeout(function () { node.classList.remove("is-visible"); }, 2600);
  }

  /* ---------- Estado ---------- */
  function loadStored() {
    try {
      return JSON.parse(localStorage.getItem(OVERRIDE_KEY) || "null");
    } catch (e) {
      return null;
    }
  }

  function buildState() {
    var state = clone(DATA);
    var stored = loadStored();
    if (!stored) return state;

    state.profile = Object.assign({}, state.profile, stored.profile || {});
    if (Array.isArray(stored.services)) {
      state.services = state.services.map(function (service) {
        var patch = stored.services.find(function (item) { return item.id === service.id; });
        return patch ? Object.assign({}, service, patch) : service;
      });
    }
    if (Array.isArray(stored.gallery) && stored.gallery.length) {
      state.gallery = clone(stored.gallery);
    }
    return state;
  }

  var state = buildState();

  function persist() {
    localStorage.setItem(OVERRIDE_KEY, JSON.stringify({
      profile: state.profile,
      services: state.services,
      gallery: state.gallery
    }));
  }

  /* ---------- Autenticação local ---------- */
  function sha256(text) {
    if (!window.crypto || !window.crypto.subtle) return Promise.resolve(null);
    var bytes = new TextEncoder().encode(text);
    return window.crypto.subtle.digest("SHA-256", bytes).then(function (buffer) {
      return Array.prototype.map.call(new Uint8Array(buffer), function (byte) {
        return ("0" + byte.toString(16)).slice(-2);
      }).join("");
    }).catch(function () { return null; });
  }

  function checkPassword(value) {
    var expectedHash = (CONFIG.adminPassHash || "").trim().toLowerCase();
    if (expectedHash) {
      return sha256(value).then(function (hash) { return hash === expectedHash; });
    }
    var fallback = CONFIG.adminDefaultPass || "attias2026";
    return Promise.resolve(value === fallback);
  }

  function unlock() {
    $("#admin-gate").hidden = true;
    $("#admin-app").hidden = false;
    renderAll();
  }

  /* ---------- Renderização ---------- */
  function renderServices() {
    $("#services-body").innerHTML = state.services.map(function (service, index) {
      return "<tr>" +
        "<td>" + escapeHtml(service.name) + "</td>" +
        '<td><input type="text" data-price="' + escapeHtml(service.id) + '" value="' +
          escapeHtml(service.price || "") + '" placeholder="Sob orçamento" aria-label="Preço de ' + escapeHtml(service.name) + '"></td>' +
        '<td><input type="checkbox" data-available="' + escapeHtml(service.id) + '"' +
          (service.available === false ? "" : " checked") + ' aria-label="Disponibilidade de ' + escapeHtml(service.name) + '"></td>' +
        "</tr>";
    }).join("");

    $("#stat-services").textContent = state.services.length;
    $("#stat-priced").textContent = state.services.filter(function (service) { return !!service.price; }).length;
  }

  var categoriesMap = {
    manutencao: "Manutenção",
    diagnostico: "Diagnóstico",
    upgrade: "Upgrade",
    aulas: "Aulas",
    sistemas: "Sistemas e conteúdo"
  };

  function renderGallery() {
    $("#gallery-body").innerHTML = state.gallery.map(function (item) {
      var options = Object.keys(categoriesMap).map(function (key) {
        return '<option value="' + key + '"' + (item.category === key ? " selected" : "") + ">" + categoriesMap[key] + "</option>";
      }).join("");
      return "<tr>" +
        '<td><img src="' + escapeHtml(item.thumb || item.image) + '" alt=""></td>' +
        '<td><input type="text" data-gallery-title="' + escapeHtml(item.id) + '" value="' + escapeHtml(item.title) + '" aria-label="Título"></td>' +
        '<td><select data-gallery-category="' + escapeHtml(item.id) + '" aria-label="Categoria">' + options + "</select></td>" +
        '<td><input type="text" data-gallery-desc="' + escapeHtml(item.id) + '" value="' + escapeHtml(item.description || "") + '" aria-label="Descrição"></td>' +
        '<td><button class="btn btn--ghost btn--sm" type="button" data-remove-gallery="' + escapeHtml(item.id) + '">Remover</button></td>' +
        "</tr>";
    }).join("");
    if (!state.gallery.length) {
      $("#gallery-body").innerHTML = '<tr><td colspan="5" class="admin-empty">Nenhum trabalho cadastrado.</td></tr>';
    }
  }

  function renderQuotes() {
    var quotes = [];
    try {
      quotes = JSON.parse(localStorage.getItem(QUOTES_KEY) || "[]");
    } catch (e) { quotes = []; }

    $("#stat-quotes").textContent = quotes.length;
    if (!quotes.length) {
      $("#quotes-body").innerHTML = '<tr><td colspan="5" class="admin-empty">Nenhuma solicitação registrada neste navegador.</td></tr>';
      return;
    }

    $("#quotes-body").innerHTML = quotes.map(function (quote) {
      var date = new Date(quote.at);
      var when = isNaN(date.getTime()) ? "—" : date.toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
      var digits = String(quote.phone || "").replace(/\D+/g, "");
      var wa = digits ? "https://wa.me/" + (digits.length > 11 ? digits : "55" + digits) : "";
      return "<tr>" +
        "<td>" + escapeHtml(when) + "</td>" +
        "<td>" + escapeHtml(quote.name) + "</td>" +
        "<td>" + escapeHtml(quote.phone) + "</td>" +
        "<td>" + escapeHtml(quote.service) + "</td>" +
        "<td>" + (wa ? '<a class="btn btn--ghost btn--sm" href="' + wa + '" target="_blank" rel="noopener">Abrir</a>' : "—") + "</td>" +
        "</tr>";
    }).join("");
  }

  function renderSettings() {
    $("#set-whatsapp").value = state.profile.whatsapp || "";
    $("#set-whatsapp-display").value = state.profile.whatsappDisplay || "";
    $("#set-hours").value = state.profile.hours || "";
    $("#set-area").value = state.profile.serviceArea || "";
    $("#set-notice").value = state.profile.notice || "";
  }

  function renderAll() {
    renderServices();
    renderGallery();
    renderQuotes();
    renderSettings();
  }

  /* ---------- Eventos do painel ---------- */
  function bindTabs() {
    $$(".admin-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        $$(".admin-tab").forEach(function (other) { other.setAttribute("aria-selected", String(other === tab)); });
        $$(".admin-panel").forEach(function (panel) { panel.hidden = panel.id !== "tab-" + tab.dataset.tab; });
      });
    });
  }

  function bindServices() {
    $("#services-body").addEventListener("input", function (event) {
      var target = event.target;
      if (target.matches("[data-price]")) {
        var service = state.services.find(function (item) { return item.id === target.dataset.price; });
        if (service) service.price = target.value.trim() || null;
      }
      if (target.matches("[data-available]")) {
        var current = state.services.find(function (item) { return item.id === target.dataset.available; });
        if (current) current.available = target.checked;
      }
    });
    $("#services-body").addEventListener("change", function (event) {
      if (event.target.matches("[data-available]")) {
        var service = state.services.find(function (item) { return item.id === event.target.dataset.available; });
        if (service) service.available = event.target.checked;
      }
    });
  }

  function bindGallery() {
    var body = $("#gallery-body");

    body.addEventListener("input", function (event) {
      var target = event.target;
      var item;
      if (target.matches("[data-gallery-title]")) {
        item = state.gallery.find(function (entry) { return entry.id === target.dataset.galleryTitle; });
        if (item) item.title = target.value;
      }
      if (target.matches("[data-gallery-desc]")) {
        item = state.gallery.find(function (entry) { return entry.id === target.dataset.galleryDesc; });
        if (item) item.description = target.value;
      }
      if (target.matches("[data-gallery-category]")) {
        item = state.gallery.find(function (entry) { return entry.id === target.dataset.galleryCategory; });
        if (item) item.category = target.value;
      }
    });

    body.addEventListener("change", function (event) {
      if (!event.target.matches("[data-gallery-category]")) return;
      var item = state.gallery.find(function (entry) { return entry.id === event.target.dataset.galleryCategory; });
      if (item) item.category = event.target.value;
    });

    body.addEventListener("click", function (event) {
      var button = event.target.closest("[data-remove-gallery]");
      if (!button) return;
      var id = button.dataset.removeGallery;
      var item = state.gallery.find(function (entry) { return entry.id === id; });
      if (!item) return;
      if (!window.confirm('Remover "' + item.title + '" da galeria?')) return;
      state.gallery = state.gallery.filter(function (entry) { return entry.id !== id; });
      renderGallery();
      toast("Trabalho removido. Salve para guardar a mudança.");
    });

    $("#add-gallery").addEventListener("click", function () {
      var title = $("#g-title").value.trim();
      var image = $("#g-image").value.trim();
      var thumb = $("#g-thumb").value.trim();
      var description = $("#g-desc").value.trim();
      var alt = $("#g-alt").value.trim();
      var category = $("#g-category").value;

      if (!title || !image) {
        toast("Informe pelo menos título e caminho da imagem.");
        return;
      }
      var id = title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) + "-" + Date.now().toString().slice(-5);

      state.gallery.push({
        id: id,
        image: image,
        thumb: thumb || image,
        title: title,
        description: description,
        category: category,
        alt: alt || title
      });
      renderGallery();
      ["#g-title", "#g-image", "#g-thumb", "#g-desc", "#g-alt"].forEach(function (sel) { $(sel).value = ""; });
      toast("Trabalho adicionado. Salve para guardar a mudança.");
    });
  }

  function bindQuotes() {
    $("#clear-quotes").addEventListener("click", function () {
      if (!window.confirm("Limpar o histórico local de solicitações?")) return;
      localStorage.removeItem(QUOTES_KEY);
      renderQuotes();
      toast("Histórico local limpo.");
    });
  }

  function bindSettings() {
    $("#save-all").addEventListener("click", function () {
      state.profile.whatsapp = $("#set-whatsapp").value.replace(/\D+/g, "");
      state.profile.whatsappDisplay = $("#set-whatsapp-display").value.trim();
      state.profile.hours = $("#set-hours").value.trim();
      state.profile.serviceArea = $("#set-area").value.trim();
      state.profile.notice = $("#set-notice").value.trim();
      persist();
      toast("Alterações salvas neste navegador.");
    });

    $("#export-data").addEventListener("click", function () {
      var content = "/* Conteúdo do site — gerado pelo painel em " + new Date().toLocaleString("pt-BR") + " */\n" +
        "window.SITE_DATA = " + JSON.stringify(state, null, 2) + ";\n";
      var blob = new Blob([content], { type: "application/javascript;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var link = document.createElement("a");
      link.href = url;
      link.download = "data.js";
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      toast("Arquivo data.js baixado. Substitua em assets/js/.");
    });

    $("#reset-data").addEventListener("click", function () {
      if (!window.confirm("Restaurar o conteúdo original do arquivo data.js? As edições locais serão perdidas.")) return;
      localStorage.removeItem(OVERRIDE_KEY);
      state = clone(DATA);
      renderAll();
      toast("Conteúdo restaurado neste navegador.");
    });

    $("#logout").addEventListener("click", function () {
      sessionStorage.removeItem(SESSION_KEY);
      window.location.reload();
    });
  }

  /* ---------- Inicialização ---------- */
  document.getElementById("gate-form").addEventListener("submit", function (event) {
    event.preventDefault();
    var field = $("#gate-pass");
    var error = $("#gate-error");
    var wrapper = field.closest(".field");

    checkPassword(field.value).then(function (ok) {
      if (!ok) {
        wrapper.classList.add("has-error");
        field.setAttribute("aria-invalid", "true");
        field.focus();
        return;
      }
      wrapper.classList.remove("has-error");
      field.removeAttribute("aria-invalid");
      sessionStorage.setItem(SESSION_KEY, "1");
      unlock();
    });
  });

  if (sessionStorage.getItem(SESSION_KEY) === "1") {
    unlock();
  } else {
    $("#gate-pass").focus();
  }

  bindTabs();
  bindServices();
  bindGallery();
  bindQuotes();
  bindSettings();
})();
