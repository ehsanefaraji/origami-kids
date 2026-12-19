// ===== منطق اپلیکیشن اوریگامی =====
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const pages = {
    home: $("page-home"),
    level: $("page-level"),
    steps: $("page-steps")
  };

  let currentLevel = null;
  let currentModel = null;
  let currentStep = 0;

  function showPage(name) {
    Object.keys(pages).forEach((k) => pages[k].classList.toggle("active", k === name));
    const isHome = name === "home";
    $("backBtn").classList.toggle("hidden", isHome);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ----- صفحه خانه -----
  function renderLevels() {
    const wrap = $("levels");
    wrap.innerHTML = "";
    ORIGAMI_DATA.levels.forEach((lvl) => {
      const count = ORIGAMI_DATA.models.filter((m) => m.level === lvl.id).length;
      const el = document.createElement("div");
      el.className = "level-card";
      el.style.borderColor = lvl.color + "55";
      el.innerHTML = `
        <div class="lvl-emoji" style="background:${lvl.color}22">${lvl.emoji}</div>
        <div>
          <p class="lvl-name" style="color:${lvl.color}">سطح ${lvl.id} — ${lvl.name}</p>
          <p class="lvl-desc">${lvl.desc} · ${count} مدل</p>
        </div>
        <span class="lvl-arrow" style="color:${lvl.color}">›</span>`;
      el.addEventListener("click", () => openLevel(lvl.id));
      wrap.appendChild(el);
    });
  }

  // ----- صفحه سطح -----
  function openLevel(id) {
    currentLevel = id;
    const lvl = ORIGAMI_DATA.levels.find((l) => l.id === id);
    $("title").textContent = `${lvl.emoji} سطح ${id} — ${lvl.name}`;
    const wrap = $("models");
    wrap.innerHTML = "";
    ORIGAMI_DATA.models
      .filter((m) => m.level === id)
      .forEach((m) => {
        const el = document.createElement("div");
        el.className = "model-card";
        el.style.borderColor = m.color + "44";
        el.innerHTML = `
          <span class="m-emoji">${m.emoji}</span>
          <p class="m-title">${m.title}</p>
          <p class="m-time">⏱️ ${m.time} · 📄 ${m.paper}</p>`;
        el.addEventListener("click", () => openModel(m));
        wrap.appendChild(el);
      });
    showPage("level");
  }

  // ----- صفحه مراحل -----
  function openModel(m) {
    currentModel = m;
    currentStep = 0;
    $("title").textContent = `${m.emoji} ${m.title}`;
    $("modelEmoji").textContent = m.emoji;
    $("modelTitle").textContent = m.title;
    $("modelMeta").innerHTML = `<span class="badge" style="background:${m.color}">${m.time}</span> کاغذ: ${m.paper}`;
    renderStep();
    showPage("steps");
  }

  function renderStep() {
    const m = currentModel;
    const total = m.steps.length;
    const s = m.steps[currentStep];

    $("diagram").innerHTML = SVG.render(s.kind, m.color);
    $("stepText").textContent = s.text;
    $("stepCount").textContent = `مرحله‌ی ${currentStep + 1} از ${total}`;
    $("progressFill").style.width = `${((currentStep + 1) / total) * 100}%`;

    const prev = $("prevBtn");
    const next = $("nextBtn");
    prev.disabled = currentStep === 0;

    if (currentStep === total - 1) {
      next.textContent = "🎉 تمام شد!";
      next.classList.add("btn-done");
      next.classList.remove("btn-primary");
    } else {
      next.textContent = "بعدی →";
      next.classList.add("btn-primary");
      next.classList.remove("btn-done");
    }
  }

  // ----- دکمه‌ها -----
  $("backBtn").addEventListener("click", () => {
    if (pages.steps.classList.contains("active")) {
      if (currentStep > 0) {
        currentStep--;
        renderStep();
        return;
      }
      openLevel(currentLevel);
    } else if (pages.level.classList.contains("active")) {
      goHome();
    }
  });

  $("prevBtn").addEventListener("click", () => {
    if (currentStep > 0) {
      currentStep--;
      renderStep();
    }
  });

  $("nextBtn").addEventListener("click", () => {
    const total = currentModel.steps.length;
    if (currentStep < total - 1) {
      currentStep++;
      renderStep();
    } else {
      // پایان — برگرد به فهرست مدل‌ها
      openLevel(currentLevel);
    }
  });

  function goHome() {
    $("title").textContent = "📄 اوریگامیِ بچه‌ها";
    showPage("home");
  }

  // ----- شروع -----
  renderLevels();
})();
