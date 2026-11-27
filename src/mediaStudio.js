import { TOPIC_STUDIOS } from "./studioSpecs.js";

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function formatSec(s) {
  const sec = Math.max(0, Math.round(s));
  const mm = String(Math.floor(sec / 60)).padStart(2, "0");
  const ss = String(sec % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

function samplePolyline(pts, u) {
  if (!pts.length) return { pt: { x: 0, y: 0 }, angle: 0 };
  if (pts.length === 1) return { pt: pts[0], angle: 0 };
  let total = 0;
  const segs = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const dx = pts[i + 1].x - pts[i].x;
    const dy = pts[i + 1].y - pts[i].y;
    const len = Math.hypot(dx, dy);
    segs.push({ a: pts[i], b: pts[i + 1], len, angle: Math.atan2(dy, dx) });
    total += len;
  }
  const target = Math.max(0, Math.min(1, u)) * (total || 1);
  let acc = 0;
  for (const s of segs) {
    if (acc + s.len >= target || s === segs[segs.length - 1]) {
      const localU = s.len > 1e-4 ? (target - acc) / s.len : 0;
      return {
        pt: { x: lerp(s.a.x, s.b.x, localU), y: lerp(s.a.y, s.b.y, localU) },
        angle: s.angle
      };
    }
    acc += s.len;
  }
  return { pt: pts[pts.length - 1], angle: 0 };
}

const DRAW_HELPERS = {
  drawFlowTrack(ctx, pts, t, color = "#38BDF8", opts = {}) {
    if (!pts || pts.length < 2) return;
    const width = opts.width ?? 2.0;
    const speed = opts.speed ?? 0.55;
    const pulseCount = opts.pulseCount ?? 2;
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "rgba(4, 12, 24, 0.52)";
    ctx.lineWidth = width + 2.2;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.stroke();

    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    if (opts.dashed) ctx.setLineDash([6, 5]);
    ctx.stroke();
    ctx.setLineDash([]);

    for (let k = 0; k < pulseCount; k++) {
      let phase = (t * speed + k / pulseCount) % 1;
      if (opts.reciprocate) {
        const cyc = (t * speed * 0.8 + k * 0.5) % 1;
        phase = 0.5 - 0.5 * Math.cos(cyc * Math.PI * 2);
      }
      const { pt, angle } = samplePolyline(pts, phase);
      const halo = ctx.createRadialGradient(pt.x, pt.y, 0.5, pt.x, pt.y, width * 4.2);
      halo.addColorStop(0, "rgba(255,255,255,0.95)");
      halo.addColorStop(0.45, color);
      halo.addColorStop(1, "rgba(56,189,248,0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, width * 4.2, 0, Math.PI * 2);
      ctx.fill();
      if (opts.showTip) {
        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.rotate(angle);
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.moveTo(6, 0);
        ctx.lineTo(-4, -3.5);
        ctx.lineTo(-4, 3.5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }
    ctx.restore();
  },
  drawSprayStream(ctx, origin, dirRad, spreadRad, lengthPx, t, color = "#67E8F9") {
    ctx.save();
    const count = 14;
    for (let i = 0; i < count; i++) {
      const phase = (t * 1.4 + i / count) % 1;
      const lane = (i * 7 % count) / (count - 1) - 0.5;
      const angle = dirRad + lane * spreadRad;
      const dist = phase * lengthPx;
      const x = origin.x + Math.cos(angle) * dist;
      const y = origin.y + Math.sin(angle) * dist;
      const alpha = Math.sin(phase * Math.PI) * 0.72;
      ctx.fillStyle = color;
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.beginPath();
      ctx.arc(x, y, 1.5 + phase * 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  },
  drawShockRings(ctx, cx, cy, t, maxR = 28, color = "#2DD4BF") {
    ctx.save();
    for (let i = 0; i < 3; i++) {
      const p = (t * 0.9 + i / 3) % 1;
      const r = 6 + p * (maxR - 6);
      const alpha = (1 - p) * 0.62;
      ctx.strokeStyle = color;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = 1.6 - p * 0.6;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  },
  drawOrbitPath(ctx, cx, cy, rx, ry, t, opts = {}) {
    const startA = opts.startAngle ?? -Math.PI * 0.85;
    const spanA = opts.spanAngle ?? Math.PI * 1.7;
    const color = opts.color ?? "#38BDF8";
    ctx.save();
    ctx.strokeStyle = "rgba(4, 12, 24, 0.55)";
    ctx.lineWidth = 4;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, startA, startA + spanA);
    ctx.stroke();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.setLineDash([]);
    const curA = startA + t * spanA;
    const curPt = { x: cx + Math.cos(curA) * rx, y: cy + Math.sin(curA) * ry };
    if (opts.showCursor !== false) {
      ctx.fillStyle = "#FFFFFF";
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(curPt.x, curPt.y, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
    return curPt;
  },
  drawFixedGuide(ctx, p1, p2, _label, color = "#FBBF24", dashed = true) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(4, 12, 24, 0.72)";
    ctx.lineWidth = 3.8;
    if (dashed) ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  },
  drawFixedAngleArc(ctx, vertex, a1, a2, radius, _label, color = "#2DD4BF") {
    ctx.save();
    ctx.strokeStyle = "rgba(4, 12, 24, 0.72)";
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.arc(vertex.x, vertex.y, radius, a1, a2);
    ctx.stroke();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.9;
    ctx.stroke();
    ctx.restore();
  },
  // Layer 2 rule: Never draw text pills over canvas/image
  drawCanvasPill() {},
  drawExtraImage() {},
  drawPngSprite() {},
  drawRegionWarp() {},
  drawRegionFilter() {},
  drawFocusAperture() {}
};

function highlightTopicTextByKeywords(topicId, keywords) {
  const article = document.getElementById("topic-" + topicId);
  if (!article) return;
  article.querySelectorAll("mark.ms-sync-flash").forEach((el) => {
    el.classList.remove("ms-sync-flash");
  });
  const blocks = Array.from(article.querySelectorAll(".en-block, .iq-block"));
  let firstMatched = null;
  const lowerKeys = keywords.map((k) => k.toLowerCase()).filter(Boolean);
  if (!lowerKeys.length) return;
  for (const mk of Array.from(article.querySelectorAll("mark"))) {
    const txt = (mk.textContent || "").toLowerCase();
    if (lowerKeys.some((k) => txt.includes(k))) {
      mk.classList.add("ms-sync-flash");
      const pair = mk.getAttribute("data-pair");
      if (pair) {
        article.querySelectorAll(`mark[data-pair="${pair}"]`).forEach((p) => p.classList.add("ms-sync-flash"));
      }
      if (!firstMatched) firstMatched = mk;
    }
  }
  if (!firstMatched) {
    for (const blk of blocks) {
      const txt = (blk.textContent || "").toLowerCase();
      if (lowerKeys.some((k) => txt.includes(k))) {
        firstMatched = blk;
        break;
      }
    }
  }
  if (firstMatched) {
    firstMatched.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

const activeInstances = [];

function cleanupAllStudios() {
  while (activeInstances.length) {
    const inst = activeInstances.pop();
    try {
      inst?.destroy();
    } catch {
    }
  }
}

function escapeAttr(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function mountMediaStudio(stageEl, topic) {
  const spec = TOPIC_STUDIOS[topic.id] || Object.values(TOPIC_STUDIOS).find((s) => s.simId === topic.simId);
  if (!spec) {
    stageEl.innerHTML = `<div class="p-6 text-center text-sm">لا تتوفر بيانات استوديو لهذا الموضوع</div>`;
    return;
  }
  let scenarioIdx = 0;
  let activeTargetId = spec.scenarios[0].highlightTargetId || spec.targets[0].id;
  let isPlaying = true;
  let speed = 1;
  let userZoom = 1;
  let labelsVisible = true;
  let filterMode = "normal";
  let splitActive = false;
  let splitRatio = 0.5;
  let loupeActive = false;
  let pointerPos = null;
  let caliperActive = false;
  let caliperPts = [];
  let paramVal = spec.interactiveParam.defaultVal;
  let elapsed = 0;
  let lastFrameMs = performance.now();
  let rafId = 0;
  let lastTelemetryKey = "";

  const resolveAssetUrl = (u) => (u && u.startsWith("/src/") ? `.${u}` : u);
  const resolvedImageUrl = resolveAssetUrl(spec.imageUrl);
  const rawXrayUrl = spec.xrayImageUrl || spec.xrayUrl;
  const hasRealXray = Boolean(spec.supportsXray && rawXrayUrl);
  const resolvedXrayUrl = hasRealXray ? resolveAssetUrl(rawXrayUrl) : "";

  const extraImgMap = {};
  if (spec.extraImages) {
    Object.entries(spec.extraImages).forEach(([key, url]) => {
      const im = new Image();
      im.referrerPolicy = "no-referrer";
      im.src = resolveAssetUrl(url);
      extraImgMap[key] = im;
    });
  }

  const targetFocus = () => spec.scenarios[scenarioIdx].focus;
  const curCam = {
    cx: targetFocus().cx,
    cy: targetFocus().cy,
    scale: targetFocus().scale * userZoom
  };

  const xrayButtonsHtml = hasRealXray ? `
    <button type="button" class="sim-btn active" data-ms-mode="normal">طبيعي</button>
    <button type="button" class="sim-btn xray-btn" data-ms-mode="xray">أشعة حقيقية</button>
    <button type="button" class="sim-btn" data-ms-split>تشريح ↔ أشعة حقيقية</button>
  ` : "";

  stageEl.innerHTML = `
    <div class="ms-stage-topbar">
      <div class="ms-topbar-right">
        <span class="ms-topbar-title" data-ms-hud-ar>${escapeAttr(spec.hudTitleAr)}</span>
        <span class="ms-topbar-landmark" data-ms-topbar-landmark></span>
      </div>
      <div class="ms-topbar-badge-en ltr" data-ms-hud-en>${escapeAttr(spec.scenarios[0].badgeEn)}</div>
    </div>

    <div class="ms-stage-viewport" data-ms-viewport style="cursor:grab; touch-action:none;">
      <div class="ms-camera-layer" data-ms-camera>
        <img
          src="${resolvedImageUrl}"
          alt="${escapeAttr(spec.imageAlt)}"
          class="ms-stage-img"
          referrerpolicy="no-referrer"
          draggable="false"
        />
        ${hasRealXray ? `
          <img
            src="${resolvedXrayUrl}"
            alt="${escapeAttr(spec.imageAlt)} radiograph"
            class="ms-stage-img ms-stage-xray-img"
            data-ms-xray-img
            referrerpolicy="no-referrer"
            draggable="false"
          />
          <img
            src="${resolvedXrayUrl}"
            alt=""
            aria-hidden="true"
            class="ms-stage-img ms-split-xray-img"
            data-ms-split-img
            referrerpolicy="no-referrer"
            draggable="false"
          />
        ` : ""}
      </div>
      ${hasRealXray ? `<div class="ms-xray-vignette" aria-hidden="true"></div>` : ""}
      ${hasRealXray ? `
        <div class="ms-split-line hidden" data-ms-split-line>
          <div class="ms-split-handle" title="اسحب للمقارنة بين التشريح والأشعة الحقيقية">↔</div>
        </div>
      ` : ""}
      <canvas class="ms-overlay-canvas" data-ms-canvas></canvas>
      <div class="sim-3d-pins" data-ms-pins></div>
    </div>

    <div class="ms-telemetry-dock" data-ms-telemetry></div>

    <div class="ms-lab-bar">
      <div class="ms-lab-tools">
        <span class="ms-lab-title">أدوات الفحص:</span>
        ${xrayButtonsHtml}
        <button type="button" class="sim-btn" data-ms-loupe>عدسة 2.5x</button>
        <button type="button" class="sim-btn" data-ms-caliper>مسطرة قياس</button>
      </div>

      <div class="ms-physics-row">
        <div class="ms-physics-head">
          <span class="ms-physics-lbl">${escapeAttr(spec.interactiveParam.labelAr)}</span>
          <span class="ms-physics-badge ok" data-ms-param-badge></span>
        </div>
        <div class="ms-physics-slider-wrap">
          <span class="ms-physics-bound">${escapeAttr(spec.interactiveParam.minLabel)}</span>
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            value="${paramVal}"
            class="ms-scrubber ms-physics-range"
            aria-label="${escapeAttr(spec.interactiveParam.labelAr)}"
            data-ms-param
          />
          <span class="ms-physics-bound">${escapeAttr(spec.interactiveParam.maxLabel)}</span>
        </div>
      </div>
    </div>

    <div class="ms-controls-wrap">
      <div class="ms-timeline-row">
        <span class="ms-time-readout tabular-nums" data-ms-time>00:00 / 00:08</span>
        <input
          type="range"
          min="0"
          max="${spec.scenarios[0].duration}"
          step="0.05"
          value="0"
          class="ms-scrubber"
          aria-label="شريط التوقيت التفاعلي"
          data-ms-scrubber
        />
      </div>

      <div class="sim-controls-dock">
        <div class="ms-btn-group">
          ${spec.scenarios.map(
            (sc, i) => `<button type="button" class="sim-btn ${i === 0 ? "active" : ""}" data-ms-scenario="${i}">${escapeAttr(sc.labelAr)}</button>`
          ).join("")}
        </div>

        <div class="ms-btn-group">
          <button type="button" class="sim-btn active" data-ms-play>إيقاف مؤقت</button>
          <button type="button" class="sim-btn" data-ms-restart>إعادة</button>
          <button type="button" class="sim-btn" data-ms-fwd title="تقديم ثانية">+1s</button>
          <button type="button" class="sim-btn" data-ms-speed="0.5">0.5x بطيء</button>
          <button type="button" class="sim-btn active" data-ms-speed="1">1x</button>
          <button type="button" class="sim-btn" data-ms-speed="1.5">1.5x</button>
          <button type="button" class="sim-btn" data-ms-zoom="in">تقريب +</button>
          <button type="button" class="sim-btn" data-ms-zoom="out">إبعاد -</button>
          <button type="button" class="sim-btn" data-ms-labels>إخفاء التسميات</button>
        </div>
      </div>
    </div>

    <div class="sim-iq-guide" data-ms-guide></div>

    <div class="sim-inspector">
      <div class="ms-insp-card">
        <div class="ms-insp-top">
          <div class="ms-insp-titles">
            <span class="ms-insp-en-badge ltr" data-ms-insp-en></span>
            <div class="ms-insp-ar-title" data-ms-insp-ar></div>
          </div>
          <button type="button" class="sim-btn" data-ms-sync-text>اربطه بالنص العلمي ↑</button>
        </div>
        <div class="ms-insp-desc" data-ms-insp-desc></div>
      </div>
      <div class="sim-part-chips" data-ms-chips></div>
    </div>
  `;

  const viewportEl = stageEl.querySelector("[data-ms-viewport]");
  const cameraEl = stageEl.querySelector("[data-ms-camera]");
  const imgEl = stageEl.querySelector(".ms-stage-img");
  const xrayImgEl = stageEl.querySelector("[data-ms-xray-img]");
  const splitImgEl = stageEl.querySelector("[data-ms-split-img]");
  const splitLineEl = stageEl.querySelector("[data-ms-split-line]");
  const canvasEl = stageEl.querySelector("[data-ms-canvas]");
  const pinsWrap = stageEl.querySelector("[data-ms-pins]");
  const topbarLandmarkEl = stageEl.querySelector("[data-ms-topbar-landmark]");
  const hudEnEl = stageEl.querySelector("[data-ms-hud-en]");
  const telemetryDockEl = stageEl.querySelector("[data-ms-telemetry]");
  const timeEl = stageEl.querySelector("[data-ms-time]");
  const scrubberEl = stageEl.querySelector("[data-ms-scrubber]");
  const playBtn = stageEl.querySelector("[data-ms-play]");
  const labelsBtn = stageEl.querySelector("[data-ms-labels]");
  const loupeBtn = stageEl.querySelector("[data-ms-loupe]");
  const caliperBtn = stageEl.querySelector("[data-ms-caliper]");
  const splitBtn = stageEl.querySelector("[data-ms-split]");
  const paramSliderEl = stageEl.querySelector("[data-ms-param]");
  const paramBadgeEl = stageEl.querySelector("[data-ms-param-badge]");
  const guideEl = stageEl.querySelector("[data-ms-guide]");
  const inspEnEl = stageEl.querySelector("[data-ms-insp-en]");
  const inspArEl = stageEl.querySelector("[data-ms-insp-ar]");
  const inspDescEl = stageEl.querySelector("[data-ms-insp-desc]");
  const syncTextBtn = stageEl.querySelector("[data-ms-sync-text]");
  const chipsEl = stageEl.querySelector("[data-ms-chips]");

  const pinEls = new Map();
  const chipEls = new Map();

  // Build number-only circular pins (Layer 2 clean screen rule)
  spec.targets.forEach((tg, idx) => {
    const pin = document.createElement("button");
    pin.type = "button";
    pin.className = "sim-3d-pin";
    pin.textContent = String(idx + 1);
    pin.setAttribute("aria-label", `${idx + 1}: ${tg.labelAr}`);
    pin.addEventListener("click", (e) => {
      e.stopPropagation();
      selectTarget(tg.id);
    });
    pinsWrap.appendChild(pin);
    pinEls.set(tg.id, pin);

    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "sim-part-chip";
    chip.textContent = `${idx + 1}. ${tg.labelAr}`;
    chip.addEventListener("click", () => {
      selectTarget(tg.id);
    });
    chipsEl.appendChild(chip);
    chipEls.set(tg.id, chip);
  });

  function selectTarget(id) {
    activeTargetId = id;
    const idx = spec.targets.findIndex((t) => t.id === id);
    const tg = spec.targets[idx] || spec.targets[0];
    const num = idx >= 0 ? idx + 1 : 1;
    pinEls.forEach((p, tid) => p.classList.toggle("active", tid === tg.id));
    chipEls.forEach((c, tid) => c.classList.toggle("selected", tid === tg.id));
    inspEnEl.textContent = tg.titleEn;
    inspArEl.textContent = tg.labelAr;
    inspDescEl.textContent = tg.descIq;
    if (topbarLandmarkEl) {
      topbarLandmarkEl.textContent = `[${num}] ${tg.labelAr}`;
    }
  }

  function updateParamReadout() {
    const res = spec.interactiveParam.formatReadout(paramVal);
    paramBadgeEl.textContent = res.text;
    paramBadgeEl.className = `ms-physics-badge ${res.tone}`;
  }

  function setSplitActive(active) {
    splitActive = hasRealXray ? active : false;
    splitBtn?.classList.toggle("active", splitActive);
    viewportEl.classList.toggle("split-active", splitActive);
    splitLineEl?.classList.toggle("hidden", !splitActive);
  }

  function setFilterMode(mode) {
    setSplitActive(false);
    const effectiveMode = hasRealXray ? mode : "normal";
    filterMode = effectiveMode;
    viewportEl.classList.toggle("xray-active", effectiveMode === "xray");
    stageEl.querySelectorAll("[data-ms-mode]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-ms-mode") === effectiveMode);
    });
  }

  function renderWalkthroughCards() {
    const sc = spec.scenarios[scenarioIdx];
    hudEnEl.textContent = sc.badgeEn;
    scrubberEl.max = String(sc.duration);
    guideEl.innerHTML = `
      <div class="sim-iq-guide-head">
        <div class="sim-iq-guide-title">${escapeAttr(sc.labelAr)}</div>
        <div class="sim-iq-guide-badge ltr">${escapeAttr(sc.badgeEn)} · ${sc.duration}s</div>
      </div>
      <div class="sim-iq-cards">
        <div class="sim-iq-card">
          <div class="sim-iq-card-lbl">شدا تشوف هسه باللقطة؟</div>
          <div class="sim-iq-card-txt">${escapeAttr(sc.seeIq)}</div>
        </div>
        <div class="sim-iq-card">
          <div class="sim-iq-card-lbl navy">ليش جاي يصير هيج بالعيادة؟</div>
          <div class="sim-iq-card-txt">${escapeAttr(sc.whyIq)}</div>
        </div>
        <div class="sim-iq-card exam-card">
          <div class="sim-iq-card-lbl gold">زبدة الامتحان (عربي + English)</div>
          <div class="sim-iq-card-txt">${escapeAttr(sc.tipIq)}</div>
          ${sc.tipEn ? `<div class="ms-exam-en-layer ltr">${escapeAttr(sc.tipEn)}</div>` : ""}
        </div>
      </div>
    `;
  }

  function switchScenario(idx) {
    scenarioIdx = Math.max(0, Math.min(spec.scenarios.length - 1, idx));
    const sc = spec.scenarios[scenarioIdx];
    elapsed = 0;
    userZoom = 1;
    isPlaying = true;
    playBtn.textContent = "إيقاف مؤقت";
    playBtn.classList.add("active");
    if (sc.defaultParam !== undefined) {
      paramVal = sc.defaultParam;
      paramSliderEl.value = String(paramVal);
      updateParamReadout();
    }
    stageEl.querySelectorAll("[data-ms-scenario]").forEach((btn, i) => {
      btn.classList.toggle("active", i === scenarioIdx);
    });
    if (hasRealXray && sc.xraySuggested) setFilterMode("xray");
    else setFilterMode("normal");
    if (sc.highlightTargetId) selectTarget(sc.highlightTargetId);
    renderWalkthroughCards();
  }

  stageEl.querySelectorAll("[data-ms-scenario]").forEach((btn) => {
    btn.addEventListener("click", () => switchScenario(Number(btn.getAttribute("data-ms-scenario") || 0)));
  });

  playBtn.addEventListener("click", () => {
    isPlaying = !isPlaying;
    playBtn.textContent = isPlaying ? "إيقاف مؤقت" : "تشغيل الحركة";
    playBtn.classList.toggle("active", isPlaying);
  });

  stageEl.querySelector("[data-ms-restart]")?.addEventListener("click", () => {
    elapsed = 0;
    isPlaying = true;
    playBtn.textContent = "إيقاف مؤقت";
    playBtn.classList.add("active");
  });

  stageEl.querySelector("[data-ms-fwd]")?.addEventListener("click", () => {
    const dur = spec.scenarios[scenarioIdx].duration;
    elapsed = (elapsed + 1) % dur;
  });

  stageEl.querySelectorAll("[data-ms-speed]").forEach((btn) => {
    btn.addEventListener("click", () => {
      speed = Number(btn.getAttribute("data-ms-speed") || 1);
      stageEl.querySelectorAll("[data-ms-speed]").forEach((b) => {
        b.classList.toggle("active", Number(b.getAttribute("data-ms-speed")) === speed);
      });
    });
  });

  stageEl.querySelectorAll("[data-ms-zoom]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dir = btn.getAttribute("data-ms-zoom");
      if (dir === "in") userZoom = Math.min(2.1, +(userZoom + 0.25).toFixed(2));
      else userZoom = Math.max(1, +(userZoom - 0.25).toFixed(2));
    });
  });

  labelsBtn.addEventListener("click", () => {
    labelsVisible = !labelsVisible;
    viewportEl.classList.toggle("ms-labels-hidden", !labelsVisible);
    labelsBtn.textContent = labelsVisible ? "إخفاء التسميات" : "إظهار التسميات";
    labelsBtn.classList.toggle("active", !labelsVisible);
  });

  if (hasRealXray) {
    stageEl.querySelectorAll("[data-ms-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setFilterMode(btn.getAttribute("data-ms-mode") || "normal");
      });
    });
    splitBtn?.addEventListener("click", () => {
      if (splitActive) {
        setFilterMode("normal");
      } else {
        filterMode = "normal";
        viewportEl.classList.remove("xray-active");
        stageEl.querySelectorAll("[data-ms-mode]").forEach((b) => b.classList.remove("active"));
        setSplitActive(true);
      }
    });
  }

  loupeBtn.addEventListener("click", () => {
    loupeActive = !loupeActive;
    loupeBtn.classList.toggle("active", loupeActive);
    if (loupeActive) {
      caliperActive = false;
      caliperBtn.classList.remove("active");
      viewportEl.style.cursor = "none";
    } else {
      viewportEl.style.cursor = "grab";
    }
  });

  caliperBtn.addEventListener("click", () => {
    caliperActive = !caliperActive;
    caliperBtn.classList.toggle("active", caliperActive);
    caliperPts = [];
    if (caliperActive) {
      loupeActive = false;
      loupeBtn.classList.remove("active");
      viewportEl.style.cursor = "crosshair";
    } else {
      viewportEl.style.cursor = "grab";
    }
  });

  paramSliderEl.addEventListener("input", () => {
    paramVal = Number(paramSliderEl.value) || 0;
    updateParamReadout();
  });

  scrubberEl.addEventListener("input", () => {
    elapsed = Number(scrubberEl.value) || 0;
    isPlaying = false;
    playBtn.textContent = "تشغيل الحركة";
    playBtn.classList.remove("active");
  });

  syncTextBtn.addEventListener("click", () => {
    const tg = spec.targets.find((t) => t.id === activeTargetId) || spec.targets[0];
    highlightTopicTextByKeywords(spec.topicId, tg.syncKeywords);
  });

  function computeCameraMetrics() {
    const vw = viewportEl.clientWidth || 800;
    const vh = viewportEl.clientHeight || 450;
    const imgRatio = 16 / 9;
    const boxRatio = vw / vh;
    let baseW = vw;
    let baseH = vh;
    let baseX = 0;
    let baseY = 0;
    if (boxRatio > imgRatio) {
      baseW = vw;
      baseH = vw / imgRatio;
      baseY = (vh - baseH) * 0.5;
    } else {
      baseH = vh;
      baseW = vh * imgRatio;
      baseX = (vw - baseW) * 0.5;
    }
    const effScale = curCam.scale;
    const fx = baseX + curCam.cx * baseW;
    const fy = baseY + curCam.cy * baseH;
    let tx = vw * 0.5 - fx * effScale;
    let ty = vh * 0.5 - fy * effScale;
    const minTx = vw - (baseX + baseW) * effScale;
    const maxTx = -baseX * effScale;
    const minTy = vh - (baseY + baseH) * effScale;
    const maxTy = -baseY * effScale;
    if (effScale <= 1.001) {
      tx = 0;
      ty = 0;
    } else {
      tx = Math.min(maxTx, Math.max(minTx, tx));
      ty = Math.min(maxTy, Math.max(minTy, ty));
    }
    const toPx = (nx, ny) => ({
      x: tx + (baseX + nx * baseW) * effScale,
      y: ty + (baseY + ny * baseH) * effScale
    });
    const fromPx = (px, py) => ({
      nx: ((px - tx) / effScale - baseX) / baseW,
      ny: ((py - ty) / effScale - baseY) / baseH
    });
    return { vw, vh, baseW, baseH, baseX, baseY, tx, ty, effScale, toPx, fromPx };
  }

  function getGizmoHandleNorm(gizmo, val) {
    const u = Math.max(0, Math.min(1, val / 100));
    if (gizmo.kind === "line") {
      return { nx: lerp(gizmo.p0.x, gizmo.p1.x, u), ny: lerp(gizmo.p0.y, gizmo.p1.y, u) };
    }
    if (gizmo.kind === "arc") {
      const ang2 = gizmo.startAngle + u * gizmo.spanAngle;
      return { nx: gizmo.center.x + Math.cos(ang2) * gizmo.rx, ny: gizmo.center.y + Math.sin(ang2) * gizmo.ry };
    }
    const r = lerp(gizmo.minR, gizmo.maxR, u);
    const ang = gizmo.angleRad ?? -0.35;
    return { nx: gizmo.center.x + Math.cos(ang) * r, ny: gizmo.center.y + Math.sin(ang) * r * (16 / 9) };
  }

  function projectPointerToGizmo(gizmo, nx, ny) {
    if (gizmo.kind === "line") {
      const dx2 = gizmo.p1.x - gizmo.p0.x;
      const dy2 = gizmo.p1.y - gizmo.p0.y;
      const lenSq = dx2 * dx2 + dy2 * dy2;
      if (lenSq < 1e-6) return 50;
      const u2 = ((nx - gizmo.p0.x) * dx2 + (ny - gizmo.p0.y) * dy2) / lenSq;
      return Math.max(0, Math.min(100, Math.round(u2 * 100)));
    }
    if (gizmo.kind === "arc") {
      const dx2 = (nx - gizmo.center.x) / (gizmo.rx || 0.1);
      const dy2 = (ny - gizmo.center.y) / (gizmo.ry || 0.1);
      let ang = Math.atan2(dy2, dx2);
      const mid = gizmo.startAngle + gizmo.spanAngle * 0.5;
      while (ang - mid > Math.PI) ang -= Math.PI * 2;
      while (ang - mid < -Math.PI) ang += Math.PI * 2;
      const u2 = (ang - gizmo.startAngle) / (gizmo.spanAngle || 1);
      return Math.max(0, Math.min(100, Math.round(u2 * 100)));
    }
    const dx = nx - gizmo.center.x;
    const dy = (ny - gizmo.center.y) / (16 / 9);
    const r = Math.hypot(dx, dy);
    const u = (r - gizmo.minR) / (gizmo.maxR - gizmo.minR || 0.1);
    return Math.max(0, Math.min(100, Math.round(u * 100)));
  }

  let dragMode = "none";
  let isHoveringGizmo = false;
  const getRelPt = (ev) => {
    const rect = viewportEl.getBoundingClientRect();
    return { x: ev.clientX - rect.left, y: ev.clientY - rect.top };
  };
  const applyGizmoValue = (val) => {
    paramVal = val;
    paramSliderEl.value = String(val);
    updateParamReadout();
  };

  viewportEl.addEventListener("pointerdown", (ev) => {
    if (ev.target.closest(".sim-3d-pin")) return;
    const p = getRelPt(ev);
    const m = computeCameraMetrics();
    if (hasRealXray && splitActive && Math.abs(p.x - splitRatio * m.vw) < 38) {
      dragMode = "split";
      viewportEl.setPointerCapture(ev.pointerId);
      viewportEl.style.cursor = "ew-resize";
      return;
    }
    if (caliperActive) {
      const norm = m.fromPx(p.x, p.y);
      if (caliperPts.length >= 2) caliperPts = [norm];
      else caliperPts.push(norm);
      return;
    }
    if (loupeActive) return;
    const gNorm = getGizmoHandleNorm(spec.dragGizmo, paramVal);
    const gPx = m.toPx(gNorm.nx, gNorm.ny);
    if (Math.hypot(p.x - gPx.x, p.y - gPx.y) <= 72) {
      dragMode = "gizmo";
      const norm = m.fromPx(p.x, p.y);
      applyGizmoValue(projectPointerToGizmo(spec.dragGizmo, norm.nx, norm.ny));
      viewportEl.setPointerCapture(ev.pointerId);
      viewportEl.style.cursor = "grabbing";
    }
  });

  viewportEl.addEventListener("pointermove", (ev) => {
    const p = getRelPt(ev);
    pointerPos = p;
    const m = computeCameraMetrics();
    if (dragMode === "split") {
      splitRatio = Math.max(0.08, Math.min(0.92, p.x / m.vw));
      return;
    }
    if (dragMode === "gizmo") {
      const norm = m.fromPx(p.x, p.y);
      applyGizmoValue(projectPointerToGizmo(spec.dragGizmo, norm.nx, norm.ny));
      return;
    }
    const gNorm = getGizmoHandleNorm(spec.dragGizmo, paramVal);
    const gPx = m.toPx(gNorm.nx, gNorm.ny);
    isHoveringGizmo = Math.hypot(p.x - gPx.x, p.y - gPx.y) <= 68;
    if (!loupeActive && !caliperActive) {
      viewportEl.style.cursor = isHoveringGizmo ? "grab" : "default";
    }
  });

  const endPointerDrag = (ev) => {
    if (dragMode !== "none") {
      dragMode = "none";
      try {
        viewportEl.releasePointerCapture(ev.pointerId);
      } catch {
      }
      if (!loupeActive && !caliperActive) {
        viewportEl.style.cursor = isHoveringGizmo ? "grab" : "default";
      }
    }
  };
  viewportEl.addEventListener("pointerup", endPointerDrag);
  viewportEl.addEventListener("pointercancel", endPointerDrag);
  viewportEl.addEventListener("pointerleave", () => {
    pointerPos = null;
    isHoveringGizmo = false;
    if (dragMode === "none" && !loupeActive && !caliperActive) {
      viewportEl.style.cursor = "default";
    }
  });

  function layoutNumberedPins(vw, vh, toPx) {
    const topSafe = 16;
    const dotSize = vw < 640 ? 22 : 26;
    const halfDot = dotSize * 0.5;
    const pts = spec.targets.map((tg) => {
      const p = toPx(tg.posPct.x / 100, tg.posPct.y / 100);
      const tx = Math.max(16, Math.min(vw - 16, p.x));
      const ty = Math.max(topSafe, Math.min(vh - 16, p.y));
      return { tg, pin: pinEls.get(tg.id), dx: tx, dy: ty };
    });
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dist2 = Math.hypot(pts[j].dx - pts[i].dx, pts[j].dy - pts[i].dy);
        if (dist2 < dotSize + 4) {
          pts[j].dy = Math.min(vh - 18, pts[i].dy + dotSize + 5);
        }
      }
    }
    pts.forEach((pt) => {
      pt.pin.style.transform = `translate3d(${Math.round(pt.dx - halfDot)}px, ${Math.round(pt.dy - halfDot)}px, 0)`;
    });
  }

  function getCaliperMm() {
    if (caliperPts.length !== 2) return null;
    const pA = caliperPts[0];
    const pB = caliperPts[1];
    const normDist = Math.hypot(pB.nx - pA.nx, (pB.ny - pA.ny) * (9 / 16));
    const scaleMm = spec.caliperScaleMm || 35;
    return (normDist * scaleMm).toFixed(1);
  }

  function updateTelemetryDock(st) {
    if (!telemetryDockEl) return;
    const tags = typeof spec.getTelemetryTags === "function" ? (spec.getTelemetryTags(st) || []) : [];
    const merged = tags.slice();
    if (hasRealXray && splitActive) {
      const xrayPct = Math.round((1 - splitRatio) * 100);
      const anatPct = 100 - xrayPct;
      merged.push({ label: "Split", value: `${anatPct}% تشريح | ${xrayPct}% أشعة`, tone: "info" });
    } else if (hasRealXray && filterMode === "xray") {
      merged.push({ label: "الوضع", value: "أشعة حقيقية X-Ray", tone: "info" });
    }
    if (caliperActive) {
      const mm = getCaliperMm();
      merged.push({
        label: "مسطرة القياس",
        value: mm ? `${mm} mm` : caliperPts.length === 1 ? "اختر النقطة الثانية" : "انقر نقطتين للقياس",
        tone: "ok"
      });
    }
    if (loupeActive) {
      merged.push({ label: "العدسة", value: "2.5x Loupe", tone: "info" });
    }
    const key = merged.map((t) => `${t.label}:${t.value}:${t.tone || ""}`).join("|");
    if (key === lastTelemetryKey) return;
    lastTelemetryKey = key;
    telemetryDockEl.innerHTML = merged.map((t) => {
      const toneCls = t.tone ? ` ${t.tone}` : "";
      return `<div class="ms-telemetry-tag${toneCls}"><span>${escapeAttr(t.label)}:</span> <span class="ms-telemetry-val">${escapeAttr(t.value)}</span></div>`;
    }).join("");
  }

  function drawDiagnosticOverlays(ctx, m) {
    // Clean visual-only caliper (numbers reported in .ms-telemetry-dock below!)
    if (caliperActive) {
      const pxPts = caliperPts.map((pt) => m.toPx(pt.nx, pt.ny));
      if (pxPts.length === 1 && pointerPos) {
        ctx.save();
        ctx.strokeStyle = "rgba(45, 212, 191, 0.85)";
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(pxPts[0].x, pxPts[0].y);
        ctx.lineTo(pointerPos.x, pointerPos.y);
        ctx.stroke();
        ctx.restore();
      }
      if (pxPts.length >= 1) {
        ctx.save();
        if (pxPts.length === 2) {
          ctx.strokeStyle = "rgba(4, 12, 24, 0.78)";
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(pxPts[0].x, pxPts[0].y);
          ctx.lineTo(pxPts[1].x, pxPts[1].y);
          ctx.stroke();
          ctx.strokeStyle = "#2DD4BF";
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        pxPts.forEach((pt) => {
          ctx.fillStyle = "#2DD4BF";
          ctx.strokeStyle = "#061224";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        });
        ctx.restore();
      }
    }

    // Clean Drag Gizmo Circle (Zero Text Over Canvas!)
    const gNorm = getGizmoHandleNorm(spec.dragGizmo, paramVal);
    const gp = m.toPx(gNorm.nx, gNorm.ny);
    const isDraggingThis = dragMode === "gizmo";
    const hot = isDraggingThis || isHoveringGizmo;
    ctx.save();
    if (spec.dragGizmo.kind === "line") {
      const a = m.toPx(spec.dragGizmo.p0.x, spec.dragGizmo.p0.y);
      const b = m.toPx(spec.dragGizmo.p1.x, spec.dragGizmo.p1.y);
      ctx.strokeStyle = "rgba(253, 230, 138, 0.35)";
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.strokeStyle = hot ? "#FBBF24" : "rgba(45, 212, 191, 0.85)";
    ctx.lineWidth = hot ? 2.8 : 2;
    ctx.beginPath();
    ctx.arc(gp.x, gp.y, hot ? 18 : 14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = hot ? "#F59E0B" : "#0D9488";
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(gp.x, gp.y, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(gp.x, gp.y, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Clean 2.5x Loupe (Zero Text Pill, Uses Real X-Ray Source When Active!)
    if (loupeActive && pointerPos && imgEl.complete && imgEl.naturalWidth > 0) {
      const r = m.vw < 640 ? 54 : 74;
      const zoomFactor = 2.5;
      const cx = pointerPos.x;
      const cy = pointerPos.y;
      const useXrayInLoupe = hasRealXray && xrayImgEl?.complete && xrayImgEl.naturalWidth > 0 &&
        (filterMode === "xray" || (splitActive && cx >= splitRatio * m.vw));
      const sampleSrc = useXrayInLoupe ? xrayImgEl : imgEl;
      const norm = m.fromPx(cx, cy);
      const natW = sampleSrc.naturalWidth;
      const natH = sampleSrc.naturalHeight;
      const sampleSpanX = (r * 2) / (m.baseW * m.effScale * zoomFactor) * natW;
      const sampleSpanY = (r * 2) / (m.baseH * m.effScale * zoomFactor) * natH;
      const sx = norm.nx * natW - sampleSpanX * 0.5;
      const sy = norm.ny * natH - sampleSpanY * 0.5;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = "#061224";
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      ctx.drawImage(sampleSrc, sx, sy, sampleSpanX, sampleSpanY, cx - r, cy - r, r * 2, r * 2);
      ctx.strokeStyle = "rgba(45, 212, 191, 0.65)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - 14, cy);
      ctx.lineTo(cx + 14, cy);
      ctx.moveTo(cx, cy - 14);
      ctx.lineTo(cx, cy + 14);
      ctx.stroke();
      ctx.restore();
      ctx.save();
      ctx.strokeStyle = "#2DD4BF";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  function makeFrameHelpers(m) {
    const dx = m.tx + m.baseX * m.effScale;
    const dy = m.ty + m.baseY * m.effScale;
    const dw = m.baseW * m.effScale;
    const dh = m.baseH * m.effScale;
    const activeBaseSrc = (hasRealXray && filterMode === "xray" && xrayImgEl?.complete && xrayImgEl.naturalWidth > 0)
      ? xrayImgEl
      : imgEl;
    return {
      ...DRAW_HELPERS,
      drawExtraImage(ctx, key, alpha, clipRect) {
        const im = extraImgMap[key];
        if (!im || !im.complete || im.naturalWidth <= 0 || alpha <= 5e-3) return;
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        if (clipRect) {
          ctx.beginPath();
          ctx.rect(dx + clipRect.x * dw, dy + clipRect.y * dh, clipRect.w * dw, clipRect.h * dh);
          ctx.clip();
        }
        ctx.drawImage(im, dx, dy, dw, dh);
        ctx.restore();
      },
      drawRegionWarp(ctx, rect, opts = {}) {
        const src = opts.sourceKey ? extraImgMap[opts.sourceKey] : activeBaseSrc;
        if (!src || !src.complete || src.naturalWidth <= 0) return;
        const rx = dx + rect.x * dw;
        const ry = dy + rect.y * dh;
        const rw = rect.w * dw;
        const rh = rect.h * dh;
        const sx = rect.x * src.naturalWidth;
        const sy = rect.y * src.naturalHeight;
        const sw = rect.w * src.naturalWidth;
        const sh = rect.h * src.naturalHeight;
        const radius = opts.radiusPx ?? 0;
        ctx.save();
        ctx.beginPath();
        if (radius > 0) ctx.roundRect(rx, ry, rw, rh, radius);
        else ctx.rect(rx, ry, rw, rh);
        ctx.clip();
        const sxFactor = opts.scaleX ?? 1;
        const syFactor = opts.scaleY ?? 1;
        const offX = (opts.offsetX ?? 0) * dw;
        const offY = (opts.offsetY ?? 0) * dh;
        const skew = opts.skewY ?? 0;
        if (Math.abs(sxFactor - 1) > 0.01 || Math.abs(syFactor - 1) > 0.01 || Math.abs(offX) > 0.5 || Math.abs(offY) > 0.5 || Math.abs(skew) > 5e-3) {
          ctx.fillStyle = "#060D1A";
          ctx.fillRect(rx, ry, rw, rh);
        }
        ctx.globalAlpha = Math.max(0, Math.min(1, opts.alpha ?? 1));
        ctx.save();
        ctx.translate(rx + rw * 0.5 + offX, ry + rh * 0.5 + offY);
        if (Math.abs(skew) > 1e-4) ctx.transform(1, skew, 0, 1, 0, 0);
        ctx.scale(sxFactor, syFactor);
        ctx.drawImage(src, sx, sy, sw, sh, -rw * 0.5, -rh * 0.5, rw, rh);
        ctx.restore();
        ctx.restore();
      },
      drawRegionFilter(ctx, rect, _filter, opts = {}) {
        const src = opts.sourceKey ? extraImgMap[opts.sourceKey] : activeBaseSrc;
        if (!src || !src.complete || src.naturalWidth <= 0) return;
        const rx = dx + rect.x * dw;
        const ry = dy + rect.y * dh;
        const rw = rect.w * dw;
        const rh = rect.h * dh;
        const sx = rect.x * src.naturalWidth;
        const sy = rect.y * src.naturalHeight;
        const sw = rect.w * src.naturalWidth;
        const sh = rect.h * src.naturalHeight;
        const radius = opts.radiusPx ?? 0;
        ctx.save();
        ctx.beginPath();
        if (radius > 0) ctx.roundRect(rx, ry, rw, rh, radius);
        else ctx.rect(rx, ry, rw, rh);
        ctx.clip();
        ctx.globalAlpha = Math.max(0, Math.min(1, opts.alpha ?? 1));
        ctx.drawImage(src, sx, sy, sw, sh, rx, ry, rw, rh);
        if (opts.tint) {
          ctx.fillStyle = opts.tint;
          ctx.fillRect(rx, ry, rw, rh);
        }
        ctx.restore();
      },
      getImageBox() {
        return { dx, dy, dw, dh };
      },
      drawPngSprite(ctx, key, cxNorm, anchorYNorm, heightNorm, opts = {}) {
        const im = extraImgMap[key];
        if (!im || !im.complete || im.naturalWidth <= 0 || heightNorm <= 0) return;
        const alpha = opts.alpha ?? 1;
        if (alpha <= 0.004) return;
        const drawH = heightNorm * dh;
        const aspect = im.naturalWidth / im.naturalHeight;
        const drawW = drawH * aspect;
        const anchorX = opts.anchorX ?? 0.5;
        const anchorY = opts.anchorY ?? 0;
        const px = dx + cxNorm * dw;
        const py = dy + anchorYNorm * dh;
        const rot = opts.rotationRad ?? opts.rotation ?? 0;
        const sx = opts.scaleX ?? 1;
        const sy = opts.scaleY ?? 1;

        ctx.save();
        if (opts.minScreenX !== undefined || opts.maxScreenX !== undefined) {
          const minX = opts.minScreenX ?? 0;
          const maxX = opts.maxScreenX ?? m.vw;
          if (maxX <= minX) {
            ctx.restore();
            return;
          }
          ctx.beginPath();
          ctx.rect(minX, 0, maxX - minX, m.vh);
          ctx.clip();
        }
        if (opts.clipRect) {
          ctx.beginPath();
          ctx.rect(
            dx + opts.clipRect.x * dw,
            dy + opts.clipRect.y * dh,
            opts.clipRect.w * dw,
            opts.clipRect.h * dh
          );
          ctx.clip();
        }
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        ctx.translate(px, py);
        if (rot) ctx.rotate(rot);
        if (sx !== 1 || sy !== 1) ctx.scale(sx, sy);

        const ox = -anchorX * drawW;
        const oy = -anchorY * drawH;
        ctx.drawImage(im, ox, oy, drawW, drawH);

        if (opts.sheen) {
          const sheenPos = typeof opts.sheen === "object" ? (opts.sheen.progress ?? 0.5) : ((elapsed * 0.45) % 1);
          const sheenAlpha = typeof opts.sheen === "object" ? (opts.sheen.intensity ?? 0.24) : 0.24;
          const bandY = oy + sheenPos * drawH;
          const bandH = drawH * 0.16;
          const yStart = Math.max(oy + drawH * 0.04, bandY - bandH);
          const yEnd = Math.min(oy + drawH * 0.96, bandY + bandH);
          if (yEnd > yStart) {
            const grad = ctx.createLinearGradient(0, yStart, 0, yEnd);
            grad.addColorStop(0, "rgba(255, 255, 255, 0)");
            grad.addColorStop(0.5, `rgba(248, 252, 255, ${sheenAlpha})`);
            grad.addColorStop(1, "rgba(255, 255, 255, 0)");
            ctx.strokeStyle = grad;
            ctx.lineCap = "round";
            ctx.lineWidth = Math.max(1.1, drawW * 0.045);
            ctx.beginPath();
            ctx.moveTo(ox + drawW * 0.48, yStart);
            ctx.lineTo(ox + drawW * 0.48, yEnd);
            ctx.stroke();
          }
        }
        ctx.restore();
      },
      drawFocusAperture(ctx, centerNorm, radiusNorm, dimAlpha = 0.42) {
        const cp = m.toPx(centerNorm.x, centerNorm.y);
        const rPx = Math.max(24, radiusNorm * dw);
        ctx.save();
        const grad = ctx.createRadialGradient(cp.x, cp.y, rPx * 0.58, cp.x, cp.y, rPx * 1.18);
        grad.addColorStop(0, "rgba(4, 10, 20, 0)");
        grad.addColorStop(1, `rgba(4, 10, 20, ${Math.max(0, Math.min(0.85, dimAlpha))})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, m.vw, m.vh);
        ctx.strokeStyle = "rgba(45, 212, 191, 0.28)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(cp.x, cp.y, rPx, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    };
  }

  function tick(now) {
    const dt = Math.min(0.1, (now - lastFrameMs) / 1e3);
    lastFrameMs = now;
    const sc = spec.scenarios[scenarioIdx];
    const dur = sc.duration || 8;
    if (isPlaying) {
      elapsed = (elapsed + dt * speed) % dur;
      scrubberEl.value = elapsed.toFixed(2);
    }
    timeEl.textContent = `${formatSec(elapsed)} / ${formatSec(dur)}`;
    const desiredScale = Math.min(2.4, sc.focus.scale * userZoom);
    const damp = 1 - Math.exp(-dt * 8.5);
    curCam.cx = lerp(curCam.cx, sc.focus.cx, damp);
    curCam.cy = lerp(curCam.cy, sc.focus.cy, damp);
    curCam.scale = lerp(curCam.scale, desiredScale, damp);

    const metrics = computeCameraMetrics();
    cameraEl.style.transform = `translate3d(${metrics.tx.toFixed(2)}px, ${metrics.ty.toFixed(2)}px, 0) scale(${metrics.effScale.toFixed(4)})`;

    if (hasRealXray && splitActive && splitImgEl && splitLineEl) {
      const splitPxInCam = (splitRatio * metrics.vw - metrics.tx) / metrics.effScale;
      const clipPct = Math.max(0, Math.min(100, (splitPxInCam / metrics.vw) * 100));
      splitImgEl.style.clipPath = `inset(0 0 0 ${clipPct.toFixed(2)}%)`;
      splitLineEl.style.left = `${(splitRatio * 100).toFixed(2)}%`;
    }

    const st = {
      tNorm: elapsed / dur,
      elapsed,
      duration: dur,
      scenario: sc,
      scenarioIdx,
      activeTargetId,
      xrayMode: filterMode === "xray",
      splitActive,
      splitRatio,
      splitScreenX: splitRatio * metrics.vw,
      viewportW: metrics.vw,
      viewportH: metrics.vh,
      scale: metrics.effScale,
      paramVal
    };

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetCW = Math.round(metrics.vw * dpr);
    const targetCH = Math.round(metrics.vh * dpr);
    if (canvasEl.width !== targetCW || canvasEl.height !== targetCH) {
      canvasEl.width = targetCW;
      canvasEl.height = targetCH;
    }
    const ctx = canvasEl.getContext("2d");
    if (ctx) {
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, metrics.vw, metrics.vh);
      const frameHelpers = makeFrameHelpers(metrics);
      spec.drawOverlay(ctx, metrics.vw, metrics.vh, elapsed / dur, st, metrics.toPx, frameHelpers);
      drawDiagnosticOverlays(ctx, metrics);
      ctx.restore();
    }

    updateTelemetryDock(st);

    if (labelsVisible) {
      layoutNumberedPins(metrics.vw, metrics.vh, metrics.toPx);
    }
    rafId = requestAnimationFrame(tick);
  }

  const ro = new ResizeObserver(() => {
    const metrics = computeCameraMetrics();
    if (labelsVisible) {
      layoutNumberedPins(metrics.vw, metrics.vh, metrics.toPx);
    }
  });
  ro.observe(viewportEl);

  updateParamReadout();
  switchScenario(0);
  rafId = requestAnimationFrame(tick);

  activeInstances.push({
    destroy: () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    }
  });
}

export { DRAW_HELPERS, TOPIC_STUDIOS, cleanupAllStudios, mountMediaStudio };
