(function () {
  const C = window.CONTENT, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = matchMedia("(max-width: 860px)").matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const todo = t => C.draft ? `<span class="todo">${t}</span>` : "";
  const url = u => /^(https?:\/\/|assets\/)/i.test(u) ? esc(u) : "";
  const out = (u, label, cls = "link") => url(u) ? `<a class="${cls}" href="${url(u)}" target="_blank" rel="noopener">${label}</a>` : "";
  let toastTimer;
  const toast = m => { const t = $("#toast"); t.textContent = m; t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => t.hidden = true, 4000); };

  /* ---------- content ---------- */
  $("#about-text").innerHTML = C.about.map(p => `<p>${esc(p)}</p>`).join("");
  const timeline = list => list.map(e => `<li><p class="when">${e.when ? esc(e.when) : todo("Add dates")}</p><h3>${esc(e.title)}</h3>
    <p class="place">${esc(e.place || "")}</p>${e.detail ? `<p>${esc(e.detail)}</p>` : ""}
    ${e.points ? `<ul class="points">${e.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}</li>`).join("");
  $("#edu-list").innerHTML = timeline(C.education);
  $("#exp-list").innerHTML = timeline(C.experience);
  $("#achievements").innerHTML = C.achievements.length ? `<h3>Achievements</h3><ul class="points">${C.achievements.map(a => `<li>${esc(a)}</li>`).join("")}</ul>` : todo("Add your academic achievements in content.js");

  const icons = {
    code: '<path d="M9 8l-6 6 6 6M19 8l6 6-6 6M16 5l-4 18"/>',
    brain: '<circle cx="7" cy="8" r="3"/><circle cx="7" cy="20" r="3"/><circle cx="21" cy="14" r="3"/><path d="M10 9l8 4M10 19l8-4M7 11v6"/>',
    chart: '<path d="M4 4v20h21M9 20v-6M15 20V9M21 20v-9"/>',
    window: '<rect x="3" y="5" width="22" height="18" rx="3"/><path d="M3 11h22M7 8h.1M11 8h.1"/>',
    tool: '<circle cx="8" cy="7" r="3"/><circle cx="8" cy="21" r="3"/><circle cx="20" cy="9" r="3"/><path d="M8 10v8M20 12c0 6-7 5-12 7"/>'
  };
  $("#skill-list").innerHTML = C.skills.map(s => `<div class="skill" tabindex="0" data-say="${esc(s.name)}: ${esc(s.items.slice(0, 3).join(", "))}${s.items.length > 3 ? " and more" : ""}.">
    <svg class="icon" viewBox="0 0 28 28" aria-hidden="true">${icons[s.icon] || icons.code}</svg>
    <div><h3>${esc(s.name)}</h3><ul class="chips">${s.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul></div></div>`).join("");

  const field = (label, v) => v ? `<dt>${label}</dt><dd>${v}</dd>` : C.draft ? `<dt>${label}</dt><dd>${todo("To be added")}</dd>` : "";
  $("#project-list").innerHTML = C.projects.map(p => `<article class="project" data-say="This is ${esc(p.title)}.">
    <div class="shot">${url(p.image) ? `<img src="${url(p.image)}" alt="Screenshot of ${esc(p.title)}" loading="lazy">` : `<span>${C.draft ? "Screenshot to be added" : esc(p.title)}</span>`}</div>
    <div class="pbody"><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p>
    <ul class="chips">${p.tech.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
    <details><summary>Problem and features</summary><dl>
      ${field("Problem", esc(p.problem))}${field("Key features", p.features.map(esc).join(", "))}${p.tech.length ? "" : field("Technologies", "")}</dl></details>
    <p class="actions">${out(p.github, "View code on GitHub") || todo("GitHub link to be added")}${out(p.demo, "Open live demo") || todo("Demo link, if available")}</p></div></article>`).join("");

  $("#cert-list").innerHTML = C.certificates.map((c, i) => `<figure class="cert">
    <button type="button" class="frame" data-i="${i}" aria-label="Enlarge certificate: ${esc(c.title)}">${url(c.image) ? `<img src="${url(c.image)}" alt="" loading="lazy">` : `<span class="seal"></span>`}</button>
    <figcaption><h3>${esc(c.title)}</h3><p>${esc(c.issuer)}</p><p class="when">${c.date ? esc(c.date) : todo("Add completion date")}</p>${out(c.verify, "Verify certificate") || todo("Verification link, if available")}</figcaption></figure>`).join("");
  const dlg = $("#lightbox");
  $("#cert-list").addEventListener("click", e => {
    const b = e.target.closest(".frame"); if (!b) return; const c = C.certificates[b.dataset.i];
    $("#lb-body").innerHTML = url(c.image) ? `<img src="${url(c.image)}" alt="${esc(c.title)} certificate">` : `<div class="lb-empty"><span class="seal"></span><p>${esc(c.title)}<br>${esc(c.issuer)}</p><p>Certificate image not added yet.</p></div>`;
    dlg.showModal();
  });
  dlg.addEventListener("click", e => { if (e.target === dlg || e.target.closest(".close")) dlg.close(); });
  $("#beyond-list").innerHTML = C.beyond.map(([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join("");

  /* ---------- links and CV ---------- */
  $$("[data-social]").forEach(box => box.innerHTML = [["linkedin", "LinkedIn"], ["github", "GitHub"]].map(([k, n]) =>
    out(C.links[k], n) || (C.draft ? `<span class="todo">${n} link to be added</span>` : "")).join(""));
  $("#email").innerHTML = C.links.email ? `<a class="link" href="mailto:${esc(C.links.email)}">${esc(C.links.email)}</a>` : todo("Professional email to be added");
  $$("[data-cv]").forEach(b => b.addEventListener("click", () => {
    if (!url(C.links.cv)) return toast("The CV file hasn't been added yet.");
    const a = document.createElement("a"); a.href = C.links.cv; a.download = ""; a.target = "_blank"; a.click();
  }));

  /* ---------- contact form ---------- */
  const form = $("#contact-form");
  const rules = { name: v => v.trim().length >= 2 || "Enter your name.", email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Enter an email like name@example.com.", message: v => v.trim().length >= 10 || "Write at least 10 characters." };
  const check = k => { const el = form.elements[k], r = rules[k](el.value); $("#err-" + k).textContent = r === true ? "" : r; el.setAttribute("aria-invalid", r !== true); return r === true; };
  Object.keys(rules).forEach(k => form.elements[k].addEventListener("blur", () => form.elements[k].value && check(k)));
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const bad = Object.keys(rules).filter(k => !check(k)); const status = $("#form-status");
    if (bad.length) { form.elements[bad[0]].focus(); return; }
    if (C.links.formEndpoint) {
      status.textContent = "Sending…";
      try {
        const r = await fetch(C.links.formEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        if (!r.ok) throw 0; status.textContent = "Message sent. Thank you!"; form.reset();
      } catch { status.textContent = "The message wasn't sent. Please try again or use the email address."; }
    } else status.textContent = "This form isn't connected yet, so nothing was sent. Please use LinkedIn or email.";
  });

  /* ---------- character stages ---------- */
  const timers = new WeakMap();
  const setPose = (stage, p) => $(".nf", stage).dataset.pose = p;
  const say = (stage, t) => $(".bubble", stage).textContent = t;
  $$(".stage").forEach(st => {
    $(".actor", st).innerHTML = window.NoorCharacter(st.dataset.pose);
    say(st, st.dataset.line);
  });
  const arrive = st => {
    if (st.dataset.seen) return; st.dataset.seen = 1;
    if (reduce || small) return;
    setPose(st, "walk"); st.classList.add("entering");
    void st.offsetWidth; st.classList.add("go");
    timers.set(st, setTimeout(() => { setPose(st, st.dataset.pose); st.classList.remove("entering", "go"); }, 2200));
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    e.target.classList.toggle("live", e.isIntersecting);
    if (e.isIntersecting) arrive(e.target);
  }), { threshold: .35 });
  $$(".stage").forEach(s => io.observe(s));

  /* she reacts to skills and projects */
  $$("[data-say]").forEach(el => {
    const stage = $(".stage", el.closest("section"));
    const on = () => { clearTimeout(timers.get(stage)); stage.classList.remove("entering", "go"); say(stage, el.dataset.say); setPose(stage, "wave"); };
    const off = () => { say(stage, stage.dataset.line); setPose(stage, stage.dataset.pose); };
    el.addEventListener("pointerenter", on); el.addEventListener("focusin", on);
    el.addEventListener("pointerleave", off); el.addEventListener("focusout", off);
  });

  /* ---------- navigation and journey path ---------- */
  const sections = $$("main > section"), navLinks = $$("#menu a"), walker = $("#walker");
  walker.innerHTML = `<svg viewBox="30 20 140 330" aria-hidden="true">${window.NoorCharacter("idle")}</svg>`;
  $("#stops").innerHTML = sections.map((s, i) => `<a href="#${s.id}" style="left:${i / (sections.length - 1) * 100}%" aria-label="${s.dataset.name}"></a>`).join("");
  const stops = $$("#stops a"), mini = $(".nf", walker);
  let current = -1, stopTimer, lastY = scrollY, queued = false;
  const update = () => {
    queued = false;
    const mark = innerHeight * .45;
    let i = 0; sections.forEach((s, n) => { if (s.getBoundingClientRect().top <= mark) i = n; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) i = sections.length - 1;
    const r = sections[i].getBoundingClientRect();
    const within = Math.min(1, Math.max(0, (mark - r.top) / r.height));
    const pos = i === sections.length - 1 ? 1 : (i + within) / (sections.length - 1);
    $("#path").style.setProperty("--p", pos);
    if (i !== current) {
      current = i;
      $("#where").textContent = `${sections[i].dataset.name}, stop ${i + 1} of ${sections.length}`;
      navLinks.forEach(a => a.getAttribute("href") === "#" + sections[i].id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
      stops.forEach((a, n) => a.classList.toggle("done", n <= i));
    }
  };
  addEventListener("scroll", () => {
    if (!queued) { queued = true; requestAnimationFrame(update); }
    if (!reduce && scrollY !== lastY) {
      mini.dataset.pose = "walk"; walker.classList.toggle("back", scrollY < lastY);
      clearTimeout(stopTimer); stopTimer = setTimeout(() => mini.dataset.pose = current === sections.length - 1 ? "bye" : "idle", 220);
    }
    lastY = scrollY;
  }, { passive: true });
  addEventListener("resize", update); update();

  const toggle = $("#menu-toggle"), menu = $("#menu");
  const close = () => { menu.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); };
  toggle.addEventListener("click", () => toggle.setAttribute("aria-expanded", menu.classList.toggle("open")));
  menu.addEventListener("click", e => e.target.tagName === "A" && close());
  addEventListener("keydown", e => e.key === "Escape" && close());
})();
