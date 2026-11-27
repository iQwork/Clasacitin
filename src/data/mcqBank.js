function buildQ({
  id,
  pageNumber,
  topicId,
  level,
  questionEn,
  questionIq,
  optionsEn,
  optionsIq,
  correctIndex,
  whyCorrectIq,
  whyWrongIq
}) {
  const explanationIq = `${whyCorrectIq} — ${whyWrongIq.map((w, i) => `${String.fromCharCode(65 + i)}: ${w}`).join(" | ")}`;
  return {
    id,
    pageNumber,
    page: pageNumber,
    topicId,
    level,
    questionEn,
    qEn: questionEn,
    questionIq,
    qIq: questionIq,
    optionsEn,
    options: optionsEn,
    optionsIq,
    correctIndex,
    explanationIq,
    whyCorrectIq,
    whyWrongIq
  };
}

export const MCQ_BANK = [
  // ================= PAGE 1 =================
  buildQ({
    id: "q1",
    pageNumber: 1,
    topicId: "p1-t1",
    level: "easy",
    questionEn: "Which four clinical pillars are highlighted in the introductory poster alongside Periodontology?",
    questionIq: "يا أفرع رئيسية انذكرت بالبوستر الترحيبي بأول سلايد بالمحاضرة؟",
    optionsEn: [
      "Periodontology Dental Implants Oral Surgery and Clinical Dentistry",
      "Orthodontics Pedodontics Prosthodontics and Forensic Dentistry",
      "Endodontics Operative Dentistry Dental Anatomy and Histology",
      "Oral Pathology Pharmacology Microbiology and Biochemistry"
    ],
    optionsIq: [
      "أمراض اللثة وزراعة الأسنان وجراحة الفم وطب الأسنان السريري",
      "تقويم الأسنان وطب أسنان الأطفال والتركيبات والطب العدلي",
      "معالجة الجذور والحشوات وتشريح الأسنان وعلم الأنسجة",
      "أمراض الفم والأدوية والأحياء المجهرية والكيمياء الحياتية"
    ],
    correctIndex: 0,
    whyCorrectIq: "الشريحة الأولى تعرض الكتب الأربعة الأساسية التي يتكامل معها تخصص الـ Periodontology وهي زراعة الأسنان وجراحة الفم وطب الأسنان السريري.",
    whyWrongIq: [
      "هذا هو الاختيار الصحيح المطابق لنص الشريحة الأولى",
      "التقويم وطب الأطفال والطب العدلي لم تُذكر في عناوين البوستر",
      "علاج الجذور والحشوات والهستولوجي ليست ضمن الأفرع الأربعة المكتوبة",
      "الأدوية والأحياء المجهرية والكيمياء مواد أساسية وليست في الكتب الأربعة"
    ]
  }),
  buildQ({
    id: "q2",
    pageNumber: 1,
    topicId: "p1-t1",
    level: "easy",
    questionEn: "According to Slide 1 what is the progression sequence leading to a healthier society?",
    questionIq: "حسب السلايد الأول شنو هو التسلسل الصحيح اللي يوصلنا لمجتمع صحي أكثر؟",
    optionsEn: [
      "Speed Today > Profit Tomorrow > A Busier Clinic",
      "Knowledge Today > Skills Tomorrow > A Healthier Society",
      "Radiographs First > Extraction Second > Implants Later",
      "Theory Only > Memorization > Written Examination"
    ],
    optionsIq: [
      "السرعة اليوم > الربح باچر > عيادة مزدحمة",
      "المعرفة اليوم > المهارات باچر > مجتمع صحي أكثر",
      "الأشعة أولاً > القلع ثانياً > الزرعات لاحقاً",
      "النظري فقط > الحفظ > الامتحان التحريري"
    ],
    correctIndex: 1,
    whyCorrectIq: "المعادلة الافتتاحية للدكتور طالب تؤكد أن اكتساب المعرفة اليوم يبني مهارات الغد السريرية ويصنع مجتمعاً أكثر صحة.",
    whyWrongIq: [
      "طب الأسنان خدمة إنسانية للمجتمع وليس سباقاً للربح والسرعة",
      "صحيح حرفياً من نص الشريحة الأولى",
      "الفحص السريري والمعرفة يسبقان الأشعة والقلع دائماً",
      "المطلوب تحويل المعلومة إلى مهارة عملية وليس مجرد حفظ"
    ]
  }),
  buildQ({
    id: "q4",
    pageNumber: 1,
    topicId: "p1-t2",
    level: "clinical",
    questionEn: "In Clinical Case 1 (Slide 3) what is the total estimated bone loss when combining 8 mm worst recession with 2 mm PPD and 2 mm biologic width?",
    questionIq: "بالحالة السريرية الأولى شكد يطلع مجموع فقدان العظم لمن نجمع 8 ملم انحسار + 2 ملم جيب + 2 ملم عرض بايولوجي؟",
    optionsEn: [
      "6 mm total bone loss",
      "10 mm total bone loss",
      "12 mm total bone loss",
      "16 mm total bone loss"
    ],
    optionsIq: [
      "6 ملم فقدان عظم كلي",
      "10 ملم فقدان عظم كلي",
      "12 ملم فقدان عظم كلي",
      "16 ملم فقدان عظم كلي"
    ],
    correctIndex: 2,
    whyCorrectIq: "الجمع المباشر من الشريحة 3 يعطي 8 ملم انحسار + 2 ملم عمق جيب + 2 ملم مسافة بايولوجية = 12 ملم فقدان عظم.",
    whyWrongIq: [
      "هذا الرقم ناتج طرح خاطئ وليس جمع القياسات الثلاثة",
      "10 ملم هو قيمة CAL فقط (8 + 2) بدون إضافة 2 ملم للعرض البايولوجي",
      "صحيح: 8 + 2 + 2 = 12 ملم",
      "16 ملم رقم مضاعف غير موجود بمعطيات الحالة"
    ]
  }),
  buildQ({
    id: "q5",
    pageNumber: 1,
    topicId: "p1-t2",
    level: "medium",
    questionEn: "Which finding in Clinical Case 1 indicates that the disease is NOT currently active despite severe 8 mm recession?",
    questionIq: "يا قراءة بالحالة السريرية الأولى تگلك إنو اللثة حالياً هادئة وما بيها التهاب نشط رغم الانحسار الجبير 8 ملم؟",
    optionsEn: [
      "Plaque score 20% and Type 2 diabetes",
      "BOP < 10% of sites and PPD of 2 mm for all teeth",
      "Interdental recession affecting 80% of teeth",
      "Previous tooth loss due to periodontal disease"
    ],
    optionsIq: [
      "نسبة البلاك 20% وإصابة المريض بالسكري نوع ثاني",
      "نزف BOP أقل من 10% من المواقع وعمق جيب PPD 2 ملم لكل الأسنان",
      "انحسار بين الأسنان يصيب 80% من الأسنان",
      "فقدان أسنان سابق بسبب أمراض اللثة"
    ],
    correctIndex: 1,
    whyCorrectIq: "كون الـ BOP أقل من 10% وكل الجيوب 2 ملم يثبت أن المريض حالياً مستقر (Currently stable) بدون التهاب نشط.",
    whyWrongIq: [
      "السكري عامل خطورة يزيد التقدم وليس دليلاً على الاستقرار الحالي",
      "صحيح لأن الاستقرار يعتمد على انخفاض BOP (<10%) وضحالة الجيوب (<=4 ملم)",
      "نسبة 80% تحدد الامتداد Generalized وليس هدوء الالتهاب",
      "فقدان الأسنان السابق يخص شدة المرحلة (Stage) وليس نشاط اليوم"
    ]
  }),
  buildQ({
    id: "q6",
    pageNumber: 1,
    topicId: "p1-t2",
    level: "hard",
    questionEn: "What is the systemic risk factor explicitly documented in the history of Clinical Case 1?",
    questionIq: "شنو عامل الخطورة الجهازي المثبت بالتاريخ المرضي للحالة الأولى؟",
    optionsEn: [
      "Heavy cigarette smoking (>10/day)",
      "Poorly controlled type 2 diabetes",
      "Pregnancy in the third trimester",
      "Controlled hypertension without medications"
    ],
    optionsIq: [
      "التدخين الكثيف أكثر من 10 سكائر باليوم",
      "السكري من النوع الثاني غير المسيطر عليه",
      "الحمل في الثلث الأخير",
      "ارتفاع ضغط الدم المسيطر عليه بدون أدوية"
    ],
    correctIndex: 1,
    whyCorrectIq: "المريض عمره 70 سنة غير مدخن نهائياً (Never smoker) لكنه يعاني من Poorly controlled type 2 diabetic.",
    whyWrongIq: [
      "التاريخ المرضي يذكر بوضوح أنه Never smoker",
      "صحيح تماماً ومذكور مرتين بقسم History في الشريحة 3",
      "المريض ذكر عمره 70 سنة وليس أنثى حامل",
      "ضغط الدم لم يُذكر وليس من عوامل تعديل الدرجة المعتمدة"
    ]
  }),

  // ================= PAGE 2 =================
  buildQ({
    id: "q7",
    pageNumber: 2,
    topicId: "p2-t1",
    level: "clinical",
    questionEn: "In Clinical Case 2 (30-year-old pregnant female) what combination proves her periodontitis is Currently Unstable?",
    questionIq: "بالحالة الثانية (المريضة الحامل أم 30 سنة) يا أرقام تثبت إنو حالتها حالياً Unstable؟",
    optionsEn: [
      "Age 30 years and manual brushing x1/day",
      "PPD > 5 mm for all teeth and BOP in 80% of sites",
      "Never smoking and no other medical history",
      "Pregnancy alone with normal gingival probing"
    ],
    optionsIq: [
      "العمر 30 سنة وتفريج الأسنان مرة وحدة باليوم",
      "جيوب عميقة PPD أكبر من 5 ملم لكل الأسنان ونزف BOP بنسبة 80%",
      "عدم التدخين وغياب الأمراض المزمنة الأخرى",
      "الحمل لوحده مع سبر لثوي طبيعي"
    ],
    correctIndex: 1,
    whyCorrectIq: "وجود جيوب أكبر من 5 ملم ونزف 80% من المواقع يحقق شرط عدم الاستقرار (Currently unstable) بامتياز.",
    whyWrongIq: [
      "هذه معلومات سلوكية وديموغرافية وليست معيار الـ Status",
      "صحيح لأن أي PPD >= 5 ملم يعني فوراً Currently Unstable",
      "عدم التدخين يقلل عوامل الخطورة ولا يدل على عدم الاستقرار",
      "السبر غير طبيعي إطلاقاً لأن الجيوب > 5 ملم"
    ]
  }),
  buildQ({
    id: "q8",
    pageNumber: 2,
    topicId: "p2-t1",
    level: "precise",
    questionEn: "In Case 2 (Slide 4) which radiographic level does bone loss reach leading to excessive tooth mobility?",
    questionIq: "بالشريحة الرابعة لوين واصل ذوبان العظم بالأشعة البانورامية في الحالة الثانية؟",
    optionsEn: [
      "Only the coronal 1/3 (<15% of root length)",
      "Exactly 20% within the coronal third",
      "The apical 1/3 and apex (up to 90% bone loss)",
      "Zero radiographic bone loss with intact lamina dura"
    ],
    optionsIq: [
      "فقط الثلث التاجي (أقل من 15% من طول الجذر)",
      "بالضبط 20% ضمن الثلث التاجي",
      "الثلث الذروي وقمة الجذر (بفقدان عظم واصل 90%)",
      "صفر فقدان عظم مع صفيحة قاسية سليمة"
    ],
    correctIndex: 2,
    whyCorrectIq: "السلايد 4 يوضح أن الأشعة تظهر ذوبان عظم واصل للـ Apical 1/3 and apex وبنسبة 90% في بعض الأسنان.",
    whyWrongIq: [
      "هذا يمثل Stage I البسيط وليس الحالة الشديدة المتقدمة",
      "20% يمثل Stage II وليس فقدان أسنان بسبب الحركة الشديدة",
      "صحيح حرفياً من قسم الأسئلة التشخيصية بالشريحة 4",
      "الـ 90% وفقدان الأسنان من الحركة ينفيان سلامة العظم"
    ]
  }),
  buildQ({
    id: "q9",
    pageNumber: 2,
    topicId: "p2-t1",
    level: "hard",
    questionEn: "Why is pregnancy NOT listed as an established Grade modifier / risk factor for periodontitis in Case 2?",
    questionIq: "ليش الحمل بالحالة الثانية ما يعتبر Risk factor رسمي يرفع الـ Grade بالتصنيف العالمي؟",
    optionsEn: [
      "Because pregnancy only affects mandibular molars",
      "Because the 2017 Grading table only uses smoking and poorly controlled diabetes as risk modifiers",
      "Because pregnant patients cannot develop plaque biofilm",
      "Because bone loss stops completely during pregnancy"
    ],
    optionsIq: [
      "لأن الحمل يؤثر فقط على الأرحاء السفلية",
      "لأن جدول تعديل الدرجات بتصنيف 2017 يعتمد فقط التدخين والسكري غير المسيطر عليه",
      "لأن الحوامل لا يتجمع عندهم بلاك بكتيري",
      "لأن ذوبان العظم يتوقف تماماً أثناء الحمل"
    ],
    correctIndex: 1,
    whyCorrectIq: "التصنيف المعتمد عام 2017 حصر عوامل تعديل الدرجة (Grade modifiers) في التدخين ومرض السكري (HbA1c) بينما يفاقم الحمل التهاب اللثة السطحي.",
    whyWrongIq: [
      "غير صحيح علمياً ولا علاقة للحمل بنوع السن",
      "صحيح وهي من أشهر مصائد الامتحان في الحالتين 1 و 2",
      "نسبة البلاك عند المريضة 70% أصلاً",
      "فقدان العظم هنا واصل 90%"
    ]
  }),
  buildQ({
    id: "q10",
    pageNumber: 2,
    topicId: "p2-t2",
    level: "easy",
    questionEn: "How many main categories form the 2017 Classification of Periodontal Diseases and Conditions (Slide 5)?",
    questionIq: "شكد عدد الأبواب الرئيسية بتصنيف أمراض اللثة لعام 2017 بالسلايد الخامس؟",
    optionsEn: [
      "2 main categories",
      "4 main categories",
      "6 main categories",
      "8 main categories"
    ],
    optionsIq: [
      "قسمين رئيسيين فقط",
      "4 أقسام رئيسية",
      "6 أقسام رئيسية",
      "8 أقسام رئيسية"
    ],
    correctIndex: 1,
    whyCorrectIq: "تصنيف 2017 يتألف من 4 أبواب رئيسية: صحة اللثة والتهابها + التهاب الأنسجة الداعمة + حالات أخرى + أمراض ما حول الزرعات.",
    whyWrongIq: [
      "قليل جداً ولا يغطي الحالات الأخرى والزرعات",
      "صحيح تماماً ومرتب في الشريحة 5",
      "التصنيف يحتوي 4 أقسام رئيسية تتفرع منها بنود فرعية",
      "العدد 8 يخص تصنيف 1999 القديم وليس 2017"
    ]
  }),
  buildQ({
    id: "q11",
    pageNumber: 2,
    topicId: "p2-t2",
    level: "medium",
    questionEn: "Which three subcategories belong to Category 1 (Periodontal health and gingival diseases and conditions)?",
    questionIq: "يا فروع ثلاثة تندرج جوّه القسم الأول بتصنيف 2017؟",
    optionsEn: [
      "Periodontal health / Dental biofilm induced gingivitis / Non-dental biofilm induced gingival disease",
      "Periodontitis / Necrotizing periodontal diseases / Systemic manifestation",
      "Periodontal abscess / Mucogingival deformity / Traumatic occlusal force",
      "Peri-implant health / Peri-implant mucositis / Peri-implantitis"
    ],
    optionsIq: [
      "صحة اللثة التامة / التهاب اللثة بالبلاك / التهاب اللثة غير المسبب بالبلاك",
      "التهاب الأنسجة الداعمة / الأمراض النخرية / المظهر الجهازي",
      "الخراج اللثوي / تشوهات المخاطية واللثة / قوة الإطباق الرضية",
      "صحة ما حول الزرعة / التهاب المخاطية حول الزرعة / التهاب ما حول الزرعة"
    ],
    correctIndex: 0,
    whyCorrectIq: "القسم الأول يقسم الحالة السليمة والسطحية إلى صحة اللثة والتهاب مسبب بالـ Dental biofilm والتهاب غير مسبب بالـ Biofilm.",
    whyWrongIq: [
      "صحيح 100% ومطابق لفرع a و b و c بالقسم الأول",
      "هذه هي فروع القسم الثاني (Periodontitis)",
      "هذه من فروع القسم الثالث (Other conditions)",
      "هذه من فروع القسم الرابع (Peri-implant)"
    ]
  }),
  buildQ({
    id: "q12",
    pageNumber: 2,
    topicId: "p2-t2",
    level: "medium",
    questionEn: "Which completely new category was added in the 2017 classification covering titanium dental fixtures?",
    questionIq: "شنو القسم الرابع الجديد كلياً اللي أضافوه بتصنيف 2017 بخصوص زراعة الأسنان؟",
    optionsEn: [
      "Chronic and aggressive peri-cemental lesions",
      "Peri-implant disease and conditions",
      "Juvenile prepubertal gingival enlargement",
      "Idiopathic alveolar osteoporosis"
    ],
    optionsIq: [
      "الآفات المزمنة والعدوانية حول الملاط",
      "أمراض وحالات ما حول زراعة الأسنان (Peri-implant disease and conditions)",
      "تضخم اللثة الشبابي قبل البلوغ",
      "هشاشة العظم السنخي المجهولة السبب"
    ],
    correctIndex: 1,
    whyCorrectIq: "الباب الرابع (Peri-implant disease and conditions) هو الإضافة الرسمية الكبرى في تصنيف 2017 ويشمل الصحة و Mucositis و Peri-implantitis ونقص الأنسجة.",
    whyWrongIq: [
      "تسمية غير موجودة في التصنيف",
      "صحيح ومفصل بالشريحة 5 والشريحة 8",
      "تسمية قديمة غير معتمدة في 2017",
      "غير موجود ضمن أقسام التصنيف الأربعة"
    ]
  }),

  // ================= PAGE 3 =================
  buildQ({
    id: "q13",
    pageNumber: 3,
    topicId: "p3-t1",
    level: "medium",
    questionEn: "Under Category 3 (Other conditions affecting the periodontium) which combination of four sub-conditions is listed?",
    questionIq: "بالقسم الثالث (حالات أخرى تؤثر على الأنسجة الداعمة) يا أربع فروع مذكورة بالسلايد؟",
    optionsEn: [
      "Abscess & endo-perio / Mucogingival deformity / Traumatic occlusal force / Tooth and prosthetic factors",
      "Biofilm gingivitis / Viral gingivitis / Fungal gingivitis / Allergic gingivitis",
      "Stage I / Stage II / Stage III / Stage IV",
      "Peri-implant health / Mucositis / Implantitis / Osseointegration"
    ],
    optionsIq: [
      "الخراج وآفة العصب واللثة / تشوهات المخاطية واللثة / قوة الإطباق الرضية / عوامل السن والتركيبات",
      "التهاب البلاك / التهاب فيروسي / التهاب فطري / التهاب تحسسي",
      "المرحلة الأولى / الثانية / الثالثة / الرابعة",
      "صحة الزرعة / التهاب المخاطية / التهاب العظم حول الزرعة / الاندماج العظمي"
    ],
    correctIndex: 0,
    whyCorrectIq: "القسم الثالث يحتوي بالضبط على أربع مجموعات: الخراج و Endo-perio ثم Mucogingival deformity ثم Traumatic occlusal force ثم Tooth/prosthetic factors.",
    whyWrongIq: [
      "صحيح حرفياً من الشريحة 7",
      "التهاب الفيروسات والفطريات والحساسية يتبع القسم الأول (Non-biofilm gingivitis)",
      "المراحل تخص الـ Periodontitis في القسم الثاني",
      "أمراض الزرعة تخص القسم الرابع"
    ]
  }),
  buildQ({
    id: "q14",
    pageNumber: 3,
    topicId: "p3-t1",
    level: "hard",
    questionEn: "What is the critical pathological difference between Peri-implant mucositis and Peri-implantitis?",
    questionIq: "شنو الفرق الجوهري بالعيادة والأشعة بين Peri-implant mucositis و Peri-implantitis؟",
    optionsEn: [
      "Mucositis affects only soft tissue with no bone loss whereas Peri-implantitis involves supporting bone loss",
      "Mucositis causes severe bone loss whereas Peri-implantitis is purely reversible plaque buildup",
      "Mucositis occurs on natural teeth while Peri-implantitis affects deciduous teeth",
      "There is no difference between the two terms in the 2017 classification"
    ],
    optionsIq: [
      "الـ Mucositis يصيب اللثة الرخوة حول الزرعة بدون ذوبان عظم بينما Peri-implantitis يصاحبه ذوبان بالعظم الساند",
      "الـ Mucositis يذوب العظم بينما Peri-implantitis مجرد بلاك عادي يزول بالتفريج",
      "الـ Mucositis يصيب الأسنان الطبيعية بينما Peri-implantitis يصيب الأسنان اللبنية",
      "لا يوجد أي فرق بين المصطلحين بتصنيف 2017"
    ],
    correctIndex: 0,
    whyCorrectIq: "المقارنة تشبه Gingivitis vs Periodontitis تماماً: الـ Mucositis التهاب سطحي قابل للعكس بدون فقدان عظم بينما الـ Peri-implantitis يكسر العظم حول الزرعة.",
    whyWrongIq: [
      "صحيح ودقيق تشريحياً وسريرياً",
      "العكس تماماً هو الصحيح",
      "كلاهما خاص بالزرعات السنية وليس الأسنان الطبيعية",
      "التصنيف يفرق بينهما بوضوح في القسم الرابع"
    ]
  }),
  buildQ({
    id: "q15",
    pageNumber: 3,
    topicId: "p3-t1",
    level: "easy",
    questionEn: "Which item completes the fourth sub-branch of Category 4 alongside health mucositis and peri-implantitis?",
    questionIq: "يا فرع رابع يكمل القسم الرابع (أمراض ما حول الزرعات) بجانب الصحة و Mucositis و Peri-implantitis؟",
    optionsEn: [
      "Traumatic occlusal force",
      "Peri-implant soft and hard tissues deficiency",
      "Necrotizing ulcerative gingivostomatitis",
      "Non-dental biofilm induced lesions"
    ],
    optionsIq: [
      "قوة الإطباق الرضية",
      "نقص الأنسجة الرخوة والصلبة حول الزرعة (Peri-implant soft and hard tissues deficiency)",
      "التهاب اللثة والفم التقرحي النخري",
      "آفات غير مسببة بالبلاك"
    ],
    correctIndex: 1,
    whyCorrectIq: "الفروع الأربعة للقسم الرابع هي Health و Mucositis و Peri-implantitis و Peri-implant soft and hard tissues deficiency.",
    whyWrongIq: [
      "هذا الفرع يتبع القسم الثالث",
      "صحيح ومذكور في الشريحتين 5 و 8",
      "يتبع الأمراض النخرية في القسم الثاني",
      "يتبع القسم الأول"
    ]
  }),
  buildQ({
    id: "q16",
    pageNumber: 3,
    topicId: "p3-t2",
    level: "medium",
    questionEn: "What happened to the 1999 terms Chronic Periodontitis and Aggressive Periodontitis in the 2017 classification?",
    questionIq: "شنو صار بمصطلحي Chronic و Aggressive Periodontitis مال سنة 1999 بالتصنيف الجديد لعام 2017؟",
    optionsEn: [
      "Both were renamed into Juvenile and Adult Periodontitis",
      "Both were grouped together into a single category simply called Periodontitis",
      "Aggressive Periodontitis was moved under Gingivitis",
      "Chronic Periodontitis was removed completely from dental medicine"
    ],
    optionsIq: [
      "تمت إعادة تسميتهما إلى الشبابي والبالغ",
      "تم دمجهما سوية تحت فئة واحدة اسمها ببساطة Periodontitis",
      "تم نقل العدواني تحت التهاب اللثة السطحي",
      "تم حذف التهاب الأنسجة الداعمة المزمن نهائياً"
    ],
    correctIndex: 1,
    whyCorrectIq: "ورشة عمل 2017 أجمعت أنه لا يوجد دليل علمي يفصل المرضين كمرضين مختلفين فتم دمجهما في فئة واحدة هي Periodontitis وتوصيف الشدة والسرعة بـ Stage و Grade.",
    whyWrongIq: [
      "أسماء 1989 القديمة كانت قبل 1999 أصلاً",
      "صحيح وهي الفكرة الأساسية في الشريحتين 9 و 10",
      "العدواني يتضمن فقدان عظم سريع ولا يتبع التهاب اللثة",
      "المرض موجود لكنه اندمج باسم واحد وتُقاس شدته بالمراحل والدرجات"
    ]
  }),
  buildQ({
    id: "q17",
    pageNumber: 3,
    topicId: "p3-t2",
    level: "easy",
    questionEn: "In the 2017 classification what are the THREE recognized forms of Periodontitis?",
    questionIq: "شنو الأشكال الثلاثة المعتمدة للـ Periodontitis بتصنيف 2017؟",
    optionsEn: [
      "Periodontitis / Necrotizing periodontal diseases / Periodontitis as a manifestation of systemic disease",
      "Chronic / Aggressive / Prepubertal periodontitis",
      "Localized / Juvenile / Post-menopausal periodontitis",
      "Acute / Subacute / Refractory periodontitis"
    ],
    optionsIq: [
      "Periodontitis / الأمراض النخرية / Periodontitis كمظهر لمرض جهازي",
      "المزمن / العدواني / قبل البلوغ",
      "الموضعي / الشبابي / بعد سن اليأس",
      "الحاد / تحت الحاد / المعند"
    ],
    correctIndex: 0,
    whyCorrectIq: "الأشكال الثلاثة الرسمية في الشريحة 10 هي: 1. Periodontitis 2. Necrotizing periodontal diseases 3. Periodontitis as a manifestation of systemic disease.",
    whyWrongIq: [
      "صحيح حرفياً ومذكور بالسلايد 10",
      "هذه مصطلحات تصنيف 1999 القديمة",
      "تصنيفات تاريخية ملغاة",
      "غير معتمدة في تقسيم 2017"
    ]
  }),
  buildQ({
    id: "q18",
    pageNumber: 3,
    topicId: "p3-t2",
    level: "precise",
    questionEn: "Which periodontal entity remained an independent sub-form in 2017 rather than merging into general Periodontitis?",
    questionIq: "يا مرض بقى كفئة مستقلة بالـ 2017 وما اندمج ويه الـ Periodontitis الاعتيادي؟",
    optionsEn: [
      "Chronic generalized periodontitis",
      "Necrotizing periodontal diseases",
      "Rapidly progressive adult periodontitis",
      "Plaque-induced gingivitis"
    ],
    optionsIq: [
      "التهاب الأنسجة الداعمة المزمن المعمم",
      "الأمراض النخرية (Necrotizing periodontal diseases)",
      "الالتهاب المتسارع لدى البالغين",
      "التهاب اللثة المسبب بالبلاك"
    ],
    correctIndex: 1,
    whyCorrectIq: "الأمراض النخرية (مثل NUG و NUP) بقيت فئة مستقلة لخصائصها السريرية الحادة من تنخر الحليمات والألم الشديد.",
    whyWrongIq: [
      "المزمن اندمج ضمن فئة Periodontitis الواحدة",
      "صحيح تماماً",
      "العدواني والمتسارع اندمجا ضمن Periodontitis ويُوصفان بالدرجة C",
      "التهاب اللثة يتبع الباب الأول وليس الباب الثاني"
    ]
  }),

  // ================= PAGE 4 =================
  buildQ({
    id: "q19",
    pageNumber: 4,
    topicId: "p4-t1",
    level: "easy",
    questionEn: "What is the standard gentle probing force recommended for periodontal assessment?",
    questionIq: "شكد مقدار قوة السبر الخفيفة القياسية (Probing Force) بفحص الجيوب اللثوية؟",
    optionsEn: [
      "5 g",
      "25 g",
      "75 g",
      "120 g"
    ],
    optionsIq: [
      "5 غرام",
      "25 غرام",
      "75 غرام",
      "120 غرام"
    ],
    correctIndex: 1,
    whyCorrectIq: "القوة الموصى بها عالمياً وبالسلايد 11 هي 25 غرام (تعادل 0.25 نيوتن).",
    whyWrongIq: [
      "قوة 5 غرام ضعيفة جداً ولا تصل إلى قاع الجيب بدقة",
      "صحيح 100% — الرقم الذهبي 25 g",
      "قوة 75 غرام تسبب ألماً وتمزق الارتباط الظهاري",
      "قوة 120 غرام عنيفة جداً وتعطي نزفاً كاذباً"
    ]
  }),
  buildQ({
    id: "q20",
    pageNumber: 4,
    topicId: "p4-t1",
    level: "application",
    questionEn: "How does a clinician calibrate the 25 g probing force at chairside according to Slide 11?",
    questionIq: "شلون يتدرب طالب أو طبيب الأسنان على ضبط قوة الـ 25 غرام بيده بالعيادة حسب السلايد 11؟",
    optionsEn: [
      "Pressing the probe into the buccal mucosa until bleeding occurs",
      "Applying pressure beneath the fingernail until blanching occurs without causing pain",
      "Balancing a 25 g metal coin on the occlusal surface of a molar",
      "Pushing the probe through the junctional epithelium into alveolar bone"
    ],
    optionsIq: [
      "الضغط على بطانة الخد لحد ما يطلع دم",
      "الضغط بطرف المسبار تحت ظفر الإصبع لحد ما يبيض اللحم شوية بدون ما يسبب ألم",
      "وضع قطعة معدنية وزنها 25 غرام على السطح الطاحن للرحى",
      "دفع المسبار بقوة حتى يخترق الارتباط الظهاري ويوصل للعظم"
    ],
    correctIndex: 1,
    whyCorrectIq: "السلايد 11 يشرح اختبار الـ Fingernail blanching: تضغط بطرف البروب جوة الظفر حتى يبيض اللحم بلطف بدون ألم.",
    whyWrongIq: [
      "تمزيق المخاطية خطأ وسلوك غير مهني",
      "صحيح ومذكور نصاً في الشريحة 11",
      "طريقة غير عملية ولا تحاكي إحساس السبر",
      "اختراق الارتباط الظهاري خطأ يضاعف عمق الجيب الحقيقي"
    ]
  }),
  buildQ({
    id: "q21",
    pageNumber: 4,
    topicId: "p4-t1",
    level: "hard",
    questionEn: "What clinical error happens when a student applies 60 g instead of 25 g during periodontal probing?",
    questionIq: "شنو الخطأ التشخيصي اللي يصير إذا الطالب ضغط بقوة 60 غرام بدل 25 غرام أثناء الفحص؟",
    optionsEn: [
      "Underestimation of pocket depth by 3 mm",
      "False positive BOP and overestimation of PPD into healthy connective tissue",
      "Instant bone regeneration around the probed sulcus",
      "Complete prevention of bleeding even in active periodontitis"
    ],
    optionsIq: [
      "تقدير عمق الجيب بأقل من الحقيقي بـ 3 ملم",
      "نزف كاذب (False positive BOP) واختراق الأنسجة الضامة فيزداد عمق الجيب بشكل خاطئ",
      "نمو عظم فوري حول الميزاب اللثوي",
      "منع النزيف نهائياً حتى بالتهابات اللثة النشطة"
    ],
    correctIndex: 1,
    whyCorrectIq: "الضغط الزائد يثقب قاع الميزاب السليم ويدمي الشعيرات الدموية فيسبب نزفاً كاذباً ويسجل جيباً أعمق من الواقع.",
    whyWrongIq: [
      "الضغط الزائد يكبر القراءة ولا يصغرها",
      "صحيح سريرياً ومن أساسيات معايرة المسبار",
      "العكس هو الصحيح لأن الصدمة تؤذي الأنسجة",
      "الضغط القوي يحرض النزف ولا يمنعه"
    ]
  }),
  buildQ({
    id: "q22",
    pageNumber: 4,
    topicId: "p4-t2",
    level: "easy",
    questionEn: "How is Bleeding on Probing (BOP %) calculated mathematically according to Slide 12?",
    questionIq: "شلون نحسب النسبة المئوية لمؤشر النزف عند السبر (BOP %) حسب السلايد 12؟",
    optionsEn: [
      "(Number of bleeding sites / Total number of probed sites) x 100",
      "(Total number of teeth / Number of bleeding sites) x 100",
      "(Sum of all PPD values / 28) x 100",
      "(Number of missing teeth / 32) x 100"
    ],
    optionsIq: [
      "(عدد المواقع النازفة ÷ المجموع الكلي للمواقع المفحوصة) × 100",
      "(مجموع عدد الأسنان ÷ عدد المواقع النازفة) × 100",
      "(مجموع قيم الجيوب ÷ 28) × 100",
      "(عدد الأسنان المفقودة ÷ 32) × 100"
    ],
    correctIndex: 0,
    whyCorrectIq: "المعادلة المباشرة في السلايد 12 هي قسمة عدد المواقع النازفة على العدد الكلي للمواقع المفحوصة (عادة 6 نقاط لكل سن) ضرب 100.",
    whyWrongIq: [
      "صحيح ومطابق لمعادلة الشريحة 12",
      "مقلوب النسبة وبوحدات مختلفة غير صحيحة",
      "يحسب متوسط عمق الجيب وليس النزف",
      "هذا يحسب نسبة فقدان الأسنان وليس الـ BOP"
    ]
  }),
  buildQ({
    id: "q23",
    pageNumber: 4,
    topicId: "p4-t2",
    level: "application",
    questionEn: "A patient has 28 teeth present and 6 sites are probed per tooth. If 42 sites bleed what is the BOP percentage and diagnosis?",
    questionIq: "مريض عنده 28 سن ودا نفحص 6 مواقع لكل سن وإذا نزف عنده 42 موقع شكد تطلع نسبة الـ BOP وشنو التشخيص (بدون فقدان عظم)؟",
    optionsEn: [
      "BOP = 5% -> Healthy gingiva",
      "BOP = 25% -> Localized gingivitis (10-30%)",
      "BOP = 50% -> Generalized gingivitis (>30%)",
      "BOP = 75% -> Periodontitis Stage IV"
    ],
    optionsIq: [
      "BOP = 5% -> لثة سليمة",
      "BOP = 25% -> التهاب لثة موضعي (10-30%)",
      "BOP = 50% -> التهاب لثة معمم (>30%)",
      "BOP = 75% -> التهاب أنسجة داعمة مرحلة رابعة"
    ],
    correctIndex: 1,
    whyCorrectIq: "المجموع الكلي للمواقع = 28 × 6 = 168 موقع وعند قسمة 42 ÷ 168 × 100 = 25% وبما أنها بين 10% و 30% فهي Localized gingivitis.",
    whyWrongIq: [
      "42 تقسيم 168 يساوي ربع (25%) وليس 5%",
      "صحيح 100% حسابياً وتشخيصياً",
      "تحتاج 84 موقعاً نازفاً لتصل إلى 50%",
      "غياب فقدان العظم ينفي الـ Periodontitis"
    ]
  }),
  buildQ({
    id: "q24",
    pageNumber: 4,
    topicId: "p4-t2",
    level: "medium",
    questionEn: "How many sites around each tooth are typically probed when calculating the BOP index?",
    questionIq: "كم موقع حول كل سن نفحص بالبروب عادة حتى نسجل مؤشر النزف BOP؟",
    optionsEn: [
      "Only 1 mesial site",
      "2 sites (mesial and distal)",
      "4 to 6 sites (typically 6 sites per tooth)",
      "12 sites per tooth"
    ],
    optionsIq: [
      "موقع واحد فقط إنسي",
      "موقعين فقط (إنسي ووحشي)",
      "4 إلى 6 مواقع (عادة 6 مواقع لكل سن)",
      "12 موقعاً لكل سن"
    ],
    correctIndex: 2,
    whyCorrectIq: "الشريحة 12 والـ Chart بالسلايد 15 يوضحان فحص 6 مواقع حول كل سن (3 دهليزية و 3 لسانية/حنكية) أو 4–6 مواقع.",
    whyWrongIq: [
      "فحص موقع واحد يضيع الجيوب والنزف بالجهات الأخرى",
      "لا يغطي السطح الدهليزي واللساني",
      "صحيح: 4-6 sites (وعملياً 6 نقاط حول كل سن)",
      "عدد مبالغ به وغير قياسي"
    ]
  }),

  // ================= PAGE 5 =================
  buildQ({
    id: "q25",
    pageNumber: 5,
    topicId: "p5-t1",
    level: "easy",
    questionEn: "Which anatomical landmarks define Probing Pocket Depth (PPD)?",
    questionIq: "شنو النقطتين التشريحيتين اللي يقيس بيناتهم عمق الجيب اللثوي (PPD)؟",
    optionsEn: [
      "From the CEJ to the alveolar bone crest",
      "From the gingival margin to the base of the sulcus/pocket",
      "From the incisal edge to the CEJ",
      "From the mucogingival junction to the root apex"
    ],
    optionsIq: [
      "من خط الـ CEJ إلى قمة العظم السنخي",
      "من حافة اللثة (Gingival margin) إلى قاع الميزاب أو الجيب",
      "من الحافة القاطعة للسن إلى الـ CEJ",
      "من التقاء اللثة بالمخاطية إلى قمة الجذر"
    ],
    correctIndex: 1,
    whyCorrectIq: "تعريف PPD النصي في الشريحة 13: المسافة بين حافة اللثة (Gingival margin) وقاع الميزاب/الجيب.",
    whyWrongIq: [
      "هذا يقيس المسافة التشريحية بين الـ CEJ والعظم وليس الجيب السريري",
      "صحيح حرفياً من السلايد 13",
      "يقيس طول التاج السريري/التشريحي",
      "يقيس طول الجزء المتبقي من الغشاء المخاطي واللثة المرتبطة"
    ]
  }),
  buildQ({
    id: "q26",
    pageNumber: 5,
    topicId: "p5-t1",
    level: "easy",
    questionEn: "Which fixed dental landmark serves as the starting reference point for Clinical Attachment Level (CAL)?",
    questionIq: "يا نقطة مرجعية ثابتة بالسن تبدي منها قراءة مستوى الارتباط السريري (CAL)؟",
    optionsEn: [
      "Free gingival margin",
      "Cemento-enamel junction (CEJ)",
      "Occlusal central fossa",
      "Interdental papilla tip"
    ],
    optionsIq: [
      "حافة اللثة الحرة",
      "خط التقاء المينا بالملاط (Cemento-enamel junction / CEJ)",
      "الحفرة المركزية بالسطح الطاحن",
      "قمة الحليمة اللثوية بين الأسنان"
    ],
    correctIndex: 1,
    whyCorrectIq: "الـ CAL يقاس دائماً من الـ CEJ الثابت إلى قاع الميزاب أو الجيب لأن حافة اللثة تتغير بالتضخم والانحسار.",
    whyWrongIq: [
      "حافة اللثة هي مرجع الـ PPD المتحرك",
      "صحيح 100% — CEJ هو المرجع الثابت للـ CAL",
      "السطح الطاحن لا يُقاس منه الجيب اللثوي",
      "قمة الحليمة تتورم وتتآكل فهي غير ثابتة"
    ]
  }),
  buildQ({
    id: "q27",
    pageNumber: 5,
    topicId: "p5-t1",
    level: "medium",
    questionEn: "Why is CAL considered a more reliable indicator of true periodontal tissue destruction than PPD alone?",
    questionIq: "ليش يعتبر الـ CAL أدق من الـ PPD لوحده بقياس التدمير الحقيقي لأنسجة اللثة والعظم؟",
    optionsEn: [
      "Because PPD is measured using X-rays only",
      "Because gingival swelling increases PPD without bone loss whereas gingival recession lowers PPD despite severe loss while CEJ stays fixed",
      "Because CAL ignores the base of the pocket",
      "Because CEJ moves coronally during inflammation"
    ],
    optionsIq: [
      "لأن الـ PPD يُقاس بالأشعة فقط",
      "لأن تورم اللثة يزيد PPD بدون خسارة عظم وانحسارها يصغّر PPD رغم الخسارة الشديدة بينما الـ CEJ ثابت دائماً",
      "لأن الـ CAL يتجاهل قاع الجيب",
      "لأن خط الـ CEJ يصعد لفوك وقت الالتهاب"
    ],
    correctIndex: 1,
    whyCorrectIq: "حافة اللثة تتحرك مع التورم والانحسار بينما الـ CEJ ثابت بالسن فيكشف مقدار التدمير الحقيقي للأنسجة الداعمة.",
    whyWrongIq: [
      "كلاهما يُقاس سريرياً بالمسبار المدرج",
      "صحيح — وهذا تماماً ما يثبته سلايد 14 وسلايد الحالة الأولى",
      "كلاهما ينتهيان عند قاع الميزاب/الجيب",
      "خط الـ CEJ ثابت تشريحياً لا يتحرك"
    ]
  }),
  buildQ({
    id: "q28",
    pageNumber: 5,
    topicId: "p5-t2",
    level: "application",
    questionEn: "A tooth presents with 3 mm gingival recession and 6 mm PPD. What is the Clinical Attachment Level (CAL)?",
    questionIq: "سن عنده انحسار لثوي (Recession) 3 ملم وعمق جيب (PPD) 6 ملم شكد يساوي مستوى الارتباط (CAL)؟",
    optionsEn: [
      "3 mm",
      "6 mm",
      "9 mm",
      "12 mm"
    ],
    optionsIq: [
      "3 ملم",
      "6 ملم",
      "9 ملم",
      "12 ملم"
    ],
    correctIndex: 2,
    whyCorrectIq: "في حالة الانحسار اللثوي نجمع القيمتين (Recession + PPD): إذن 6 + 3 = 9 ملم.",
    whyWrongIq: [
      "الطرح يُستخدم فقط في حالة التضخم اللثوي (Overgrowth) وليس الانحسار",
      "6 ملم تتحقق فقط إذا كانت حافة اللثة على خط الـ CEJ",
      "صحيح: بحالة الانحسار (+) تصير 6 + 3 = 9 ملم",
      "12 ملم غير ناتجة عن جمع 6 و 3"
    ]
  }),
  buildQ({
    id: "q29",
    pageNumber: 5,
    topicId: "p5-t2",
    level: "application",
    questionEn: "A patient taking a calcium-channel blocker has 3 mm gingival overgrowth coronal to the CEJ and a 6 mm PPD. What is the true CAL?",
    questionIq: "مريض عنده تضخم لثوي (Gingival overgrowth) 3 ملم فوك الـ CEJ وعمق الجيب بالمسبار طلع 6 ملم شكد الـ CAL الحقيقي؟",
    optionsEn: [
      "9 mm",
      "6 mm",
      "3 mm",
      "0 mm"
    ],
    optionsIq: [
      "9 ملم",
      "6 ملم",
      "3 ملم",
      "0 ملم"
    ],
    correctIndex: 2,
    whyCorrectIq: "في حالة تضخم اللثة (Overgrowth -) نطرح مسافة صعود اللثة فوك الـ CEJ من الجيب: إذن 6 - 3 = 3 ملم فقط.",
    whyWrongIq: [
      "9 ملم تكون بحالة الانحسار وليس التضخم",
      "6 ملم تعني وجود اللثة على مستوى الـ CEJ",
      "صحيح: 6 - 3 = 3 ملم لأن جزءاً من الجيب جيب كاذب (Pseudopocket)",
      "0 ملم تعني غياب الجيب الكلي تحت الـ CEJ"
    ]
  }),
  buildQ({
    id: "q30",
    pageNumber: 5,
    topicId: "p5-t2",
    level: "easy",
    questionEn: "When the gingival margin lies directly on the CEJ and PPD measures 6 mm what is the CAL?",
    questionIq: "إذا حافة اللثة قاعدة بالضبط على خط الـ CEJ وعمق الجيب PPD طلع 6 ملم شكد يصير الـ CAL؟",
    optionsEn: [
      "3 mm",
      "6 mm (CAL = PPD)",
      "9 mm",
      "12 mm"
    ],
    optionsIq: [
      "3 ملم",
      "6 ملم (يتساوى CAL مع PPD)",
      "9 ملم",
      "12 ملم"
    ],
    correctIndex: 1,
    whyCorrectIq: "بما أن المسافة بين حافة اللثة و الـ CEJ تساوي صفراً فإن نقطتي البداية متطابقتان وبالتالي CAL = PPD = 6 ملم.",
    whyWrongIq: [
      "3 ملم خاصة بحالة تضخم 3 ملم",
      "صحيح 100% ومذكور في البند الثالث بالشريحة 14",
      "9 ملم خاصة بحالة انحسار 3 ملم",
      "رقم خاطئ"
    ]
  }),

  // ================= PAGE 6 =================
  buildQ({
    id: "q31",
    pageNumber: 6,
    topicId: "p6-t1",
    level: "precise",
    questionEn: "In the Slide 15 Baseline Charting tables which tooth had the worst Clinical Attachment Level (CAL = 7 mm) despite a 5 mm PPD?",
    questionIq: "بجداول التخطيط الأساسي بالسلايد 15 يا سن كان عنده أسوأ فقدان ارتباط (CAL = 7 ملم) رغم إنو جيبه 5 ملم؟",
    optionsEn: [
      "Tooth 17",
      "Tooth 12",
      "Tooth 36",
      "Tooth 41"
    ],
    optionsIq: [
      "السن 17",
      "السن 12 (القاطع الجانبي العلوي الأيمن)",
      "السن 36",
      "السن 41"
    ],
    correctIndex: 1,
    whyCorrectIq: "في جدول CAL السفلي بالسلايد 15 تم تظليل السن 12 باللون الوردي بقراءة 7 ملم كونه الأسوأ لـ CAL رغم أن PPD الخاص به 5 ملم.",
    whyWrongIq: [
      "السن 17 سجل CAL = 4 ملم و PPD = 5 ملم",
      "صحيح — وهو المحدد الأساسي للشدة في ذلك المخطط",
      "السن 36 سجل أعلى PPD (6 ملم) لكن الـ CAL عنده كان 4 ملم فقط",
      "السن 41 سجل CAL = 5 ملم"
    ]
  }),
  buildQ({
    id: "q32",
    pageNumber: 6,
    topicId: "p6-t1",
    level: "medium",
    questionEn: "In Slide 15 which tooth recorded the deepest Probing Pocket Depth (PPD = 6 mm)?",
    questionIq: "وبنفس جدول السلايد 15 يا سن سجل أعمق جيب لثوي (PPD = 6 ملم)؟",
    optionsEn: [
      "Tooth 12",
      "Tooth 24",
      "Tooth 36",
      "Tooth 42"
    ],
    optionsIq: [
      "السن 12",
      "السن 24",
      "السن 36 (الرحى الأولى السفلية اليسرى)",
      "السن 42"
    ],
    correctIndex: 2,
    whyCorrectIq: "في جدول الـ PPD العلوي سجل السن 36 أعلى قيمة PPD وهي 6 ملم (بينما سجل الـ CAL له 4 ملم فقط بسبب تورم بسيط).",
    whyWrongIq: [
      "السن 12 كان له PPD = 5 ملم (ولكن أعلى CAL = 7 ملم)",
      "السن 24 سجل PPD = 4 ملم",
      "صحيح تماماً من مقارنة الجدولين بالشريحة 15",
      "السن 42 سجل CAL = 1 ملم فقط"
    ]
  }),
  buildQ({
    id: "q33",
    pageNumber: 6,
    topicId: "p6-t1",
    level: "easy",
    questionEn: "Why do clinicians record BOTH Baseline PPD and Baseline CAL charts before starting periodontal treatment?",
    questionIq: "ليش الطبيب يسجل جدولين للأساس (Baseline PPD و Baseline CAL) قبل لا يبدي يعالج المريض؟",
    optionsEn: [
      "To bill twice for probing",
      "To identify the worst affected site for Staging and compare tissue response at 3-month re-evaluation",
      "To avoid taking any dental radiographs",
      "To determine tooth shade for crowns"
    ],
    optionsIq: [
      "لزيادة تكلفة الفحص فقط",
      "لتحديد أسوأ موقع للتشخيص والـ Staging ومقارنة التحسن بعد 3 أشهر من العلاج",
      "حتى يتجنب أخذ أي أشعة للأسنان نهائياً",
      "لتحديد لون التيجان والخزف"
    ],
    correctIndex: 1,
    whyCorrectIq: "مقارنة القياسات عند الـ Baseline تسمح بمعرفة أسوأ موقع CAL للتصنيف ومراقبة تقلص الجيوب وثبات الارتباط بالمتابعة.",
    whyWrongIq: [
      "تسجيل الـ PPD والـ CAL واجب سريري أساسي",
      "صحيح سريرياً ومنهجياً",
      "الأشعة تكمل التخطيط ولا يُستغنى عنها",
      "تحديد اللون يخص التعويضات السنية"
    ]
  }),
  buildQ({
    id: "q34",
    pageNumber: 6,
    topicId: "p6-t2",
    level: "medium",
    questionEn: "What are the required criteria for clinical gingival health on an INTACT periodontium (Slide 16)?",
    questionIq: "شنو شروط صحة اللثة السريرية على عظم وأنسجة سليمة تماماً (Intact periodontium) حسب السلايد 16؟",
    optionsEn: [
      "No attachment/bone loss + BOP < 10% + PPD <= 3 mm",
      "Attachment loss present + BOP < 10% + PPD <= 4 mm",
      "No attachment loss + BOP 10-30% + PPD <= 3 mm",
      "No attachment loss + BOP = 0% strictly + PPD <= 5 mm"
    ],
    optionsIq: [
      "ماكو فقدان ارتباط/عظم + نزف BOP أقل من 10% + عمق جيب <= 3 ملم",
      "وجود فقدان ارتباط + نزف < 10% + جيب <= 4 ملم",
      "ماكو فقدان ارتباط + نزف 10-30% + جيب <= 3 ملم",
      "ماكو فقدان ارتباط + نزف 0% تماماً + جيب <= 5 ملم"
    ],
    correctIndex: 0,
    whyCorrectIq: "الـ Intact healthy periodontium يشترط غياب فقدان الارتباط والعظم مع BOP < 10% و PPD <= 3 ملم.",
    whyWrongIq: [
      "صحيح حرفياً من الجدول بالسلايد 16",
      "وجود فقدان الارتباط يعني Reduced periodontium وليس Intact",
      "نسبة 10-30% تُشخص كـ Localized gingivitis",
      "يُسمح بنزف <10% وليس صفراً مطلقاً كما أن الجيب <=3 ملم"
    ]
  }),
  buildQ({
    id: "q35",
    pageNumber: 6,
    topicId: "p6-t2",
    level: "hard",
    questionEn: "For a successfully treated and STABLE periodontitis patient what maximum PPD is permitted as healthy reduced periodontium and under what condition?",
    questionIq: "لمريض الـ Periodontitis اللي تعالج ونجح علاجه وصار Stable شكد أقصى عمق جيب PPD مسموح بيه وبأي شرط؟",
    optionsEn: [
      "PPD <= 3 mm regardless of bleeding",
      "PPD <= 4 mm PROVIDED there is NO BOP at any 4 mm site and overall BOP < 10%",
      "PPD <= 6 mm as long as plaque is low",
      "PPD <= 4 mm even if 4 mm sites bleed on probing"
    ],
    optionsIq: [
      "جيب <= 3 ملم بغض النظر عن النزف",
      "جيب <= 4 ملم بشرط عدم وجود أي نزف BOP في مواقع الـ 4 ملم ويكون BOP الكلي أقل من 10%",
      "جيب <= 6 ملم ما دام البلاك قليل",
      "جيب <= 4 ملم حتى لو مواقع الـ 4 ملم تنزف عند السبر"
    ],
    correctIndex: 1,
    whyCorrectIq: "الاستثناء الذهبي للمريض المعالج من Periodontitis هو جيب <= 4 ملم لكن بشرط حازم: عدم وجود BOP في أي موقع 4 ملم وبنسبة BOP كلية < 10%.",
    whyWrongIq: [
      "جيب <= 3 ملم شرط الـ Intact والـ Non-periodontitis reduced أما مريض Perio فله حد 4 ملم",
      "صحيح 100% وهي من أهم نقاط التمييز بالشريحتين 16 و 17",
      "أي جيب >= 5 ملم يحول الحالة إلى Unstable",
      "وجود نزف عند جيب 4 ملم يحول المريض فوراً إلى Unstable"
    ]
  }),
  buildQ({
    id: "q36",
    pageNumber: 6,
    topicId: "p6-t2",
    level: "medium",
    questionEn: "Which scenario exemplifies a healthy NON-periodontitis reduced periodontium?",
    questionIq: "يا مثال يمثل مريض عنده صحة لثوية على عظم متراجع مو بسبب أمراض اللثة (Non-periodontitis reduced periodontium)؟",
    optionsEn: [
      "Crown lengthening surgery or orthodontic recession with PPD <= 3 mm and BOP < 10%",
      "Untreated Stage III periodontitis with 6 mm bleeding pockets",
      "Necrotizing ulcerative periodontitis with punched-out papillae",
      "Active generalized gingivitis with 40% BOP"
    ],
    optionsIq: [
      "مريض مسوي عملية تطويل تاج أو انحسار تقويمي وجيوبه <= 3 ملم ونزفه < 10%",
      "مريض مرحلة ثالثة غير معالج بجيوب نازفة 6 ملم",
      "التهاب أنسجة نخري مع تآكل الحليمات",
      "التهاب لثة معمم نشط بنسبة نزف 40%"
    ],
    correctIndex: 0,
    whyCorrectIq: "الـ Non-periodontitis reduced يحدث بسبب انحسار رضحي أو جراحة تطويل تاج أو تقويم مع غياب الجيوب العميقة (PPD <=3mm) و BOP < 10%.",
    whyWrongIq: [
      "صحيح — وشرطه PPD <= 3 ملم وليس 4 ملم",
      "هذا Periodontitis نشط وغير مستقر",
      "هذا مرض نخري نشط",
      "هذا Generalized gingivitis لأن BOP = 40%"
    ]
  }),

  // ================= PAGE 7 =================
  buildQ({
    id: "q37",
    pageNumber: 7,
    topicId: "p7-t1",
    level: "easy",
    questionEn: "In dental biofilm-induced gingivitis what BOP% ranges distinguish Localized from Generalized gingivitis?",
    questionIq: "بالتهاب اللثة السطحي (Gingivitis) شنو نسب الـ BOP اللي تفرق بين Localized و Generalized؟",
    optionsEn: [
      "Localized < 10% and Generalized 10–30%",
      "Localized 10–30% and Generalized > 30%",
      "Localized < 30% of teeth and Generalized >= 30% of teeth",
      "Localized 1–5 sites and Generalized > 50%"
    ],
    optionsIq: [
      "الموضعي < 10% والمعمم 10–30%",
      "الموضعي 10–30% من المواقع النازفة والمعمم > 30%",
      "الموضعي < 30% من الأسنان والمعمم >= 30% من الأسنان",
      "الموضعي 1–5 مواقع والمعمم > 50%"
    ],
    correctIndex: 1,
    whyCorrectIq: "بالـ Gingivitis المعيار هو نسبة مواقع الـ BOP%: من 10 إلى 30% موضعي (Localized) وأكبر من 30% معمم (Generalized).",
    whyWrongIq: [
      "أقل من 10% تعني صحة لثوية وليس التهاب لثة",
      "صحيح 100% من السلايد 18",
      "نسبة الأسنان <30% و >=30% هي قاعدة الـ Periodontitis وليس Gingivitis",
      "أرقام غير معتمدة بالتصنيف"
    ]
  }),
  buildQ({
    id: "q38",
    pageNumber: 7,
    topicId: "p7-t1",
    level: "hard",
    questionEn: "A previously treated periodontitis patient returns with BOP = 22% (superficial bleeding) but ALL pockets remain <= 3 mm with no new CAL loss. What is the accurate diagnosis?",
    questionIq: "مريض كان عنده Periodontitis وتعالج بنجاح ورجع بالمتابعة عنده نزف سطحي 22% لكن كل جيوبه <= 3 ملم وماكو خسارة جديدة شنو التشخيص الأدق حسب السلايد 18؟",
    optionsEn: [
      "Intact healthy periodontium",
      "Gingival inflammation in a patient with a history of periodontitis (reduced periodontium)",
      "Recurrent Stage IV Unstable Periodontitis",
      "Necrotizing ulcerative gingivitis"
    ],
    optionsIq: [
      "صحة لثوية على عظم سليم تماماً (Intact)",
      "التهاب لثوي سطحي على عظم متراجع لمريض له تاريخ سابق مع الـ Periodontitis",
      "انتكاس مرحلة رابعة غير مستقرة",
      "التهاب لثة تقرحي نخري"
    ],
    correctIndex: 1,
    whyCorrectIq: "حسب الجدول بالسلايد 18 المريض المعالج إذا رجع بـ BOP >= 10% لكن ما عنده ولا جيب >= 4 ملم فيُشخص كـ Gingival inflammation on reduced periodontium.",
    whyWrongIq: [
      "لأن المريض عنده تاريخ فقدان عظم سابق فهو Reduced وليس Intact",
      "صحيح حرفياً من جدول الشريحة 18",
      "عدم وجود جيوب >= 4 ملم يعني عدم وجود انتكاس بالتهاب الأنسجة الداعمة",
      "لا توجد أعراض تنخر"
    ]
  }),
  buildQ({
    id: "q39",
    pageNumber: 7,
    topicId: "p7-t1",
    level: "medium",
    questionEn: "Can dental biofilm-induced gingivitis occur on a reduced periodontium without periodontitis?",
    questionIq: "هل ممكن يصير Gingivitis على عظم منخفض (Reduced periodontium) عند شخص ما عنده Periodontitis أصلاً؟",
    optionsEn: [
      "No reduced periodontium always means periodontitis",
      "Yes if attachment loss was from non-periodontitis causes and BOP >= 10% with PPD <= 3 mm",
      "Only if PPD exceeds 6 mm",
      "Only in edentulous jaws"
    ],
    optionsIq: [
      "لا دائماً العظم المنخفض يعني Periodontitis",
      "نعم إذا كان فقدان العظم لأسباب غير لثوية (مثل تطويل التاج أو التقويم) وصار نزف >= 10% مع PPD <= 3 ملم",
      "فقط إذا تجاوز الجيب 6 ملم",
      "فقط في الفك الخالي من الأسنان"
    ],
    correctIndex: 1,
    whyCorrectIq: "نعم فالجدول في السلايد 18 يميز بوضوح بين Gingivitis على عظم Intact و Gingivitis على عظم Reduced غير لثوي أو لثوي معالج.",
    whyWrongIq: [
      "خطأ لأن فقدان الارتباط قد يكون بسبب تقويم أو جراحة أو كسر تاج",
      "صحيح — شرطه غياب جيوب >3 ملم مع وجود BOP >= 10%",
      "وجود جيب > 3 ملم يخرج الحالة من هذا البند",
      "الفك الأدرد ما بيه أسنان لتشخيص اللثة حول السن"
    ]
  }),
  buildQ({
    id: "q40",
    pageNumber: 7,
    topicId: "p7-t2",
    level: "easy",
    questionEn: "What is the primary diagnostic threshold for defining a case of Periodontitis according to Slide 19?",
    questionIq: "شنو الشرط الأول والأهم لتشخيص حالة Periodontitis حسب السلايد 19؟",
    optionsEn: [
      "BOP > 10% with PPD <= 3 mm",
      "Interdental CAL detectable at >= 2 non-adjacent teeth",
      "Buccal CAL of 1 mm on a single canine",
      "Presence of supragingival calculus only"
    ],
    optionsIq: [
      "نزف BOP أكثر من 10% مع جيب <= 3 ملم",
      "وجود فقدان ارتباط بين الأسنان (Interdental CAL) قابل للكشف في سنين أو أكثر غير متجاورين",
      "انحسار دهليزي 1 ملم على ناب واحد فقط",
      "وجود جير فوق اللثة فقط"
    ],
    correctIndex: 1,
    whyCorrectIq: "الشرط الأساسي الأول لتشخيص الـ Periodontitis هو وجود Interdental CAL في سنين أو أكثر غير متجاورين (Non-adjacent teeth).",
    whyWrongIq: [
      "هذا تعريف الـ Gingivitis وليس Periodontitis",
      "صحيح 100% ومطابق لنص الشريحة 19",
      "سن واحد لا يكفي وسطح دهليزي 1 ملم لا يحقق الشرط الثاني",
      "الجير لا يشخص فقدان الأنسجة الداعمة"
    ]
  }),
  buildQ({
    id: "q41",
    pageNumber: 7,
    topicId: "p7-t2",
    level: "hard",
    questionEn: "When interdental CAL is NOT detectable which alternative criterion still confirms a Periodontitis diagnosis?",
    questionIq: "إذا ما لگينا Interdental CAL بس السطح الدهليزي أو اللساني مصاب شنو الشرط البديل اللي يثبت تشخيص الـ Periodontitis؟",
    optionsEn: [
      "Buccal or oral CAL >= 3 mm with pocketing > 3 mm detectable at >= 2 teeth",
      "Buccal CAL of 1 mm without any pocket at 1 tooth",
      "Gingival enlargement without any CAL loss",
      "BOP >= 30% at intact interdental papillae"
    ],
    optionsIq: [
      "فقدان ارتباط دهليزي أو لساني >= 3 ملم مع عمق جيب > 3 ملم في سنين أو أكثر",
      "انحسار دهليزي 1 ملم بدون أي جيب على سن واحد",
      "تضخم لثوي بدون أي فقدان ارتباط CAL",
      "نزف >= 30% مع حليمات بينية سليمة"
    ],
    correctIndex: 0,
    whyCorrectIq: "البند الثاني في الشريحة 19 ينص حرفياً على: Buccal or oral CAL >= 3 mm with pocketing > 3 mm detectable at >= 2 teeth.",
    whyWrongIq: [
      "صحيح ودقيق — لاحظ اشتراط الجيب > 3 ملم لتمييزه عن الانحسار الرضي",
      "لا يحقق العتبة >= 3 ملم ولا الجيب ولا عدد الأسنان",
      "التضخم بدون CAL يصنع جيب كاذب فقط",
      "هذا Generalized gingivitis"
    ]
  }),
  buildQ({
    id: "q42",
    pageNumber: 7,
    topicId: "p7-t2",
    level: "precise",
    questionEn: "Which of the following is one of the 5 exclusions where CAL loss is NOT diagnosed as Periodontitis?",
    questionIq: "يا حالة من التالية تعتبر من الاستثناءات الخمسة اللي بيها خسارة CAL بس ممنوع نشخصها Periodontitis؟",
    optionsEn: [
      "Interdental bone loss around first molars and incisors",
      "CAL on the distal aspect of a second molar associated with malposition or extraction of a third molar",
      "Generalized 50% interdental bone loss in a smoker",
      "Middle-third bone loss across multiple quadrants"
    ],
    optionsIq: [
      "فقدان عظم بين الأسنان حول الأرحاء الأولى والقواطع",
      "فقدان ارتباط على السطح الوحشي للرحى الثانية بسبب سن العقل المطمور أو قلعه",
      "فقدان عظم معمم 50% عند مريض مدخن",
      "فقدان عظم للثلث الوسطي بعدة أرباع بالفم"
    ],
    correctIndex: 1,
    whyCorrectIq: "الشريحة 20 تذكر 5 استثناءات ليست Periodontitis منها: جيب خلف الرحى الثانية مرتبط بضرس العقل والانحسار الرضي وتسوس العنق والآفة اللبية وكسر الجذر العمودي.",
    whyWrongIq: [
      "هذا نمط Molar/incisor الصريح لمرض الـ Periodontitis",
      "صحيح وهو الاستثناء رقم 3 بالشريحة 20",
      "هذه حالة Periodontitis مؤكدة عند مدخن",
      "يمثل Stage III Periodontitis"
    ]
  }),

  // ================= PAGE 8 =================
  buildQ({
    id: "q43",
    pageNumber: 8,
    topicId: "p8-t1",
    level: "medium",
    questionEn: "How is Extent defined in Periodontitis (Slide 22)?",
    questionIq: "شلون يتقسم الامتداد (Extent) بالـ Periodontitis حسب السلايد 22؟",
    optionsEn: [
      "Localized (< 10% BOP) vs Generalized (> 30% BOP)",
      "Localized (< 30% of teeth) vs Generalized (>= 30% of teeth) vs Molar/incisor pattern",
      "Localized (1 tooth) vs Generalized (2 teeth)",
      "Stage I vs Stage II"
    ],
    optionsIq: [
      "موضعي (<10% BOP) مقابل معمم (>30% BOP)",
      "موضعي (< 30% من الأسنان) مقابل معمم (>= 30% من الأسنان) مقابل نمط الأرحاء والقواطع",
      "موضعي (سن واحد) مقابل معمم (سنين)",
      "المرحلة الأولى مقابل الثانية"
    ],
    correctIndex: 1,
    whyCorrectIq: "الامتداد في Periodontitis يقاس بنسبة الأسنان المصابة: أقل من 30% موضعي وأكثر أو يساوي 30% معمم أو نمط Molar/incisor.",
    whyWrongIq: [
      "نسبة الـ BOP تستخدم في التهاب اللثة السطحي وليس امتداد الـ Periodontitis",
      "صحيح حرفياً من الشريحة 22",
      "المعيار نسبة مئوية للأسنان وليس عدداً ثابتاً",
      "هذه مراحل الشدة Staging وليست Extent"
    ]
  }),
  buildQ({
    id: "q44",
    pageNumber: 8,
    topicId: "p8-t1",
    level: "clinical",
    questionEn: "A patient has 20 teeth remaining and 6 teeth show periodontitis bone loss (30% exact). How is the Extent classified?",
    questionIq: "مريض عنده 20 سن باقيين بحلگه و 6 أسنان منهم مصابة بـ Periodontitis (يعني بالضبط 30%) شلون نصنف الامتداد؟",
    optionsEn: [
      "Localized periodontitis",
      "Generalized periodontitis (since >= 30%)",
      "Healthy reduced periodontium",
      "Molar-incisor gingivitis"
    ],
    optionsIq: [
      "التهاب أنسجة داعمة موضعي",
      "التهاب أنسجة داعمة معمم (لأن القاعدة >= 30%)",
      "صحة لثوية منخفضة",
      "التهاب لثة الأرحاء والقواطع"
    ],
    correctIndex: 1,
    whyCorrectIq: "لاحظ رمز >= 30% في السلايد 22: أي نسبة 30% فأكثر تعتبر Generalized بينما < 30% فقط تعتبر Localized.",
    whyWrongIq: [
      "الـ Localized يشترط أقل تماماً من 30%",
      "صحيح — انتبه للإشارة >= 30%",
      "وجود فقدان عظمي بالتهاب نشط ينفي الصحة",
      "لا يوجد هذا المصطلح"
    ]
  }),
  buildQ({
    id: "q45",
    pageNumber: 8,
    topicId: "p8-t1",
    level: "easy",
    questionEn: "Which sequence represents the complete diagnostic statement template on Slide 21?",
    questionIq: "شنو الترتيب الكامل لكتابة التشخيص النهائي للـ Periodontitis بالسلايد 21؟",
    optionsEn: [
      "Grade + Status + Age + Plaque score",
      "Extent + Periodontitis + Stage + Grade + Disease status + Risk factors",
      "PPD + BOP + Tooth number + Radiography type",
      "Stage + Gingivitis + Biologic width"
    ],
    optionsIq: [
      "الدرجة + الحالة + العمر + البلاك",
      "الامتداد + Periodontitis + المرحلة (Stage) + الدرجة (Grade) + الحالة (Status) + عوامل الخطورة",
      "عمق الجيب + النزف + رقم السن + نوع الأشعة",
      "المرحلة + التهاب اللثة + العرض البايولوجي"
    ],
    correctIndex: 1,
    whyCorrectIq: "القالب الرسمي يبدأ بـ Extent ثم Periodontitis ثم Stage (1-4) ثم Grade (A-C) ثم Status ثم Risk factors.",
    whyWrongIq: [
      "الترتيب ينقصه الامتداد والـ Stage ويضيف قياسات خام",
      "صحيح حرفياً من الشريحة 21",
      "هذه مدخلات الفحص وليست جملة التشخيص النهائي",
      "خليط خاطئ بين التصنيفات"
    ]
  }),
  buildQ({
    id: "q46",
    pageNumber: 8,
    topicId: "p8-t2",
    level: "medium",
    questionEn: "Which radiographic bone loss and tooth loss thresholds separate Stage III from Stage IV Periodontitis (Slide 23)?",
    questionIq: "شنو الحدود اللي تفرق بين Stage III و Stage IV بفقدان العظم وعدد الأسنان المفقودة بالسلايد 23؟",
    optionsEn: [
      "Stage III: <15% bone loss & 0 teeth lost | Stage IV: 15-33% & 0 teeth lost",
      "Stage III: Middle third of root (<=4 teeth lost) | Stage IV: Apical third of root (>=5 teeth lost)",
      "Stage III: 15-33% bone loss (<=2 teeth lost) | Stage IV: >33% (3 teeth lost)",
      "Stage III: Apical third (>=5 teeth lost) | Stage IV: Coronal third (0 teeth lost)"
    ],
    optionsIq: [
      "Stage III: <15% و 0 أسنان | Stage IV: 15-33% و 0 أسنان",
      "Stage III: الثلث الوسطي من الجذر وفقدان <= 4 أسنان | Stage IV: الثلث الذروي وفقدان >= 5 أسنان",
      "Stage III: 15-33% وفقدان <= 2 سن | Stage IV: >33% وفقدان 3 أسنان",
      "Stage III: الثلث الذروي وفقدان >=5 | Stage IV: الثلث التاجي وصفر فقدان"
    ],
    correctIndex: 1,
    whyCorrectIq: "بالجدول الكامل بالسلايد 23: المرحلة الثالثة تصل للثلث الوسطي (<=4 أسنان مفقودة) والمرحلة الرابعة تصل للثلث الذروي (>=5 أسنان مفقودة).",
    whyWrongIq: [
      "هذه حدود المرحلتين I و II",
      "صحيح 100% من جدول التقييم بالسلايد 23",
      "أرقام غير صحيحة للجدول",
      "الترتيب معكوس تماماً"
    ]
  }),
  buildQ({
    id: "q47",
    pageNumber: 8,
    topicId: "p8-t2",
    level: "application",
    questionEn: "Using the Slide 25 clinical example (5 mm recession and 4 mm PPD without radiographs) what is the estimated bone loss including biologic width?",
    questionIq: "حسب مثال السلايد 25 (بدون أشعة وعندك 5 ملم انحسار و 4 ملم جيب) شكد يطلع فقدان العظم المقدر مع العرض البايولوجي؟",
    optionsEn: [
      "7 mm",
      "9 mm",
      "11 mm (5 + 4 + 2 mm biologic width)",
      "13 mm"
    ],
    optionsIq: [
      "7 ملم",
      "9 ملم",
      "11 ملم (5 انحسار + 4 جيب + 2 عرض بايولوجي)",
      "13 ملم"
    ],
    correctIndex: 2,
    whyCorrectIq: "الحساب السريري بالسلايد 25 يجمع: 5 mm recession + 4 mm PPD + 2 mm biologic width = 11 mm bone loss.",
    whyWrongIq: [
      "نسيان قيمة الجيب أو الانحسار",
      "9 ملم تساوي قيمة الـ CAL فقط بدون الـ 2 ملم للعرض البايولوجي",
      "صحيح ومذكور نصاً بالشريحة 25",
      "13 ملم في الجدول قد تمثل طول الجذر الكلي الافتراضي"
    ]
  }),
  buildQ({
    id: "q48",
    pageNumber: 8,
    topicId: "p8-t2",
    level: "easy",
    questionEn: "What is the approximate biologic width distance added below the base of the pocket to estimate alveolar bone level clinically?",
    questionIq: "شكد المسافة التقريبية للـ Biologic width اللي نضيفها جوة قاع الجيب حتى نقدر مستوى العظم سريرياً؟",
    optionsEn: [
      "0.5 mm",
      "2 mm",
      "5 mm",
      "8 mm"
    ],
    optionsIq: [
      "0.5 ملم",
      "2 ملم",
      "5 ملم",
      "8 ملم"
    ],
    correctIndex: 1,
    whyCorrectIq: "الشريحة 24 و 25 تؤكد إضافة 2 mm كمسافة قياسية للارتباط فوق القمة العظمية (Biologic width).",
    whyWrongIq: [
      "أقل من العرض البايولوجي الحقيقي",
      "صحيح: ~2 mm هي القيمة الثابتة بالملزمة",
      "رقم مبالغ به",
      "رقم غير صحيح"
    ]
  }),

  // ================= PAGE 9 =================
  buildQ({
    id: "q49",
    pageNumber: 9,
    topicId: "p9-t1",
    level: "easy",
    questionEn: "How is radiographic % bone loss / age calculated for Grading when longitudinal radiographs are unavailable?",
    questionIq: "شلون نحسب معادلة الـ Grading (% Bone Loss / Age) إذا ما عدنا أشعة قديمة للمقارنة؟",
    optionsEn: [
      "(% bone loss at worst affected tooth) / (patient's age in years)",
      "(Patient's age) / (total number of missing teeth)",
      "(Mean PPD across all teeth) / (BOP percentage)",
      "(100 - Plaque Index) / (patient's age)"
    ],
    optionsIq: [
      "(النسبة المئوية لفقدان العظم بأسوأ سن) ÷ (عمر المريض بالسنوات)",
      "(عمر المريض) ÷ (عدد الأسنان المفقودة)",
      "(متوسط عمق الجيب) ÷ (نسبة النزف)",
      "(100 ناقص نسبة البلاك) ÷ (عمر المريض)"
    ],
    correctIndex: 0,
    whyCorrectIq: "المعادلة المباشرة في السلايد 26 و 27 هي قسمة نسبة فقدان العظم في أسوأ موقع متضرر على عمر المريض بالسنوات.",
    whyWrongIq: [
      "صحيح 100% من معادلة Grading بالمحاضرة",
      "لا يقيس سرعة فقدان العظم السنوية",
      "الجيب والنزف يعكسان الـ Status وليس الـ Grade",
      "البلاك ليس طرفاً في معادلة نسبة فقدان العظم على العمر"
    ]
  }),
  buildQ({
    id: "q50",
    pageNumber: 9,
    topicId: "p9-t1",
    level: "application",
    questionEn: "A 60-year-old non-smoking non-diabetic patient has 30% radiographic bone loss at the worst tooth. What is the ratio and Grade?",
    questionIq: "مريض عمره 60 سنة ما يدخن وما عنده سكري وأسوأ سن عنده خسران 30% من عظمه شكد النسبة ويا Grade يصير؟",
    optionsEn: [
      "Ratio 0.15 -> Grade A",
      "Ratio 0.50 -> Grade B (within 0.25 to 1.0)",
      "Ratio 2.00 -> Grade C",
      "Ratio 3.00 -> Grade A"
    ],
    optionsIq: [
      "النسبة 0.15 -> Grade A",
      "النسبة 0.50 -> Grade B (تقع بين 0.25 و 1.0)",
      "النسبة 2.00 -> Grade C",
      "النسبة 3.00 -> Grade A"
    ],
    correctIndex: 1,
    whyCorrectIq: "بقسمة 30 ÷ 60 = 0.50 وبما أنها بين 0.25 و 1.0 ولا توجد عوامل خطورة فالتصنيف هو Grade B.",
    whyWrongIq: [
      "30 ÷ 60 = 0.5 وليس 0.15",
      "صحيح حسابياً (0.50) ومطابق لجدول الدرجات (0.25-1.0 = Grade B)",
      "مقلوب القسمة 60 ÷ 30 يعطي 2.0 وهو خطأ شائع!",
      "حساب خاطئ وتصنيف خاطئ"
    ]
  }),
  buildQ({
    id: "q51",
    pageNumber: 9,
    topicId: "p9-t1",
    level: "medium",
    questionEn: "Which ratio thresholds assign Grade A Grade B and Grade C respectively?",
    questionIq: "شنو الحدود الرقمية الصحيحة اللي تقسم الدرجات A و B و C على التوالي؟",
    optionsEn: [
      "Grade A < 0.25 | Grade B 0.25 to 1.0 | Grade C > 1.0",
      "Grade A < 0.10 | Grade B 0.10 to 0.30 | Grade C > 0.30",
      "Grade A < 1.0 | Grade B 1.0 to 2.0 | Grade C > 2.0",
      "Grade A < 15% | Grade B 15-33% | Grade C > 33%"
    ],
    optionsIq: [
      "Grade A أقل من 0.25 | Grade B من 0.25 إلى 1.0 | Grade C أكبر من 1.0",
      "Grade A أقل من 0.10 | Grade B من 0.10 إلى 0.30 | Grade C أكبر من 0.30",
      "Grade A أقل من 1.0 | Grade B من 1.0 إلى 2.0 | Grade C أكبر من 2.0",
      "Grade A أقل من 15% | Grade B 15-33% | Grade C أكثر من 33%"
    ],
    correctIndex: 0,
    whyCorrectIq: "حدود جدول السلايد 26 هي: أقل من 0.25 لـ Grade A و من 0.25 إلى 1.0 لـ Grade B وأكثر من 1.0 لـ Grade C.",
    whyWrongIq: [
      "صحيح حرفياً من جدول الشريحة 26",
      "هذه نسب الـ BOP (<10% و 10-30% و >30%) وليست الـ Grade",
      "أرقام غير صحيحة",
      "هذه حدود نسب فقدان العظم للـ Staging (I و II و III)"
    ]
  }),
  buildQ({
    id: "q52",
    pageNumber: 9,
    topicId: "p9-t2",
    level: "hard",
    questionEn: "How does a treated periodontitis patient with overall BOP = 18% and maximum PPD = 4 mm differ between 'In Remission' and 'Unstable'?",
    questionIq: "مريض Perio معالج عنده نسبة نزف كلية 18% وأعمق جيب 4 ملم شلون يفرق تشخيصه بين In Remission و Unstable حسب السلايد 28؟",
    optionsEn: [
      "If there is NO BOP at the 4 mm site it is In Remission; if BOP occurs AT the 4 mm site it is Unstable",
      "If plaque is >15% it is always In Remission regardless of bleeding",
      "4 mm pockets always mean Stable even if bleeding",
      "In Remission requires PPD >= 5 mm"
    ],
    optionsIq: [
      "إذا ماكو نزف بموقع الـ 4 ملم يصير In Remission وإذا اكو نزف بنفس موقع الـ 4 ملم يصير Unstable",
      "إذا البلاك > 15% يعتبر دائماً In Remission مهما نزف الجيب",
      "أي جيب 4 ملم يعتبر دائماً مستقر حتى لو ينزف",
      "حالة In Remission تشترط جيب 5 ملم فأكثر"
    ],
    correctIndex: 0,
    whyCorrectIq: "القاعدة الحاسمة بالشريحة 28: في In Remission النزف >=10% لكن كل الجيوب <=4 ملم مع عدم وجود BOP عند 4 ملم أما وجود BOP عند 4 ملم يقلبها فوراً Unstable.",
    whyWrongIq: [
      "صحيح — وهذه أدق نقطة سريرية في جدول الـ Status",
      "نزف الجيب نفسه هو المعيار وليس نسبة البلاك",
      "النزف عند 4 ملم ينفي الاستقرار والهدأة",
      "جيب >= 5 ملم يعني Unstable مباشرة"
    ]
  }),
  buildQ({
    id: "q53",
    pageNumber: 9,
    topicId: "p9-t2",
    level: "medium",
    questionEn: "Which smoking and HbA1c cutoffs automatically shift a periodontitis patient into Grade C (Slide 29)?",
    questionIq: "يا أرقام للتدخين والسكري ترفع درجة المريض مباشرة إلى Grade C حسب السلايد 29؟",
    optionsEn: [
      "Smoking < 10 cigarettes/day or HbA1c < 7.0%",
      "Smoking >= 10 cigarettes/day or HbA1c >= 7.0% in diabetes",
      "Never smoking with normal HbA1c = 5.4%",
      "Smoking 1 cigarette/week with gestational history"
    ],
    optionsIq: [
      "تدخين أقل من 10 سكائر باليوم أو تراكمي السكر أقل من 7.0%",
      "تدخين >= 10 سكائر باليوم أو تراكمي السكر HbA1c >= 7.0% لمرضى السكري",
      "عدم التدخين مع سكر تراكمي طبيعي 5.4%",
      "سيكارة واحدة بالأسبوع مع حمل سابق"
    ],
    correctIndex: 1,
    whyCorrectIq: "عوامل الترقية المباشرة إلى Grade C هي التدخين بمعدل >= 10 سكائر يومياً أو السكري غير المنضبط (HbA1c >= 7.0%).",
    whyWrongIq: [
      "أقل من 10 سكائر و HbA1c < 7.0% تضع المريض في Grade B",
      "صحيح حرفياً من جدول الشريحة 29",
      "غير المدخن غير السكري يظل على Grade A إذا النسبة قليلة",
      "لا يرفع الدرجة إلى C"
    ]
  }),
  buildQ({
    id: "q54",
    pageNumber: 9,
    topicId: "p9-t2",
    level: "easy",
    questionEn: "When is a periodontitis patient classified as Currently Unstable regardless of overall BOP percentage?",
    questionIq: "شوكت يتصنف مريض الـ Periodontitis فوراً كـ Currently Unstable بغض النظر عن نسبة الـ BOP الكلية؟",
    optionsEn: [
      "When any site has PPD >= 5 mm OR PPD = 4 mm with bleeding on probing",
      "When PPD is <= 3 mm with BOP < 10%",
      "When the patient uses a manual toothbrush once daily",
      "When only gingival recession of 2 mm exists without pocketing"
    ],
    optionsIq: [
      "من يكون عنده أي جيب PPD >= 5 ملم أو جيب 4 ملم ينزف عند السبر",
      "من يكون الجيب <= 3 ملم والنزف < 10%",
      "من يستخدم الفرشة اليدوية مرة وحدة باليوم",
      "عند وجود انحسار 2 ملم فقط بدون جيوب"
    ],
    correctIndex: 0,
    whyCorrectIq: "وجود جيب 5 ملم فأكثر أو جيب 4 ملم نازف يثبت استمرار الالتهاب العميق يعني Currently unstable.",
    whyWrongIq: [
      "صحيح حرفياً من الشريحة 28",
      "هذا تعريف الـ Currently Stable",
      "هذا سلوك تنظيف وليس معيار عدم استقرار الجيوب",
      "انحسار بدون جيب عميق قد يكون مستقراً"
    ]
  }),

  // ================= PAGE 10 =================
  buildQ({
    id: "q55",
    pageNumber: 10,
    topicId: "p10-t1",
    level: "medium",
    questionEn: "In the Step-by-Step diagnostic flowchart (Slide 30) what is the very first branching question after recording full charting and radiographs?",
    questionIq: "بالمخطط الانسيابي السريري (سلايد 30) شنو أول مفترق قرار بعد أخذ الفحص والأشعة؟",
    optionsEn: [
      "Check whether the patient has interdental CAL or radiographic bone loss",
      "Check if the patient prefers electric or manual toothbrushing",
      "Extract any tooth with 1 mm mobility first",
      "Assign Grade C automatically before measuring PPD"
    ],
    optionsIq: [
      "نتحقق هل يوجد عند المريض Interdental CAL أو فقدان عظم بالأشعة لو لا",
      "نسأل المريض إذا يفضل الفرشة الكهربائية أو اليدوية",
      "نقلع أي سن بيه حركة 1 ملم أولاً",
      "ننطي Grade C تلقائياً قبل قياس الـ PPD"
    ],
    correctIndex: 0,
    whyCorrectIq: "أول بوابة بالمخطط السريري هي الفصل بين غياب فقدان الارتباط (نذهب لصحة أو Gingivitis) ووجود فقدان عظم/CAL (ندخل مسار Periodontitis).",
    whyWrongIq: [
      "صحيح تماماً وهي القاعدة الذهبية لبدء التشخيص",
      "أسلوب التنظيف خطة علاجية وليس مفترق التشخيص الأول",
      "غير منطقي سريرياً",
      "الـ Grade يأتي بعد تأكيد الـ Periodontitis والـ Stage"
    ]
  }),
  buildQ({
    id: "q56",
    pageNumber: 10,
    topicId: "p10-t1",
    level: "easy",
    questionEn: "If the diagnostic flowchart confirms NO periodontitis bone loss and BOP is < 10% with PPD <= 3 mm what is the final pathway outcome?",
    questionIq: "إذا مسار المخطط أثبت عدم وجود Periodontitis ونسبة الـ BOP < 10% والـ PPD <= 3 ملم شنو النتيجة النهائية؟",
    optionsEn: [
      "Localized Gingivitis",
      "Clinical Periodontal Health (Intact or Non-periodontitis Reduced)",
      "Periodontitis Stage I Grade A",
      "Peri-implantitis"
    ],
    optionsIq: [
      "التهاب لثة موضعي",
      "صحة لثوية سريرية (Intact أو Reduced غير لثوي)",
      "التهاب أنسجة داعمة مرحلة أولى درجة A",
      "التهاب ما حول الزرعة"
    ],
    correctIndex: 1,
    whyCorrectIq: "غياب فقدان العظم اللثوي + BOP < 10% + PPD <= 3 ملم يوصلك مباشرة لتشخيص الصحة اللثوية التامة.",
    whyWrongIq: [
      "الـ Localized gingivitis يحتاج BOP من 10 إلى 30%",
      "صحيح ومطابق للمسار العلوي في الخوارزمية",
      "لا يوجد فقدان ارتباط فلا يمكن تشخيص Stage I",
      "خاص بزرعات الأسنان فقط"
    ]
  }),
  buildQ({
    id: "q57",
    pageNumber: 10,
    topicId: "p10-t1",
    level: "clinical",
    questionEn: "During diagnostic triage why must you NOT confuse % of teeth (Extent) with % of sites (BOP)?",
    questionIq: "أثناء التسلسل التشخيصي ليش مهم ما تخلط بين نسبة الأسنان (%) ونسبة المواقع (%)؟",
    optionsEn: [
      "Because Extent of Periodontitis counts % of affected TEETH whereas BOP% and Plaque% count SITES or SURFACES across the dentition",
      "Because BOP uses 2 teeth only while Extent uses radiographs of hands",
      "Because Extent is measured on 4 surfaces while BOP is measured on 1 tooth",
      "They are actually identical values in every patient"
    ],
    optionsIq: [
      "لأن امتداد الـ Periodontitis يحسب نسبة الأسنان المصابة بينما الـ BOP يحسب نسبة المواقع والـ PI يحسب نسبة الأسطح",
      "لأن الـ BOP يفحص سنين فقط بينما الامتداد يستخدم أشعة اليد",
      "لأن الامتداد يُقاس على 4 أسطح والـ BOP على سن واحد",
      "هما نفس الرقم دائماً عند كل مريض"
    ],
    correctIndex: 0,
    whyCorrectIq: "هذا التفريق يختصر أكبر أخطاء الطلبة: Extent = عدد الأسنان المصابة ÷ الأسنان الموجودة | BOP = المواقع النازفة ÷ 6 لكل سن | PI = الأسطح الملوثة ÷ 4 لكل سن.",
    whyWrongIq: [
      "صحيح وهو خلاصة السلايد 30 مع السلايد 33 و 34",
      "معلومة خاطئة تماماً",
      "الأسطح 4 تخص الـ Plaque Index وليس الامتداد",
      "قد يكون عند المريض 80% أسنان مصابة بـ Periodontitis لكن الـ BOP <10% مثل الحالة الأولى!"
    ]
  }),
  buildQ({
    id: "q58",
    pageNumber: 10,
    topicId: "p10-t2",
    level: "precise",
    questionEn: "How many surfaces per tooth are examined to compute the Plaque Index percentage (PI %) on Slide 31?",
    questionIq: "كم سطح لكل سن ينحسب بمؤشر البلاك (Plaque Index %) بالسلايد 31؟",
    optionsEn: [
      "2 surfaces per tooth",
      "4 surfaces per tooth (Total surfaces = No. of teeth x 4)",
      "6 sites per tooth",
      "8 surfaces per tooth"
    ],
    optionsIq: [
      "سطحين لكل سن",
      "4 أسطح لكل سن (المجموع الكلي للأسطح = عدد الأسنان × 4)",
      "6 مواقع لكل سن",
      "8 أسطح لكل سن"
    ],
    correctIndex: 1,
    whyCorrectIq: "معادلة البلاك بالسلايد 31 تنص صراحة على: عدد الأسطح اللي عليها بلاك ÷ (عدد الأسنان الموجودة × 4) × 100.",
    whyWrongIq: [
      "يترك الأسطح الدهليزية واللسانية",
      "صحيح 100% — احفظ ×4 للـ Plaque و ×6 للـ BOP",
      "الـ 6 نقاط خاصة بـ BOP و PPD و CAL وليس بمؤشر البلاك هنا",
      "رقم غير مستخدم"
    ]
  }),
  buildQ({
    id: "q59",
    pageNumber: 10,
    topicId: "p10-t2",
    level: "medium",
    questionEn: "Which combination defines the clinical ENDPOINT of periodontal therapy (Slide 32)?",
    questionIq: "شنو الشروط الثلاثة اللي من توصللها نعتبر حققنا هدف العلاج النهائي (Endpoint of therapy) بالسلايد 32؟",
    optionsEn: [
      "<= 15% Plaque + < 10% BOP + No PPD > 4 mm",
      "<= 40% Plaque + < 30% BOP + PPD <= 6 mm",
      "0% Plaque + 0% BOP + extraction of all molars",
      "<= 15% Plaque + > 20% BOP + PPD = 5 mm"
    ],
    optionsIq: [
      "بلاك <= 15% + نزف BOP أقل من 10% + ماكو ولا جيب أكبر من 4 ملم",
      "بلاك <= 40% + نزف < 30% + جيب <= 6 ملم",
      "بلاك 0% + نزف 0% + قلع كل الأرحاء",
      "بلاك <= 15% + نزف > 20% + جيب 5 ملم"
    ],
    correctIndex: 0,
    whyCorrectIq: "أهداف نجاح العلاج في الشريحة 32 بالضبط هي: بلاك <= 15% و BOP < 10% وعدم وجود أي PPD > 4 mm.",
    whyWrongIq: [
      "صحيح ومطابق لجدول السلايد 32",
      "40% بلاك و 6 ملم جيب يعني فشل العلاج وبقاء المرض نشطاً",
      "هدف 0% مستحيل سريرياً وقلع كل الأرحاء غير منطقي",
      "جيب 5 ملم و BOP > 20% تعني حالة Unstable"
    ]
  }),
  buildQ({
    id: "q60",
    pageNumber: 10,
    topicId: "p10-t2",
    level: "easy",
    questionEn: "When should repeat periodontal charting be performed after initial non-surgical therapy and during stable maintenance?",
    questionIq: "شوكت نعيد رسم مخطط الجيوب اللثوية بعد العلاج الأولي وبأثناء المتابعة المستقرة (سلايد 32 و 33)؟",
    optionsEn: [
      "Every 3 days only",
      "At 3 months after initial therapy then every 3–6 months depending on stability",
      "Once every 5 years",
      "Never repeat charting after baseline"
    ],
    optionsIq: [
      "كل 3 أيام فقط",
      "بعد 3 أشهر من العلاج الأولي ثم كل 3 إلى 6 أشهر حسب استقرار الحالة",
      "مرة كل 5 سنوات",
      "ما نعيد التخطيط أبداً بعد البداية"
    ],
    correctIndex: 1,
    whyCorrectIq: "تلتئم الأنسجة بعد التنظيف العميق خلال 3 أشهر تقريباً فتُعاد القياسات بعد 3 أشهر ثم كل 3-6 أشهر حسب الاستقرار وعوامل الخطورة.",
    whyWrongIq: [
      "السبر المتكرر كل 3 أيام يخرّب التئام الارتباط الظهاري",
      "صحيح حرفياً من السلايد 32",
      "مدة طويلة جداً تسمح بانتكاس المرض بصمت",
      "المتابعة بدون تخطيط تفقدنا القدرة على كشف الانتكاس"
    ]
  }),

  // ================= PAGE 11 =================
  buildQ({
    id: "q61",
    pageNumber: 11,
    topicId: "p11-t1",
    level: "clinical",
    questionEn: "What is the complete official diagnosis for Solved Case 1 on Slide 35?",
    questionIq: "شنو التشخيص الكامل الرسمي للحالة المحلولة الأولى بالسلايد 35؟",
    optionsEn: [
      "Localized Gingivitis on Intact Periodontium",
      "Generalized Periodontitis Stage 3/4 Grade C Currently Stable Risk Factor: Poorly controlled T2DM",
      "Generalized Periodontitis Stage I Grade A Currently Unstable",
      "Necrotizing Periodontitis Stage II Grade B"
    ],
    optionsIq: [
      "التهاب لثة موضعي على عظم سليم",
      "Generalized Periodontitis Stage 3/4 Grade C وحالياً Stable وعامل الخطورة سكري نوع ثاني غير مسيطر عليه",
      "التهاب أنسجة داعمة معمم مرحلة أولى درجة A وغير مستقر",
      "التهاب أنسجة داعمة نخري مرحلة ثانية درجة B"
    ],
    correctIndex: 1,
    whyCorrectIq: "السلايد 35 يثبت كل جزء: 80% أسنان = Generalized ثم 12 ملم فقدان عظم = Stage 3/4 ثم 80÷70=1.14 مع سكري = Grade C ثم BOP<10% و PPD 2mm = Currently stable.",
    whyWrongIq: [
      "يوجد انحسار وفقدان عظم 12 ملم فمستحيل يكون Gingivitis",
      "صحيح 100% ومطابق لحل الدكتور بالسلايد 35",
      "الحالة حالياً مستقرة تماماً (PPD 2mm و BOP <10%) وخسارة العظم واصلة 12 ملم",
      "لا يوجد أي علامات نخرية"
    ]
  }),
  buildQ({
    id: "q62",
    pageNumber: 11,
    topicId: "p11-t1",
    level: "application",
    questionEn: "In Solved Case 1 what mathematical calculation gives the Grade C value before even considering diabetes?",
    questionIq: "بالحالة الأولى المحلولة شنو الناتج الرياضي لقسمة فقدان العظم على العمر اللي يثبت الـ Grade C حتى قبل ما نضيف عامل السكري؟",
    optionsEn: [
      "20% / 70 years = 0.28 (Grade B)",
      "80% / 70 years = 1.14 (> 1.0 therefore Grade C)",
      "70 years / 80% = 0.87 (Grade B)",
      "8 mm / 70 years = 0.11 (Grade A)"
    ],
    optionsIq: [
      "20% ÷ 70 سنة = 0.28 (Grade B)",
      "80% ÷ 70 سنة = 1.14 (أكبر من 1.0 إذن Grade C)",
      "70 سنة ÷ 80% = 0.87 (Grade B)",
      "8 ملم ÷ 70 سنة = 0.11 (Grade A)"
    ],
    correctIndex: 1,
    whyCorrectIq: "في أسوأ موقع فقدان العظم 80% وتقسيمه على عمر المريض 70 سنة يساوي 1.14 وهي > 1.0 (Grade C) ويؤكده أيضاً السكري غير المسيطر عليه.",
    whyWrongIq: [
      "20% كانت نسبة البلاك وليست فقدان العظم!",
      "صحيح حرفياً من الإثبات الرياضي في الشريحة 35",
      "المعادلة تقسم فقدان العظم على العمر وليس العكس",
      "يجب استخدام النسبة المئوية (%) لفقدان العظم وليس المليمتر"
    ]
  }),
  buildQ({
    id: "q63",
    pageNumber: 11,
    topicId: "p11-t1",
    level: "hard",
    questionEn: "How can Solved Case 1 simultaneously be Grade C (rapid historical rate) AND Currently Stable?",
    questionIq: "شلون ممكن بالحالة الأولى تكون الدرجة Grade C (أخطر درجة) وبنفس الوقت الحالة اليوم Currently Stable؟",
    optionsEn: [
      "Because Stage and Grade measure cumulative past destruction and susceptibility whereas Status measures current clinical inflammation (BOP & PPD)",
      "Because Grade C automatically converts every patient into Stable status",
      "Because diabetic patients never bleed on probing",
      "It is an error; Grade C patients must always be Unstable"
    ],
    optionsIq: [
      "لأن الـ Stage و Grade يقيسان التدمير التراكمي السابق وسرعته بينما الـ Status يقيس نشاط الالتهاب الحالي (BOP و PPD)",
      "لأن الـ Grade C يحول كل المرضى تلقائياً إلى حالة مستقرة",
      "لأن مرضى السكري ما ينزفون عند السبر أبداً",
      "هذا خطأ ومستحيل مريض Grade C يكون مستقر"
    ],
    correctIndex: 0,
    whyCorrectIq: "هذا بالضبط الدرس السريري الرائع من الحالة 1: التاريخ المرضي (12 ملم و 80% وبنسبة 1.14 مع سكري) يبقى Stage 3/4 Grade C لكن التزامه بالعناية والزيارات الدورية جعل BOP <10% و PPD 2 ملم يعني حالياً مستقر.",
    whyWrongIq: [
      "صحيح وهو الفهم العميق لفلسفة تصنيف 2017",
      "الدرجة والحالة متغيران مستقلان بالتصنيف",
      "السكري يزيد النزف والالتهاب إذا تُرك بدون تنظيف",
      "بالعكس تماماً: هذا هدف علاجنا لكل مريض Stage III/IV أن نوصله لحالة Stable"
    ]
  }),

  // ================= PAGE 12 =================
  buildQ({
    id: "q64",
    pageNumber: 12,
    topicId: "p12-t1",
    level: "clinical",
    questionEn: "What is the complete official diagnosis for Solved Case 2 on Slide 36?",
    questionIq: "شنو التشخيص الرسمي الكامل للحالة الثانية المحلولة بالسلايد 36؟",
    optionsEn: [
      "Generalized Periodontitis Stage 4 Grade C Currently Unstable (No recognized risk factor)",
      "Localized Gingivitis Grade A Currently Stable (Risk Factor: Pregnancy)",
      "Generalized Periodontitis Stage II Grade B Currently In Remission",
      "Peri-implantitis Stage 4 Grade C (Risk Factor: Heavy Smoking)"
    ],
    optionsIq: [
      "Generalized Periodontitis Stage 4 Grade C وحالياً Unstable وبدون عامل خطورة معتمد",
      "التهاب لثة موضعي درجة A مستقر مع عامل خطورة الحمل",
      "التهاب أنسجة داعمة معمم مرحلة ثانية درجة B بحالة هدأة",
      "التهاب ما حول الزرعة مرحلة رابعة مع تدخين كثيف"
    ],
    correctIndex: 0,
    whyCorrectIq: "الحالة 2 مريضة 30 سنة عندها فقدان عظم 90% بالثلث الذروي وفقدان أسنان من الحركة = Stage 4 و 90÷30 = 3.0 = Grade C وجيوب >5mm مع 80% BOP = Unstable وبدون تدخين أو سكري.",
    whyWrongIq: [
      "صحيح حرفياً من الشريحة 36",
      "فقدان العظم 90% والجيوب >5 ملم تنفي اللثة السليمة والـ Gingivitis",
      "الوصول للثلث الذروي يعني Stage 4 والجيوب >5 ملم يعني Unstable",
      "المريضة غير مدخنة والأسنان طبيعية"
    ]
  }),
  buildQ({
    id: "q65",
    pageNumber: 12,
    topicId: "p12-t1",
    level: "application",
    questionEn: "Calculate the % Bone Loss / Age ratio for Solved Case 2 (90% bone loss at age 30) and identify the resulting Grade.",
    questionIq: "احسب نسبة (% Bone loss ÷ Age) للحالة الثانية (فقدان عظم 90% بعمر 30 سنة) وحدد الدرجة الناتجة؟",
    optionsEn: [
      "30 / 90 = 0.33 -> Grade B",
      "90 / 30 = 3.0 (> 1.0 -> Grade C)",
      "90 - 30 = 60 -> Grade B",
      "90 / 30 = 0.20 -> Grade A"
    ],
    optionsIq: [
      "30 ÷ 90 = 0.33 -> Grade B",
      "90 ÷ 30 = 3.0 (أكبر من 1.0 إذن Grade C)",
      "90 - 30 = 60 -> Grade B",
      "90 ÷ 30 = 0.20 -> Grade A"
    ],
    correctIndex: 1,
    whyCorrectIq: "90% تقسيم 30 سنة يساوي 3.0 وهي أكبر بثلاث مرات من حد 1.0 فالتدمير فائق السرعة Grade C.",
    whyWrongIq: [
      "عكس البسط والمقام يعطي 0.33 وهو خطأ متكرر",
      "صحيح 100% من الحل بالسلايد 36",
      "المعادلة قسمة وليست طرح",
      "ناتج القسمة الصحيح هو 3.0 وليس 0.20"
    ]
  }),
  buildQ({
    id: "q66",
    pageNumber: 12,
    topicId: "p12-t1",
    level: "hard",
    questionEn: "Comparing Solved Case 1 and Solved Case 2 which crucial difference correctly summarizes their Risk Factors and Status?",
    questionIq: "بالمقارنة بين الحالتين المحلولتين 1 و 2 يا جملة تلخص بدقة الفرق بعوامل الخطورة والـ Status؟",
    optionsEn: [
      "Case 1 is Currently Stable despite poorly controlled T2DM whereas Case 2 is Currently Unstable with no recognized Grade risk modifier",
      "Case 1 is Unstable due to smoking whereas Case 2 is Stable due to pregnancy",
      "Both cases are Stage I and Grade A",
      "Both cases require smoking cessation counseling"
    ],
    optionsIq: [
      "الحالة الأولى Currently Stable رغم وجود السكري غير المنضبط بينما الثانية Currently Unstable بدون عامل خطورة معتمد",
      "الحالة الأولى Unstable بسبب التدخين بينما الثانية Stable بسبب الحمل",
      "الحالتان كلاهما مرحلة أولى ودرجة A",
      "الحالتان تحتاجان إيقاف التدخين"
    ],
    correctIndex: 0,
    whyCorrectIq: "الحالة 1 (رجل 70 سنة) هادئة حالياً Stable لكن عنده سكري غير مسيطر عليه كعامل خطورة بينما الحالة 2 (شابة 30 سنة) نشطة ومدمرة Unstable ولا يوجد عندها سكري أو تدخين والحمل لا يُدرج كعامل خطورة بالـ Grade.",
    whyWrongIq: [
      "صحيح — خلاصة المقارنة الذكية للـ 37 سلايد",
      "المعلومتان معكوستان ومغلوطتان تماماً",
      "الحالتان كلتاهما بمراحل متقدمة (Stage 3/4 و Stage 4) ودرجة Grade C",
      "كلا المريضين في السلايدين لم يدخنا أبداً (Never smoker)"
    ]
  })
];
