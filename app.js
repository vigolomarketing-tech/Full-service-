(function () {
  const C = CONFIG;
  const $ = (s) => document.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const peso = (n) => "$ " + n.toLocaleString("es-AR");
  const wa = (msg) => `https://wa.me/${C.contacto.whatsapp}?text=${encodeURIComponent(msg)}`;
  const check = '<svg aria-hidden="true"><use href="#i-check"/></svg>';

  // textos con data-t
  document.querySelectorAll("[data-t]").forEach((n) => {
    const v = n.dataset.t.split(".").reduce((o, k) => o && o[k], C);
    if (v != null) n.textContent = v;
  });

  // links de WhatsApp
  document.querySelectorAll("[data-wa]").forEach((a) => {
    a.href = wa(a.dataset.msg || C.contacto.mensajeWhatsapp);
    a.target = "_blank"; a.rel = "noopener";
  });

  // hero chips y cinta
  C.textos.heroChips.forEach((t) => $("#heroChips").append(el("li", "", check + t)));
  const cinta = C.textos.cinta.map((t) => `<span>${t}</span>`).join("");
  $("#ribbon").innerHTML = cinta + cinta;

  // servicios
  C.servicios.forEach((s) => {
    const card = el("article", "card" + (s.grande ? " big" : ""));
    const icono = s.id === "aire" ? "i-aire" : "i-" + s.id;
    card.innerHTML = `<div class="ic"><svg aria-hidden="true"><use href="#${icono}"/></svg></div>
      <h3>${s.titulo}</h3><p>${s.resumen}</p>
      <ul>${s.items.map((i) => `<li>${check}${i}</li>`).join("")}</ul>`;
    $("#bento").append(card);
  });

  // promo
  const P = C.promo;
  if (!P.activa) { $("#promo").remove(); document.querySelector('a[href="#promo"]')?.remove(); }
  else {
    $("#promoTitulo").textContent = P.titulo;
    $("#promoPrecio").textContent = peso(P.precio);
    $("#promoItems").innerHTML = P.incluye.map((i) => `<li>${check}${i}</li>`).join("");
    $("#promoCta").href = wa(P.mensajeWhatsapp);
    $("#promoCta").target = "_blank"; $("#promoCta").rel = "noopener";
  }

  // síntomas
  const S = C.sintomas;
  $("#sintTitulo").textContent = S.titulo;
  $("#sintSub").textContent = S.sub;
  $("#benefits").innerHTML = S.beneficios.map((b) => `<li>${check}${b}</li>`).join("");
  const chips = $("#sintChips"), card = $("#sintCard");
  function mostrar(s) {
    chips.querySelectorAll("button").forEach((b) => b.setAttribute("aria-selected", b.dataset.id === s.id));
    card.style.animation = "none"; void card.offsetWidth; card.style.animation = "";
    card.innerHTML = `<h3>${s.chip}</h3><b>Qué suele ser</b><p>${s.causa}</p><b>Cómo lo resolvemos</b><p>${s.solucion}</p>
      <a class="btn btn-yellow" target="_blank" rel="noopener" href="${wa("¡Hola! Mi aire " + s.chip.toLowerCase().replace("pierde", "pierde") + ". ¿Pueden venir a revisarlo?")}">Pedir que lo revisen</a>`;
  }
  S.lista.forEach((s) => {
    const b = el("button", "", s.chip);
    b.type = "button"; b.dataset.id = s.id; b.setAttribute("role", "tab");
    b.onclick = () => mostrar(s);
    chips.append(b);
  });
  mostrar(S.lista[0]);

  // pasos y por qué
  $("#steps").innerHTML = C.pasos.map((p) => `<li><h3>${p.titulo}</h3><p>${p.texto}</p></li>`).join("");
  $("#why").innerHTML = C.porque.map((p) => `<div><strong>${p.t}</strong><span>${p.d}</span></div>`).join("");

  // zonas, equipo, servicio, faq, footer
  $("#zonas").innerHTML = C.zonas.map((z) => `<li>${z}</li>`).join("");
  $("#team").innerHTML = C.contacto.equipo.map((m) =>
    `<li><a target="_blank" rel="noopener" href="${wa("¡Hola " + m.nombre + "! Vi la web de Full Service y quería consultar.")}"><svg aria-hidden="true"><use href="#i-wa"/></svg>${m.nombre} · ${m.telefono}</a></li>`).join("");
  $("#servicio").innerHTML = C.servicioOpciones.map((o) => `<option>${o}</option>`).join("");
  $("#faqList").innerHTML = C.faq.map((f) => `<details><summary>${f.p}</summary><p>${f.r}</p></details>`).join("");
  $("#footTel").href = "tel:" + C.contacto.telefonoLink; $("#footTel").textContent = "Tel. " + C.contacto.telefonoVisible;
  $("#footIg").href = C.contacto.instagram; $("#footIg").textContent = C.contacto.instagramUser;
  $("#year").textContent = new Date().getFullYear();

  // formulario → WhatsApp
  $("#form").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target, d = Object.fromEntries(new FormData(f));
    const ok = d.nombre.trim() && d.localidad.trim();
    $("#err").hidden = !!ok;
    if (!ok) return;
    const msg = `¡Hola! Quiero pedir un presupuesto.\nNombre: ${d.nombre.trim()}\nLocalidad: ${d.localidad.trim()}\nServicio: ${d.servicio}` + (d.detalle.trim() ? `\nDetalle: ${d.detalle.trim()}` : "");
    const a = el("a"); a.href = wa(msg); a.target = "_blank"; a.rel = "noopener"; document.body.append(a); a.click(); a.remove();
  });

  // menú mobile
  const burger = $("#burger"), nav = $("#nav");
  const cerrar = () => { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); };
  burger.onclick = () => { const o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); };
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", cerrar));

  // aire 3D: viento y nieve
  const air = $("#air"), snow = $("#snow");
  for (let i = 0; i < 14; i++) {
    const s = el("i"); s.style.left = 6 + i * 6.7 + "%"; s.style.animationDelay = -(Math.random() * 2.2) + "s"; s.style.animationDuration = 1.8 + Math.random() * 1.2 + "s"; air.append(s);
  }
  for (let i = 0; i < 12; i++) {
    const s = el("span", "", "❄"); s.style.left = 8 + Math.random() * 80 + "%"; s.style.fontSize = 10 + Math.random() * 12 + "px";
    s.style.animationDuration = 3.5 + Math.random() * 3 + "s"; s.style.animationDelay = -(Math.random() * 6) + "s"; snow.append(s);
  }

  // aire 3D: inclinación con mouse / giroscopio, balanceo suave en reposo
  const ac = $("#ac"), stage = $("#stage");
  const base = { x: -16, y: -28 };
  let tx = 0, ty = 0, cx = 0, cy = 0, activo = false, t0 = performance.now();
  const reducir = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pintar = () => { ac.style.transform = `rotateX(${base.x + cx}deg) rotateY(${base.y + cy}deg)`; };
  pintar();
  if (!reducir) {
    const mover = (x, y) => { const r = stage.getBoundingClientRect(); ty = ((x - r.left) / r.width - 0.5) * 50; tx = -((y - r.top) / r.height - 0.5) * 24; activo = true; };
    window.addEventListener("pointermove", (e) => mover(e.clientX, e.clientY), { passive: true });
    window.addEventListener("deviceorientation", (e) => { if (e.gamma == null) return; ty = Math.max(-25, Math.min(25, e.gamma)); tx = Math.max(-12, Math.min(12, (e.beta - 45) * -0.4)); activo = true; }, { passive: true });
    (function loop(t) {
      if (!activo) { const s = (t - t0) / 1000; ty = Math.sin(s * 0.8) * 16; tx = Math.cos(s * 0.6) * 5; }
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      pintar(); requestAnimationFrame(loop);
    })(t0);
  }
})();
