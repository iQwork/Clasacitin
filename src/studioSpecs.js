function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

const SHARED_SPRITES = {
  tip: "./src/assets/sprites/probe_unc15_tip.png",
  tipXray: "./src/assets/sprites/probe_unc15_tip_xray.png",
  handle: "./src/assets/sprites/probe_unc15_handle.png",
  handleXray: "./src/assets/sprites/probe_unc15_handle_xray.png",
  who: "./src/assets/sprites/probe_who_ball.png",
  whoXray: "./src/assets/sprites/probe_who_ball_xray.png",
  blood: "./src/assets/sprites/blood_drop.png",
  bloodXray: "./src/assets/sprites/blood_drop_xray.png",
  blanch: "./src/assets/sprites/blanch_patch.png",
  erythema: "./src/assets/sprites/erythema_patch.png",
  plaque: "./src/assets/sprites/plaque_biofilm.png",
  cuff: "./src/assets/sprites/gingival_cuff.png",
  cuffXray: "./src/assets/sprites/gingival_cuff_xray.png",
  needle: "./src/assets/sprites/gauge_needle.png",
  needleXray: "./src/assets/sprites/gauge_needle_xray.png"
};

/**
 * Physical Oblique-Axis Coupled Probe Solver
 * Anchor (0.5, 1) on tip sprite sits precisely at the active anatomical contact tip (axisX, posY).
 * Coupled upper handle (anchor 0.5, 1) attaches flush onto the top collar of the tip sprite.
 */
function solveCoupledProbe(u, cfg) {
  const {
    endTargetX,
    startY,
    travelY,
    baseRot = 0,
    tipH = 0.2,
    handleH = 0.17,
    cycles = 5,
    overlap = 0.004
  } = cfg;
  const uc = clamp(u, 0, 1);
  const phase = uc * Math.PI * cycles;
  const microStep = (1 - uc) * 0.002 * Math.sin(phase);
  const posY = startY + uc * travelY + microStep;
  const endY = startY + travelY;
  // Project normalized X along the rotated shaft axis so tip hits endTargetX at posY = endY
  const axisX = endTargetX - ((posY - endY) * Math.sin(baseRot)) / (16 / 9);
  const cosR = Math.cos(baseRot);
  const sinR = Math.sin(baseRot);
  // Top butt of tip sprite (normalized coordinates)
  const pos2X = axisX + ((tipH - overlap) * (9 / 16)) * sinR;
  const pos2Y = posY - (tipH - overlap) * cosR;
  return {
    posY,
    axisX,
    rot: baseRot,
    tipH,
    pos2X,
    pos2Y,
    handleH,
    sheen: uc < 0.99 ? { progress: (uc * 1.6) % 1, intensity: 0.32 } : false
  };
}

function drawPocketShadow() {
  // Intentionally clean: avoid drawing dark rectangular fillRect boxes behind transparent PNG sprites
}

function drawCoupledProbeLayer(ctx, h2, k, isXray, clipMinX, clipMaxX, opts = {}) {
  const useWho = opts.who === true;
  const tipKey = isXray ? (useWho ? "whoXray" : "tipXray") : (useWho ? "who" : "tip");
  const handleKey = isXray ? "handleXray" : "handle";
  const alpha = opts.alpha ?? 1;

  if (opts.pocketTopY !== undefined && k.posY > opts.pocketTopY) {
    drawPocketShadow(ctx, h2, k.axisX, opts.pocketTopY, k.posY, opts.pocketHalfW ?? 0.014, isXray);
  }

  h2.drawPngSprite(ctx, tipKey, k.axisX, k.posY, k.tipH, {
    anchorX: 0.5,
    anchorY: 1,
    rotationRad: k.rot,
    alpha,
    minScreenX: clipMinX,
    maxScreenX: clipMaxX,
    sheen: isXray ? false : k.sheen
  });

  if (opts.showHandle !== false) {
    h2.drawPngSprite(ctx, handleKey, k.pos2X, k.pos2Y, k.handleH, {
      anchorX: 0.5,
      anchorY: 1,
      rotationRad: k.rot,
      alpha,
      minScreenX: clipMinX,
      maxScreenX: clipMaxX,
      sheen: isXray ? false : k.sheen
    });
  }
}

export const TOPIC_STUDIOS = {
  "p1-t1": {
    topicId: "p1-t1",
    simId: "p1-intro-consult",
    imageUrl: "./src/assets/images/perio_p1_t1_clinic_orient_1795698836993.jpg",
    supportsXray: false,
    caliperScaleMm: 140,
    extraImages: SHARED_SPRITES,
    imageAlt: "Dental periodontology clinical workspace showing UNC-15 periodontal probe mirror and core periodontal curriculum pillars",
    hudTitleAr: "بيئة عيادة أمراض اللثة والتسلسل التشخيصي",
    interactiveParam: {
      labelAr: "مختبر تدرج الكفاءة السريرية (من العلم النظري للتشخيص):",
      minLabel: "المعرفة النظرية",
      maxLabel: "المهارة السريرية",
      defaultVal: 55,
      formatReadout: (v) => {
        if (v < 35) return { text: `الأساس العلمي (${Math.round(v)}%)`, tone: "info" };
        if (v < 75) return { text: `التدريب السريري المتوازن (${Math.round(v)}%)`, tone: "ok" };
        return { text: `تشخيص عيادي متكامل (${Math.round(v)}%) ✓`, tone: "ok" };
      }
    },
    getTelemetryTags: (st) => {
      const pct = Math.round(st.paramVal);
      const step = pct < 35 ? "Knowledge Today" : pct < 75 ? "Skills Tomorrow" : "Healthier Society";
      return [
        { label: "المرحلة الأكاديمية", value: step, tone: "info" },
        { label: "الأعمدة الأساسية", value: "Perio | Implants | Surgery | Clinical", tone: "ok" },
        { label: "جاهزية الفحص", value: `${pct}%`, tone: "ok" }
      ];
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.18, y: 0.72 },
      p1: { x: 0.82, y: 0.72 }
    },
    targets: [
      {
        id: "t1",
        labelAr: "رسالة طب الأسنان الإنسانية",
        titleEn: "More Than a Profession — A Service to People",
        descIq: "يفتتح الدكتور طالب الموسوي السنة الدراسية برسالة واضحة: طب الأسنان خدمة إنسانية تجمع العلم والانضباط لخدمة المجتمع.",
        syncKeywords: ["SERVICE TO PEOPLE", "أهلاً بيك"],
        posPct: { x: 24, y: 34 }
      },
      {
        id: "t2",
        labelAr: "مسار التطور الأكاديمي",
        titleEn: "Knowledge Today > Skills Tomorrow",
        descIq: "المعلومة النظرية الدقيقة اليوم تتحول إلى مهارة يدوية وتشخيص صحيح باچر بالعيادة وتنعكس على صحة المجتمع كله.",
        syncKeywords: ["KNOWLEDGE TODAY", "تتعلم معلومة"],
        posPct: { x: 52, y: 46 }
      },
      {
        id: "t3",
        labelAr: "الأفرع الأربعة الأساسية",
        titleEn: "Periodontology · Implants · Oral Surgery · Clinical",
        descIq: "أمراض اللثة تتكامل مباشرة ويه زراعة الأسنان وجراحة الفم والعمل السريري ضمن تصنيف 2017 الشامل.",
        syncKeywords: ["Core Books", "الأفرع الأربعة"],
        posPct: { x: 76, y: 36 }
      }
    ],
    scenarios: [
      {
        id: "sc-pillars",
        labelAr: "1. جسر المعرفة والمهارة",
        badgeEn: "Knowledge > Skills > Healthier Society",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1 },
        highlightTargetId: "t2",
        defaultParam: 60,
        seeIq: "قدامك بيئة عيادة أمراض اللثة ويه المسبار اللثوي اللي يعبر المسار القوسي من المعلومة النظرية إلى التطبيق السريري.",
        whyIq: "كل تصنيف 2017 اللي راح تدرسه بهذه المحاضرة مو للحفظ الجاف وإنما حتى تعرف تحكم على كل سن بالعيادة بدقة.",
        tipIq: "ركز على الترتيب بالبوستر: المعرفة اليوم تصنع مهارة باچر وتبني مجتمع صحي أفضل.",
        tipEn: "KNOWLEDGE TODAY > SKILLS TOMORROW > A HEALTHIER SOCIETY (Dr. Talib Almosawi)"
      },
      {
        id: "sc-scope",
        labelAr: "2. التخصصات الأربعة",
        badgeEn: "Periodontology & Clinical Integration",
        duration: 8,
        focus: { cx: 0.55, cy: 0.45, scale: 1.2 },
        highlightTargetId: "t3",
        defaultParam: 85,
        seeIq: "المسبار التشخيصي يستقر عند العمود الرابع ليربط أمراض اللثة ويه زراعة الأسنان وجراحة الفم.",
        whyIq: "من شافوا إن الزرعات إلها أمراض تشبه أمراض اللثة ضافوا باب رابع كامل بالـ 2017 خاص بالـ Peri-implant diseases.",
        tipIq: "عنوان المحاضرة الرسمي هو Classification of Periodontal disease للدكتور طالب الموسوي.",
        tipEn: "Core Scope: Periodontology, Dental Implants, Oral Surgery & Clinical Dentistry"
      }
    ],
    drawOverlay(ctx, w, _h, _t, st, toPx, h2) {
      const u = clamp(st.paramVal / 100, 0, 1);
      const activeX = 0.18 + u * 0.64;
      const activeY = 0.72 - Math.sin(u * Math.PI) * 0.18;
      h2.drawFlowTrack(ctx, [toPx(0.18, 0.72), toPx(0.5, 0.54), toPx(0.82, 0.72)], st.elapsed, "#2DD4BF", { width: 2.5, speed: 0.5, pulseCount: 3, showTip: true });
      const k = {
        axisX: activeX,
        posY: activeY,
        rot: 0.35 - u * 0.7,
        tipH: 0.22,
        pos2X: activeX + 0.216 * (9 / 16) * Math.sin(0.35 - u * 0.7),
        pos2Y: activeY - 0.216 * Math.cos(0.35 - u * 0.7),
        handleH: 0.17,
        sheen: u < 0.99 ? { progress: (st.elapsed * 0.5) % 1, intensity: 0.3 } : false
      };
      drawCoupledProbeLayer(ctx, h2, k, false, 0, w, { alpha: 0.95 });
      if (u >= 0.78) {
        h2.drawShockRings(ctx, toPx(activeX, activeY).x, toPx(activeX, activeY).y, st.elapsed, 26, "#FBBF24");
      }
    }
  },

  "p1-t2": {
    topicId: "p1-t2",
    simId: "p1-case1-recession",
    imageUrl: "./src/assets/images/perio_p1_t2_case1_recession_1795698835752.jpg",
    supportsXray: false,
    caliperScaleMm: 36,
    extraImages: SHARED_SPRITES,
    imageAlt: "Clinical view of anterior teeth with 8 mm gingival recession pale pink gingiva low BOP and 2 mm probing pocket depth",
    hudTitleAr: "الحالة الأولى: انحسار 8 ملم وجيب 2 ملم مع سكري",
    interactiveParam: {
      labelAr: "مختبر مقدار الانحسار اللثوي والهبوط الذروي (Worst Site Recession):",
      minLabel: "0mm",
      maxLabel: "8mm أسوأ موقع",
      defaultVal: 100,
      formatReadout: (v) => {
        const rec = (v / 100) * 8;
        const cal = rec + 2;
        const boneLoss = cal + 2;
        if (boneLoss > 5) return { text: `Rec ${rec.toFixed(1)}mm · Bone Loss ${boneLoss.toFixed(1)}mm (Stage III/IV)`, tone: "warn" };
        return { text: `Rec ${rec.toFixed(1)}mm · Bone Loss ${boneLoss.toFixed(1)}mm`, tone: "info" };
      }
    },
    getTelemetryTags: (st) => {
      const rec = (st.paramVal / 100) * 8;
      const cal = rec + 2;
      const boneLoss = cal + 2;
      return [
        { label: "Recession", value: `${rec.toFixed(1)} mm`, tone: "warn" },
        { label: "PPD | CAL", value: `2.0 mm | ${cal.toFixed(1)} mm`, tone: "info" },
        { label: "Loss + 2mm BW", value: `${boneLoss.toFixed(1)} mm`, tone: boneLoss >= 5 ? "warn" : "ok" },
        { label: "BOP | Plaque", value: "<10% | 20%", tone: "ok" }
      ];
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.46, y: 0.52 },
      p1: { x: 0.45, y: 0.78 }
    },
    targets: [
      {
        id: "t1",
        labelAr: "خط الـ CEJ المكشوف",
        titleEn: "Exposed CEJ & 8 mm Worst Recession",
        descIq: "الـ CEJ ظاهر بوضوح واللثة نازلة لجوّه مسافة 8 ملم كاشفة الجذر لكن بدون ورم أو نزف حاد.",
        syncKeywords: ["worst site", "الارتباط الحقيقي"],
        posPct: { x: 46, y: 52 }
      },
      {
        id: "t2",
        labelAr: "حافة اللثة المستقرة",
        titleEn: "PPD 2 mm & BOP < 10% (Stable)",
        descIq: "عمق الجيب بس 2 ملم ونسبة النزف أقل من 10% وهذا يدل على حالة Stable بالرغم من الخسارة القديمة.",
        syncKeywords: ["BOP", "2 mm"],
        posPct: { x: 46, y: 74 }
      },
      {
        id: "t3",
        labelAr: "الامتداد بين الأسنان 80%",
        titleEn: "Interdental Recession Affecting 80% of Teeth",
        descIq: "بما أن الانحسار ظاهر بين الأسنان على 80% من الأسنان إذن الامتداد مباشرة Generalized (أكبر من 30%).",
        syncKeywords: ["80% of teeth", "Generalized"],
        posPct: { x: 32, y: 66 }
      }
    ],
    scenarios: [
      {
        id: "sc-rec-sum",
        labelAr: "1. جمع 8 + 2 + 2 = 12 ملم",
        badgeEn: "8mm Rec + 2mm PPD + 2mm BW = 12mm Bone Loss",
        duration: 8,
        focus: { cx: 0.49, cy: 0.62, scale: 1.15 },
        highlightTargetId: "t1",
        defaultParam: 100,
        seeIq: "الخط الأصفر على الـ CEJ والـ UNC-15 يدخل فقط 2 ملم تحت الحافة اللثوية المتراجعة لكن مجموع الفقدان الكلي يوصل 12 ملم.",
        whyIq: "الدكتور يريد يعلمك إنو مجرد جيب 2 ملم ما يكفي لتطمينك لازم تقيس من الـ CEJ وتضيف العرض البايولوجي حتى تكتشف خسارة عظم 12 ملم!",
        tipIq: "احفظ معادلة الحالة الأولى: 8mm recession + 2mm PPD + 2mm biologic width = 12mm radiographic bone loss.",
        tipEn: "Case 1 Formula: 8 mm Rec + 2 mm PPD + 2 mm Biologic Width = 12 mm Bone Loss."
      },
      {
        id: "sc-rec-status",
        labelAr: "2. ليش الحالة Stable رغم السكري؟",
        badgeEn: "BOP < 10% · PPD 2mm · Uncontrolled DM",
        duration: 8,
        focus: { cx: 0.48, cy: 0.68, scale: 1.28 },
        highlightTargetId: "t2",
        defaultParam: 100,
        seeIq: "تلاحظ اللثة وردية فاتحة وماكو قطرات نزف حول المسبار عند 2 ملم لأن المريض يراجع بانتظام (Regular attender).",
        whyIq: "حالة المرض الحالية (Stable) تعتمد على الـ BOP (<10%) والـ PPD (<=4mm) مو على التاريخ القديم بس سكري النوع الثاني غير المسيطر عليه يرفع الـ Grade.",
        tipIq: "الـ BOP أقل من 10% و PPD يساوي 2 ملم تعني الحالة Stable وعامل الخطورة هو Poorly controlled diabetes.",
        tipEn: "BOP < 10% & PPD = 2 mm -> Currently Stable; Risk Factor = Poorly controlled T2DM."
      }
    ],
    drawOverlay(ctx, w, _h, _t, st, toPx, h2) {
      const u = clamp(st.paramVal / 100, 0, 1);
      const gmY = 0.54 + u * 0.19;
      const pocketBaseY = Math.min(0.84, gmY + 0.045);
      const bwY = Math.min(0.9, pocketBaseY + 0.045);
      h2.drawFixedGuide(ctx, toPx(0.35, 0.54), toPx(0.65, 0.54), "", "#FBBF24", true);
      h2.drawFixedGuide(ctx, toPx(0.35, gmY), toPx(0.65, gmY), "", "#FB7185", false);
      h2.drawFixedGuide(ctx, toPx(0.38, pocketBaseY), toPx(0.62, pocketBaseY), "", "#38BDF8", true);
      h2.drawFixedGuide(ctx, toPx(0.38, bwY), toPx(0.62, bwY), "", "#2DD4BF", true);
      h2.drawFlowTrack(ctx, [toPx(0.41, 0.54), toPx(0.41, gmY), toPx(0.41, bwY)], st.elapsed, "#FBBF24", { width: 2.3, speed: 0.55, reciprocate: true, showTip: true });

      const k = solveCoupledProbe(u, {
        endTargetX: 0.455,
        startY: 0.52,
        travelY: pocketBaseY - 0.52,
        baseRot: 0.06,
        tipH: 0.21,
        handleH: 0.16
      });
      drawCoupledProbeLayer(ctx, h2, k, false, 0, w, { pocketTopY: gmY, pocketHalfW: 0.012 });
      if (u >= 0.78) {
        h2.drawShockRings(ctx, toPx(k.axisX, k.posY).x, toPx(k.axisX, k.posY).y, st.elapsed, 20, "#2DD4BF");
      }
    }
  },

  "p2-t1": {
    topicId: "p2-t1",
    simId: "p2-case2-mobility",
    imageUrl: "./src/assets/images/perio_p2_t1_case2_mobility_1795698836467.jpg",
    supportsXray: false,
    caliperScaleMm: 38,
    extraImages: SHARED_SPRITES,
    imageAlt: "Severe periodontal inflammation in 30-year-old female showing lost interdental papillae 70% plaque 80% BOP and deep pockets over 5mm",
    hudTitleAr: "الحالة الثانية: التهاب نشط 80% BOP وفقدان عظم 90%",
    interactiveParam: {
      labelAr: "مختبر شدة النشاط الالتهابي وانغماس المسبار بالجيب (> 5mm):",
      minLabel: "مبكر 20%",
      maxLabel: "ذروي 90%",
      defaultVal: 90,
      formatReadout: (v) => {
        const bl = Math.round(20 + (v / 100) * 70);
        const ratio = (bl / 30).toFixed(2);
        return {
          text: `Bone Loss ${bl}% · Ratio ${ratio} (Grade C) · PPD >5mm`,
          tone: bl >= 60 ? "warn" : "info"
        };
      }
    },
    getTelemetryTags: (st) => {
      const bl = Math.round(20 + (st.paramVal / 100) * 70);
      const ratio = (bl / 30).toFixed(2);
      const bop = Math.round(30 + (st.paramVal / 100) * 50);
      return [
        { label: "Age | Bone Loss", value: `30y | ${bl}%`, tone: "warn" },
        { label: "%BL / Age", value: `${ratio} (>1.0 Grade C)`, tone: "warn" },
        { label: "BOP | Plaque", value: `${bop}% | 70%`, tone: "warn" },
        { label: "PPD | Status", value: ">5 mm | Unstable", tone: "warn" }
      ];
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.36, y: 0.64 },
      p1: { x: 0.36, y: 0.84 }
    },
    targets: [
      {
        id: "t1",
        labelAr: "نزف 80% وبلاك 70%",
        titleEn: "80% BOP & 70% Plaque Score (Unstable)",
        descIq: "نزيف واسع عند السبر في 80% من المواقع مع جيوب أكبر من 5 ملم وهذا يثبت أن الحالة Currently Unstable.",
        syncKeywords: ["80% of sites", "Unstable"],
        posPct: { x: 36, y: 74 }
      },
      {
        id: "t2",
        labelAr: "ذوبان الحليمات اللثوية",
        titleEn: "Loss of Interdental Papillae",
        descIq: "فراغات واضحة بين الأسنان بسبب تدمير العظم واللثة بين السنية مع حركة شديدة فقدت المريضة بسببها أسناناً سابقة.",
        syncKeywords: ["interdental papillae", "Excessive mobility"],
        posPct: { x: 50, y: 66 }
      },
      {
        id: "t3",
        labelAr: "فقدان عظم 90% بالثلث الذروي",
        titleEn: "Apical 1/3 & Apex Bone Loss (90%)",
        descIq: "الوصول للثلث الذروي يضعها بـ Stage 4 ونسبة 90% تقسيم 30 سنة = 3.0 يعني أسرع درجة تدمير Grade C.",
        syncKeywords: ["apical 1/3", "90% bone loss"],
        posPct: { x: 64, y: 76 }
      }
    ],
    scenarios: [
      {
        id: "sc-c2-bleed",
        labelAr: "1. النشاط الالتهابي والحركة",
        badgeEn: "PPD > 5mm · BOP 80% · Currently Unstable",
        duration: 8,
        focus: { cx: 0.5, cy: 0.6, scale: 1.12 },
        highlightTargetId: "t1",
        defaultParam: 90,
        seeIq: "بقع الالتهاب وقطرات الدم تظهر حول الأعناق اللثوية الملتهبة والمسبار ينغمس لعمق الجيب أكبر من 5 ملم.",
        whyIq: "لأن المريضة تراجع فقط وقت الألم (Symptomatic attender) وتفرج مرة وحدة البلاك وصل 70% والمرض صار Unstable.",
        tipIq: "أي مريض عنده جيب ≥ 5 ملم أو BOP ≥ 10% بالجيوب العميقة يعتبر حالياً Unstable.",
        tipEn: "PPD > 5 mm + BOP 80% = Currently Unstable Periodontitis."
      },
      {
        id: "sc-c2-preg",
        labelAr: "2. مصيدة الحمل والـ Grade C",
        badgeEn: "90% / 30y = 3.0 · Pregnancy Trap",
        duration: 8,
        focus: { cx: 0.54, cy: 0.64, scale: 1.24 },
        highlightTargetId: "t3",
        defaultParam: 100,
        seeIq: "خط الذوبان العظمي واصل للثلث الذروي حول القواطع السفلية المتبقية مع علامات الالتهاب الفعال.",
        whyIq: "رغم إنو المريضة حامل إلا إنو الحمل لوحده مو من عوامل الخطورة المعتمدة لرفع الدرجة (Grade) مثل التدخين والسكري.",
        tipIq: "90% ÷ 30 سنة = 3.0 أكبر من 1.0 إذن Grade C وحالياً Unstable وبدون Risk factor معتمد.",
        tipEn: "Trap Alert: Pregnancy is NOT a recognized Grade modifier like Smoking or Poorly Controlled Diabetes."
      }
    ],
    drawOverlay(ctx, w, _h, _t, st, toPx, h2) {
      const u = clamp(st.paramVal / 100, 0, 1);
      const bleedSites = [
        { x: 0.25, y: 0.28 },
        { x: 0.36, y: 0.78 },
        { x: 0.64, y: 0.78 },
        { x: 0.74, y: 0.28 }
      ];
      bleedSites.forEach((pt, idx) => {
        h2.drawPngSprite(ctx, "erythema", pt.x, pt.y, 0.14, {
          anchorX: 0.5,
          anchorY: 0.5,
          alpha: 0.35 + u * 0.45
        });
        if (u > 0.25) {
          h2.drawPngSprite(ctx, "blood", pt.x, pt.y + 0.015, 0.055 + u * 0.025, {
            anchorX: 0.5,
            anchorY: 0,
            alpha: 0.6 + 0.3 * Math.sin(st.elapsed * 3.5 + idx)
          });
        }
      });

      const k = solveCoupledProbe(u, {
        endTargetX: 0.365,
        startY: 0.61,
        travelY: 0.19,
        baseRot: -0.08,
        tipH: 0.22,
        handleH: 0.16
      });
      drawCoupledProbeLayer(ctx, h2, k, false, 0, w, { pocketTopY: 0.69, pocketHalfW: 0.014 });
      if (u >= 0.78) {
        h2.drawShockRings(ctx, toPx(k.axisX, k.posY).x, toPx(k.axisX, k.posY).y, st.elapsed, 24, "#FB7185");
      }
    }
  },

  "p2-t2": {
    topicId: "p2-t2",
    simId: "p2-class-2017-map",
    imageUrl: "./src/assets/images/p2_t2_pillars_clean_1795803566295.jpg",
    xrayImageUrl: "./src/assets/images/xray_p2_t2_pillars_aligned.jpg",
    xrayUrl: "./src/assets/images/xray_p2_t2_pillars_aligned.jpg",
    supportsXray: true,
    caliperScaleMm: 85,
    extraImages: SHARED_SPRITES,
    imageAlt: "Clean sagittal cross-section showing the four 2017 Classification pillars: healthy periodontium, gingivitis, periodontitis pocket, and dental implant",
    hudTitleAr: "خارطة تصنيف 2017 الشاملة: تشريح ↔ أشعة حقيقية",
    interactiveParam: {
      labelAr: "مختبر استعراض أقسام تصنيف 2017 الأربعة بالمسبار الدائري:",
      minLabel: "1. الصحة واللثة",
      maxLabel: "4. الزرعات",
      defaultVal: 35,
      formatReadout: (v) => {
        if (v < 25) return { text: "القسم 1: صحة اللثة والـ Gingivitis", tone: "ok" };
        if (v < 50) return { text: "القسم 2: Periodontitis & Necrotizing", tone: "warn" };
        if (v < 75) return { text: "القسم 3: الخراج والإطباق والتراكيب", tone: "info" };
        return { text: "القسم 4: أمراض ما حول الزرعة (Peri-implant)", tone: "warn" };
      }
    },
    getTelemetryTags: (st) => {
      const v = st.paramVal;
      const pillar = v < 25 ? "1. Health & Gingivitis" : v < 50 ? "2. Periodontitis" : v < 75 ? "3. Other Conditions" : "4. Peri-implant";
      const sub = v < 25 ? "Intact / Biofilm / Non-biofilm" : v < 50 ? "Periodontitis / Necrotizing / Systemic" : v < 75 ? "Abscess / Endo-Perio / Trauma" : "Health / Mucositis / Implantitis";
      return [
        { label: "الباب الرئيسي", value: pillar, tone: v < 25 ? "ok" : "info" },
        { label: "الفروع الفرعية", value: sub, tone: "info" },
        { label: "العدد الكلي", value: "4 Categories (2017)", tone: "ok" }
      ];
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.14, y: 0.44 },
      p1: { x: 0.86, y: 0.44 }
    },
    targets: [
      {
        id: "t1",
        labelAr: "1. صحة اللثة والتهابها",
        titleEn: "Category 1: Periodontal Health & Gingival Diseases",
        descIq: "يشمل الصحة التامة والتهاب اللثة المسبب بالـ Dental biofilm والتهاب اللثة الغير مسبب بالبلاك.",
        syncKeywords: ["Dental biofilm induced", "الصحة التامة"],
        posPct: { x: 14, y: 40 }
      },
      {
        id: "t2",
        labelAr: "2. التهاب الأنسجة الداعمة",
        titleEn: "Category 2: Periodontitis (3 Forms)",
        descIq: "يضم Periodontitis و Necrotizing periodontal diseases و Periodontitis as a manifestation of systemic disease.",
        syncKeywords: ["Periodontitis", "الأمراض النخرية"],
        posPct: { x: 38, y: 41 }
      },
      {
        id: "t3",
        labelAr: "3. الحالات الأخرى المؤثرة",
        titleEn: "Category 3: Other Conditions Affecting Periodontium",
        descIq: "يشمل الخراج و Endo-perio lesions و Mucogingival deformity و Traumatic occlusal force و Prosthetic factors.",
        syncKeywords: ["Other conditions", "الخراج اللثوي"],
        posPct: { x: 63, y: 45 }
      },
      {
        id: "t4",
        labelAr: "4. أمراض ما حول الزرعات",
        titleEn: "Category 4: Peri-implant Disease & Conditions",
        descIq: "الإضافة الثورية بتصنيف 2017: صحة ما حول الزرعة و Mucositis و Peri-implantitis ونقص الأنسجة الصلبة والرخوة.",
        syncKeywords: ["Peri-implant", "زراعة الأسنان"],
        posPct: { x: 85, y: 48 }
      }
    ],
    scenarios: [
      {
        id: "sc-split-arch",
        labelAr: "1. مسح الأبواب الأربعة بالأشعة",
        badgeEn: "2017 Four Pillars · Anatomy vs X-Ray",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1 },
        highlightTargetId: "t2",
        defaultParam: 38,
        xraySuggested: false,
        seeIq: "مسبار الكرة الدائرية ينتقل بين المناطق الأربع بالفك من اللثة السليمة إلى التهاب اللثة ثم جيب الـ Periodontitis إلى الزرعة باليمين.",
        whyIq: "المقارنة بالأشعة الحقيقية ترويك ليش القسم الأول والثاني والرابع تفرق بينهم بوجود أو غياب ذوبان العظم.",
        tipIq: "أقسام 2017 الأربعة هي: 1 صحة وأمراض اللثة 2 Periodontitis 3 حالات أخرى 4 أمراض ما حول الزرعات.",
        tipEn: "2017 Main Pillars: 1 Health/Gingivitis · 2 Periodontitis · 3 Other Conditions · 4 Peri-implant."
      },
      {
        id: "sc-xray-implant",
        labelAr: "2. التهاب الزرعة بالعظم بالأشعة",
        badgeEn: "Peri-implantitis vs Mucositis on Radiograph",
        duration: 8,
        focus: { cx: 0.72, cy: 0.52, scale: 1.24 },
        highlightTargetId: "t4",
        defaultParam: 88,
        xraySuggested: true,
        seeIq: "بالوضع الشعاعي الحقيقي شوف تدرج امتصاص العظم بالعمود الثالث مقارنة بالعظم حول الزرعة باليمين مع المسبار الشعاعي الأبيض.",
        whyIq: "الـ Peri-implant mucositis يصيب الأنسجة الرخوة فقط بدون خسارة عظم أما Peri-implantitis فبيه ذوبان عظم واضح بالأشعة.",
        tipIq: "تذكر: 3 فروع بالباب الأول و3 فروع بالباب الثاني و4 بالباب الثالث و4 بالباب الرابع.",
        tipEn: "Category 4 = Peri-implant health, Mucositis (soft tissue), Peri-implantitis (bone loss), Deficiency."
      }
    ],
    drawOverlay(ctx, w, _h, _t, st, toPx, h2) {
      const u = clamp(st.paramVal / 100, 0, 1);
      const idx = clamp(Math.floor(u * 3.99), 0, 3);
      const zones = [
        { x: 0.195, topY: 0.38, botY: 0.44, rot: 0.04 },
        { x: 0.435, topY: 0.39, botY: 0.46, rot: 0.04 },
        { x: 0.678, topY: 0.39, botY: 0.55, rot: 0.03 },
        { x: 0.895, topY: 0.40, botY: 0.50, rot: 0.04 }
      ];
      const z = zones[idx];
      const k = solveCoupledProbe(0.75 + 0.25 * Math.sin(st.elapsed * 2), {
        endTargetX: z.x,
        startY: z.topY - 0.06,
        travelY: z.botY - (z.topY - 0.06),
        baseRot: z.rot,
        tipH: 0.21,
        handleH: 0.16
      });

      const renderLayer = (isXray, clipMinX, clipMaxX) => {
        if (idx === 1 || idx === 2) {
          h2.drawPngSprite(ctx, isXray ? "bloodXray" : "blood", z.x, z.topY + 0.035, 0.052, {
            anchorX: 0.5,
            anchorY: 0,
            alpha: isXray ? 0.35 : 0.85,
            minScreenX: clipMinX,
            maxScreenX: clipMaxX
          });
        }
        drawCoupledProbeLayer(ctx, h2, k, isXray, clipMinX, clipMaxX, {
          who: idx === 3
        });
      };

      if (st.splitActive) {
        renderLayer(false, 0, st.splitScreenX);
        renderLayer(true, st.splitScreenX, w);
      } else {
        renderLayer(st.xrayMode, 0, w);
      }
      h2.drawFlowTrack(ctx, [toPx(0.145, 0.78), toPx(0.385, 0.78), toPx(0.625, 0.78), toPx(0.855, 0.78)], st.elapsed, "#38BDF8", { width: 2, speed: 0.42, pulseCount: 2, showTip: true });
      h2.drawShockRings(ctx, toPx(z.x, z.botY).x, toPx(z.x, z.botY).y, st.elapsed, 24, idx === 0 ? "#2DD4BF" : idx === 2 ? "#FB7185" : "#FBBF24");
    }
  },

  "p3-t1": {
    topicId: "p3-t1",
    simId: "p3-implant-abscess",
    imageUrl: "./src/assets/images/perio_p3_t1_implant_abscess_1795698837255.jpg",
    xrayImageUrl: "./src/assets/images/xray_p3_t1_implant_abscess_1795800712890.jpg",
    xrayUrl: "./src/assets/images/xray_p3_t1_implant_abscess_1795800712890.jpg",
    supportsXray: true,
    caliperScaleMm: 45,
    extraImages: SHARED_SPRITES,
    imageAlt: "Side-by-side comparison of periodontal abscess with endo-perio lesion versus dental implant with peri-implantitis",
    hudTitleAr: "تفصيل الفئات 3 و 4: الخراج اللثوي ↔ التهاب حول الزرعة (أشعة حقيقية)",
    interactiveParam: {
      labelAr: "مختبر مقارنة الحالات المتداخلة (Peri-implantitis ↔ خراج ومنشعب الجذر):",
      minLabel: "الزرعة (القسم 4)",
      maxLabel: "الخراج و Endo-Perio (القسم 3)",
      defaultVal: 55,
      formatReadout: (v) => {
        if (v < 45) return { text: "القسم 4: Peri-implantitis & Tissue Deficiency", tone: "warn" };
        if (v <= 65) return { text: "مقارنة الفئتين 3 و 4 (Implant vs Natural Tooth)", tone: "ok" };
        return { text: "القسم 3: Abscess & Endo-Perio Furcation Lesion", tone: "info" };
      }
    },
    getTelemetryTags: (st) => {
      const isCat3 = st.paramVal >= 50;
      return [
        { label: "التركيز الحالي", value: isCat3 ? "القسم 3 (Other Conditions)" : "القسم 4 (Peri-implant)", tone: isCat3 ? "info" : "warn" },
        { label: "المستهدف السريري", value: isCat3 ? "Natural Molar + Pus" : "Titanium Implant Threads", tone: "info" },
        { label: "أبرز الآفات", value: isCat3 ? "Abscess / Endo-Perio" : "Mucositis / Implantitis", tone: "ok" }
      ];
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.38, y: 0.42 },
      p1: { x: 0.56, y: 0.42 }
    },
    targets: [
      {
        id: "t1",
        labelAr: "الخراج وآفة العصب واللثة",
        titleEn: "Periodontal Abscess & Endo-Perio Lesions",
        descIq: "ضمن القسم الثالث: التهاب حاد قيحي أو اتصال مرضي بين قناة العصب والجيب اللثوي ومنشعب الرحى.",
        syncKeywords: ["Periodontal abscess", "endodontic"],
        posPct: { x: 54, y: 50 }
      },
      {
        id: "t2",
        labelAr: "إصابة منشعب الجذر",
        titleEn: "Furcation Involvement & Occlusal Factors",
        descIq: "الخراج والاتصال اللثوي-العصبي يكشفون ذوبان عظمي حول الجذر ومنشعب الرحى مع عوامل الإطباق.",
        syncKeywords: ["Traumatic", "prosthetic"],
        posPct: { x: 64, y: 64 }
      },
      {
        id: "t3",
        labelAr: "التهاب حول الزرعة",
        titleEn: "Peri-implant Mucositis vs Peri-implantitis",
        descIq: "الفئة الرابعة تفرق بين التهاب المخاطية السطحي حول الزرعة والتهاب العظم المدمر حول خيوط التيتانيوم.",
        syncKeywords: ["Peri-implantitis", "mucositis"],
        posPct: { x: 37, y: 46 }
      }
    ],
    scenarios: [
      {
        id: "sc-cat3",
        labelAr: "1. آفات القسم الثالث (السن والخراج)",
        badgeEn: "Category 3: Abscess · Endo-Perio · Occlusion",
        duration: 8,
        focus: { cx: 0.58, cy: 0.52, scale: 1.18 },
        highlightTargetId: "t1",
        defaultParam: 80,
        xraySuggested: false,
        seeIq: "المسبار ينحدر داخل القناة القيحية بين الزرعة والرحى مع كشف بؤرة المنشعب الواضحة بالعظم.",
        whyIq: "الأربع حالات بهذا الباب مو Periodontitis اعتيادي لكنها تسبب تدمير أو تشوه موضعي يؤثر على الأنسجة الداعمة.",
        tipIq: "فروع القسم الثالث الأربعة: Abscess/Endo-perio + Mucogingival deformity + Traumatic occlusal force + Tooth/prosthetic factors.",
        tipEn: "Category 3 = Abscess & Endo-perio, Mucogingival deformity, Traumatic occlusion, Tooth/prosthetic factors."
      },
      {
        id: "sc-cat4",
        labelAr: "2. أمراض حول الزرعات بالأشعة",
        badgeEn: "Category 4: Peri-implantitis on X-Ray",
        duration: 8,
        focus: { cx: 0.38, cy: 0.52, scale: 1.2 },
        highlightTargetId: "t3",
        defaultParam: 20,
        xraySuggested: true,
        seeIq: "بالأشعة الحقيقية المسبار الكروي يتتبع الامتصاص العظمي العمودي على جوانب الزرعة التيتانيوم المشعة باللون الأبيض.",
        whyIq: "الزرعة ما بيها رباط لثوي (PDL) لذلك انتشار الالتهاب للعظم أسرع ويحتاج مسبار لطيف ومراقبة مستقلة.",
        tipIq: "تذكر أربع درجات بالباب الرابع: Health ثم Mucositis ثم Peri-implantitis ثم Soft/hard tissue deficiency.",
        tipEn: "Category 4 = Peri-implant health, Mucositis, Peri-implantitis, Soft & hard tissue deficiency."
      }
    ],
    drawOverlay(ctx, w, _h, _t, st, toPx, h2) {
      const u = clamp(st.paramVal / 100, 0, 1);
      const isCat3 = u >= 0.5;
      const localU = isCat3 ? (u - 0.5) * 2 : (0.5 - u) * 2;
      const k = solveCoupledProbe(0.35 + localU * 0.65, isCat3
        ? { endTargetX: 0.525, startY: 0.35, travelY: 0.25, baseRot: -0.05, tipH: 0.21, handleH: 0.16 }
        : { endTargetX: 0.435, startY: 0.33, travelY: 0.22, baseRot: -0.04, tipH: 0.21, handleH: 0.16 }
      );

      const renderLayer = (isXray, clipMinX, clipMaxX) => {
        if (!isXray) {
          h2.drawPngSprite(ctx, "erythema", isCat3 ? 0.51 : 0.44, 0.39, 0.15, {
            anchorX: 0.5,
            anchorY: 0.5,
            alpha: 0.48,
            minScreenX: clipMinX,
            maxScreenX: clipMaxX
          });
        }
        drawCoupledProbeLayer(ctx, h2, k, isXray, clipMinX, clipMaxX, {
          who: !isCat3,
          pocketTopY: 0.36,
          pocketHalfW: 0.016
        });
      };

      if (st.splitActive) {
        renderLayer(false, 0, st.splitScreenX);
        renderLayer(true, st.splitScreenX, w);
      } else {
        renderLayer(st.xrayMode, 0, w);
      }
      if (localU >= 0.55) {
        h2.drawShockRings(ctx, toPx(k.axisX, k.posY).x, toPx(k.axisX, k.posY).y, st.elapsed, 26, isCat3 ? "#38BDF8" : "#FB7185");
      }
    }
  },

  "p3-t2": {
    topicId: "p3-t2",
    simId: "p3-necrotizing-forms",
    imageUrl: "./src/assets/images/p3_t2_necrotizing_clean_1795803563005.jpg",
    supportsXray: false,
    caliperScaleMm: 34,
    extraImages: SHARED_SPRITES,
    imageAlt: "Clinical intraoral view showing intact teeth with blunted lower anterior interdental papillae and pale pseudomembrane typical of necrotizing gingivitis",
    hudTitleAr: "مقارنة تصنيف 1999 و 2017 والأمراض النخرية",
    interactiveParam: {
      labelAr: "مختبر التحول التاريخي (1999 ← 2017) وشدة النخر:",
      minLabel: "تصنيف 1999",
      maxLabel: "تصنيف 2017 الموحّد",
      defaultVal: 78,
      formatReadout: (v) => {
        if (v < 45) return { text: "1999: Chronic vs Aggressive (تقسيم قديم)", tone: "info" };
        return { text: "2017: دمجت في Periodontitis + Necrotizing + Systemic", tone: "ok" };
      }
    },
    getTelemetryTags: (st) => {
      const modern = st.paramVal >= 45;
      return [
        { label: "النظام المعتمد", value: modern ? "2017 Consensus (3 Forms)" : "1999 Legacy Classification", tone: modern ? "ok" : "info" },
        { label: "التغيير الرئيسي", value: modern ? "Chronic + Aggressive -> Single Entity" : "Separated Chronic vs Aggressive", tone: "info" },
        { label: "العلامة النخرية", value: "Punched-out Papillae + Pain", tone: "warn" }
      ];
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.24, y: 0.64 },
      p1: { x: 0.76, y: 0.64 }
    },
    targets: [
      {
        id: "t1",
        labelAr: "دمج المزمن والعدواني بـ 2017",
        titleEn: "Chronic & Aggressive Merged into Periodontitis",
        descIq: "في 1999 كانوا منفصلين لكن في 2017 أثبتت الدراسات إنهم نفس المرض وتم دمجهما باسم واحد Periodontitis.",
        syncKeywords: ["Chronic", "Aggressive", "Single category"],
        posPct: { x: 34, y: 38 }
      },
      {
        id: "t2",
        labelAr: "الآفة النخرية (Necrotizing)",
        titleEn: "Necrotizing Periodontal Diseases",
        descIq: "الشكل الثاني بالـ 2017 يتميز بتنخر سريع برؤوس الحليمات اللثوية بين القواطع وألم شديد وغشاء كاذب رمادي.",
        syncKeywords: ["Necrotizing"],
        posPct: { x: 42, y: 63 }
      },
      {
        id: "t3",
        labelAr: "التهاب كمظهر لمرض جهازي",
        titleEn: "Periodontitis as Manifestation of Systemic Disease",
        descIq: "الشكل الثالث عند وجود أمراض وراثية أو مناعية تسبب فقدان دعم عظمي شديد ومبكر.",
        syncKeywords: ["systemic disease"],
        posPct: { x: 66, y: 42 }
      }
    ],
    scenarios: [
      {
        id: "sc-merge",
        labelAr: "1. دمج Chronic و Aggressive",
        badgeEn: "1999 Two Separate Forms -> 2017 Single Entity",
        duration: 8,
        focus: { cx: 0.5, cy: 0.52, scale: 1.05 },
        highlightTargetId: "t1",
        defaultParam: 80,
        seeIq: "الحركة تربط المسارين القديمين في مسار واحد موحد بفضل الإجماع العلمي لورشة عمل 2017 والمسبار يستقر على الحليمة اللثوية.",
        whyIq: "كان الأطباء يحتارون هل الحالة Chronic أو Aggressive لذلك 2017 وحدتها وفسرت سرعتها بالـ Grading.",
        tipIq: "سؤال امتحاني متكرر: في 2017 صارت أشكال الـ Periodontitis ثلاثة: Periodontitis و Necrotizing و Systemic.",
        tipEn: "2017 Merged Chronic + Aggressive into ONE entity (Periodontitis), leaving 3 distinct forms total."
      },
      {
        id: "sc-necro",
        labelAr: "2. تنخر الحليمات اللثوية",
        badgeEn: "Necrotizing Periodontal Disease Pathophysiology",
        duration: 8,
        focus: { cx: 0.45, cy: 0.62, scale: 1.24 },
        highlightTargetId: "t2",
        defaultParam: 90,
        seeIq: "قطرات النزف وهالة الالتهاب تتركز على الحليمات المتآكلة بين القواطع السفلية مع نبض التحذير حول منطقة الغشاء الكاذب.",
        whyIq: "النخر يتميز بالظهور الحاد والألم والنزيف الفوري بسبب ضعف المناعة أو التدخين الشديد والتوتر.",
        tipIq: "الأمراض النخرية (Necrotizing) بقيت كفئة مستقلة بالـ 2017 ولم تندمج ضمن النوع الاعتيادي.",
        tipEn: "Necrotizing periodontal diseases remain a separate category in 2017 classification."
      }
    ],
    drawOverlay(ctx, w, _h, _t, st, toPx, h2) {
      const u = clamp(st.paramVal / 100, 0, 1);
      if (st.paramVal >= 45) {
        h2.drawFlowTrack(ctx, [toPx(0.26, 0.36), toPx(0.422, 0.618), toPx(0.74, 0.618)], st.elapsed, "#2DD4BF", { width: 2.4, speed: 0.5, showTip: true });
      } else {
        h2.drawFlowTrack(ctx, [toPx(0.26, 0.36), toPx(0.74, 0.36)], st.elapsed, "#FBBF24", { width: 2.2, speed: 0.45, dashed: true });
        h2.drawFlowTrack(ctx, [toPx(0.26, 0.618), toPx(0.74, 0.618)], st.elapsed, "#FB7185", { width: 2.2, speed: 0.45, dashed: true });
      }
      h2.drawPngSprite(ctx, "erythema", 0.422, 0.618, 0.13, { anchorX: 0.5, anchorY: 0.5, alpha: 0.4 + u * 0.28 });
      h2.drawPngSprite(ctx, "blood", 0.422, 0.625, 0.056, { anchorX: 0.5, anchorY: 0, alpha: 0.84 });
      const k = solveCoupledProbe(u, { endTargetX: 0.422, startY: 0.49, travelY: 0.128, baseRot: -0.05, tipH: 0.2, handleH: 0.16 });
      drawCoupledProbeLayer(ctx, h2, k, false, 0, w, {});
      h2.drawShockRings(ctx, toPx(0.422, 0.618).x, toPx(0.422, 0.618).y, st.elapsed, 24, "#F43F5E");
    }
  },

  "p4-t1": {
    topicId: "p4-t1",
    simId: "p4-probing-force",
    imageUrl: "./src/assets/images/p4_t1_nail_blanch_clean_1795803563082.jpg",
    supportsXray: false,
    caliperScaleMm: 32,
    extraImages: SHARED_SPRITES,
    imageAlt: "Clean natural hand resting on a light-blue dental drape showing intact pink fingernails prepared for calibrating 25 g probing force",
    hudTitleAr: "معايرة قوة السبر اللثوي: اختبار 25 غرام على الظفر",
    interactiveParam: {
      labelAr: "مختبر ضغط يد الطبيب بالمسبار (Probing Force in Grams):",
      minLabel: "خفيف 10g",
      maxLabel: "مفرط 60g",
      defaultVal: 30,
      formatReadout: (v) => {
        const g = Math.round(10 + (v / 100) * 50);
        if (g >= 20 && g <= 28) return { text: `قوة مثالية: ${g} g (بياض خفيف بدون ألم) ✓`, tone: "ok" };
        if (g > 28) return { text: `قوة زائدة: ${g} g (ألم ونزف كاذب!) ⚠️`, tone: "warn" };
        return { text: `قوة ضعيفة جداً: ${g} g (قراءة ناقصة)`, tone: "info" };
      }
    },
    getTelemetryTags: (st) => {
      const g = Math.round(10 + (st.paramVal / 100) * 50);
      const status = g >= 20 && g <= 28 ? "Optimal (~25 g)" : g > 28 ? "Excessive (False BOP)" : "Too Light";
      const blanch = g < 20 ? "None" : g <= 28 ? "Just Blanches" : "Deep Painful";
      return [
        { label: "القوة المطبقة", value: `${g} g`, tone: g >= 20 && g <= 28 ? "ok" : g > 28 ? "warn" : "info" },
        { label: "المعيار العالمي", value: "25 g (0.25 N)", tone: "ok" },
        { label: "استجابة الظفر", value: blanch, tone: g > 28 ? "warn" : "info" },
        { label: "التأثير السريري", value: status, tone: g >= 20 && g <= 28 ? "ok" : "warn" }
      ];
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.472, y: 0.82 },
      p1: { x: 0.472, y: 0.74 }
    },
    targets: [
      {
        id: "t1",
        labelAr: "معيار الـ 25 غرام (25 g)",
        titleEn: "Gentle 25 g Probing Force",
        descIq: "القوة القياسية العالمية لفحص الجيوب اللثوية والـ BOP هي 25 غرام (0.25 نيوتن) بالضبط حتى ما نخترق الأنسجة.",
        syncKeywords: ["25 g", "force"],
        posPct: { x: 47, y: 79 }
      },
      {
        id: "t2",
        labelAr: "منطقة ابيضاض سرير الظفر",
        titleEn: "Blanching Beneath Fingernail Without Pain",
        descIq: "تضغط بطرف المسبار جوه ظفرك لحد ما يبيض اللحم شوية بدون ما يوجعك هذا هو بالضبط إحساس الـ 25 غرام.",
        syncKeywords: ["fingernail", "blanching", "pain"],
        posPct: { x: 47, y: 75 }
      },
      {
        id: "t3",
        labelAr: "خطر الضغط الزائد",
        titleEn: "False Positive BOP & Over-Measurement",
        descIq: "الضغط القوي يمزق الشعيرات باللثة السليمة ويسبب نزف كاذب (False BOP) ويغرس البروب بالأنسجة.",
        syncKeywords: ["causing pain", "false"],
        posPct: { x: 56, y: 72 }
      }
    ],
    scenarios: [
      {
        id: "sc-25g",
        labelAr: "1. اختبار الابيضاض المثالي 25g",
        badgeEn: "Calibrated 25 g Force · Blanching Without Pain",
        duration: 8,
        focus: { cx: 0.5, cy: 0.68, scale: 1.14 },
        highlightTargetId: "t2",
        defaultParam: 30,
        seeIq: "المسبار الحقيقي يضغط بلطف تحت الحافة الحرة لظفر الإصبع الوسطي لحد ما يطلع بياض خفيف بسرير الظفر بدون ألم.",
        whyIq: "بالفم ماكو ميزان رقمي يگلك شكد ضغطت! لذلك يدك تتدرب على الظفر حتى تحفظ مقدار 25 غرام بالذاكرة العضلية.",
        tipIq: "الرقم الذهبي بالامتحان: Light force = 25 g تعادل القوة التي تسبب blanching تحت الظفر بدون ألم.",
        tipEn: "Exam Fact: Gentle probing force = 25 g (blanching beneath fingernail without causing pain)."
      },
      {
        id: "sc-excess",
        labelAr: "2. خطأ الضغط القوي (> 25g)",
        badgeEn: "Excessive Force -> Pain & False BOP",
        duration: 8,
        focus: { cx: 0.5, cy: 0.72, scale: 1.24 },
        highlightTargetId: "t3",
        defaultParam: 85,
        seeIq: "من تعلّي السلايدر لفوك 50g يغرس المسبار بعمق جوه الظفر وتظهر هالة الاحمرار والتحذير من الألم.",
        whyIq: "إذا ضغطت بأقوى من 25g على لثة سليمة راح تنزف غصباً عليها فتشخّص المريض غلط كـ Gingivitis.",
        tipIq: "الضغط العالي يخترق Junctional epithelium ويعطي قياسات PPD و BOP خاطئة ومبالغ بيها.",
        tipEn: "Excessive force (>25 g) traumatizes healthy sulcular tissue -> False BOP & overstated PPD."
      }
    ],
    drawOverlay(ctx, w, _h, _t, st, toPx, h2) {
      const u = clamp(st.paramVal / 100, 0, 1);
      const g = 10 + u * 50;
      const isOk = g >= 20 && g <= 28;
      const isExcess = g > 28;

      if (g >= 18) {
        h2.drawPngSprite(ctx, "blanch", 0.472, 0.762, 0.085, {
          anchorX: 0.5,
          anchorY: 0.5,
          alpha: isOk ? 0.85 : isExcess ? 0.52 : 0.35
        });
      }
      if (isExcess) {
        h2.drawPngSprite(ctx, "erythema", 0.472, 0.765, 0.095, {
          anchorX: 0.5,
          anchorY: 0.5,
          alpha: clamp((g - 28) / 32, 0.15, 0.78)
        });
      }

      const posY = 0.815 - u * 0.068;
      const rot = 2.94;
      const cosR = Math.cos(rot);
      const sinR = Math.sin(rot);
      const tipH = 0.19;
      const handleH = 0.15;
      const axisX = 0.472;
      const pos2X = axisX + ((tipH - 0.004) * (9 / 16)) * sinR;
      const pos2Y = posY - (tipH - 0.004) * cosR;
      const k = {
        axisX,
        posY,
        rot,
        tipH,
        pos2X,
        pos2Y,
        handleH,
        sheen: u < 0.99 ? { progress: (u * 1.5) % 1, intensity: 0.24 } : false
      };
      drawCoupledProbeLayer(ctx, h2, k, false, 0, w, {});
      if (isOk || isExcess) {
        h2.drawShockRings(ctx, toPx(axisX, posY).x, toPx(axisX, posY).y, st.elapsed, isExcess ? 24 : 16, isOk ? "#2DD4BF" : "#FB7185");
      }
    }
  },

  "p4-t2": {
    topicId: "p4-t2",
    simId: "p4-bop-probing",
    imageUrl: "./src/assets/images/p4_t2_bop_arch_clean_1795803565069.jpg",
    supportsXray: false,
    caliperScaleMm: 34,
    extraImages: SHARED_SPRITES,
    imageAlt: "Crisp full-arch intraoral view showing intact anterior teeth and clear gingival sulcus margins for 6-site Bleeding on Probing sweep",
    hudTitleAr: "مؤشر النزف عند السبر (BOP) ومعادلة النسبة المئوية",
    interactiveParam: {
      labelAr: "مختبر نسبة المواقع النازفة (% BOP = Bleeding Sites / Total Sites):",
      minLabel: "0% سليم",
      maxLabel: "45% معمم",
      defaultVal: 22,
      formatReadout: (v) => {
        const pct = Math.round((v / 100) * 45);
        if (pct < 10) return { text: `BOP ${pct}% (< 10% = صحة لثوية / مستقر) ✓`, tone: "ok" };
        if (pct <= 30) return { text: `BOP ${pct}% (10–30% = Localized Gingivitis)`, tone: "info" };
        return { text: `BOP ${pct}% (> 30% = Generalized Gingivitis) ⚠️`, tone: "warn" };
      }
    },
    getTelemetryTags: (st) => {
      const pct = Math.round((st.paramVal / 100) * 45);
      const totalSites = 168;
      const bleedSites = Math.round((pct / 100) * totalSites);
      const diag = pct < 10 ? "Healthy (<10%)" : pct <= 30 ? "Localized (10-30%)" : "Generalized (>30%)";
      return [
        { label: "BOP %", value: `${pct}%`, tone: pct < 10 ? "ok" : pct <= 30 ? "info" : "warn" },
        { label: "المواقع النازفة", value: `${bleedSites} / ${totalSites} sites`, tone: "info" },
        { label: "القاعدة التشخيصية", value: diag, tone: pct < 10 ? "ok" : "warn" },
        { label: "مواقع كل سن", value: "6 sites / tooth", tone: "ok" }
      ];
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.26, y: 0.68 },
      p1: { x: 0.72, y: 0.68 }
    },
    targets: [
      {
        id: "t1",
        labelAr: "فحص 6 مواقع لكل سن",
        titleEn: "6 Sites Probed Around Every Tooth",
        descIq: "نفحص 6 نقاط لكل سن موجود بالفم (3 دهليزية و 3 لسانية/حنكية) وننتظر لحظات لظهور النزف.",
        syncKeywords: ["6 sites", "4-6 sites"],
        posPct: { x: 26, y: 27 }
      },
      {
        id: "t2",
        labelAr: "عتبة الـ 10% الفاصلة",
        titleEn: "< 10% Healthy vs >= 10% Gingivitis",
        descIq: "نسبة 10% هي الخط الأحمر بالتشخيص: جواها تعتبر اللثة سليمة وفوقها يبدي تشخيص الـ Gingivitis.",
        syncKeywords: ["10%", "formula"],
        posPct: { x: 50, y: 72 }
      },
      {
        id: "t3",
        labelAr: "الفرق بين 10–30% و >30%",
        titleEn: "Localized (10–30%) vs Generalized (>30%)",
        descIq: "من 10% لحد 30% التهاب موضعي Localized وأكبر من 30% التهاب معمم Generalized.",
        syncKeywords: ["Generalized", "Localized"],
        posPct: { x: 68, y: 71 }
      }
    ],
    scenarios: [
      {
        id: "sc-bop-formula",
        labelAr: "1. حساب نسبة الـ BOP (28 × 6 = 168)",
        badgeEn: "BOP% = (Bleeding Sites / Total Sites) x 100",
        duration: 8,
        focus: { cx: 0.5, cy: 0.52, scale: 1.04 },
        highlightTargetId: "t2",
        defaultParam: 45,
        seeIq: "المسبار يتحرك على طول الميزاب اللثوي النظيف وتنزل قطرات الدم الحقيقية فقط عند النقاط النازفة حسب النسبة.",
        whyIq: "لو عند المريض 28 سن إذن المجموع الكلي للمواقع = 28 × 6 = 168 موقع تقسم عدد المواقع النازفة عليها وتضرب بـ 100.",
        tipIq: "أقل من 10% سليم | من 10% إلى 30% Localized gingivitis | أكبر من 30% Generalized gingivitis.",
        tipEn: "BOP Thresholds: <10% Health | 10-30% Localized Gingivitis | >30% Generalized Gingivitis."
      },
      {
        id: "sc-bop-healthy",
        labelAr: "2. عتبة السلامة (< 10%)",
        badgeEn: "Clinical Gingival Health (< 10% BOP)",
        duration: 8,
        focus: { cx: 0.5, cy: 0.58, scale: 1.18 },
        highlightTargetId: "t1",
        defaultParam: 15,
        seeIq: "عند خفض النسبة تحت 10% يمر المسبار بسلام بالميزاب اللثوي بدون أي نزيف فعال.",
        whyIq: "تذكر بالعيادة وجود نقطة دم وحدة أو ثنتين مو معناه المريض عنده التهاب لثة! لازم تحسب النسبة من مجموع المواقع كلها.",
        tipIq: "حكم سريري ذهبي: لا تحكم من نقطة دم وحدة احسب (Bleeding sites ÷ Total sites × 100).",
        tipEn: "Never diagnose gingivitis from 1 bleeding site — compute total BOP% across all present teeth."
      }
    ],
    drawOverlay(ctx, w, _h, _t, st, toPx, h2) {
      const u = clamp(st.paramVal / 100, 0, 1);
      const pct = u * 45;
      const sites = [
        { x: 0.255, y: 0.272 },
        { x: 0.365, y: 0.278 },
        { x: 0.635, y: 0.278 },
        { x: 0.32, y: 0.712 },
        { x: 0.5, y: 0.72 },
        { x: 0.68, y: 0.712 }
      ];
      const activeCount = pct < 10 ? 0 : Math.max(1, Math.round(u * sites.length));

      h2.drawFlowTrack(ctx, sites.map((p) => toPx(p.x, p.y)), st.elapsed, pct < 10 ? "#2DD4BF" : "#FB7185", { width: 2.1, speed: 0.45, pulseCount: 2, showTip: true });

      const sweepIdx = clamp(Math.floor(u * 5.99), 0, 5);
      const activePt = sites[sweepIdx];
      const k = solveCoupledProbe(0.75 + 0.25 * Math.sin(st.elapsed * 2.2), {
        endTargetX: activePt.x,
        startY: activePt.y - 0.07,
        travelY: 0.07,
        baseRot: -0.14,
        tipH: 0.22,
        handleH: 0.18
      });
      drawCoupledProbeLayer(ctx, h2, k, false, 0, w, {});

      for (let i = 0; i < activeCount; i++) {
        const s = sites[i];
        h2.drawPngSprite(ctx, "blood", s.x, s.y - 0.008, 0.058, { anchorX: 0.5, anchorY: 0, alpha: 0.92 });
        h2.drawShockRings(ctx, toPx(s.x, s.y).x, toPx(s.x, s.y).y, st.elapsed + i * 0.25, 18, "#EF4444");
      }
    }
  },

  "p5-t1": {
    topicId: "p5-t1",
    simId: "p5-ppd-cal-anatomy",
    imageUrl: "./src/assets/images/perio_p5_t1_base_hollow_1795800664585.jpg",
    xrayImageUrl: "./src/assets/images/xray_p5_t1_base_hollow_1795800689506.jpg",
    xrayUrl: "./src/assets/images/xray_p5_t1_base_hollow_1795800689506.jpg",
    supportsXray: true,
    caliperScaleMm: 24,
    extraImages: SHARED_SPRITES,
    imageAlt: "Clean hollowed sagittal anatomical cross section of a tooth showing enamel CEJ gingival margin alveolar bone and open pocket channel",
    hudTitleAr: "تشريح الجيب (PPD) ومستوى الارتباط (CAL) — تشريح ↔ أشعة",
    interactiveParam: {
      labelAr: "مختبر عمق الهجرة الذروية لقاع الجيب بالمسبار (Base of Pocket):",
      minLabel: "طبيعي 2mm",
      maxLabel: "عميق 8mm",
      defaultVal: 55,
      formatReadout: (v) => {
        const ppd = (2 + (v / 100) * 6).toFixed(1);
        const cal = (1.5 + (v / 100) * 6.5).toFixed(1);
        return { text: `PPD ${ppd}mm · CAL ${cal}mm`, tone: Number(ppd) >= 4 ? "warn" : "ok" };
      }
    },
    getTelemetryTags: (st) => {
      const ppd = (2 + (st.paramVal / 100) * 6).toFixed(1);
      const cal = (1.5 + (st.paramVal / 100) * 6.5).toFixed(1);
      return [
        { label: "PPD (GM -> Base)", value: `${ppd} mm`, tone: Number(ppd) >= 4 ? "warn" : "ok" },
        { label: "CAL (CEJ -> Base)", value: `${cal} mm`, tone: Number(cal) > 2 ? "warn" : "ok" },
        { label: "نقطة المرجع الثابتة", value: "CEJ", tone: "info" }
      ];
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.594, y: 0.42 },
      p1: { x: 0.579, y: 0.62 }
    },
    targets: [
      {
        id: "t1",
        labelAr: "حافة اللثة (Gingival Margin)",
        titleEn: "Gingival Margin — Starting Point of PPD",
        descIq: "نقطة البداية لقياس عمق الجيب PPD وهي تتحرك صعوداً بالتضخم ونزولاً بالانحسار.",
        syncKeywords: ["gingival margin", "PPD"],
        posPct: { x: 61, y: 36 }
      },
      {
        id: "t2",
        labelAr: "خط الـ CEJ (المرجع الثابت)",
        titleEn: "Cemento-Enamel Junction (CEJ) — Fixed CAL Reference",
        descIq: "نقطة التقاء المينا بالملاط ثابتة تشريحياً بالسن وما تتغير بتورم اللثة لذلك الـ CAL أدق لتقييم الخسارة.",
        syncKeywords: ["CEJ", "cemento-enamel"],
        posPct: { x: 52, y: 44 }
      },
      {
        id: "t3",
        labelAr: "قاع الميزاب أو الجيب (Base)",
        titleEn: "Base of Sulcus / Pocket",
        descIq: "نقطة النهاية المشتركة لكل من الـ PPD والـ CAL حيث يتوقف طرف البروب عند قوة 25 غرام.",
        syncKeywords: ["base of the sulcus", "قاع الميزاب"],
        posPct: { x: 58, y: 61 }
      }
    ],
    scenarios: [
      {
        id: "sc-ppd-vs-cal",
        labelAr: "1. فرق نقطة البداية (GM vs CEJ)",
        badgeEn: "PPD (Margin->Base) vs CAL (CEJ->Base)",
        duration: 8,
        focus: { cx: 0.54, cy: 0.5, scale: 1.12 },
        highlightTargetId: "t2",
        defaultParam: 55,
        xraySuggested: false,
        seeIq: "الخط الأزرق يبدأ من حافة اللثة (PPD) والخط الذهبي يبدأ من الـ CEJ الثابت (CAL) والمسبار ينغرس داخل القناة المفتوحة نحو قاع الجيب.",
        whyIq: "اللثة ممكن تتورم وتزيد الـ PPD بدون أي فقدان عظم بس الـ CAL يظل يكشف المسافة الحقيقية تحت الـ CEJ.",
        tipIq: "تعاريف حفظ للامتحان: PPD من Gingival margin إلى Base | بينما CAL من CEJ إلى Base.",
        tipEn: "PPD = Gingival margin -> base of sulcus/pocket | CAL = CEJ -> base of sulcus/pocket."
      },
      {
        id: "sc-probe-path",
        labelAr: "2. هجرة الارتباط بالأشعة الحقيقية",
        badgeEn: "Apical Migration on Radiograph",
        duration: 8,
        focus: { cx: 0.56, cy: 0.52, scale: 1.24 },
        highlightTargetId: "t3",
        defaultParam: 92,
        xraySuggested: true,
        seeIq: "بالأشعة الحقيقية شوف شلون المسبار الشعاعي الأبيض يدخل تماماً بالمسار الداكن للجيب اللثوي ويه هامش العظم.",
        whyIq: "من يهاجر الارتباط الظهاري لجوّه مع ذوبان العظم يتحول الميزاب الصحي لـ True periodontal pocket.",
        tipIq: "قاع الجيب (Base of pocket) هو النهاية المشتركة لقياسي PPD و CAL.",
        tipEn: "Both PPD and CAL terminate at the Base of the sulcus/pocket."
      }
    ],
    drawOverlay(ctx, w, _h, _t, st, toPx, h2) {
      const u = clamp(st.paramVal / 100, 0, 1);
      const gmY = 0.36;
      const cejY = 0.44;
      const k = solveCoupledProbe(u, {
        endTargetX: 0.585,
        startY: 0.41,
        travelY: 0.21,
        baseRot: 0.132,
        tipH: 0.2,
        handleH: 0.17
      });
      const baseY = k.posY;

      h2.drawFixedGuide(ctx, toPx(0.37, gmY), toPx(0.68, gmY), "", "#38BDF8", false);
      h2.drawFixedGuide(ctx, toPx(0.37, cejY), toPx(0.68, cejY), "", "#FBBF24", true);
      h2.drawFixedGuide(ctx, toPx(0.4, baseY), toPx(0.67, baseY), "", "#FB7185", false);
      h2.drawFlowTrack(ctx, [toPx(0.64, gmY), toPx(0.64, baseY)], st.elapsed, "#38BDF8", { width: 2.4, speed: 0.55, reciprocate: true, showTip: true });
      h2.drawFlowTrack(ctx, [toPx(0.55, cejY), toPx(0.55, baseY)], st.elapsed, "#FBBF24", { width: 2.4, speed: 0.55, reciprocate: true, showTip: true });

      const renderLayer = (isXray, clipMinX, clipMaxX) => {
        drawCoupledProbeLayer(ctx, h2, k, isXray, clipMinX, clipMaxX, {
          pocketTopY: 0.42,
          pocketHalfW: 0.014
        });
      };

      if (st.splitActive) {
        renderLayer(false, 0, st.splitScreenX);
        renderLayer(true, st.splitScreenX, w);
      } else {
        renderLayer(st.xrayMode, 0, w);
      }

      if (u >= 0.78) {
        h2.drawShockRings(ctx, toPx(k.axisX, k.posY).x, toPx(k.axisX, k.posY).y, st.elapsed, 22, "#2DD4BF");
      }
    }
  },

  "p5-t2": {
    topicId: "p5-t2",
    simId: "p5-cal-scenarios",
    imageUrl: "./src/assets/images/perio_p5_t2_base_hollow_1795800690504.jpg",
    xrayImageUrl: "./src/assets/images/xray_p5_t2_base_hollow_1795800708849.jpg",
    xrayUrl: "./src/assets/images/xray_p5_t2_base_hollow_1795800708849.jpg",
    supportsXray: true,
    caliperScaleMm: 26,
    extraImages: SHARED_SPRITES,
    imageAlt: "Three parallel teeth showing gingival recession gingival overgrowth and gingival margin at CEJ with aligned bone radiograph",
    hudTitleAr: "الحالات الثلاث لحساب CAL: انحسار (+) · تضخم (-) · على الـ CEJ",
    interactiveParam: {
      labelAr: "مختبر موضع حافة اللثة (من الانحسار للتضخم مع PPD = 6mm):",
      minLabel: "انحسار +3mm",
      maxLabel: "على الـ CEJ (0mm)",
      defaultVal: 18,
      formatReadout: (v) => {
        if (v < 35) return { text: "Recession +3mm -> CAL = 6 + 3 = 9.0mm", tone: "warn" };
        if (v < 70) return { text: "Overgrowth -3mm -> CAL = 6 - 3 = 3.0mm", tone: "info" };
        return { text: "Gingiva at CEJ -> CAL = PPD = 6.0mm", tone: "ok" };
      }
    },
    getTelemetryTags: (st) => {
      const col = st.paramVal < 35 ? 0 : st.paramVal < 70 ? 1 : 2;
      const mode = col === 0 ? "Recession (+)" : col === 1 ? "Overgrowth (-)" : "At CEJ (=)";
      const cal = col === 0 ? "9.0" : col === 1 ? "3.0" : "6.0";
      return [
        { label: "الحالة التشريحية", value: mode, tone: col === 0 ? "warn" : col === 1 ? "info" : "ok" },
        { label: "PPD الثابت", value: "6.0 mm", tone: "info" },
        { label: "CAL المحسوب", value: `${cal} mm`, tone: col === 0 ? "warn" : "ok" },
        { label: "المعادلة", value: col === 0 ? "PPD + Rec" : col === 1 ? "PPD - Overgrowth" : "CAL = PPD", tone: "ok" }
      ];
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.28, y: 0.45 },
      p1: { x: 0.72, y: 0.45 }
    },
    targets: [
      {
        id: "t1",
        labelAr: "1. الانحسار (+): CAL = 9 mm",
        titleEn: "Recession (+): PPD 6mm + Rec 3mm = CAL 9mm",
        descIq: "اللثة نازلة تحت الـ CEJ بـ 3 ملم والجيب 6 ملم إذن نجمعهم (6 + 3 = 9 ملم) وهذا يعني فقدان أنسجة أكبر من الجيب.",
        syncKeywords: ["recession", "6 + 3"],
        posPct: { x: 32, y: 52 }
      },
      {
        id: "t2",
        labelAr: "2. التضخم (-): CAL = 3 mm",
        titleEn: "Gingival Overgrowth (-): PPD 6mm - 3mm = CAL 3mm",
        descIq: "اللثة متورمة فوق الـ CEJ بـ 3 ملم إذن جزء من الجيب جيب كاذب ونطرح (6 - 3 = 3 ملم).",
        syncKeywords: ["overgrowth", "6 - 3"],
        posPct: { x: 46, y: 42 }
      },
      {
        id: "t3",
        labelAr: "3. على الـ CEJ: CAL = 6 mm",
        titleEn: "Gingiva at CEJ: CAL = PPD = 6mm",
        descIq: "حافة اللثة قاعدة بالضبط على الـ CEJ فلا زيادة ولا نقصان فيتساوى الجيب ومستوى الارتباط.",
        syncKeywords: ["at CEJ", "CAL = PPD"],
        posPct: { x: 67, y: 48 }
      }
    ],
    scenarios: [
      {
        id: "sc-three-formulas",
        labelAr: "1. المعادلات الثلاث لـ CAL",
        badgeEn: "Recession (+) | Overgrowth (-) | At CEJ (=)",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1 },
        highlightTargetId: "t1",
        defaultParam: 15,
        xraySuggested: false,
        seeIq: "الخط الأصفر هو خط الـ CEJ الثابت بالأسنان الثلاثة والمسبار ينغرس بنفس القناة 6 ملم لكل حالة لكن مستوى العظم يختلف.",
        whyIq: "ثلاث حالات إلها نفس الجيب بالضبط (PPD = 6 mm) لكن وحدة خسارة عظمها 9 ملم والثانية 3 ملم والثالثة 6 ملم!",
        tipIq: "انحسار نجمع (+) | تضخم نطرح (-) | على الـ CEJ يبقون متساويين (=).",
        tipEn: "PPD=6mm in all 3 -> Rec 3mm gives CAL 9mm | Overgrowth 3mm gives CAL 3mm | At CEJ gives CAL 6mm."
      },
      {
        id: "sc-xray-cal",
        labelAr: "2. مقارنة العظم بالأشعة الحقيقية",
        badgeEn: "Radiographic Bone Follows True CAL",
        duration: 8,
        focus: { cx: 0.5, cy: 0.54, scale: 1.06 },
        highlightTargetId: "t2",
        defaultParam: 52,
        xraySuggested: true,
        seeIq: "بالأشعة الحقيقية لاحظ العظم بالسن الأيسر (CAL 9mm) نازل جداً مقارنة بالسن الوسطي (CAL 3mm) رغم إنو المسبار سجل 6mm بالاثنين!",
        whyIq: "هذا يفسرلك ليش تشخيص الـ Periodontitis يعتمد على CAL والأشعة وليس على PPD لوحده.",
        tipIq: "تضخم اللثة يصنع Pseudopocket (جيب كاذب) يرفع الـ PPD بدون ذوبان عظم حقيقي.",
        tipEn: "Radiographic bone crest matches true CAL (highest bone loss in Recession, least in Overgrowth)."
      }
    ],
    drawOverlay(ctx, w, _h, _t, st, toPx, h2) {
      const col = st.paramVal < 35 ? 0 : st.paramVal < 70 ? 1 : 2;
      const configs = [
        { endTargetX: 0.324, startY: 0.44, travelY: 0.16, baseRot: 0.085, gmY: 0.43, baseY: 0.6, pocketTopY: 0.45, color: "#FB7185" },
        { endTargetX: 0.454, startY: 0.36, travelY: 0.14, baseRot: -0.05, gmY: 0.34, baseY: 0.5, pocketTopY: 0.38, color: "#38BDF8" },
        { endTargetX: 0.665, startY: 0.4, travelY: 0.16, baseRot: 0.04, gmY: 0.39, baseY: 0.56, pocketTopY: 0.41, color: "#2DD4BF" }
      ];
      const cfg = configs[col];
      const phase = 0.5 - 0.5 * Math.cos(st.tNorm * Math.PI * 2);
      const localU = clamp(0.45 + phase * 0.55, 0, 1);

      h2.drawFixedGuide(ctx, toPx(0.14, 0.39), toPx(0.86, 0.39), "", "#FBBF24", true);
      h2.drawFixedGuide(ctx, toPx(cfg.endTargetX - 0.08, cfg.gmY), toPx(cfg.endTargetX + 0.08, cfg.gmY), "", "#38BDF8", false);
      h2.drawFixedGuide(ctx, toPx(cfg.endTargetX - 0.08, cfg.baseY), toPx(cfg.endTargetX + 0.08, cfg.baseY), "", cfg.color, false);

      const k = solveCoupledProbe(localU, {
        endTargetX: cfg.endTargetX,
        startY: cfg.startY,
        travelY: cfg.travelY,
        baseRot: cfg.baseRot,
        tipH: 0.18,
        handleH: 0.15
      });

      const renderLayer = (isXray, clipMinX, clipMaxX) => {
        if (col === 1) {
          h2.drawPngSprite(ctx, isXray ? "cuffXray" : "cuff", 0.5, 0.36, 0.095, {
            anchorX: 0.5,
            anchorY: 0.5,
            alpha: isXray ? 0.55 : 0.72,
            minScreenX: clipMinX,
            maxScreenX: clipMaxX
          });
        }
        drawCoupledProbeLayer(ctx, h2, k, isXray, clipMinX, clipMaxX, {
          pocketTopY: cfg.pocketTopY,
          pocketHalfW: 0.015
        });
      };

      if (st.splitActive) {
        renderLayer(false, 0, st.splitScreenX);
        renderLayer(true, st.splitScreenX, w);
      } else {
        renderLayer(st.xrayMode, 0, w);
      }

      h2.drawFlowTrack(ctx, [toPx(cfg.endTargetX - 0.04, 0.39), toPx(cfg.endTargetX - 0.04, cfg.baseY)], st.elapsed, cfg.color, { width: 2.3, speed: 0.5, reciprocate: true, showTip: true });
      if (localU >= 0.78) {
        h2.drawShockRings(ctx, toPx(k.axisX, k.posY).x, toPx(k.axisX, k.posY).y, st.elapsed, 22, cfg.color);
      }
    }
  },

  "p6-t1": {
    topicId: "p6-t1",
    simId: "p6-baseline-charting",
    imageUrl: "./src/assets/images/p6_t1_charting_clean_1795803566723.jpg",
    supportsXray: false,
    caliperScaleMm: 90,
    extraImages: SHARED_SPRITES,
    imageAlt: "Clean studio photograph of dental typodont model beside stainless steel tray and intraoral mirror for baseline PPD and CAL comparison",
    hudTitleAr: "مخطط الأساس (Baseline Charting): PPD vs CAL",
    interactiveParam: {
      labelAr: "مختبر استعراض الأسنان المسجلة بالمخطط (Upper & Lower):",
      minLabel: "PPD الأعلى (#36)",
      maxLabel: "CAL الأسوأ (#12)",
      defaultVal: 80,
      formatReadout: (v) => {
        if (v < 45) return { text: "أعلى PPD بالمخطط: سن #36 = 6 mm (CAL = 4 mm)", tone: "info" };
        return { text: "أسوأ CAL بالمخطط: سن #12 = 7 mm (PPD = 5 mm) ★", tone: "warn" };
      }
    },
    getTelemetryTags: (st) => {
      const focusWorst = st.paramVal >= 45;
      return [
        { label: "السن المختار", value: focusWorst ? "Tooth #12 (Worst CAL)" : "Tooth #36 (Deepest PPD)", tone: focusWorst ? "warn" : "info" },
        { label: "PPD | CAL", value: focusWorst ? "5 mm | 7 mm" : "6 mm | 4 mm", tone: focusWorst ? "warn" : "info" },
        { label: "موقع التقييم", value: "Baseline (Pre-treatment)", tone: "ok" }
      ];
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.35, y: 0.51 },
      p1: { x: 0.41, y: 0.37 }
    },
    targets: [
      {
        id: "t1",
        labelAr: "السن #12 (أسوأ CAL = 7 ملم)",
        titleEn: "Tooth #12: Worst CAL = 7 mm (PPD = 5 mm)",
        descIq: "المظلل بالوردي بالسلايد 15 لأنه يمتلك أسوأ فقدان ارتباط سريري (7 ملم) رغم أن جيبه 5 ملم.",
        syncKeywords: ["12", "7 (worst)", "أسوأ موقع"],
        posPct: { x: 41, y: 37 }
      },
      {
        id: "t2",
        labelAr: "السن #36 (أعمق PPD = 6 ملم)",
        titleEn: "Tooth #36: Deepest PPD = 6 mm (CAL = 4 mm)",
        descIq: "أعلى عمق جيب بالسفلي (6 ملم) لكن الـ CAL مالته 4 ملم فقط بسبب تضخم لثوي بسيط.",
        syncKeywords: ["36", "6 mm"],
        posPct: { x: 35, y: 51 }
      },
      {
        id: "t3",
        labelAr: "السن #41 (CAL = 5 ملم)",
        titleEn: "Tooth #41: PPD 4 mm & CAL 5 mm",
        descIq: "الفرق 1 ملم يشير لوجود انحسار لثوي بسيط 1 ملم على القاطع السفلي الأيمن.",
        syncKeywords: ["41", "5"],
        posPct: { x: 58, y: 45 }
      }
    ],
    scenarios: [
      {
        id: "sc-worst-12",
        labelAr: "1. مصيدة السن #12 المظلل",
        badgeEn: "Worst CAL = Tooth #12 (7 mm) drives Staging",
        duration: 8,
        focus: { cx: 0.42, cy: 0.46, scale: 1.18 },
        highlightTargetId: "t1",
        defaultParam: 85,
        seeIq: "المسبار الدقيق يأشر على السن #12 بالقوس العلوي حيث تبلغ قراءة الـ CAL فيه 7 ملم وهي الأعلى بالمخطط كله.",
        whyIq: "بالامتحان يجيبولك جدول ويگولولك منو يحدد الـ Stage؟ دائماً تختار السن صاحب أعلى CAL أو فقدان عظم (الأسوأ).",
        tipIq: "أعلى PPD بالجدول جان #36 (6mm) لكن أسوأ CAL كان #12 (7mm) وهو المعتمد لتشخيص الشدة.",
        tipEn: "Tooth #12 has the worst CAL (7 mm) vs Tooth #36 with deepest PPD (6 mm)."
      },
      {
        id: "sc-chart-compare",
        labelAr: "2. مقارنة جدولي PPD و CAL",
        badgeEn: "Baseline PPD Chart vs Baseline CAL Chart",
        duration: 8,
        focus: { cx: 0.46, cy: 0.48, scale: 1 },
        highlightTargetId: "t2",
        defaultParam: 30,
        seeIq: "الحركة تربط فحص السن #36 السفلي (أعمق PPD) بفحص السن #12 العلوي (أسوأ CAL) حتى تشوف الفارق الحسابي لكل سن.",
        whyIq: "تسجيل الجدولين قبل العلاج (Baseline) ضروري لتقييم تحسن المريض بعد جلسات التنظيف والجراحة.",
        tipIq: "أهم خانة بالمخطط هي أسوأ قيمة CAL بين كل الأسنان وليست أعلى قيمة PPD.",
        tipEn: "Worst CAL across the dentition takes precedence over isolated PPD spikes."
      }
    ],
    drawOverlay(ctx, w, _h, _t, st, toPx, h2) {
      const u = clamp(st.paramVal / 100, 0, 1);
      const target = u >= 0.45 ? { x: 0.41, y: 0.37 } : { x: 0.35, y: 0.51 };
      const k = solveCoupledProbe(u, {
        endTargetX: target.x,
        startY: target.y - 0.08,
        travelY: 0.08,
        baseRot: 0.22,
        tipH: 0.19,
        handleH: 0.15
      });
      h2.drawFlowTrack(ctx, [toPx(0.35, 0.51), toPx(0.41, 0.37)], st.elapsed, "#FBBF24", { width: 2.2, speed: 0.45, reciprocate: true, showTip: true });
      drawCoupledProbeLayer(ctx, h2, k, false, 0, w, {});
      h2.drawShockRings(ctx, toPx(target.x, target.y).x, toPx(target.x, target.y).y, st.elapsed, 24, u >= 0.45 ? "#FB7185" : "#38BDF8");
    }
  },

  "p6-t2": {
    topicId: "p6-t2",
    simId: "p6-healthy-periodontium",
    imageUrl: "./src/assets/images/perio_p6_t2_healthy_gingiva_1795698906100.jpg",
    supportsXray: false,
    caliperScaleMm: 32,
    extraImages: SHARED_SPRITES,
    imageAlt: "Healthy pink stippled gingiva with scalloped margin and knife-edge papillae representing intact and reduced healthy periodontium",
    hudTitleAr: "تعريف صحة اللثة والأنسجة الداعمة (Intact vs Reduced)",
    interactiveParam: {
      labelAr: "مختبر مستوى العظم وفقدان الارتباط في اللثة الصحية:",
      minLabel: "سليم تماماً Intact",
      maxLabel: "منحسر مستقر Reduced",
      defaultVal: 20,
      formatReadout: (v) => {
        if (v < 45) return { text: "Intact Periodontium: No Bone/CAL Loss · BOP <10% · PPD <=3mm ✓", tone: "ok" };
        return { text: "Reduced Periodontium: Bone/CAL Loss Present · BOP <10% · PPD <=3mm (<=4mm if Stable Perio)", tone: "info" };
      }
    },
    getTelemetryTags: (st) => {
      const intact = st.paramVal < 45;
      return [
        { label: "النوع الصحي", value: intact ? "Intact Periodontium" : "Reduced Periodontium", tone: "ok" },
        { label: "BOP %", value: "< 10% of sites", tone: "ok" },
        { label: "PPD المسموح", value: intact ? "<= 3 mm" : "<= 3 mm (<= 4 mm treated)", tone: "info" },
        { label: "فقدان العظم", value: intact ? "No Loss" : "Present (Historic)", tone: intact ? "ok" : "warn" }
      ];
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.42, y: 0.37 },
      p1: { x: 0.42, y: 0.51 }
    },
    targets: [
      {
        id: "t1",
        labelAr: "شرط النزف < 10% والجيب <= 3 مم",
        titleEn: "BOP < 10% & PPD <= 3 mm (All Healthy Cases)",
        descIq: "حتى نسمي أي مريض سليم لثوياً لازم يكون BOP أقل من 10% والـ PPD أقل أو يساوي 3 ملم.",
        syncKeywords: ["< 10%", "≤ 3 mm"],
        posPct: { x: 42, y: 42 }
      },
      {
        id: "t2",
        labelAr: "Intact vs Non-Periodontitis Reduced",
        titleEn: "Intact (No Loss) vs Non-Periodontitis Reduced",
        descIq: "الـ Intact ما خاسر أي عظم بينما Non-periodontitis reduced عنده خسارة بسبب تقويم أو تطويل تاج وليس مرض لثة.",
        syncKeywords: ["Intact", "Non-periodontitis"],
        posPct: { x: 24, y: 38 }
      },
      {
        id: "t3",
        labelAr: "مريض Perio معالج ومستقر",
        titleEn: "Stable Periodontitis Patient (PPD <= 4 mm & No 4mm BOP)",
        descIq: "الاستثناء الذهبي للمريض المعالج بنجاح: يُسمح بجيب لحد 4 ملم بشرط عدم وجود نزيف عند عمق 4 ملم و BOP كلي أقل من 10%.",
        syncKeywords: ["≤ 4 mm", "no BOP at 4 mm"],
        posPct: { x: 58, y: 38 }
      }
    ],
    scenarios: [
      {
        id: "sc-intact-health",
        labelAr: "1. صحة كاملة على عظم Intact",
        badgeEn: "Intact Periodontium: No Loss · BOP <10% · PPD <=3mm",
        duration: 8,
        focus: { cx: 0.45, cy: 0.44, scale: 1.1 },
        highlightTargetId: "t1",
        defaultParam: 15,
        seeIq: "الحافة اللثوية الموردة تلتصق بنعومة على خط الـ CEJ والمسبار يتوقف عند <= 3 ملم بدون أي نزف.",
        whyIq: "اللثة السليمة مو لازم تكون خالية 100% من الدم يكفي تكون نسبة النزف الكلية أقل من 10%.",
        tipIq: "Intact health = No attachment/bone loss + BOP <10% + PPD <=3 mm.",
        tipEn: "Intact Healthy Periodontium: No CAL/bone loss, BOP < 10%, PPD <= 3 mm."
      },
      {
        id: "sc-reduced-health",
        labelAr: "2. فرق Reduced العادي vs مريض Perio",
        badgeEn: "Reduced Health: 3mm vs 4mm (No BOP at 4mm)",
        duration: 8,
        focus: { cx: 0.52, cy: 0.48, scale: 1.24 },
        highlightTargetId: "t3",
        defaultParam: 80,
        seeIq: "حافة اللثة الموردة نازلة على عنق السن لكنها نظيفة ووردية وجيوبها ثابتة <= 4 ملم بلا نزيف.",
        whyIq: "المصيدة هنا: إذا Reduced بدون مرض لثة (مثل تاج أو تقويم) شرطه <= 3 mm أما إذا مريض Perio معالج فيُسمح <= 4 mm بشرط No BOP at 4 mm.",
        tipIq: "ممنوع وجود نزف بأي جيب 4 ملم في مريض الـ Periodontitis المستقر!",
        tipEn: "Stable Periodontitis Patient: PPD <= 4 mm, BOP < 10%, AND NO BOP at 4 mm sites."
      }
    ],
    drawOverlay(ctx, w, _h, _t, st, toPx, h2) {
      const u = clamp(st.paramVal / 100, 0, 1);
      const boneY = 0.39 + u * 0.12;
      h2.drawFixedGuide(ctx, toPx(0.18, 0.37), toPx(0.75, 0.37), "", "#FBBF24", true);
      h2.drawFixedGuide(ctx, toPx(0.18, boneY), toPx(0.75, boneY), "", "#2DD4BF", false);

      // Gingival cuff sits smoothly around cervical margin
      h2.drawPngSprite(ctx, "cuff", 0.42, boneY, 0.085, { anchorX: 0.5, anchorY: 0.5, alpha: 0.6 });

      // Inverted upward-pointing probe entering maxillary buccal sulcus smoothly
      const px = 0.42;
      const tipY = boneY + 0.015;
      const rot = 3.04;
      const tipH = 0.2;
      const cosR = Math.cos(rot);
      const sinR = Math.sin(rot);
      const k = {
        axisX: px,
        posY: tipY,
        rot,
        tipH,
        pos2X: px + ((tipH - 0.004) * (9 / 16)) * sinR,
        pos2Y: tipY - (tipH - 0.004) * cosR,
        handleH: 0.16,
        sheen: u < 0.99 ? { progress: (st.elapsed * 0.5) % 1, intensity: 0.28 } : false
      };
      drawCoupledProbeLayer(ctx, h2, k, false, 0, w, { pocketTopY: 0.37, pocketHalfW: 0.012 });
      h2.drawShockRings(ctx, toPx(px, tipY).x, toPx(px, tipY).y, st.elapsed, 20, "#2DD4BF");
    }
  },

  "p7-t1": {
    topicId: "p7-t1",
    simId: "p7-gingivitis-clinical",
    imageUrl: "./src/assets/images/perio_p7_t1_gingivitis_biofilm_1795698907067.jpg",
    supportsXray: false,
    caliperScaleMm: 34,
    extraImages: SHARED_SPRITES,
    imageAlt: "Gingivitis clinical appearance showing erythematous rolled gingival margins plaque biofilm along cervical third and bleeding sites",
    hudTitleAr: "التهاب اللثة (Gingivitis): موضعي ومعمم وعلى عظم Intact/Reduced",
    interactiveParam: {
      labelAr: "مختبر نسبة الـ BOP% للتمييز بين الصحة والموضعي والمعمم:",
      minLabel: "5% سليم",
      maxLabel: "45% معمم",
      defaultVal: 45,
      formatReadout: (v) => {
        const bop = Math.round(5 + (v / 100) * 40);
        if (bop < 10) return { text: `BOP ${bop}% -> صحة لثوية (<10%) ✓`, tone: "ok" };
        if (bop <= 30) return { text: `BOP ${bop}% -> Localized Gingivitis (10% - 30%)`, tone: "info" };
        return { text: `BOP ${bop}% -> Generalized Gingivitis (> 30%) ⚠️`, tone: "warn" };
      }
    },
    getTelemetryTags: (st) => {
      const bop = Math.round(5 + (st.paramVal / 100) * 40);
      const cls = bop < 10 ? "Healthy (<10%)" : bop <= 30 ? "Localized Gingivitis (10-30%)" : "Generalized Gingivitis (>30%)";
      return [
        { label: "BOP %", value: `${bop}%`, tone: bop < 10 ? "ok" : bop <= 30 ? "info" : "warn" },
        { label: "التصنيف", value: cls, tone: bop < 10 ? "ok" : "warn" },
        { label: "فقدان العظم", value: "NO radiographic bone loss", tone: "ok" },
        { label: "قابلية الشفاء", value: "Reversible (100%)", tone: "ok" }
      ];
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.25, y: 0.34 },
      p1: { x: 0.75, y: 0.34 }
    },
    targets: [
      {
        id: "t1",
        labelAr: "Localized (10–30%) vs Generalized (>30%)",
        titleEn: "Localized Gingivitis (10-30%) vs Generalized (>30%)",
        descIq: "في التهاب اللثة المعيار هو نسبة المواقع النازفة BOP%: من 10 إلى 30% موضعي وأكثر من 30% معمم.",
        syncKeywords: ["10% and", "> 30%", "Localized"],
        posPct: { x: 35, y: 36 }
      },
      {
        id: "t2",
        labelAr: "Intact vs Reduced Gingivitis",
        titleEn: "Intact vs Reduced (No Bone Loss vs Historic Loss)",
        descIq: "الـ Gingivitis يصير إما على عظم سليم تماماً أو على عظم متراجع سابقاً (سواء لمريض غير Perio أو مريض Perio معالج عاد له التهاب سطحي).",
        syncKeywords: ["Intact", "Reduced", "treated periodontitis"],
        posPct: { x: 64, y: 36 }
      },
      {
        id: "t3",
        labelAr: "PPD <= 3 ملم بالتهاب اللثة",
        titleEn: "PPD <= 3 mm (or <= 4 mm in Treated Perio + BOP)",
        descIq: "لا توجد جيوب حقيقية >3 ملم بالـ Intact لكن إذا المريض عولج سابقاً من Perio وطلع عنده نزف مع PPD <=3mm يتشخص Gingival inflammation on reduced periodontium.",
        syncKeywords: ["≤ 3 mm", "No attachment loss"],
        posPct: { x: 50, y: 64 }
      }
    ],
    scenarios: [
      {
        id: "sc-ging-loc-gen",
        labelAr: "1. فرق Localized و Generalized",
        badgeEn: "10–30% Localized vs >30% Generalized",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1.05 },
        highlightTargetId: "t1",
        defaultParam: 75,
        seeIq: "طبقات البلاك والحمار اللثوي وقطرات النزف الحقيقية تزداد عند عنق السن كل ما عبرت عتبة 30%.",
        whyIq: "انتبه للمصيدة: بالـ Gingivitis نعتمد نسبة BOP% (10-30% مقابل >30%) بينما بالـ Periodontitis نعتمد نسبة الأسنان المصابة (<30% مقابل >=30%).",
        tipIq: "الـ Gingivitis مرض رجعي (Reversible) يتحسن تماماً بإزالة البلاك والجير لأن العظم بعده سليم.",
        tipEn: "Gingivitis: Localized = BOP 10-30% | Generalized = BOP > 30% (NO progressive bone loss)."
      },
      {
        id: "sc-ging-reduced",
        labelAr: "2. التهاب اللثة على عظم Reduced",
        badgeEn: "Gingival Inflammation in Reduced Periodontium",
        duration: 8,
        focus: { cx: 0.56, cy: 0.5, scale: 1.24 },
        highlightTargetId: "t2",
        defaultParam: 45,
        seeIq: "اللثة ملتهبة سطحياً فوق منطقة بها انحسار قديم لكن المسبار يتوقف بدون تعمق جديد بالجيوب (PPD <= 3 mm).",
        whyIq: "إذا مريض Perio معالج ورجع نزف >=10% لكن كل الجيوب ظلت ضحلة <= 3 mm يتسمى التهاب لثوي على عظم منخفض ومو انتكاس Perio!",
        tipIq: "شرط سلامة مريض الـ Perio من الانتكاس مع وجود نزف: ما عنده ولا موقع PPD >= 4 ملم.",
        tipEn: "Treated Perio patient with BOP >= 10% and NO PPD >= 4 mm = Gingival inflammation on reduced periodontium."
      }
    ],
    drawOverlay(ctx, w, _h, _t, st, toPx, h2) {
      const u = clamp(st.paramVal / 100, 0, 1);
      const bop = Math.round(5 + u * 40);
      const collarPts = [
        { x: 0.25, y: 0.36 },
        { x: 0.37, y: 0.33 },
        { x: 0.5, y: 0.35 },
        { x: 0.63, y: 0.33 },
        { x: 0.74, y: 0.36 }
      ];
      const count = bop < 10 ? 0 : bop > 30 ? 5 : 2;
      for (let i = 0; i < count; i++) {
        const pt = collarPts[i];
        h2.drawPngSprite(ctx, "plaque", pt.x, pt.y + 0.02, 0.06, { anchorX: 0.5, anchorY: 0.5, alpha: 0.45 + u * 0.35 });
        h2.drawPngSprite(ctx, "erythema", pt.x, pt.y, 0.11, { anchorX: 0.5, anchorY: 0.5, alpha: 0.42 + u * 0.3 });
        h2.drawPngSprite(ctx, "blood", pt.x, pt.y + 0.01, 0.052, { anchorX: 0.5, anchorY: 0, alpha: 0.88 });
        h2.drawShockRings(ctx, toPx(pt.x, pt.y).x, toPx(pt.x, pt.y).y, st.elapsed + i * 0.2, 16, "#FB7185");
      }

      const activeX = 0.25 + u * 0.49;
      const k = solveCoupledProbe(0.75, { endTargetX: activeX, startY: 0.25, travelY: 0.11, baseRot: -0.08, tipH: 0.19, handleH: 0.15 });
      drawCoupledProbeLayer(ctx, h2, k, false, 0, w, { who: true });
    }
  },

  "p7-t2": {
    topicId: "p7-t2",
    simId: "p7-periodontitis-probe",
    imageUrl: "./src/assets/images/perio_p7_t2_base_hollow_1795800692153.jpg",
    xrayImageUrl: "./src/assets/images/xray_p7_t2_base_hollow_1795800709967.jpg",
    xrayUrl: "./src/assets/images/xray_p7_t2_base_hollow_1795800709967.jpg",
    supportsXray: true,
    caliperScaleMm: 28,
    extraImages: SHARED_SPRITES,
    imageAlt: "Clean hollowed anatomical cross section of severe periodontitis infrabony pocket showing subgingival calculus and vertical bone loss",
    hudTitleAr: "شروط تشخيص الـ Periodontitis (Interdental vs Buccal) — تشريح ↔ أشعة",
    interactiveParam: {
      labelAr: "مختبر انغماس المسبار داخل الجيب العميق وتحقق شروط التشخيص:",
      minLabel: "على الـ CEJ (1mm)",
      maxLabel: "جيب عميق (7mm)",
      defaultVal: 70,
      formatReadout: (v) => {
        if (v < 50) return { text: "المعيار 1: Interdental CAL قابل للكشف في >= 2 أسنان غير متجاورة ✓", tone: "warn" };
        return { text: "المعيار 2: Buccal/Oral CAL >= 3 mm + PPD > 3 mm في >= 2 أسنان ✓", tone: "warn" };
      }
    },
    getTelemetryTags: (st) => {
      const buccalMode = st.paramVal >= 50;
      return [
        { label: "مسار التشخيص", value: buccalMode ? "Criterion 2: Buccal / Oral" : "Criterion 1: Interdental", tone: "warn" },
        { label: "العدد المطلوب", value: ">= 2 Non-adjacent teeth", tone: "info" },
        { label: "شرط العمق", value: buccalMode ? "CAL >= 3mm AND PPD > 3mm" : "Detectable Interdental CAL", tone: "warn" },
        { label: "استبعاد الأسباب", value: "Not Non-Perio (Endo/VRF/8th)", tone: "ok" }
      ];
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.515, y: 0.4 },
      p1: { x: 0.525, y: 0.73 }
    },
    targets: [
      {
        id: "t1",
        labelAr: "المعيار الأول: Interdental CAL >= 2 أسنان",
        titleEn: "Interdental CAL Detectable at >= 2 Non-Adjacent Teeth",
        descIq: "الطريقة الأولى والأكثر شيوعاً: وجود فقدان ارتباط بين الأسنان على سنين أو أكثر غير متجاورين.",
        syncKeywords: ["Interdental CAL", "non-adjacent"],
        posPct: { x: 51, y: 54 }
      },
      {
        id: "t2",
        labelAr: "المعيار الثاني: Buccal >= 3mm مع PPD > 3mm",
        titleEn: "Buccal/Oral CAL >= 3 mm with Pocketing > 3 mm (>=2 Teeth)",
        descIq: "إذا ماكو بين الأسنان لازم شرطين سوية على السطح الدهليزي أو اللساني: CAL >= 3 مم وجيب > 3 مم في سنين فأكثر.",
        syncKeywords: ["Buccal or oral CAL", "pocketing > 3 mm"],
        posPct: { x: 64, y: 56 }
      },
      {
        id: "t3",
        labelAr: "الاستثناءات الخمسة غير المرضية",
        titleEn: "5 Non-Periodontitis Exclusions",
        descIq: "انتبه! استبعد قبل التشخيص: الانحسار الرضي وتسوس العنق وضرس العقل المطمور وخرق الجذر والـ Endo lesion.",
        syncKeywords: ["Traumatic", "Vertical root fracture", "Endodontic"],
        posPct: { x: 28, y: 60 }
      }
    ],
    scenarios: [
      {
        id: "sc-perio-crit1",
        labelAr: "1. المعيار البيني (>= 2 أسنان غير متجاورة)",
        badgeEn: "Interdental CAL in >= 2 Non-Adjacent Teeth",
        duration: 8,
        focus: { cx: 0.5, cy: 0.55, scale: 1.1 },
        highlightTargetId: "t1",
        defaultParam: 80,
        xraySuggested: false,
        seeIq: "مسبار الـ UNC-15 ينغمس داخل الجيب العظمي العميق بجانب الترسبات الجيرية على الجذر مع ظل العمق الحقيقي.",
        whyIq: "ليش اشترطنا غير متجاورين (Non-adjacent)؟ حتى نتأكد إنو الحالة مو بسبب حشوة مكسورة أو أكل محشور بمكان واحد!",
        tipIq: "أهم جملة بتعريف الـ Periodontitis: Interdental CAL detectable at >= 2 non-adjacent teeth.",
        tipEn: "Rule 1: Interdental CAL at >=2 non-adjacent teeth | Rule 2: Buccal/oral CAL >=3mm + PPD >3mm at >=2 teeth."
      },
      {
        id: "sc-perio-excl",
        labelAr: "2. الجيب العظمي بالأشعة الحقيقية",
        badgeEn: "Infrabony Defect & Radiopaque Probe",
        duration: 8,
        focus: { cx: 0.52, cy: 0.56, scale: 1.18 },
        highlightTargetId: "t3",
        defaultParam: 92,
        xraySuggested: true,
        seeIq: "بالوضع الشعاعي الحقيقي شوف الجير المتكلس والفراغ العظمي الأسود وبداخلهم المسبار الشعاعي الأبيض واصل لقاع الجيب.",
        whyIq: "انحسار التفريج القوي يعطيك CAL دهليزي >= 3 مم لكن بدون جيب (>3mm) وبدون ذوبان عظم بالأشعة فما نسميه Periodontitis!",
        tipIq: "احفظ الـ 5 استثناءات: انحسار رضي / تسوس عنق / جيب خلف الرحى الثانية من العقل / Endo / كسر جذر عمودي.",
        tipEn: "Exclude: Traumatic recession, Cervical caries, Impacted 3rd molar distal to 2nd molar, Endo lesion, VRF."
      }
    ],
    drawOverlay(ctx, w, _h, _t, st, toPx, h2) {
      const u = clamp(st.paramVal / 100, 0, 1);
      const k = solveCoupledProbe(u, {
        endTargetX: 0.526,
        startY: 0.41,
        travelY: 0.31,
        baseRot: -0.025,
        tipH: 0.24,
        handleH: 0.19
      });

      h2.drawFixedGuide(ctx, toPx(0.32, 0.42), toPx(0.72, 0.42), "", "#FBBF24", true);
      h2.drawFixedGuide(ctx, toPx(0.35, k.posY), toPx(0.7, k.posY), "", "#FB7185", false);
      h2.drawFlowTrack(ctx, [toPx(0.45, 0.42), toPx(0.45, k.posY)], st.elapsed, "#FBBF24", { width: 2.4, speed: 0.5, reciprocate: true, showTip: true });

      const renderLayer = (isXray, clipMinX, clipMaxX) => {
        if (!isXray && u >= 0.6) {
          h2.drawPngSprite(ctx, "blood", 0.54, 0.65, 0.065, { anchorX: 0.5, anchorY: 0, alpha: 0.85, minScreenX: clipMinX, maxScreenX: clipMaxX });
        }
        drawCoupledProbeLayer(ctx, h2, k, isXray, clipMinX, clipMaxX, {
          pocketTopY: 0.42,
          pocketHalfW: 0.022
        });
      };

      if (st.splitActive) {
        renderLayer(false, 0, st.splitScreenX);
        renderLayer(true, st.splitScreenX, w);
      } else {
        renderLayer(st.xrayMode, 0, w);
      }
      if (u >= 0.78) {
        h2.drawShockRings(ctx, toPx(k.axisX, k.posY).x, toPx(k.axisX, k.posY).y, st.elapsed, 24, "#F43F5E");
      }
    }
  },

  "p8-t1": {
    topicId: "p8-t1",
    simId: "p8-extent-distribution",
    imageUrl: "./src/assets/images/p2_t2_pillars_clean_1795803566295.jpg",
    xrayImageUrl: "./src/assets/images/xray_p2_t2_pillars_aligned.jpg",
    xrayUrl: "./src/assets/images/xray_p2_t2_pillars_aligned.jpg",
    supportsXray: true,
    caliperScaleMm: 85,
    extraImages: SHARED_SPRITES,
    imageAlt: "Clean sagittal anatomical cross-section and pixel-aligned radiograph comparing localized vs generalized vs molar-incisor extent",
    hudTitleAr: "الامتداد (Extent) وقالب التشخيص الكامل — تشريح ↔ أشعة",
    interactiveParam: {
      labelAr: "مختبر نسبة الأسنان المصابة بالفم (% of Affected Teeth):",
      minLabel: "15% موضعي",
      maxLabel: "80% معمم",
      defaultVal: 45,
      formatReadout: (v) => {
        const pct = Math.round(10 + (v / 100) * 75);
        if (pct < 30) return { text: `${pct}% من الأسنان (< 30%) -> Localized Periodontitis`, tone: "info" };
        return { text: `${pct}% من الأسنان (>= 30%) -> Generalized Periodontitis ⚠️`, tone: "warn" };
      }
    },
    getTelemetryTags: (st) => {
      const pct = Math.round(10 + (st.paramVal / 100) * 75);
      const ext = pct < 30 ? "Localized (<30%)" : "Generalized (>=30%)";
      return [
        { label: "الأسنان المصابة", value: `${pct}%`, tone: pct < 30 ? "info" : "warn" },
        { label: "الامتداد (Extent)", value: ext, tone: pct < 30 ? "info" : "warn" },
        { label: "النمط الخاص", value: "Molar / Incisor Pattern", tone: "ok" },
        { label: "الترتيب الخماسي", value: "Extent · Diag · Stage · Grade · Status", tone: "ok" }
      ];
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.145, y: 0.5 },
      p1: { x: 0.855, y: 0.5 }
    },
    targets: [
      {
        id: "t1",
        labelAr: "موضعي < 30% vs معمم >= 30%",
        titleEn: "Localized (<30% Teeth) vs Generalized (>=30% Teeth)",
        descIq: "عتبة الامتداد بالـ Periodontitis هي 30% من الأسنان الموجودة (لاحظ يساوي >= 30% يدخل بالـ Generalized!).",
        syncKeywords: ["<30%", "≥30%"],
        posPct: { x: 15, y: 42 }
      },
      {
        id: "t2",
        labelAr: "نمط الأرحاء والقواطع",
        titleEn: "Molar / Incisor Pattern",
        descIq: "نمط مميز يصيب فقط الأرحاء الأولى والقواطع (مثل اللي جان يتسمى سابقاً Localized Aggressive).",
        syncKeywords: ["Molar", "incisor"],
        posPct: { x: 39, y: 42 }
      },
      {
        id: "t3",
        labelAr: "قالب التشخيص ذو الـ 6 أجزاء",
        titleEn: "Extent + Periodontitis + Stage + Grade + Status + Risk",
        descIq: "مثال القالب الكامل: Generalized Periodontitis Stage III Grade B Currently Unstable Risk Factor: Smoking.",
        syncKeywords: ["Extent", "Stage", "Grade", "Status"],
        posPct: { x: 63, y: 45 }
      }
    ],
    scenarios: [
      {
        id: "sc-ext-30",
        labelAr: "1. فرق عتبة 30% بين موضعي ومعمم",
        badgeEn: "< 30% Localized vs >= 30% Generalized Teeth",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1 },
        highlightTargetId: "t1",
        defaultParam: 60,
        xraySuggested: false,
        seeIq: "كل ما تسحب السلايدر لليمين يمسح المسبار عدداً أكبر من الأسنان من التهاب موضعي (<30%) إلى التهاب معمم (>=30%).",
        whyIq: "ركز على رمز >= 30% بالـ Periodontitis لأن حتى رقم 30% بالضبط يعتبر Generalized بينما بالـ Gingivitis كان >30%.",
        tipIq: "الامتداد بالـ Periodontitis: <30% Localized | >=30% Generalized | Molar/incisor pattern.",
        tipEn: "Periodontitis Extent: Localized <30% teeth | Generalized >=30% teeth | Molar/incisor pattern."
      },
      {
        id: "sc-ext-xray",
        labelAr: "2. قراءة الامتداد بالأشعة البانورامية",
        badgeEn: "Extent Mapping on Radiograph + 6-Part Statement",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1.05 },
        highlightTargetId: "t3",
        defaultParam: 80,
        xraySuggested: true,
        seeIq: "بالأشعة الحقيقية تحسب عدد الأسنان اللي بيها خسارة عظم وتقسمها على عدد الأسنان الموجودة وتكمل السطر التشخيصي الخماسي.",
        whyIq: "كل جملة تشخيصية كاملة لازم تذكر: الامتداد + Periodontitis + المرحلة + الدرجة + الحالة + عامل الخطورة.",
        tipIq: "اكتب القالب بهذا التسلسل دائماً: Extent -> Periodontitis -> Stage -> Grade -> Status -> Risk Factor.",
        tipEn: "Complete Statement: Extent + Periodontitis + Stage (1-4) + Grade (A-C) + Status + Risk Factor."
      }
    ],
    drawOverlay(ctx, w, _h, _t, st, toPx, h2) {
      const u = clamp(st.paramVal / 100, 0, 1);
      const pct = 10 + u * 75;
      const isGen = pct >= 30;
      const teethXs = [0.195, 0.435, 0.678, 0.895];
      const activeCount = Math.max(1, Math.round(u * 4));
      const activeX = 0.195 + u * 0.7;

      const renderLayer = (isXray, clipMinX, clipMaxX) => {
        for (let i = 0; i < activeCount; i++) {
          if (!isXray) {
            h2.drawPngSprite(ctx, "erythema", teethXs[i], 0.41, 0.12, {
              anchorX: 0.5,
              anchorY: 0.5,
              alpha: 0.42,
              minScreenX: clipMinX,
              maxScreenX: clipMaxX
            });
          }
          h2.drawPngSprite(ctx, isXray ? "bloodXray" : "blood", teethXs[i], 0.42, 0.052, {
            anchorX: 0.5,
            anchorY: 0,
            alpha: isXray ? 0.35 : 0.85,
            minScreenX: clipMinX,
            maxScreenX: clipMaxX
          });
        }
        const k = solveCoupledProbe(0.85, {
          endTargetX: activeX,
          startY: 0.35,
          travelY: 0.14,
          baseRot: 0.04,
          tipH: 0.21,
          handleH: 0.16
        });
        drawCoupledProbeLayer(ctx, h2, k, isXray, clipMinX, clipMaxX, {});
      };

      if (st.splitActive) {
        renderLayer(false, 0, st.splitScreenX);
        renderLayer(true, st.splitScreenX, w);
      } else {
        renderLayer(st.xrayMode, 0, w);
      }

      h2.drawFlowTrack(ctx, [toPx(0.145, 0.78), toPx(activeX, 0.78)], st.elapsed, isGen ? "#FB7185" : "#38BDF8", { width: 2.5, speed: 0.5, pulseCount: isGen ? 4 : 2, showTip: true });
      h2.drawShockRings(ctx, toPx(activeX, 0.49).x, toPx(activeX, 0.49).y, st.elapsed, 24, isGen ? "#FB7185" : "#38BDF8");
    }
  },

  "p8-t2": {
    topicId: "p8-t2",
    simId: "p8-staging-root-thirds",
    imageUrl: "./src/assets/images/perio_p8_t2_base_hollow_1795800692796.jpg",
    xrayImageUrl: "./src/assets/images/xray_p8_t2_base_hollow_1795800710393.jpg",
    xrayUrl: "./src/assets/images/xray_p8_t2_base_hollow_1795800710393.jpg",
    supportsXray: true,
    caliperScaleMm: 22,
    extraImages: SHARED_SPRITES,
    imageAlt: "Clean hollowed anatomical molar tooth and aligned radiograph divided into coronal middle and apical root thirds for Stages I to IV",
    hudTitleAr: "مراحل المرض (Staging I–IV) وأثلاث الجذر — تشريح ↔ أشعة حقيقية",
    interactiveParam: {
      labelAr: "مختبر مستوى ذوبان العظم عبر أثلاث الجذر (Coronal -> Apical 1/3):",
      minLabel: "تاجي 10% (Stage I)",
      maxLabel: "ذروي 85% (Stage IV)",
      defaultVal: 45,
      formatReadout: (v) => {
        const pct = Math.round(5 + (v / 100) * 85);
        if (pct < 15) return { text: `Bone Loss ${pct}% (<15%) · CAL 1-2mm -> Stage I`, tone: "ok" };
        if (pct <= 33) return { text: `Bone Loss ${pct}% (Coronal 1/3: 15-33%) · CAL 3-4mm -> Stage II`, tone: "info" };
        if (pct <= 66) return { text: `Bone Loss ${pct}% (Middle 1/3: 33-66%) · <=4 Teeth Lost -> Stage III`, tone: "warn" };
        return { text: `Bone Loss ${pct}% (Apical 1/3: >66%) · >=5 Teeth Lost -> Stage IV ⚠️`, tone: "warn" };
      }
    },
    getTelemetryTags: (st) => {
      const pct = Math.round(5 + (st.paramVal / 100) * 85);
      const stage = pct < 15 ? "Stage I (Initial)" : pct <= 33 ? "Stage II (Moderate)" : pct <= 66 ? "Stage III (Severe)" : "Stage IV (Advanced)";
      const third = pct < 15 ? "<15% Coronal" : pct <= 33 ? "15-33% Coronal 1/3" : pct <= 66 ? "Middle 1/3" : "Apical 1/3";
      const toothLoss = pct < 34 ? "0 teeth" : pct <= 66 ? "<= 4 teeth" : ">= 5 teeth";
      return [
        { label: "المرحلة (Stage)", value: stage, tone: pct <= 33 ? "info" : "warn" },
        { label: "فقدان العظم", value: `${pct}% (${third})`, tone: "warn" },
        { label: "خسارة الأسنان", value: toothLoss, tone: pct > 33 ? "warn" : "ok" },
        { label: "Biologic Width", value: "~ 2 mm", tone: "ok" }
      ];
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.61, y: 0.43 },
      p1: { x: 0.56, y: 0.85 }
    },
    targets: [
      {
        id: "t1",
        labelAr: "Stage I & II (الثلث التاجي)",
        titleEn: "Stage I (<15% / CAL 1-2mm) & Stage II (15-33% / CAL 3-4mm)",
        descIq: "المرحلة الأولى والثانية محصورات بالثلث التاجي للجذر (Coronal 1/3) مع 0 أسنان مفقودة بسبب أمراض اللثة.",
        syncKeywords: ["< 15%", "15%–33%", "Coronal 1/3"],
        posPct: { x: 59, y: 52 }
      },
      {
        id: "t2",
        labelAr: "Stage III & IV (الثلث الوسطي والذروي)",
        titleEn: "Stage III (Middle 1/3, <=4 Lost) vs Stage IV (Apical 1/3, >=5 Lost)",
        descIq: "من تعبر الـ 33% تدخل بالثلث الوسطي (Stage III) وفقدان <= 4 أسنان ومن توصل الذروي أو >= 5 أسنان تصير Stage IV.",
        syncKeywords: ["Middle", "Apical", "≥5 teeth"],
        posPct: { x: 57, y: 76 }
      },
      {
        id: "t3",
        labelAr: "معادلة العرض البايولوجي (2 ملم)",
        titleEn: "Clinical Bone Loss = Recession + PPD + 2 mm Biologic Width",
        descIq: "بدون أشعة نجمع الانحسار + الجيب + 2 ملم ثابتة للمسافة البايولوجية فوق العظم حتى نعرف مقدار الفقدان.",
        syncKeywords: ["2 mm", "Biologic width"],
        posPct: { x: 38, y: 56 }
      }
    ],
    scenarios: [
      {
        id: "sc-thirds",
        labelAr: "1. خطوط أثلاث الجذر الأربعة",
        badgeEn: "Coronal (<15% | 15-33%) -> Middle -> Apical",
        duration: 8,
        focus: { cx: 0.5, cy: 0.58, scale: 1.05 },
        highlightTargetId: "t1",
        defaultParam: 55,
        xraySuggested: false,
        seeIq: "الخطوط الأربعة تقسم الجذر بوضوح إلى CEJ ثم الثلث التاجي ثم الثلث الوسطي ثم الذروي والمسبار ينزلق داخل القناة العظمية المفتوحة.",
        whyIq: "كل مرحلة تعكس شدة الفقدان وتعقيد العلاج: المرحلة 1 و 2 صفر خسارة أسنان بينما 3 و 4 بيها فقدان أسنان وتعقيدات.",
        tipIq: "احفظ جدول الأثلاث: I (<15%) | II (15-33%) | III (Middle 1/3 & <=4 teeth) | IV (Apical 1/3 & >=5 teeth).",
        tipEn: "Staging: I (<15%) | II (15-33%) | III (Middle 1/3, <=4 lost) | IV (Apical 1/3, >=5 lost)."
      },
      {
        id: "sc-bw-calc",
        labelAr: "2. قياس أثلاث الجذر بالأشعة الحقيقية",
        badgeEn: "Radiographic Root Thirds · Stage I–IV",
        duration: 8,
        focus: { cx: 0.52, cy: 0.6, scale: 1.14 },
        highlightTargetId: "t2",
        defaultParam: 85,
        xraySuggested: true,
        seeIq: "بالوضع الشعاعي الحقيقي شوف المسبار الشعاعي الأبيض يمشي بمحاذاة الجذر من التاجي إلى الوسطي والذروي لقياس نسبة الذوبان.",
        whyIq: "هذا هو سر حل مسائل الـ Staging بالامتحان سواء انطاك أشعة أو قياسات سريرية (Rec + PPD + 2mm BW).",
        tipIq: "المسألة المذكورة بالسلايد 25: 5mm recession + 4mm PPD + 2mm biologic width = 11mm bone loss -> Stage III/IV.",
        tipEn: "Slide 25 Example: 5 mm recession + 4 mm PPD + 2 mm biologic width = 11 mm bone loss."
      }
    ],
    drawOverlay(ctx, w, _h, _t, st, toPx, h2) {
      const u = clamp(st.paramVal / 100, 0, 1);
      h2.drawFixedGuide(ctx, toPx(0.32, 0.43), toPx(0.68, 0.43), "", "#FBBF24", true);
      h2.drawFixedGuide(ctx, toPx(0.32, 0.52), toPx(0.68, 0.52), "", "#38BDF8", true);
      h2.drawFixedGuide(ctx, toPx(0.32, 0.62), toPx(0.68, 0.62), "", "#F59E0B", true);
      h2.drawFixedGuide(ctx, toPx(0.32, 0.8), toPx(0.68, 0.8), "", "#FB7185", true);

      const k = solveCoupledProbe(u, {
        endTargetX: 0.576,
        startY: 0.42,
        travelY: 0.22,
        baseRot: 0.11,
        tipH: 0.21,
        handleH: 0.17
      });
      const rootDepthY = 0.43 + u * 0.42;
      h2.drawFixedGuide(ctx, toPx(0.3, rootDepthY), toPx(0.7, rootDepthY), "", "#2DD4BF", false);
      h2.drawFlowTrack(ctx, [toPx(0.66, 0.43), toPx(0.66, rootDepthY)], st.elapsed, "#2DD4BF", { width: 2.5, speed: 0.5, reciprocate: true, showTip: true });

      const renderLayer = (isXray, clipMinX, clipMaxX) => {
        drawCoupledProbeLayer(ctx, h2, k, isXray, clipMinX, clipMaxX, {
          pocketTopY: 0.42,
          pocketHalfW: 0.018
        });
      };

      if (st.splitActive) {
        renderLayer(false, 0, st.splitScreenX);
        renderLayer(true, st.splitScreenX, w);
      } else {
        renderLayer(st.xrayMode, 0, w);
      }
      if (u >= 0.78) {
        h2.drawShockRings(ctx, toPx(k.axisX, k.posY).x, toPx(k.axisX, k.posY).y, st.elapsed, 24, "#2DD4BF");
      }
    }
  },

  "p9-t1": {
    topicId: "p9-t1",
    simId: "p9-grading-bone-age",
    imageUrl: "./src/assets/images/p9_t1_grading_clean_1795803566714.jpg",
    xrayImageUrl: "./src/assets/images/xray_p9_t1_grading_aligned.jpg",
    xrayUrl: "./src/assets/images/xray_p9_t1_grading_aligned.jpg",
    supportsXray: true,
    caliperScaleMm: 50,
    extraImages: SHARED_SPRITES,
    imageAlt: "Clean sagittal anatomical comparison of three mandibular molars showing Grade A mild Grade B moderate and Grade C rapid bone loss with aligned radiograph",
    hudTitleAr: "درجة سرعة المرض (Grading A / B / C): % فقدان العظم ÷ العمر",
    interactiveParam: {
      labelAr: "مختبر معادلة السرعة (% Bone Loss ÷ Patient Age):",
      minLabel: "بطيء 0.2 (Grade A)",
      maxLabel: "سريع 1.6 (Grade C)",
      defaultVal: 45,
      formatReadout: (v) => {
        const ratio = +(0.2 + (v / 100) * 1.4).toFixed(2);
        if (ratio < 0.25) return { text: `Ratio ${ratio} (< 0.25) -> Grade A (بطيء التقدم) ✓`, tone: "ok" };
        if (ratio <= 1.0) return { text: `Ratio ${ratio} (0.25 - 1.0) -> Grade B (متوسط التقدم)`, tone: "info" };
        return { text: `Ratio ${ratio} (> 1.0) -> Grade C (سريع التقدم جداً) ⚠️`, tone: "warn" };
      }
    },
    getTelemetryTags: (st) => {
      const ratio = +(0.2 + (st.paramVal / 100) * 1.4).toFixed(2);
      const grade = ratio < 0.25 ? "Grade A (Slow)" : ratio <= 1.0 ? "Grade B (Moderate)" : "Grade C (Rapid)";
      return [
        { label: "%BL / Age Ratio", value: String(ratio), tone: ratio < 0.25 ? "ok" : ratio <= 1.0 ? "info" : "warn" },
        { label: "الدرجة (Grade)", value: grade, tone: ratio < 0.25 ? "ok" : ratio <= 1.0 ? "info" : "warn" },
        { label: "الحدود الفاصلة", value: "<0.25 | 0.25-1.0 | >1.0", tone: "info" },
        { label: "معدل الفقدان", value: ratio < 0.25 ? "Slow progression" : ratio <= 1.0 ? "Moderate" : "Rapid", tone: "ok" }
      ];
    },
    dragGizmo: {
      kind: "arc",
      center: { x: 0.355, y: 0.21 },
      rx: 0.14,
      ry: 0.18,
      startAngle: Math.PI * 1.15,
      spanAngle: Math.PI * 0.7
    },
    targets: [
      {
        id: "t1",
        labelAr: "Grade A (< 0.25 بطيء)",
        titleEn: "Grade A: Slow Progression (%BL/Age < 0.25)",
        descIq: "السن الأيسر: إذا قسمة نسبة فقدان العظم بأسوأ سن على عمر المريض طلعت أقل من 0.25 فالتدمير بطيء.",
        syncKeywords: ["<0.25", "Grade A"],
        posPct: { x: 22, y: 48 }
      },
      {
        id: "t2",
        labelAr: "Grade B (0.25 – 1.0 متوسط)",
        titleEn: "Grade B: Moderate Progression (0.25 to 1.0)",
        descIq: "السن الوسطي: النطاق الوسطي الأكثر شيوعاً (شامل الرقمين 0.25 و 1.0) ويشير لتقدم معتدل.",
        syncKeywords: ["0.25 to 1.0", "Grade B"],
        posPct: { x: 50, y: 50 }
      },
      {
        id: "t3",
        labelAr: "Grade C (> 1.0 سريع)",
        titleEn: "Grade C: Rapid Progression (%BL/Age > 1.0)",
        descIq: "السن الأيمن: من تتجاوز النسبة 1.0 (أو تدخين >=10 سكائر أو سكري HbA1c >=7%) تقفز الدرجة إلى Grade C.",
        syncKeywords: ["> 1.0", "Grade C"],
        posPct: { x: 79, y: 52 }
      }
    ],
    scenarios: [
      {
        id: "sc-grade-calc",
        labelAr: "1. مقارنة الأضراس الثلاثة A / B / C",
        badgeEn: "% Bone Loss at Worst Tooth / Patient Age",
        duration: 8,
        focus: { cx: 0.5, cy: 0.52, scale: 1.04 },
        highlightTargetId: "t2",
        defaultParam: 45,
        xraySuggested: false,
        seeIq: "المؤشر الدوراني والمسبار ينتقلان من الضرس الأول السليم نسبياً (Grade A) إلى الوسطي (Grade B) إلى الذوبان الشديد باليمين (Grade C).",
        whyIq: "شوف ليش العمر مهم: 40% فقدان عظم بعمر 80 سنة (0.5 = Grade B) أرحم هواي من 40% بعمر 25 سنة (1.6 = Grade C)!",
        tipIq: "معادلة الجيب للـ Grade: نأخذ % فقدان العظم في أسوأ موقع ÷ عمر المريض بالسنوات.",
        tipEn: "Grading Formula: (% bone loss at worst affected tooth) / (patient's age)."
      },
      {
        id: "sc-grade-shift",
        labelAr: "2. قفز الدرجة للـ Grade C بالأشعة",
        badgeEn: "Rapid Rate > 1.0 on Radiograph",
        duration: 8,
        focus: { cx: 0.72, cy: 0.52, scale: 1.18 },
        highlightTargetId: "t3",
        defaultParam: 88,
        xraySuggested: true,
        seeIq: "بالأشعة الحقيقية شوف الخسارة العظمية السريعة بالضرس الأيمن ومؤشر الـ Grade C يشتغل بوضوح.",
        whyIq: "الدرجة ما توقف عند الأرقام فقط! التدخين الشديد أو السكري غير المنضبط يرفعها حتى لو النسبة قليلة.",
        tipIq: "قواعد الأرقام: A (< 0.25) | B (0.25–1.0) | C (> 1.0).",
        tipEn: "Thresholds: Grade A <0.25 | Grade B 0.25-1.0 | Grade C >1.0."
      }
    ],
    drawOverlay(ctx, w, _h, _t, st, toPx, h2) {
      const u = clamp(st.paramVal / 100, 0, 1);
      const ratio = 0.2 + u * 1.4;
      const gradeIdx = ratio < 0.25 ? 0 : ratio <= 1.0 ? 1 : 2;
      const color = gradeIdx === 0 ? "#2DD4BF" : gradeIdx === 1 ? "#38BDF8" : "#FB7185";
      const molarTargets = [
        { x: 0.285, topY: 0.36, botY: 0.44, rot: 0.04 },
        { x: 0.57, topY: 0.36, botY: 0.49, rot: 0.04 },
        { x: 0.855, topY: 0.39, botY: 0.58, rot: -0.04 }
      ];
      const mt = molarTargets[gradeIdx];
      const cp = toPx(0.355, 0.21);
      h2.drawOrbitPath(ctx, cp.x, cp.y, w * 0.095, w * 0.07, u, { startAngle: Math.PI * 1.15, spanAngle: Math.PI * 0.7, color });

      const rotNeedle = -0.75 + u * 1.5;
      const kProbe = solveCoupledProbe(0.75 + 0.25 * Math.sin(st.elapsed * 2), {
        endTargetX: mt.x,
        startY: mt.topY - 0.05,
        travelY: mt.botY - (mt.topY - 0.05),
        baseRot: mt.rot,
        tipH: 0.2,
        handleH: 0.15
      });

      const renderLayer = (isXray, clipMinX, clipMaxX) => {
        h2.drawPngSprite(ctx, isXray ? "needleXray" : "needle", 0.355, 0.21, 0.135, {
          anchorX: 0.5,
          anchorY: 1,
          rotationRad: rotNeedle,
          alpha: 0.94,
          minScreenX: clipMinX,
          maxScreenX: clipMaxX
        });
        drawCoupledProbeLayer(ctx, h2, kProbe, isXray, clipMinX, clipMaxX, {});
      };

      if (st.splitActive) {
        renderLayer(false, 0, st.splitScreenX);
        renderLayer(true, st.splitScreenX, w);
      } else {
        renderLayer(st.xrayMode, 0, w);
      }
      h2.drawShockRings(ctx, toPx(mt.x, mt.botY).x, toPx(mt.x, mt.botY).y, st.elapsed, 24, color);
    }
  },

  "p9-t2": {
    topicId: "p9-t2",
    simId: "p9-status-risk-clinic",
    imageUrl: "./src/assets/images/perio_p9_t2_status_risk_clinic_1795698906670.jpg",
    supportsXray: false,
    caliperScaleMm: 34,
    extraImages: SHARED_SPRITES,
    imageAlt: "Clinical periodontitis consultation with diabetic patient glucometer and periodontal chart monitor showing risk modifiers",
    hudTitleAr: "حالة المرض (Status: Stable / Remission / Unstable) وعوامل الخطورة",
    interactiveParam: {
      labelAr: "مختبر قياس الجيب والنزف لتحديد الحالة (PPD & BOP):",
      minLabel: "مستقر Stable",
      maxLabel: "غير مستقر Unstable",
      defaultVal: 50,
      formatReadout: (v) => {
        if (v < 34) return { text: "BOP <10% و PPD <=4mm (No BOP at 4mm) -> Currently Stable ✓", tone: "ok" };
        if (v < 68) return { text: "BOP >=10% و PPD <=4mm (No BOP at 4mm) -> Currently In Remission", tone: "info" };
        return { text: "PPD >=5mm أو PPD 4mm مع BOP -> Currently Unstable ⚠️", tone: "warn" };
      }
    },
    getTelemetryTags: (st) => {
      const v = st.paramVal;
      const status = v < 34 ? "Currently Stable" : v < 68 ? "Currently In Remission" : "Currently Unstable";
      const bop = v < 34 ? "< 10%" : ">= 10%";
      const ppd = v < 68 ? "<= 4 mm (No 4mm BOP)" : ">= 5 mm OR 4mm+BOP";
      return [
        { label: "الحالة (Status)", value: status, tone: v < 34 ? "ok" : v < 68 ? "info" : "warn" },
        { label: "BOP %", value: bop, tone: v < 34 ? "ok" : "warn" },
        { label: "PPD", value: ppd, tone: v < 68 ? "ok" : "warn" },
        { label: "Risk Factors", value: "Diabetes | Smoking (>=10/day)", tone: "info" }
      ];
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.45, y: 0.34 },
      p1: { x: 0.72, y: 0.8 }
    },
    targets: [
      {
        id: "t1",
        labelAr: "Currently Stable (مستقر)",
        titleEn: "Stable: BOP <10% & PPD <=4mm (No BOP at 4mm)",
        descIq: "أفضل نتيجة علاجية لمريض الـ Periodontitis: النزف أقل من 10% والجيوب لحد 4 ملم بدون نزف عند 4 ملم.",
        syncKeywords: ["Stable", "no BOP at 4 mm"],
        posPct: { x: 60, y: 33 }
      },
      {
        id: "t2",
        labelAr: "Currently In Remission (في هدأة)",
        titleEn: "In Remission: BOP >=10% & PPD <=4mm (No BOP at 4mm)",
        descIq: "الجيوب كلها مسيطر عليها (<= 4 ملم وما تنزف عند 4 ملم) بس اللثة السطحية بعد بيها نزف >= 10%.",
        syncKeywords: ["In Remission", "BOP ≥ 10%"],
        posPct: { x: 48, y: 78 }
      },
      {
        id: "t3",
        labelAr: "Currently Unstable & Risk Factors",
        titleEn: "Unstable (PPD >=5mm or 4mm+BOP) + Risk Factors",
        descIq: "أي جيب 5 ملم أو 4 ملم ينزف يرجع الحالة Unstable وأهم عوامل الخطورة: السكري غير المنضبط والتدخين (>=10 سيكارة).",
        syncKeywords: ["Unstable", "Smoking", "Diabetes"],
        posPct: { x: 56, y: 80 }
      }
    ],
    scenarios: [
      {
        id: "sc-three-status",
        labelAr: "1. الحالات الثلاث بالـ PPD و BOP",
        badgeEn: "Stable vs In Remission vs Unstable",
        duration: 8,
        focus: { cx: 0.54, cy: 0.54, scale: 1.06 },
        highlightTargetId: "t1",
        defaultParam: 50,
        seeIq: "شوف شاشة تخطيط اللثة بالخلفية وجهاز السكر على الملف الطبي والمسبار اللي يقارن الاستقرار بالهدأة وعدم الاستقرار.",
        whyIq: "فرق كلش مهم بين الـ In Remission والـ Unstable: جيب 4 ملم إذا ينزف صار Unstable بس إذا ما ينزف ونسبة الدم السطحي عالية صار In Remission!",
        tipIq: "الشرط المشترك للـ Stable و In Remission هو: PPD <= 4 mm و No BOP at 4 mm sites.",
        tipEn: "Key Threshold: Any BOP at 4 mm site or any PPD >= 5 mm = Currently Unstable."
      },
      {
        id: "sc-risk-mods",
        labelAr: "2. عوامل الخطورة (السكري والتدخين)",
        badgeEn: "Grade Modifiers: Diabetes & Smoking >= 10/day",
        duration: 8,
        focus: { cx: 0.56, cy: 0.66, scale: 1.24 },
        highlightTargetId: "t3",
        defaultParam: 88,
        seeIq: "الحلقة التحذيرية تتركز على جهاز فحص السكر بالدم والـ Chart لتقييم عوامل تعديل الدرجة.",
        whyIq: "السكري بـ HbA1c >= 7% أو التدخين >= 10 سكائر باليوم يرفعون درجة المريض مباشرة إلى Grade C.",
        tipIq: "إذا المريض غير مدخن وما عنده سكري نكتب Risk factors: None even if pregnant!",
        tipEn: "Risk Factors: Uncontrolled Diabetes & Smoking (Grade B if <10/day or HbA1c <7%; Grade C if >=10/day or >=7%)."
      }
    ],
    drawOverlay(ctx, w, _h, _t, st, toPx, h2) {
      const u = clamp(st.paramVal / 100, 0, 1);
      const col = u < 0.34 ? 0 : u < 0.68 ? 1 : 2;
      const pts = [
        { x: 0.6, y: 0.33 },
        { x: 0.48, y: 0.78 },
        { x: 0.56, y: 0.8 }
      ];
      const colors = ["#2DD4BF", "#FBBF24", "#FB7185"];
      const pt = pts[col];

      h2.drawFlowTrack(ctx, [toPx(0.6, 0.33), toPx(0.48, 0.78), toPx(0.56, 0.8)], st.elapsed, colors[col], { width: 2.3, speed: 0.45, pulseCount: 2, showTip: true });
      const k = solveCoupledProbe(0.75, { endTargetX: pt.x, startY: pt.y - 0.1, travelY: 0.1, baseRot: 0.18, tipH: 0.19, handleH: 0.15 });
      drawCoupledProbeLayer(ctx, h2, k, false, 0, w, {});
      if (col > 0) {
        h2.drawPngSprite(ctx, "blood", pt.x + 0.02, pt.y - 0.02, 0.06, { anchorX: 0.5, anchorY: 0, alpha: 0.88 });
      }
      h2.drawShockRings(ctx, toPx(pt.x, pt.y).x, toPx(pt.x, pt.y).y, st.elapsed, 26, colors[col]);
    }
  },

  "p10-t1": {
    topicId: "p10-t1",
    simId: "p10-diagnostic-pathway",
    imageUrl: "./src/assets/images/perio_p10_t1_diagnostic_triage_1795698868833.jpg",
    supportsXray: false,
    caliperScaleMm: 60,
    extraImages: SHARED_SPRITES,
    imageAlt: "Clinical decision pathway from periodontal charting and radiographs through BOP <10% Healthy vs Gingivitis vs Periodontitis Staging Grading",
    hudTitleAr: "المخطط الانسيابي السريري: من الفحص الأول للتشخيص النهائي",
    interactiveParam: {
      labelAr: "مختبر مسار اتخاذ القرار السريري بالعيادة (Step-by-Step):",
      minLabel: "1. التخطيط BOP/CAL",
      maxLabel: "4. Staging & Grading",
      defaultVal: 55,
      formatReadout: (v) => {
        if (v < 25) return { text: "الخطوة 1: سجل BOP% + PPD + CAL + الأشعة", tone: "info" };
        if (v < 50) return { text: "الخطوة 2: هل يوجد Interdental CAL؟ لا -> صحة أو Gingivitis", tone: "ok" };
        if (v < 75) return { text: "الخطوة 3: نعم يوجد CAL -> حدد Extent (<30% vs >=30%)", tone: "warn" };
        return { text: "الخطوة 4: احسب Stage (I-IV) + Grade (A-C) + Status + Risk", tone: "warn" };
      }
    },
    getTelemetryTags: (st) => {
      const v = st.paramVal;
      const step = v < 25 ? "Step 1: Charting & X-Ray" : v < 50 ? "Step 2: BOP% Triage" : v < 75 ? "Step 3: CAL & Extent" : "Step 4: Stage / Grade / Status";
      return [
        { label: "المرحلة الحالية", value: step, tone: v < 50 ? "info" : "warn" },
        { label: "بوابة القرار", value: v < 50 ? "No CAL Loss" : "CAL Loss Detected", tone: v < 50 ? "ok" : "warn" },
        { label: "النتيجة النهائية", value: v < 25 ? "Data Collection" : v < 50 ? "Health / Gingivitis" : "Complete Perio Diagnosis", tone: "ok" }
      ];
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.18, y: 0.5 },
      p1: { x: 0.82, y: 0.5 }
    },
    targets: [
      {
        id: "t1",
        labelAr: "نقطة البداية: الفحص والأشعة",
        titleEn: "Step 1: Full Mouth Charting (PPD, CAL, BOP) & Radiographs",
        descIq: "ما يصير تقرر بدون قراءات كاملة: تفحص 6 نقاط لكل سن مع الأشعة لتحديد مستوى العظم.",
        syncKeywords: ["Step 1", "charting"],
        posPct: { x: 20, y: 50 }
      },
      {
        id: "t2",
        labelAr: "مفترق الصحة والـ Gingivitis",
        titleEn: "No Perio Bone Loss -> Health (<10% BOP) vs Gingivitis (>=10%)",
        descIq: "إذا ماكو فقدان عظم أو CAL فالطريق الأيمن يقسم المرضى حسب الـ BOP%: أقل من 10 سليم وفوقها Gingivitis.",
        syncKeywords: ["BOP < 10%", "Gingivitis"],
        posPct: { x: 50, y: 36 }
      },
      {
        id: "t3",
        labelAr: "مسار الـ Periodontitis الكامل",
        titleEn: "Interdental CAL -> Extent -> Stage -> Grade -> Status -> Risk",
        descIq: "إذا ثبت وجود فقدان عظمي بالأسنان تدخل مسار الـ Periodontitis وتطبق الخطوات الست بالترتيب.",
        syncKeywords: ["Periodontitis", "Stage", "Grade"],
        posPct: { x: 78, y: 62 }
      }
    ],
    scenarios: [
      {
        id: "sc-flow-clean",
        labelAr: "1. تتبع الخوارزمية من اليسار لليمين",
        badgeEn: "Clinical Triage Flowchart (Slide 30)",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1 },
        highlightTargetId: "t1",
        defaultParam: 60,
        seeIq: "المسبار التشخيصي يتحرك عبر خطوات المخطط من الفحص والأشعة إلى مفترق الصحة أو المرض الداعم.",
        whyIq: "بالعيادة وجود خوارزمية ذهنية واضحة يمنعك تنسى أي جزء من أجزاء التشخيص بالامتحان العملي.",
        tipIq: "أول سؤال تسأله لنفسك: هل عند المريض Interdental CAL؟ إن كان لا افحص BOP% وإن كان نعم احسب Stage/Grade.",
        tipEn: "Flowchart Decision Node 1: Interdental CAL/Bone Loss present? No -> Health/Gingivitis | Yes -> Periodontitis."
      },
      {
        id: "sc-flow-perio",
        labelAr: "2. مسار المرحلة والدرجة والحالة",
        badgeEn: "Extent -> Stage -> Grade -> Status -> Risk",
        duration: 8,
        focus: { cx: 0.68, cy: 0.56, scale: 1.2 },
        highlightTargetId: "t3",
        defaultParam: 90,
        seeIq: "الحلقات تضيء المحطات الأخيرة للمسار حيث تتجمع أرقام الأسوأ موقع والـ %BL/Age والـ BOP معاً.",
        whyIq: "كل خطوة تعتمد على قياس مختلف: الامتداد (% أسنان) والمرحلة (% عظم) والدرجة (عظم/عمر) والحالة (PPD و BOP).",
        tipIq: "تذكر: لا تخلط بين نسبة الأسنان للـ Extent ونسبة المواقع للـ BOP%!",
        tipEn: "Do NOT confuse % Teeth (Extent) with % Sites (BOP) or % Bone Loss (Staging/Grading)."
      }
    ],
    drawOverlay(ctx, w, _h, _t, st, toPx, h2) {
      const u = clamp(st.paramVal / 100, 0, 1);
      const upperPath = u < 0.5;
      const pts = upperPath
        ? [{ x: 0.18, y: 0.5 }, { x: 0.38, y: 0.44 }, { x: 0.56, y: 0.35 }, { x: 0.8, y: 0.35 }]
        : [{ x: 0.18, y: 0.5 }, { x: 0.38, y: 0.56 }, { x: 0.56, y: 0.64 }, { x: 0.82, y: 0.64 }];
      h2.drawFlowTrack(ctx, pts.map((p) => toPx(p.x, p.y)), st.elapsed, upperPath ? "#2DD4BF" : "#FB7185", { width: 2.8, speed: 0.55, pulseCount: 3, showTip: true });
      const activeIdx = clamp(Math.floor(u * 3.99), 0, 3);
      const cur = pts[activeIdx];
      const k = solveCoupledProbe(0.75, { endTargetX: cur.x, startY: cur.y - 0.08, travelY: 0.08, baseRot: 0.2, tipH: 0.19, handleH: 0.15 });
      drawCoupledProbeLayer(ctx, h2, k, false, 0, w, { who: true });
      h2.drawShockRings(ctx, toPx(cur.x, cur.y).x, toPx(cur.x, cur.y).y, st.elapsed, 26, upperPath ? "#2DD4BF" : "#FBBF24");
    }
  },

  "p10-t2": {
    topicId: "p10-t2",
    simId: "p10-plaque-disclosing",
    imageUrl: "./src/assets/images/perio_p10_t2_plaque_disclosing_1795698905539.jpg",
    supportsXray: false,
    caliperScaleMm: 36,
    extraImages: SHARED_SPRITES,
    imageAlt: "Clinical teeth stained with pink plaque disclosing solution illustrating Plaque Index PI percentage calculation across 4 surfaces per tooth",
    hudTitleAr: "مؤشر البلاك (PI %) وهدف العلاج (Endpoint <= 15% PI) والمتابعة",
    interactiveParam: {
      labelAr: "مختبر نسبة البلاك الظاهرة بالصبغة (% PI = Surfaces with Plaque / Total Surfaces):",
      minLabel: "10% ممتاز (هدف)",
      maxLabel: "70% مهمل",
      defaultVal: 25,
      formatReadout: (v) => {
        const pi = Math.round(10 + (v / 100) * 60);
        if (pi <= 15) return { text: `PI ${pi}% (<= 15% & BOP <10% = Therapy Endpoint ✓)`, tone: "ok" };
        return { text: `PI ${pi}% (> 15% = يحتاج تعزيز Oral Hygiene)`, tone: "warn" };
      }
    },
    getTelemetryTags: (st) => {
      const pi = Math.round(10 + (st.paramVal / 100) * 60);
      const totalSurf = 112;
      const stained = Math.round((pi / 100) * totalSurf);
      return [
        { label: "Plaque Index %", value: `${pi}%`, tone: pi <= 15 ? "ok" : "warn" },
        { label: "الأسطح المصبوغة", value: `${stained} / ${totalSurf} (4/tooth)`, tone: "info" },
        { label: "Therapy Endpoint", value: pi <= 15 ? "Achieved (PI<=15%)" : "Not Met (Needs OHI)", tone: pi <= 15 ? "ok" : "warn" },
        { label: "فرق المؤشرات", value: "PI: 4 surf | BOP: 6 sites", tone: "ok" }
      ];
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.25, y: 0.48 },
      p1: { x: 0.75, y: 0.48 }
    },
    targets: [
      {
        id: "t1",
        labelAr: "4 أسطح لكل سن (PI%)",
        titleEn: "PI% Calculated Across 4 Surfaces per Tooth (28x4=112)",
        descIq: "انتبه للفرق! البلاك ينحسب على 4 أسطح لكل سن (Mesial و Distal و Buccal و Lingual) وليس 6 نقاط.",
        syncKeywords: ["4 surfaces", "Plaque Index"],
        posPct: { x: 35, y: 44 }
      },
      {
        id: "t2",
        labelAr: "هدف العلاج النهائي (Endpoint)",
        titleEn: "Therapy Endpoint: <= 15% Plaque & < 10% BOP & No PPD > 4mm",
        descIq: "نعتبر علاج اللثة ناجح ومنتهي عندما تصل نسبة البلاك <= 15% والـ BOP < 10% وماكو جيوب > 4 ملم.",
        syncKeywords: ["15%", "Endpoint", "No PPD > 4"],
        posPct: { x: 54, y: 50 }
      },
      {
        id: "t3",
        labelAr: "إصابة المنشعب والحركة والـ 3 أشهر",
        titleEn: "Furcation, Mobility & Follow-Up Charting (Every 3 Months)",
        descIq: "دائماً نسجل تقييم إصابة المنشعب والحركة ونعيد تخطيط الجيوب بعد 3 أشهر ثم 3-6 أشهر حسب الاستقرار.",
        syncKeywords: ["Furcation", "3 months", "Mobility"],
        posPct: { x: 74, y: 44 }
      }
    ],
    scenarios: [
      {
        id: "sc-pi-4surf",
        labelAr: "1. فرق 4 أسطح بالبلاك vs 6 بالـ BOP",
        badgeEn: "PI (4 Surfaces/Tooth) vs BOP (6 Sites/Tooth)",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1.05 },
        highlightTargetId: "t1",
        defaultParam: 25,
        seeIq: "تراكم البلاك المصبوغ بالوردي عند أعناق الأسنان يقل ويزيد حسب النسبة والمسبار يمسح 4 أسطح للسن.",
        whyIq: "هاي أكبر مصيدة حسابية: إذا عنده 28 سن فمقام الـ PI هو 28 × 4 = 112 سطح بينما مقام الـ BOP هو 28 × 6 = 168 موقع!",
        tipIq: "هدف نهاية العلاج (Endpoint): Plaque <= 15% و BOP < 10% ولا جيب > 4 ملم.",
        tipEn: "Endpoint of Therapy: PI <= 15%, BOP < 10%, No PPD > 4 mm (Re-chart at 3 months)."
      },
      {
        id: "sc-pi-high",
        labelAr: "2. بلاك 70% والحاجة لتعليم التفريج",
        badgeEn: "High PI (>15%) -> Reinforce Oral Hygiene",
        duration: 8,
        focus: { cx: 0.54, cy: 0.48, scale: 1.24 },
        highlightTargetId: "t2",
        defaultParam: 88,
        seeIq: "تراكم الصبغة الوردية الكثيفة على الخط العنقي للأسنان يبين إهمال التنظيف البيني.",
        whyIq: "ما يصير توقف علاج المريض والـ PI فوك 15% لأن البكتيريا راح ترجع الالتهاب خلال أسابيع.",
        tipIq: "إعادة التخطيط السريري تكون كل 3 أشهر للمريض غير المستقر وكل 6 أشهر للمستقر.",
        tipEn: "Repeat charting every 3 months (initial/unstable) or 3-6 months (stable maintenance)."
      }
    ],
    drawOverlay(ctx, w, _h, _t, st, toPx, h2) {
      const u = clamp(st.paramVal / 100, 0, 1);
      const pi = Math.round(10 + u * 60);
      const necks = [
        { x: 0.26, y: 0.45 },
        { x: 0.37, y: 0.46 },
        { x: 0.5, y: 0.46 },
        { x: 0.63, y: 0.45 },
        { x: 0.74, y: 0.44 }
      ];
      const count = pi <= 15 ? 1 : Math.max(2, Math.round(u * 5));
      for (let i = 0; i < count; i++) {
        h2.drawPngSprite(ctx, "plaque", necks[i].x, necks[i].y, 0.08, { anchorX: 0.5, anchorY: 0.5, alpha: 0.4 + u * 0.48 });
      }
      const ax = 0.26 + u * 0.48;
      const k = solveCoupledProbe(0.75, { endTargetX: ax, startY: 0.34, travelY: 0.12, baseRot: -0.08, tipH: 0.2, handleH: 0.16 });
      drawCoupledProbeLayer(ctx, h2, k, false, 0, w, {});
      h2.drawFlowTrack(ctx, [toPx(0.24, 0.54), toPx(0.5, 0.54), toPx(0.76, 0.54)], st.elapsed, pi <= 15 ? "#2DD4BF" : "#F472B6", { width: 2.2, speed: 0.45, pulseCount: 3 });
      h2.drawShockRings(ctx, toPx(ax, 0.46).x, toPx(ax, 0.46).y, st.elapsed, 20, pi <= 15 ? "#2DD4BF" : "#F472B6");
    }
  },

  "p11-t1": {
    topicId: "p11-t1",
    simId: "p11-solved-case1",
    imageUrl: "./src/assets/images/perio_p1_t2_case1_recession_1795698835752.jpg",
    supportsXray: false,
    caliperScaleMm: 36,
    extraImages: SHARED_SPRITES,
    imageAlt: "Solved Clinical Case 1 showing 70-year-old diabetic male with 80% interdental recession 8 mm worst recession 2 mm PPD and <10% BOP",
    hudTitleAr: "الحل النموذجي للحالة 1: Generalized Stage 3/4 Grade C Stable",
    interactiveParam: {
      labelAr: "مختبر التحقق الرياضي لحل الحالة الأولى (خطوة بخطوة):",
      minLabel: "1. الامتداد والتشخيص",
      maxLabel: "4. الحالة والخطورة",
      defaultVal: 70,
      formatReadout: (v) => {
        if (v < 25) return { text: "1. Generalized Periodontitis (80% teeth >= 30%)", tone: "info" };
        if (v < 50) return { text: "2. Stage 3 / 4: 8+2+2 = 12mm Bone Loss (Middle-Apical 1/3)", tone: "warn" };
        if (v < 75) return { text: "3. Grade C: 80% / 70y = 1.14 (> 1.0) + Uncontrolled DM", tone: "warn" };
        return { text: "4. Currently Stable (<10% BOP & 2mm PPD) · Risk: T2DM ✓", tone: "ok" };
      }
    },
    getTelemetryTags: (st) => {
      const step = st.paramVal < 25 ? "Generalized Perio" : st.paramVal < 50 ? "Stage 3 / 4 (12mm)" : st.paramVal < 75 ? "Grade C (1.14)" : "Currently Stable";
      return [
        { label: "الجزء التشخيصي", value: step, tone: st.paramVal >= 75 ? "ok" : "warn" },
        { label: "الإثبات الرياضي", value: "8+2+2 = 12mm | 80/70 = 1.14", tone: "info" },
        { label: "BOP | PPD", value: "<10% | 2 mm (Stable)", tone: "ok" },
        { label: "Risk Factor", value: "Poorly Controlled T2DM", tone: "warn" }
      ];
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.455, y: 0.54 },
      p1: { x: 0.455, y: 0.8 }
    },
    targets: [
      {
        id: "t1",
        labelAr: "Generalized (80% >= 30%)",
        titleEn: "1. Generalized Periodontitis (80% Teeth Affected)",
        descIq: "الخطوة الأولى: الانحسار بين الأسنان يصيب 80% من الأسنان وهي أعلى من 30% إذن التشخيص Generalized periodontitis.",
        syncKeywords: ["Generalized", "80%"],
        posPct: { x: 34, y: 66 }
      },
      {
        id: "t2",
        labelAr: "Stage 3/4 (12 ملم فقدان عظم)",
        titleEn: "2. Stage 3 or 4: 8mm Rec + 2mm PPD + 2mm BW = 12mm",
        descIq: "جمعنا 8 ملم انحسار + 2 ملم جيب + 2 ملم عرض بايولوجي = 12 ملم فقدان عظم (وبما إن طول الجذر ~13 ملم فهو واصل الذروي/الوسطي).",
        syncKeywords: ["12 mm", "Stage 3"],
        posPct: { x: 46, y: 54 }
      },
      {
        id: "t3",
        labelAr: "Grade C (80 ÷ 70 = 1.14) و Stable",
        titleEn: "3. Grade C (1.14) · Currently Stable · Uncontrolled T2DM",
        descIq: "النسبة 80 ÷ 70 = 1.14 (>1.0) ومع السكري غير المنضبط يصبح Grade C لكن المريض حالياً Stable (BOP <10% و PPD 2mm).",
        syncKeywords: ["1.14", "Stable", "diabetic"],
        posPct: { x: 48, y: 78 }
      }
    ],
    scenarios: [
      {
        id: "sc-sol1-math",
        labelAr: "1. الإثبات الحسابي 12mm و 1.14",
        badgeEn: "8+2+2 = 12mm (Stage 3/4) · 80/70 = 1.14 (Grade C)",
        duration: 8,
        focus: { cx: 0.48, cy: 0.64, scale: 1.12 },
        highlightTargetId: "t2",
        defaultParam: 50,
        seeIq: "الحزمة الضوئية تحدد ثلاث مسافات متراكبة: 8 ملم انحسار + 2 ملم جيب بالمسبار + 2 ملم عرض بايولوجي = 12 ملم.",
        whyIq: "الحلو بهذه الحالة إنها تجمع بين خسارة عظم تاريخية جبيرة (Stage 3/4 Grade C) وبين هدوء سريري حالي (Currently Stable).",
        tipIq: "الجواب الكامل للسلايد 35: Generalized periodontitis Stage 3/4 Grade C Currently stable Risk factor: Poorly controlled T2DM.",
        tipEn: "Solved Case 1: Generalized Periodontitis, Stage 3/4, Grade C, Currently Stable, Risk Factor: T2DM."
      },
      {
        id: "sc-sol1-stable",
        labelAr: "2. ليش مو Unstable رغم الـ Grade C؟",
        badgeEn: "Grade = Past Rate + Risk vs Status = Current BOP/PPD",
        duration: 8,
        focus: { cx: 0.48, cy: 0.72, scale: 1.24 },
        highlightTargetId: "t3",
        defaultParam: 90,
        seeIq: "المسبار يقف عند عمق 2 ملم فقط واللثة حوله وردية بدون أي نزف (BOP < 10%).",
        whyIq: "تذكر القاعدة: الـ Grade يقيس التاريخ وعامل الخطورة أما الـ Status يقيس الالتهاب الآن (BOP و PPD).",
        tipIq: "عادي جداً تشوف مريض Stage 4 Grade C وبنفس الوقت Currently Stable لأن العلاج والتنظيف نجح بتوقيف النزف!",
        tipEn: "Stage/Grade reflect historical severity & progression rate; Status reflects current BOP & PPD."
      }
    ],
    drawOverlay(ctx, w, _h, _t, st, toPx, h2) {
      const u = clamp(st.paramVal / 100, 0, 1);
      h2.drawFixedGuide(ctx, toPx(0.34, 0.54), toPx(0.66, 0.54), "", "#FBBF24", true);
      h2.drawFixedGuide(ctx, toPx(0.34, 0.73), toPx(0.66, 0.73), "", "#38BDF8", false);
      h2.drawFixedGuide(ctx, toPx(0.36, 0.775), toPx(0.64, 0.775), "", "#2DD4BF", true);
      h2.drawFixedGuide(ctx, toPx(0.36, 0.82), toPx(0.64, 0.82), "", "#FB7185", true);
      h2.drawFlowTrack(ctx, [toPx(0.41, 0.54), toPx(0.41, 0.82)], st.elapsed, "#FBBF24", { width: 2.5, speed: 0.5, reciprocate: true, showTip: true });

      const k = solveCoupledProbe(u, {
        endTargetX: 0.455,
        startY: 0.54,
        travelY: 0.235,
        baseRot: 0.05,
        tipH: 0.2,
        handleH: 0.16
      });
      drawCoupledProbeLayer(ctx, h2, k, false, 0, w, { pocketTopY: 0.73, pocketHalfW: 0.012 });
      if (u >= 0.78) {
        h2.drawShockRings(ctx, toPx(k.axisX, k.posY).x, toPx(k.axisX, k.posY).y, st.elapsed, 22, "#2DD4BF");
      }
    }
  },

  "p12-t1": {
    topicId: "p12-t1",
    simId: "p12-solved-case2",
    imageUrl: "./src/assets/images/perio_p2_t1_case2_mobility_1795698836467.jpg",
    supportsXray: false,
    caliperScaleMm: 38,
    extraImages: SHARED_SPRITES,
    imageAlt: "Solved Clinical Case 2 showing 30-year-old pregnant female diagnosed with Generalized Periodontitis Stage 4 Grade C Currently Unstable",
    hudTitleAr: "الحل النموذجي للحالة 2: Generalized Stage 4 Grade C Unstable",
    interactiveParam: {
      labelAr: "مختبر التحقق السريري لحل الحالة الثانية (خطوة بخطوة):",
      minLabel: "1. الامتداد (>=30%)",
      maxLabel: "4. Unstable & Risk",
      defaultVal: 80,
      formatReadout: (v) => {
        if (v < 25) return { text: "1. Generalized Periodontitis (كل الأسنان مصابة)", tone: "info" };
        if (v < 50) return { text: "2. Stage 4: ذوبان عظم بالثلث الذروي وقمة الجذر", tone: "warn" };
        if (v < 75) return { text: "3. Grade C: 90% / 30y = 3.0 (> 1.0 متسارع جداً)", tone: "warn" };
        return { text: "4. Currently Unstable (PPD>5 & 80% BOP) · Risk: None ⚠️", tone: "warn" };
      }
    },
    getTelemetryTags: (st) => {
      const step = st.paramVal < 25 ? "Generalized Perio" : st.paramVal < 50 ? "Stage 4 (Apical)" : st.paramVal < 75 ? "Grade C (3.0)" : "Currently Unstable";
      return [
        { label: "الجزء التشخيصي", value: step, tone: "warn" },
        { label: "معادلة السرعة", value: "90% / 30y = 3.0 (>1.0)", tone: "warn" },
        { label: "PPD | BOP", value: ">5 mm | 80% (Unstable)", tone: "warn" },
        { label: "Risk Factor", value: "No Established Factor (Pregnancy != Mod)", tone: "info" }
      ];
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.635, y: 0.62 },
      p1: { x: 0.635, y: 0.84 }
    },
    targets: [
      {
        id: "t1",
        labelAr: "Stage 4 (الثلث الذروي والحركة)",
        titleEn: "Stage 4: Apical 1/3 Bone Loss & Tooth Loss Due to Mobility",
        descIq: "وصول الذوبان بالأشعة إلى الثلث الذروي وقمة الجذر مع فقدان أسنان سابقة بسبب الحركة يعني المرحلة الرابعة بلا شك.",
        syncKeywords: ["Stage 4", "apical"],
        posPct: { x: 50, y: 66 }
      },
      {
        id: "t2",
        labelAr: "Grade C (90 ÷ 30 = 3.0)",
        titleEn: "Grade C: 90% Bone Loss / 30 Years = 3.0 (> 1.0)",
        descIq: "90% فقدان عظم بعمر 30 سنة تعطي نتيجة 3.0 وهي أكبر بثلاث مرات من عتبة 1.0 إذن Grade C.",
        syncKeywords: ["3.0", "Grade C", "90%"],
        posPct: { x: 64, y: 78 }
      },
      {
        id: "t3",
        labelAr: "Currently Unstable & No Risk Factor",
        titleEn: "Currently Unstable (PPD >5mm + 80% BOP) · No Risk Factor",
        descIq: "المريضة حالياً Unstable بجدارة ولا توجد عوامل خطورة معتمدة بالـ Grading لأن الحمل ليس منهم.",
        syncKeywords: ["Unstable", "Pregnancy", "no risk"],
        posPct: { x: 36, y: 76 }
      }
    ],
    scenarios: [
      {
        id: "sc-sol2-complete",
        labelAr: "1. التشخيص الخماسي الكامل",
        badgeEn: "Generalized · Stage 4 · Grade C · Unstable",
        duration: 8,
        focus: { cx: 0.5, cy: 0.6, scale: 1.08 },
        highlightTargetId: "t1",
        defaultParam: 60,
        seeIq: "الحلقات تضيء النزيف الشديد (80%) والجيوب >5 ملم وخط الذوبان العظمي النازل نحو قمة الجذر والمسبار في القاع.",
        whyIq: "بهذا السلايد جمعت كل قواعد المحاضرة: الامتداد معمم والمرحلة 4 والدرجة C (90÷30=3.0) والحالة غير مستقرة.",
        tipIq: "الجواب الرسمي بالسلايد 36: Generalized Periodontitis Stage 4 Grade C Currently unstable (No recognized risk factor).",
        tipEn: "Solved Case 2: Generalized Periodontitis, Stage 4, Grade C, Currently Unstable."
      },
      {
        id: "sc-sol2-preg",
        labelAr: "2. ليش ما كتبنا الحمل كـ Risk Factor؟",
        badgeEn: "Exam Trap: Pregnancy is NOT a Grade Modifier",
        duration: 8,
        focus: { cx: 0.6, cy: 0.64, scale: 1.24 },
        highlightTargetId: "t3",
        defaultParam: 90,
        seeIq: "التنبيه ينبهك للفرق بين وجود التهاب متفاقم وقت الحمل وبين عوامل تعديل الدرجة الرسمية.",
        whyIq: "الحمل يزيد استجابة اللثة السطحية للبلاك لكن جدول الـ Grading في تصنيف 2017 يعتمد فقط التدخين والسكري.",
        tipIq: "مبروك إتمام المحاضرة! ركز دائماً على الفرق بين Case 1 (Stable مع DM) و Case 2 (Unstable مع حمل).",
        tipEn: "Only Smoking & Diabetes are official Grade modifiers in 2017 Grading — pregnancy is NOT."
      }
    ],
    drawOverlay(ctx, w, _h, _t, st, toPx, h2) {
      const u = clamp(st.paramVal / 100, 0, 1);
      [
        { x: 0.25, y: 0.28 },
        { x: 0.36, y: 0.78 },
        { x: 0.64, y: 0.78 },
        { x: 0.74, y: 0.28 }
      ].forEach((pt, idx) => {
        h2.drawPngSprite(ctx, "erythema", pt.x, pt.y, 0.14, { anchorX: 0.5, anchorY: 0.5, alpha: 0.52 });
        h2.drawPngSprite(ctx, "blood", pt.x, pt.y + 0.01, 0.065, { anchorX: 0.5, anchorY: 0, alpha: 0.88 });
        h2.drawShockRings(ctx, toPx(pt.x, pt.y).x, toPx(pt.x, pt.y).y, st.elapsed + idx * 0.25, 22, "#EF4444");
      });
      const k = solveCoupledProbe(u, {
        endTargetX: 0.635,
        startY: 0.61,
        travelY: 0.19,
        baseRot: 0.08,
        tipH: 0.22,
        handleH: 0.16
      });
      drawCoupledProbeLayer(ctx, h2, k, false, 0, w, { pocketTopY: 0.69, pocketHalfW: 0.015 });
    }
  }
};
