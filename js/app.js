// Pagina de contratacion de Marco Orato: datos de config.js, formulario a WhatsApp, videos y circuitos.
(() => {
  "use strict";
  document.documentElement.classList.add("js"); // sin JavaScript, todo el contenido queda visible
  const CFG = window.CONFIG || {};
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const url = u => (/^https:\/\//.test(u || "") ? u : "");
  const numero = String(CFG.whatsapp || "").replace(/\D/g, "");
  const enlace = /^https:\/\/wa\.me\//.test(CFG.whatsappEnlace || "") ? CFG.whatsappEnlace : "";
  const correo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(CFG.correo || "") ? CFG.correo : "";

  // ---------------------------------------------------------------- de que red llega la visita
  // En cada red se pone el enlace con ?r=ig, ?r=fb, ?r=tt o ?r=yt (ver LEEME.md).
  const REDES = { ig: "Instagram", fb: "Facebook", tt: "TikTok", yt: "YouTube" };
  const r = (new URLSearchParams(location.search).get("r") || "").toLowerCase();
  const origen = REDES[r] || "";

  // ---------------------------------------------------------------- contador de visitas sin cookies
  // Manda solo el origen: la marca del enlace (?r=grupo-emprendedores) o, si no hay, la red de donde viene.
  // No guarda nada en el navegador. Recargar la pagina no cuenta. Se consulta con VER VISITAS.bat.
  const medir = /(^|\.)(workers\.dev|localhost)$/.test(location.hostname);
  const enviar = (ruta, datos) => fetch(ruta, { method: "POST", keepalive: true, credentials: "same-origin", body: JSON.stringify(datos) });
  const deDonde = (() => {
    let de = r.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").slice(0, 40).replace(/^-+|-+$/g, "");
    if (!de) {
      let h = "";
      try { h = new URL(document.referrer).hostname; } catch { /* sin referencia */ }
      const red = [[/(^|\.)facebook\.com$/, "fb"], [/(^|\.)instagram\.com$/, "ig"], [/(^|\.)youtube\.com$/, "yt"],
        [/(^|\.)tiktok\.com$/, "tt"], [/(^|\.)google\.[a-z.]+$/, "google"]].find(x => x[0].test(h));
      de = red ? red[1] : (h && h !== location.hostname ? "otro" : "directo");
    }
    return de;
  })();
  const contarWhatsApp = () => { if (medir) enviar("/api/visita", { origen: deDonde, tipo: "wa" }).catch(() => {}); };

  // ---------------------------------------------------------------- cookie de analisis (solo si la persona acepta)
  // oa_cookies = si | no recuerda la respuesta. oa_id (numero al azar) la pone el servidor al aceptar.
  if (medir) {
    const nav = performance.getEntriesByType("navigation")[0], nueva = !nav || nav.type === "navigate";
    const aviso = $("aviso-cookies"), abrir = $("ver-cookies");
    const resp = (/(?:^|;\s*)oa_cookies=(si|no)/.exec(document.cookie) || [])[1];
    if (nueva) enviar("/api/visita", { origen: deDonde }).catch(() => {});
    // Si el navegador trae una pagina anterior (sin el aviso), el resto del sitio debe seguir funcionando
    if (aviso && abrir) {
    if (nueva && resp === "si") enviar("/api/persona", { origen: deDonde }).catch(() => {});
    const mostrar = v => { aviso.hidden = !v; document.body.classList.toggle("con-aviso", v); };
    // Sale hasta que la persona empieza a bajar, para no tapar los botones "Soy..." de la portada.
    if (!resp) addEventListener("scroll", function ver() {
      if (scrollY < 80) return;
      removeEventListener("scroll", ver);
      if (!/oa_cookies=/.test(document.cookie)) mostrar(true);
    }, { passive: true });
    aviso.querySelectorAll("[data-cookies]").forEach(b => b.addEventListener("click", () => {
      mostrar(false);
      enviar("/api/cookies", { acepta: b.dataset.cookies === "si", origen: deDonde }).catch(() => {});
    }));
    abrir.hidden = false;
    abrir.addEventListener("click", () => { mostrar(true); aviso.querySelector("button").focus(); });
    }
  }

  // ---------------------------------------------------------------- WhatsApp
  // En los navegadores internos de Instagram o Facebook a veces no se abren pestañas nuevas:
  // si window.open falla, se navega en la misma pestaña.
  function ir(u) {
    const w = window.open(u, "_blank");
    if (w) w.opener = null; else location.href = u;
  }
  function abrirWhatsApp(texto) {
    if (numero || enlace) contarWhatsApp();
    if (numero) { ir(`https://wa.me/${numero}?text=${encodeURIComponent(texto)}`); return "abierto"; }
    if (!enlace) return "sin-config";
    // El enlace corto no lleva texto: copiamos el mensaje para que se pegue en el chat.
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(texto).catch(() => {});
    ir(enlace);
    return "copiado";
  }

  // ---------------------------------------------------------------- servicios por tipo de cliente (pestañas)
  const tabs = [...document.querySelectorAll('.segmentos [role="tab"]')];
  let actual = tabs[0];
  function elegir(tab, foco) {
    actual = tab;
    if (q && q.value) limpiarBusqueda();
    tabs.forEach(t => {
      const sel = t === tab;
      t.setAttribute("aria-selected", sel); t.tabIndex = sel ? 0 : -1;
      $(t.getAttribute("aria-controls")).hidden = !sel;
    });
    if (foco) tab.focus();
  }
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => elegir(t));
    t.addEventListener("keydown", e => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (d) { e.preventDefault(); elegir(tabs[(i + d + tabs.length) % tabs.length], true); }
    });
  });
  if (tabs.length) {
    // ?para=empresa | despacho abre directo esa pestaña (sirve para enlaces en redes o anuncios)
    const para = (new URLSearchParams(location.search).get("para") || "").toLowerCase();
    elegir(tabs[{ empresa: 1, despacho: 2 }[para] || 0]);
    // Botones "Soy..." de la portada: abren la pestaña que corresponde
    const idx = { persona: 0, empresa: 1, despacho: 2 };
    document.querySelectorAll("[data-para]").forEach(a =>
      a.addEventListener("click", () => elegir(tabs[idx[a.dataset.para] || 0])));
  }

  // ---------------------------------------------------------------- buscador de servicios
  // Busca en las tres pestañas a la vez (titulo, descripcion y puntos), sin importar acentos.
  var q = $("q");
  function limpiarBusqueda() { q.value = ""; buscar(); }
  function sinAcentos(t) { return t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }
  function buscar() {
    const texto = sinAcentos(q.value.trim());
    const servicios = $("servicios");
    $("q-borrar").hidden = !texto;
    servicios.classList.toggle("buscando", !!texto);
    let total = 0;
    document.querySelectorAll(".seg-panel").forEach(panel => {
      let hay = 0;
      panel.querySelectorAll(".servicio").forEach(card => {
        const palabras = sinAcentos([...card.querySelectorAll("h3, p, li")].map(e => e.textContent).join(" ")).split(/[^a-z0-9ñ]+/);
        const ok = !texto || texto.split(/\s+/).every(p => palabras.some(w => w.startsWith(p)));
        card.hidden = !ok; if (ok) hay++;
      });
      panel.hidden = texto ? !hay : panel.id !== actual.getAttribute("aria-controls");
      total += hay;
    });
    $("q-nada").hidden = !texto || total > 0;
    $("q-info").textContent = texto && total ? (total === 1 ? "1 servicio encontrado" : total + " servicios encontrados") : "";
  }
  if (q && tabs.length) {
    $("buscar").hidden = false;
    q.addEventListener("input", buscar);
    // En telefono, al tocar la barra la sube bajo el menu para que los resultados se vean debajo (y arriba del teclado)
    q.addEventListener("focus", () => {
      if (innerWidth >= 720) return;
      const menu = document.querySelector("header");
      const y = $("buscar").getBoundingClientRect().top + scrollY - (menu ? menu.offsetHeight : 0) - 12;
      setTimeout(() => scrollTo({ top: y, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }), 250);
    });
    q.addEventListener("keydown", e => { if (e.key === "Escape") limpiarBusqueda(); });
    $("q-borrar").addEventListener("click", () => { limpiarBusqueda(); q.focus(); });
  }

  // ---------------------------------------------------------------- WhatsApp directo (sin formulario)
  // Botones con data-wa: abren WhatsApp con el mensaje ya escrito; el cliente solo lo envia.
  document.querySelectorAll("[data-wa]").forEach(a => a.addEventListener("click", e => {
    const serv = a.dataset.wa;
    const [tipo, nombre] = serv.includes(": ") ? [serv.slice(0, serv.indexOf(": ")), serv.slice(serv.indexOf(": ") + 2)] : ["", serv];
    const lineas = [nombre ? `Hola, Orato y Asociados. Me interesa ${nombre}${tipo ? ` (${tipo.toLowerCase()})` : ""}.` : "Hola, Orato y Asociados. Quiero información sobre sus servicios."];
    if (origen) lineas.push(`(Te vi en ${origen}.)`);
    if (abrirWhatsApp(lineas.join("\n")) !== "sin-config") e.preventDefault();
  }));

  // ---------------------------------------------------------------- formulario
  const form = $("form"), msg = $("form-msg");

  // Cada boton "Quiero contratar" deja elegido su servicio en el formulario
  document.querySelectorAll("[data-servicio]").forEach(a => {
    a.addEventListener("click", () => {
      const op = [...form.servicio.options].find(o => o.value === a.dataset.servicio || o.text === a.dataset.servicio);
      if (op) form.servicio.value = op.value;
    });
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    const nombre = form.nombre.value.trim(), servicio = form.servicio.value, extra = form.mensaje.value.trim();
    msg.classList.remove("ok");
    if (nombre.length < 2) { msg.textContent = "Escribe tu nombre para continuar."; form.nombre.focus(); return; }
    if (!servicio) { msg.textContent = "Elige el servicio que buscas."; form.servicio.focus(); return; }

    const lineas = [`Hola, Orato y Asociados. Soy ${nombre}.`, `Servicio que busco: ${servicio}.`];
    if (extra) lineas.push(extra);
    if (origen) lineas.push(`(Te vi en ${origen}.)`);
    const texto = lineas.join("\n");

    const res = abrirWhatsApp(texto);
    if (res === "abierto") { msg.classList.add("ok"); msg.textContent = "Se abrió WhatsApp con tu mensaje. Solo envíalo."; }
    else if (res === "copiado") { msg.classList.add("ok"); msg.textContent = "Copiamos tu mensaje: pégalo en el chat de WhatsApp que se abrió y envíalo."; }
    else if (correo) { location.href = `mailto:${correo}?subject=${encodeURIComponent("Quiero contratar")}&body=${encodeURIComponent(texto)}`; }
    else msg.textContent = "[COMPLETAR: WhatsApp o correo en js/config.js]";
  });

  // ---------------------------------------------------------------- canales directos
  const canales = [];
  // WhatsApp ya tiene su boton grande arriba (Escribir por WhatsApp)
  if (correo) canales.push(`<li><a href="mailto:${esc(correo)}">Correo <small>${esc(correo)}</small></a></li>`);
  else canales.push(`<li><span class="falta">[COMPLETAR: correo de contacto]</span></li>`);
  if (url(CFG.instagram)) canales.push(`<li><a href="${esc(CFG.instagram)}" target="_blank" rel="noopener">Instagram <small>@marco_orato</small></a></li>`);
  $("canales").innerHTML = canales.join("");
  $("horario").textContent = CFG.horario ? `Horario de atención: ${CFG.horario}` : "";

  // ---------------------------------------------------------------- redes (solo las que tienen enlace)
  const redes = [["youtube", "YouTube", "red-yt"], ["instagram", "Instagram", "red-ig"], ["facebook", "Facebook", "red-fb"], ["tiktok", "TikTok", "red-tt"]]
    .filter(([k]) => url(CFG[k]));
  $("redes").innerHTML = redes.map(([k, n]) => `<a class="btn ghost chico" href="${esc(CFG[k])}" target="_blank" rel="noopener">${n}</a>`).join("");
  $("redes-top").innerHTML = redes.map(([k, n, c]) => {
    const sub = k === "youtube" ? CFG[k] + "?sub_confirmation=1" : CFG[k];
    return `<a class="btn ${c}" href="${esc(sub)}" target="_blank" rel="noopener">${k === "youtube" ? "▶︎ Suscríbete en YouTube" : "Seguir en " + n}</a>`;
  }).join("");

  // ---------------------------------------------------------------- tutoriales (videos de YouTube)
  const videos = (CFG.videos || []).filter(v => /^[\w-]{6,20}$/.test(v.id || ""));
  $("videos").innerHTML = videos.map(v =>
    `<a class="yt-card" href="https://youtu.be/${v.id}" target="_blank" rel="noopener"><span class="yt-thumb"><img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360"><span class="yt-play" aria-hidden="true"></span>${v.short ? '<span class="yt-tag">Short</span>' : ""}</span><span class="yt-t">${esc(v.t || "")}</span></a>`).join("");
  if (!videos.length && !redes.length) $("tutoriales").hidden = true;

  // ---------------------------------------------------------------- portal y año
  if (url(CFG.portal)) document.querySelectorAll("[data-portal]").forEach(a => (a.href = CFG.portal));
  $("anio").textContent = new Date().getFullYear();

  // ---------------------------------------------------------------- entradas al hacer scroll
  const aparecen = document.querySelectorAll(".aparece");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(ents => ents.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("visto"); io.unobserve(en.target); }
    }), { rootMargin: "0px 0px -8% 0px", threshold: .08 });
    aparecen.forEach((el, i) => { el.style.transitionDelay = `${(i % 3) * 70}ms`; io.observe(el); });
  } else aparecen.forEach(el => el.classList.add("visto"));

  // Boton flotante "Quiero contratar" (celular): aparece despues del inicio y se oculta en el formulario
  const flot = $("flotante");
  if ("IntersectionObserver" in window) {
    let pasoHero = false, enForm = false;
    const pinta = () => flot.classList.toggle("ver", pasoHero && !enForm);
    new IntersectionObserver(([en]) => { pasoHero = !en.isIntersecting; pinta(); }).observe($("inicio"));
    new IntersectionObserver(([en]) => { enForm = en.isIntersecting; pinta(); }, { threshold: .1 }).observe($("contacto"));
  }

  // ---------------------------------------------------------------- circuitos (mismo dibujo que el portal)
  const semilla = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const azar = seed => { let s = seed || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
  function trazos(id) {
    const r = azar(semilla(id)), W = 1200, H = 700, M = 30, lista = [];
    const fuera = (x, y) => x < M || x > W - M || y < M || y > H - M;
    const n = 11 + Math.floor(r() * 4);
    for (let k = 0; k < n; k++) {
      const lado = k % 4;
      let x, y, dx = 0, dy = 0;
      if (lado === 0) { x = 0; y = 40 + r() * 620; dx = 1; }
      else if (lado === 1) { x = W; y = 40 + r() * 620; dx = -1; }
      else if (lado === 2) { x = 60 + r() * 1080; y = 0; dy = 1; }
      else { x = 60 + r() * 1080; y = H; dy = -1; }
      let d = `M${x.toFixed(0)} ${y.toFixed(0)}`, len = 0;
      const tramos = 2 + Math.floor(r() * 3);
      for (let t = 0; t < tramos; t++) {
        const L = 50 + r() * 170, nx = x + dx * L, ny = y + dy * L;
        if (fuera(nx, ny)) break;
        x = nx; y = ny; len += L; d += `L${x.toFixed(0)} ${y.toFixed(0)}`;
        if (t === tramos - 1) break;
        const g = r() < .5 ? 1 : -1, q = 25 + r() * 25, ex = x + (dx || g) * q, ey = y + (dy || g) * q;
        if (fuera(ex, ey)) break;
        x = ex; y = ey; len += q * Math.SQRT2; d += `L${x.toFixed(0)} ${y.toFixed(0)}`;
        if (r() < .3) { if (dx) { dy = g; dx = 0; } else { dx = g; dy = 0; } }
      }
      if (len >= 40) lista.push({ d, len, x, y });
    }
    return lista;
  }
  function circuito(sec) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "circuit"); svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("viewBox", "0 0 1200 700"); svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
    const id = sec.id || "x", r = azar(semilla(id) ^ 0x9e3779b9);
    let base = "", carga = "", pulsos = "", nodos = "";
    trazos(id).forEach((t, k) => {
      const dc = .7 + t.len / 500, wc = k * .07;
      const p = t.len / 240 / .6 + r() * 1.5, q = wc + dc + r() * 2.5;
      const a = `d="${t.d}" pathLength="1000" vector-effect="non-scaling-stroke"`, tp = `--p:${p.toFixed(2)}s;--q:${q.toFixed(2)}s`;
      base += `<path class="base" ${a}/>`;
      carga += `<path class="carga" ${a} style="--d:${dc.toFixed(2)}s;--w:${wc.toFixed(2)}s"/>`;
      pulsos += `<path class="pulso" ${a} style="${tp}"/>`;
      nodos += `<circle class="nodo" cx="${t.x.toFixed(0)}" cy="${t.y.toFixed(0)}" r="3.5" style="${tp}"/>`;
    });
    svg.innerHTML = `<g fill="none">${base}${carga}</g><g class="pulsos" fill="none">${pulsos}</g><g>${nodos}</g>`;
    sec.prepend(svg);
  }
  ["inicio", "servicios", "contacto"].forEach(id => $(id) && circuito($(id)));
})();
