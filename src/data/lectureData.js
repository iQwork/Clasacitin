export const ACADEMY_PAGES = [
  {
    pageNumber: 1,
    slideRangeLabel: "Slides 1–3",
    titleAr: "الافتتاحية الأكاديمية والحالة السريرية الأولى",
    titleEn: "Academic Opening, Lecture Title & Opening Clinical Case 1 (Slides 1–3)",
    topics: [
      {
        id: "p1-t1",
        indexLabel: "الموضوع 1 · شرائح 1–2",
        titleEn: "Welcome to Periodontology & Lecture Title (Classification of Periodontal Disease)",
        titleAr: "الافتتاحية الترحيبية وعنوان المحاضرة: تصنيف أمراض اللثة والأنسجة الداعمة",
        simId: "p1-intro-consult",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): بيئة عيادة أمراض اللثة والتواصل السريري",
        segments: [
          {
            enHtml: `<h4>Slide 1 — Welcome Banner</h4>
              <p><strong>DENTISTRY:</strong> MORE THAN A PROFESSION · A SERVICE TO PEOPLE | PEOPLE · SCIENCE · PROGRESS</p>
              <p><mark class="hl-func" data-pair="1">Welcome TO A NEW ACADEMIC YEAR</mark> — أهلاً وسهلاً بطلبتنا الأعزاء مع بداية عام دراسي جديد ... نبدأ معاً رحلة جديدة من العلم والتطور والطموح</p>
              <ul>
                <li><mark class="hl-func" data-pair="2">LEARN New Knowledge · IMPROVE Your Skills · BUILD Your Future · MAKE A DIFFERENCE In People's Lives</mark></li>
                <li>KNOWLEDGE TODAY &gt; SKILLS TOMORROW &gt; A HEALTHIER SOCIETY</li>
                <li>Great Students · Brighter Futures | Knowledge · Skills · Discipline · Better Dentists · Brighter Futures</li>
                <li><mark class="hl-class" data-pair="3">Core Books: PERIODONTOLOGY · DENTAL IMPLANTS · ORAL SURGERY · CLINICAL DENTISTRY</mark></li>
                <li>New Year · New Goals · Same Passion | Good Dentists · Better People | The Journey Starts Here ...</li>
                <li><strong>Dr. Talib Ali Al-Mousawi</strong> — PERIODONTIST | EDUCATOR | LIFE-LONG LEARNER | TOGETHER FOR A BETTER TOMORROW</li>
              </ul>
              <h4>Slide 2 — Lecture Title</h4>
              <p><mark class="hl-def" data-pair="4">Classification of Periodontal disease:</mark><br /><strong>Dr. Talib Almosawi</strong> — Ph.D. in Periodontics</p>`,
            iqHtml: `<span class="iq-speaker-label">الدكتور كاعد يشرحلك بأول دقيقة بالمحاضرة:</span>
              <p>أهلاً بيك يا دكتور ببداية سنة دراسية جديدة ومليانة شغف <mark class="hl-func" data-pair="1">الدكتور طالب الموسوي يفتتح محاضرة الـ Periodontology بترحيب كلش لطيف للطلبة</mark> ويذكرك إنو طب الأسنان مو بس مهنة تاخذ بيها راتب بل هو خدمة إنسانية حقيقية</p>
              <p>شوف التدرج الحلو بالبوستر الأول: <mark class="hl-func" data-pair="2">تتعلم معلومة جديدة اليوم وتطور مهاراتك بالعيادة وتبني مستقبلك حتى تسوي فرق حقيقي بحياة الناس ومجتمع صحي أكثر</mark> وهاي كلها مترابطة ويه <mark class="hl-class" data-pair="3">الأفرع الأربعة الأساسية اللي تشوفها على الكتب: علم أمراض اللثة وزراعة الأسنان وجراحة الفم وطب الأسنان السريري</mark></p>
              <p>وبعدها بالسلايد الثاني نطب مباشرة بصلب موضوعنا اليوم: <mark class="hl-def" data-pair="4">تصنيف أمراض اللثة والأنسجة الداعمة (Classification of Periodontal disease)</mark> وراح تبدي المحاضرة بأسلوب كلش ذكي يحطك گدام حالتين سريريتين بالعيادة قبل لا يشرحلك القواعد حتى يشد انتباهك وتعرف ليش نحتاج التصنيف الجديد</p>`
          }
        ],
        review: {
          simpleWay: "السلايد الأول والثاني همة مفتاح المحاضرة الدكتور يرحب بيك كطبيب أسنان مستقبلي ويدخلك لعنوان محاضرة تصنيف أمراض اللثة (Classification of Periodontal disease) اللي تعتمد على الفحص السريري الدقيق",
          focusPoints: [
            "طب الأسنان رسالة إنسانية تجمع بين Knowledge و Skills و Discipline",
            "المجالات السريرية الأربعة بالافتتاحية هي Periodontology و Dental Implants و Oral Surgery و Clinical Dentistry",
            "عنوان المحاضرة الرئيسي هو Classification of Periodontal disease للدكتور طالب الموسوي Ph.D. in Periodontics"
          ],
          terms: [
            { en: "Periodontology", iq: "العلم المختص بدراسة وتشخيص وعلاج اللثة والأنسجة الداعمة للسن من عظم وأربطة" },
            { en: "Periodontist", iq: "طبيب الأسنان الاختصاصي بأمراض اللثة وجراحتها وزراعة الأسنان" }
          ],
          compare: {
            title: "بين العلم النظري والتطبيق السريري",
            aLabel: "Knowledge Today",
            aText: "فهمك الدقيق لقواعد تصنيف 2017 والأرقام التشخيصية اليوم",
            bLabel: "Skills Tomorrow",
            bText: "تطبيقك الصحيح بالعيادة على المريض وتحديد الخطة العلاجية السليمة"
          }
        }
      },
      {
        id: "p1-t2",
        indexLabel: "الموضوع 2 · شريحة 3",
        titleEn: "Clinical Case 1 (Pre-Lecture Challenge): 70-Year-Old Diabetic Male",
        titleAr: "الحالة السريرية الأولى (تحدي التشخيص): رجل عمره 70 سنة مصاب بالسكري",
        simId: "p1-case1-recession",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): الحالة الأولى انحسار لثوي 8 ملم وعمر 70 سنة",
        segments: [
          {
            enHtml: `<h4>Slide 3 — Clinical Case 1</h4>
              <p><strong>History:</strong></p>
              <ul>
                <li><mark class="hl-num" data-pair="1">70-year-old male, regular attender</mark></li>
                <li><mark class="hl-cause" data-pair="2">Poorly controlled diabetic, never smoker</mark></li>
                <li>Manual brushes x2/day, no interdental cleaning</li>
                <li><mark class="hl-warn" data-pair="3">Previous tooth loss due to periodontal disease</mark></li>
                <li>Poorly controlled type 2 diabetic</li>
              </ul>
              <p><strong>Examination:</strong></p>
              <ul>
                <li>Plaque score <mark class="hl-num" data-pair="4">20%</mark></li>
                <li>BOP <mark class="hl-func" data-pair="5">&lt;10% of sites</mark></li>
                <li>Obvious interdental recession affecting <mark class="hl-class" data-pair="6">80% of teeth</mark></li>
                <li>PPD (<mark class="hl-num" data-pair="7">2 mm for all teeth</mark>)</li>
                <li>Recession (worst site = <mark class="hl-num" data-pair="8">8 mm</mark>)</li>
              </ul>
              <p><strong>Diagnostic Questions:</strong></p>
              <ul>
                <li>Diagnosis, extent ?</li>
                <li><mark class="hl-exam" data-pair="9">Staging ? (8 mm + 2 mm PPD + 2 mm biologic width)</mark></li>
                <li><mark class="hl-exam" data-pair="10">Grading ? (80% bone loss)</mark></li>
                <li>Status?</li>
                <li>Risk factor?</li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">شوف دكتور هاي أول حالة يختبرنا بيها الدكتور قبل ما يشرح القواعد:</span>
              <p>جاك للعيادة <mark class="hl-num" data-pair="1">رجّال حجي عمره 70 سنة يراجع عيادة الأسنان بانتظام</mark> بس عنده مشكلة جبيرة بالتاريخ المرضي: <mark class="hl-cause" data-pair="2">عنده سكري نوع ثاني غير مسيطر عليه (Poorly controlled type 2 diabetic) وهو بحياته ما مدخن</mark> ويفرج مرتين باليوم بفرشة عادية بس ما ينظف بين الأسنان ومسبقا <mark class="hl-warn" data-pair="3">فاقد أسنان بسبب مرض اللثة</mark></p>
              <p>من فحصت حلگه شفت الصورة اللي گدامك: أسنان جذورها مكشوفة بشكل واضح بس اللثة وردية وما تنزف هواي! شوف الأرقام: <mark class="hl-num" data-pair="4">نسبة البلاك 20%</mark> و<mark class="hl-func" data-pair="5">النزف عند السبر BOP أقل من 10%</mark> والانحسار اللثوي بين الأسنان مبين على <mark class="hl-class" data-pair="6">80% من الأسنان</mark> و<mark class="hl-num" data-pair="7">عمق الجيب PPD لكل الأسنان بس 2 ملم</mark> لكن <mark class="hl-num" data-pair="8">أسوأ مكان للانحسار واصل 8 ملم</mark></p>
              <p>المطلوب منك تفكر ويه الدكتور بهالخمس أسئلة واللي راح نجاوبها بالتفصيل بنهاية المحاضرة: شنو التشخيص والامتداد؟ شلون تحسب <mark class="hl-exam" data-pair="9">المرحلة (Staging) من خلال جمع 8 ملم انحسار + 2 ملم جيب + 2 ملم عرض بايولوجي = 12 ملم فقدان عظم</mark>؟ وشلون تحسب <mark class="hl-exam" data-pair="10">الدرجة (Grading) وعندك 80% فقدان عظم</mark>؟ وشنو الحالة الحالية وعامل الخطورة؟ لا تستعجل بنهاية المحاضرة راح تحلها بعينك مغمضة</p>`
          }
        ],
        review: {
          simpleWay: "مريض عمره 70 سنة عنده سكري غير مسيطر عليه وانحسار 8 ملم على 80% من الأسنان لكن PPD بس 2 ملم و BOP أقل من 10% يعني التهاب خامل حالياً رغم خسارة العظم الجبيرة",
          focusPoints: [
            "الانحسار يصيب 80% من الأسنان يعني الامتداد Generalized (أكثر من 30%)",
            "حساب فقدان العظم السريري هنا يجمع 8 mm recession + 2 mm PPD + 2 mm biologic width = 12 mm",
            "نسبة BOP أقل من 10% و PPD يساوي 2 mm تعني الحالة الحالية Stable رغم خطورة المراحل السابقة",
            "عامل الخطورة المؤكد هو Poorly controlled type 2 diabetic بينما المريض Never smoker"
          ],
          terms: [
            { en: "Regular attender", iq: "مراجع ملتزم يجي للفحص الدوري بانتظام وهذا يفسر استقرار اللثة حالياً" },
            { en: "Biologic width (~2 mm)", iq: "المسافة التشريحية الثابتة للارتباط النسيجي فوق العظم ونضيفها لحساب موقع العظم الحقيقي" }
          ],
          compare: {
            title: "ليش الجيب صغير (2 mm) بس الخسارة جبيرة؟",
            aLabel: "PPD = 2 mm",
            aText: "الجيوب الحالية ضحلة بدون التهاب نشط لأن اللثة انحسرت لجوّه",
            bLabel: "Recession = 8 mm",
            bText: "اللثة نازلة وكاشفة الجذر فالفقدان الحقيقي CAL كبير جداً (10 ملم) والعظم خسران 12 ملم"
          }
        }
      }
    ]
  },
  {
    pageNumber: 2,
    slideRangeLabel: "Slides 4–5",
    titleAr: "الحالة السريرية الثانية والإطار العام لتصنيف 2017",
    titleEn: "Opening Clinical Case 2 & Master 2017 Classification Overview (Slides 4–5)",
    topics: [
      {
        id: "p2-t1",
        indexLabel: "الموضوع 3 · شريحة 4",
        titleEn: "Clinical Case 2 (Pre-Lecture Challenge): 30-Year-Old Pregnant Female",
        titleAr: "الحالة السريرية الثانية (تحدي التشخيص): مريضة عمرها 30 سنة حامل",
        simId: "p2-case2-mobility",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): الحالة الثانية فقدان عظم 90% وجيوب > 5 ملم",
        segments: [
          {
            enHtml: `<h4>Slide 4 — Clinical Case 2</h4>
              <p><strong>History:</strong></p>
              <ul>
                <li><mark class="hl-num" data-pair="1">30-year-old female, symptomatic attender</mark></li>
                <li><mark class="hl-diff" data-pair="2">Pregnant with no other relevant medical history, never smoker</mark></li>
                <li>Manual brushes x1/day</li>
                <li><mark class="hl-warn" data-pair="3">Previous loss of teeth due to excessive mobility</mark></li>
              </ul>
              <p><strong>Examination:</strong></p>
              <ul>
                <li>Plaque score <mark class="hl-num" data-pair="4">70%</mark></li>
                <li>BOP <mark class="hl-warn" data-pair="5">80% of sites</mark></li>
                <li>Obvious loss of interdental papillae</li>
                <li>PPD (<mark class="hl-warn" data-pair="6">&gt; 5 mm for all teeth</mark>)</li>
                <li>CAL ?</li>
              </ul>
              <p><strong>Radiograph &amp; Diagnostic Questions:</strong></p>
              <ul>
                <li>Clinical photo &amp; Panoramic radiograph (OPG) showing severe generalized bone loss</li>
                <li>Diagnosis, extent ?</li>
                <li><mark class="hl-exam" data-pair="7">Staging ? (Radiographic bone loss at apical 1/3 and apex)</mark></li>
                <li><mark class="hl-exam" data-pair="8">Grading ? (90% bone loss in some teeth)</mark></li>
                <li>Status? (<mark class="hl-warn" data-pair="9">PPD &gt; 5 + 80% BOP</mark>)</li>
                <li>Risk factor?</li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">ركزلي على هاي الحالة الثانية لأنها عكس الأولى تماماً بالنشاط والعمر:</span>
              <p>اجتنا <mark class="hl-num" data-pair="1">بنية شابة عمرها 30 سنة بس ما تجي للعيادة إلا من يوجعها شي (Symptomatic attender)</mark> وهي <mark class="hl-diff" data-pair="2">حامل وما عدها أي أمراض مزمنة أخرى ولا تدخن</mark> تفرج مرة واحدة باليوم وسبق إن <mark class="hl-warn" data-pair="3">خسرت أسنان بسبب الحركة الشديدة (Excessive mobility)</mark></p>
              <p>بالفحص السريري الوضع ملتهب كلش مثل ما تشوف بالصورة والأشعة البانورامية: <mark class="hl-num" data-pair="4">البلاك واصل 70%</mark> و<mark class="hl-warn" data-pair="5">النزف عند السبر 80% من المواقع</mark> والحليمات اللثوية بين الأسنان ضايعة و<mark class="hl-warn" data-pair="6">كل الأسنان بيها جيوب عميقة أكبر من 5 ملم</mark></p>
              <p>شوف الدلائل اللي تنطينا الجواب بالأشعة: <mark class="hl-exam" data-pair="7">ذوبان العظم بالأشعة واصل للثلث الذروي وقمة الجذر (Apical 1/3 and apex)</mark> يعني أكيد المرحلة الرابعة! و<mark class="hl-exam" data-pair="8">فقدان العظم واصل 90% ببعض الأسنان</mark> وبعمر صغير 30 سنة يعني تدمير سريع جداً! و<mark class="hl-warn" data-pair="9">لأن الجيوب أكبر من 5 ملم والنزف 80%</mark> فأكيد حالتها غير مستقرة أبداً (Unstable) والحمل لوحده مو من عوامل الخطورة المعتمدة بالتصنيف مثل السكري والتدخين</p>`
          }
        ],
        review: {
          simpleWay: "شابة 30 سنة حامل بدون أمراض ثانية ولا تدخين لكن عدها 90% فقدان عظم واصل لقمة الجذر وجيوب >5 ملم ونزف 80% يعني مرض نشط وشديد ومتسارع جداً",
          focusPoints: [
            "Symptomatic attender معناها تراجع فقط عند الألم وهذا يفسر وصول البلاك إلى 70%",
            "خسارة الأسنان سابقاً بسبب Excessive mobility وذوبان العظم بالـ Apical 1/3 يثبتون Stage 4",
            "نسبة 90% bone loss تقسيم العمر 30 سنة تساوي 3.0 وهي أكبر من 1.0 يعني Grade C",
            "انتبه للمصيدة: الحمل مو من عوامل الخطورة الأساسية المعتمدة مثل Poorly controlled diabetes و Smoking"
          ],
          terms: [
            { en: "Symptomatic attender", iq: "المراجع اللي ما يجي للطبيب للفحص الدوري وإنما فقط من يصير عنده ألم أو مشكلة" },
            { en: "Loss of interdental papillae", iq: "ذوبان المثلث اللثوي بين الأسنان وظهور فراغات سوداء نتيجة تدمير العظم والأنسجة" }
          ],
          compare: {
            title: "مقارنة سريعة بين الحالتين (Slide 3 vs Slide 4)",
            aLabel: "الحالة الأولى (70 سنة)",
            aText: "BOP < 10% و PPD 2 mm يعني حالياً Stable لكن عنده سكري غير مسيطر عليه",
            bLabel: "الحالة الثانية (30 سنة)",
            bText: "BOP 80% و PPD > 5 mm يعني حالياً Unstable وبدون Risk factor محدد"
          }
        }
      },
      {
        id: "p2-t2",
        indexLabel: "الموضوع 4 · شريحة 5",
        titleEn: "Classification of Periodontal Diseases and Conditions (2017) — Four Main Pillars",
        titleAr: "التصنيف العالمي لعام 2017 لأمراض وحالات ما حول الأسنان (الأقسام الأربعة)",
        simId: "p2-class-2017-map",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): مقارنة تشريحية وأشعة حقيقية لأقسام تصنيف 2017 الأربعة",
        segments: [
          {
            enHtml: `<h4>Slide 5 — Classification of periodontal diseases and conditions (2017):</h4>
              <ol>
                <li><strong><mark class="hl-class" data-pair="1">Periodontal health and gingival diseases and conditions</mark></strong>
                  <ol type="a">
                    <li>Periodontal health and gingival health</li>
                    <li>Dental biofilm induced gingivitis</li>
                    <li>Non-dental biofilm induced gingival disease</li>
                  </ol>
                </li>
                <li><strong><mark class="hl-class" data-pair="2">Periodontitis</mark></strong>
                  <ol type="a">
                    <li>Periodontitis</li>
                    <li>Necrotizing periodontal diseases</li>
                    <li>Periodontitis as a manifestation of systemic disease</li>
                  </ol>
                </li>
                <li><strong><mark class="hl-class" data-pair="3">Other conditions affecting the periodontium</mark></strong>
                  <ol type="a">
                    <li>Periodontal abscess and endodontic periodontal lesions</li>
                    <li>Mucogingival deformity and conditions</li>
                    <li>Traumatic occlussal force</li>
                    <li>Tooth and prosthetic related factors</li>
                  </ol>
                </li>
                <li><strong><mark class="hl-class" data-pair="4">Peri-implant disease and conditions</mark></strong>
                  <ol type="a">
                    <li>Peri- implant health</li>
                    <li>Peri-implant mucositis</li>
                    <li>Peri-implantitis</li>
                    <li>Peri-implant soft and hard tissues deficiency</li>
                  </ol>
                </li>
              </ol>`,
            iqHtml: `<span class="iq-speaker-label">هسه وصلنا للخارطة الرئيسية مال تصنيف 2017 العالمي حفظها مثل اسمك:</span>
              <p>التصنيف الجديد سنة 2017 قسم كل أمراض وحالات اللثة وما حول الأسنان والزرعات إلى 4 أبواب رئيسية واضحة ومرتبة:</p>
              <p><mark class="hl-class" data-pair="1">الباب الأول: صحة اللثة والأنسجة الداعمة وأمراض اللثة السطحية</mark> وبيه 3 فروع: أولا الصحة التامة ثانيا التهاب اللثة المسبب بالبلاك (Dental biofilm) ثالثا أمراض اللثة اللي مو سببها البلاك (مثل الفيروسات أو الحساسية أو الوراثة)</p>
              <p><mark class="hl-class" data-pair="2">الباب الثاني: التهاب الأنسجة الداعمة (Periodontitis)</mark> وبيه 3 فروع: أولا التهاب الأنسجة الداعمة الاعتيادي (اللي راح نقسمه مراحل ودرجات) ثانيا الأمراض النخرية (Necrotizing) ثالثا التهاب الأنسجة الداعمة كمظهر لمرض جهازي بالجسم</p>
              <p><mark class="hl-class" data-pair="3">الباب الثالث: حالات أخرى تؤثر على الأنسجة الداعمة</mark> وبيها 4 فروع: الخراج اللثوي وآفات العصب واللثة المشتركة وتشوهات المخاطية واللثة وقوة الإطباق الرضية والعوامل المتعلقة بالسن والتركيبات الصناعية</p>
              <p><mark class="hl-class" data-pair="4">الباب الرابع (الجديد والمهم): أمراض وحالات ما حول زراعة الأسنان</mark> وبيه 4 فروع: صحة ما حول الزرعة والتهاب المخاطية حول الزرعة (بدون ذوبان عظم) والتهاب الأنسجة حول الزرعة (مع ذوبان عظم) ونقص الأنسجة الرخوة والصلبة حول الزرعة</p>`
          }
        ],
        review: {
          simpleWay: "تصنيف 2017 يتكون من 4 أبواب كبار: 1 صحة اللثة والـ Gingivitis بنوعيه 2 الـ Periodontitis بثلاث صور 3 حالات أخرى مثل الخراج والإطباق والتركيبات 4 قسم كامل جديد لزراعة الأسنان (Peri-implant)",
          focusPoints: [
            "الباب الأول يفرق بين التهاب اللثة المسبب بالـ Dental biofilm والغير مسبب بالـ Biofilm",
            "الباب الثاني يجمع الـ Chronic و Aggressive سابقاً تحت اسم واحد هو Periodontitis",
            "الباب الثالث يضم Abscess و Endo-perio و Mucogingival deformity و Traumatic occlusal force و Prosthetic factors",
            "الباب الرابع خاص بـ Peri-implant diseases وأضافوا بيه صحة الزرعة ونقص الأنسجة حولها"
          ],
          terms: [
            { en: "Dental biofilm induced gingivitis", iq: "التهاب اللثة السطحي اللي سببه الرئيسي تجمع طبقة البلاك البكتيرية" },
            { en: "Peri-implantitis", iq: "التهاب الأنسجة حول الزرعة مع ذوبان بالعظم الساند للزرعة" }
          ],
          compare: {
            title: "الفرق الجوهري بالباب الرابع بين التهاب اللثة حول الزرعة والتهاب ما حول الزرعة",
            aLabel: "Peri-implant mucositis",
            aText: "التهاب ونزف بالنسيج الرخو حول الزرعة فقط بدون أي فقدان للعظم",
            bLabel: "Peri-implantitis",
            bText: "التهاب بالنسيج الرخو ويصاحبه فقدان تدريجي بالعظم المحيط بالزرعة"
          }
        }
      }
    ]
  },
  {
    pageNumber: 3,
    slideRangeLabel: "Slides 6–10",
    titleAr: "تفصيل تصنيف 2017 ومقارنة تصنيف 1999 بأشكال التهاب الأنسجة الداعمة",
    titleEn: "Detailed 2017 Categories, 1999 Classification & Forms of Periodontitis (Slides 6–10)",
    topics: [
      {
        id: "p3-t1",
        indexLabel: "الموضوع 5 · شرائح 6–8",
        titleEn: "Slide-by-Slide Breakdown of 2017 Classification (Categories 1, 2, 3 & 4)",
        titleAr: "التفصيل الشرائحي لأقسام تصنيف 2017 الأربعة (الشرائح 6 و 7 و 8)",
        simId: "p3-implant-abscess",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): التهاب ما حول الزرعة والخراج اللثوي وآفة العصب",
        segments: [
          {
            enHtml: `<h4>Slide 6 — Category 1</h4>
              <p><strong>Classification of periodontal diseases and conditions (2017):</strong></p>
              <p><strong><mark class="hl-class" data-pair="1">1. Periodontal health and gingival diseases and conditions</mark></strong></p>
              <ol type="a">
                <li>Periodontal health and gingival health</li>
                <li>Dental biofilm induced gingivitis</li>
                <li>Non-dental biofilm induced gingival disease</li>
              </ol>
              <h4>Slide 7 — Categories 2 &amp; 3</h4>
              <p><strong><mark class="hl-class" data-pair="2">2. Periodontitis</mark></strong></p>
              <ol type="a">
                <li>Periodontitis</li>
                <li>Necrotizing periodontal diseases</li>
                <li>Periodontitis as a manifestation of systemic disease</li>
              </ol>
              <p><strong><mark class="hl-class" data-pair="3">3. Other conditions affecting the periodontium</mark></strong></p>
              <ol type="a">
                <li>Periodontal abscess and endodontic periodontal lesions</li>
                <li>Mucogingival deformity and conditions</li>
                <li>Traumatic occlussal force</li>
                <li>Tooth and prosthetic related factors</li>
              </ol>
              <h4>Slide 8 — Category 4</h4>
              <p><strong><mark class="hl-class" data-pair="4">4. Peri-implant disease and conditions</mark></strong></p>
              <ol type="a">
                <li>Peri- implant health</li>
                <li>Peri-implant mucositis</li>
                <li>Peri-implantitis</li>
                <li>Peri-implant soft and hard tissues deficiency</li>
              </ol>`,
            iqHtml: `<span class="iq-speaker-label">بالشرائح 6 و 7 و 8 الدكتور يفصلنا كل باب بوحدة حتى يثبت ببالنا:</span>
              <p>بالشريحة 6 يأكد على <mark class="hl-class" data-pair="1">القسم الأول: صحة اللثة والأمراض اللثوية</mark> واللي يشمل الصحة الكاملة أو الالتهاب بسبب البلاك أو الأمراض اللثوية غير البلاكية</p>
              <p>بالشريحة 7 يجمع <mark class="hl-class" data-pair="2">القسم الثاني (Periodontitis)</mark> ويه <mark class="hl-class" data-pair="3">القسم الثالث (الحالات الأخرى المؤثرة على اللثة والعظم)</mark> مثل الخراج اللثوي (Periodontal abscess) وآفات اللب واللثة (Endodontic periodontal lesions) ومشاكل الغشاء المخاطي واللثة مثل الانحسار وقوة العض الزائدة (Traumatic occlusal force) وأخطاء الحشوات والتيجان الضاغطة على اللثة (Tooth and prosthetic related factors)</p>
              <p>وبالشريحة 8 يختم بـ <mark class="hl-class" data-pair="4">القسم الرابع الخاص بزراعة الأسنان</mark> واللي يميز بين صحة الزرعة والتهاب اللثة حولها والتهاب العظم حولها ونقص الأنسجة</p>`
          }
        ],
        review: {
          simpleWay: "الشرائح 6 و 7 و 8 تراجع نفس الأقسام الأربعة لتصنيف 2017 بشكل مركز وتبرز أهمية مشاكل التركيبات والإطباق والخراج اللثوي وطبقة ما حول الزرعات",
          focusPoints: [
            "القسم 1 فيه 3 فروع والقسم 2 فيه 3 فروع",
            "القسم 3 فيه 4 فروع تبدأ بالخراج وآفات العصب وتنتهي بالعوامل السنية والتركيبات",
            "القسم 4 فيه 4 فروع تبدأ بالصحة وتنتهي بنقص الأنسجة الرخوة والصلبة حول الزرعة"
          ],
          terms: [
            { en: "Endodontic periodontal lesions", iq: "آفات مشتركة يتصل بيها التهاب عصب السن ويه الجيب اللثوي" },
            { en: "Traumatic occlusal force", iq: "قوة إطباق أو عض زائدة تفوق قدرة تحمل الرباط السني فتؤذي الأنسجة الداعمة" }
          ],
          compare: {
            title: "عوامل اللثة غير المرتبطة بالبلاك vs عوامل التركيبات",
            aLabel: "Non-dental biofilm (Cat. 1c)",
            aText: "أمراض تصيب اللثة مو بسبب البلاك مثل العدوى الفيروسية أو الفطرية أو المناعية",
            bLabel: "Tooth & prosthetic factors (Cat. 3d)",
            bText: "حشوات بارزة (Overhanging) أو تيجان تخترق العرض البايولوجي فتجمع البلاك وتؤذي اللثة"
          }
        }
      },
      {
        id: "p3-t2",
        indexLabel: "الموضوع 6 · شرائح 9–10",
        titleEn: "1999 Classification vs 2017 Consensus Forms of Periodontitis",
        titleAr: "تصنيف 1999 القديم مقارنة بأشكال التهاب الأنسجة الداعمة في تصنيف 2017 (الشرائح 9–10)",
        simId: "p3-necrotizing-forms",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): التهاب اللثة النخري (Necrotizing) وأشكال Periodontitis",
        segments: [
          {
            enHtml: `<h4>Slide 9 — 1999 Classification</h4>
              <p><mark class="hl-diff" data-pair="1">In 1999 the periodontitis were classified in to:</mark></p>
              <ol type="I">
                <li><strong>Chronic periodontitis:</strong></li>
                <li><strong>Aggressive periodontitis: ( A.P.)</strong>
                  <ol type="A">
                    <li>Localized (confined to molars and incisors)</li>
                    <li>Generalized</li>
                  </ol>
                </li>
              </ol>
              <h4>Slide 10 — FORMS OF PERIODONTITIS (2017 Consensus)</h4>
              <ol>
                <li><strong><mark class="hl-class" data-pair="2">Necrotizing Periodontal Diseases</mark></strong> (Herrera et al. 2018)
                  <ol type="a">
                    <li>Necrotizing Gingivitis</li>
                    <li>Necrotizing Periodontitis</li>
                    <li>Necrotizing Stomatitis</li>
                  </ol>
                </li>
                <li><strong><mark class="hl-cause" data-pair="3">Periodontitis as Manifestation of Systemic Diseases</mark></strong> (Jepsen, Caton et al. 2018 Consensus Rept | Albandar et al. 2018)
                  <p><em>Classification of these conditions should be based on the primary systemic disease according to the International Statistical Classification of Diseases and Related Health Problems (ICD) codes</em></p>
                </li>
                <li><strong><mark class="hl-exam" data-pair="4">Periodontitis</mark></strong> (Fine et al. 2018 | Needleman et al. 2018 | Billings et al. 2018)
                  <ol type="a">
                    <li><strong>Stages:</strong> Based on <mark class="hl-def" data-pair="5">Severity¹ and Complexity of Management²</mark>
                      <ul>
                        <li>Stage I: Initial Periodontitis</li>
                        <li>Stage II: Moderate Periodontitis</li>
                        <li>Stage III: Severe Periodontitis with potential for additional tooth loss</li>
                        <li>Stage IV: Severe Periodontitis with potential for loss of the dentition</li>
                      </ul>
                    </li>
                    <li><strong>Extent and distribution³:</strong> <mark class="hl-class" data-pair="6">localized; generalized; molar-incisor distribution</mark></li>
                    <li><strong>Grades:</strong> <mark class="hl-def" data-pair="7">Evidence or risk of rapid progression⁴, anticipated treatment response⁵</mark>
                      <ol type="i">
                        <li>Grade A: Slow rate of progression</li>
                        <li>Grade B: Moderate rate of progression</li>
                        <li>Grade C: Rapid rate of progression</li>
                      </ol>
                    </li>
                  </ol>
                </li>
              </ol>`,
            iqHtml: `<span class="iq-speaker-label">شوف المقارنة الذهبية بين التصنيف القديم مال 1999 والتحديث الثوري بـ 2017:</span>
              <p><mark class="hl-diff" data-pair="1">سنة 1999 جانوا يقسمون التهاب الأنسجة الداعمة إلى نوعين منفصلين: مزمن (Chronic) وهجومي عدواني (Aggressive)</mark> والعدواني يتقسم إلى موضعي (محصور بالرحى والقواطع) وعام</p>
              <p>بس بالـ 2017 شافوا علمياً إنو ماكو فرق باثولوجي يفصل المزمن عن العدواني فدمجوهم وطلعوا بـ 3 أشكال للـ Periodontitis:</p>
              <p>أولا: <mark class="hl-class" data-pair="2">الأمراض اللثوية النخرية (Necrotizing Periodontal Diseases)</mark> حسب تقرير Herrera 2018 وتشمل التهاب اللثة النخري والتهاب الأنسجة الداعمة النخري والتهاب الفم النخري (Stomatitis)</p>
              <p>ثانيا: <mark class="hl-cause" data-pair="3">التهاب الأنسجة الداعمة كمظهر لمرض جهازي (Systemic Disease)</mark> وحسب تقرير Jepsen و Caton و Albandar 2018 يتصنف حسب المرض الأساسي وحسب أكواد التصنيف الدولي للأمراض (ICD codes)</p>
              <p>ثالثا: <mark class="hl-exam" data-pair="4">الـ Periodontitis العام</mark> وحسب أبحاث Fine و Needleman و Billings 2018 يتوصف من 3 زوايا: <mark class="hl-def" data-pair="5">المراحل (Stages I–IV) وتعتمد على الشدة وتعقيد العلاج</mark> حيث المرحلة 1 ابتدائية والمرحلة 2 متوسطة والمرحلة 3 شديدة مع احتمال فقدان أسنان إضافية والمرحلة 4 شديدة مع احتمال فقدان كامل طقم الأسنان</p>
              <p>والزاوية الثانية هي <mark class="hl-class" data-pair="6">الامتداد والتوزيع (Extent): موضعي أو عام أو نمط الرحى والقواطع</mark> والزاوية الثالثة هي <mark class="hl-def" data-pair="7">الدرجات (Grades A–C) وتقيس دليل سرعة التقدم والاستجابة المتوقعة للعلاج</mark>: بطيء A ومتوسط B وسريع C</p>`
          }
        ],
        review: {
          simpleWay: "بتصنيف 1999 جان عندنا Chronic و Aggressive بس بتصنيف 2017 انلغت هاي التسمية واندمجوا تحت Periodontitis بنظام Stage I-IV للشدة والتعقيد و Grade A-C لسرعة المرض",
          focusPoints: [
            "الـ Necrotizing Periodontal Diseases حسب Herrera 2018 تشمل Gingivitis و Periodontitis و Stomatitis",
            "التصنيف الجهازي يعتمد على أكواد ICD للمرض الأولي",
            "Stages تعتمد على Severity و Complexity of Management من Stage I إلى Stage IV",
            "Grades تعتمد على Rate of progression و Anticipated treatment response من Grade A إلى Grade C",
            "الـ Extent يشمل Localized و Generalized و Molar-incisor distribution"
          ],
          terms: [
            { en: "Stage IV Periodontitis", iq: "التهاب أنسجة داعمة شديد مع خطر فقدان كامل طقم الأسنان (loss of the dentition)" },
            { en: "ICD Codes", iq: "التصنيف الإحصائي الدولي للأمراض والمشاكل الصحية المعتمد لتصنيف الأمراض الجهازية" }
          ],
          compare: {
            title: "تصنيف 1999 vs تصنيف 2017",
            aLabel: "تصنيف 1999 القديم",
            aText: "يفصل بين Chronic periodontitis و Aggressive periodontitis (Localized / Generalized)",
            bLabel: "تصنيف 2017 الحديث",
            bText: "يدمجهم في Periodontitis موحد ويوصفه بـ Extent و Stage (I-IV) و Grade (A-C) و Status"
          }
        }
      }
    ]
  },
  {
    pageNumber: 4,
    slideRangeLabel: "Slides 11–12",
    titleAr: "قوة السبر اللثوي (25 غرام) ومؤشر النزف عند السبر (BOP)",
    titleEn: "Probing Force (25 g Calibration) & Bleeding on Probing (BOP) Index (Slides 11–12)",
    topics: [
      {
        id: "p4-t1",
        indexLabel: "الموضوع 7 · شريحة 11",
        titleEn: "Probing Force Calibration: Light 25 g Force & Fingernail Blanching Test",
        titleAr: "قوة السبر اللثوي: القوة الخفيفة 25 غرام واختبار ابيضاض الظفر (الشريحة 11)",
        simId: "p4-probing-force",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): معايرة قوة السبر اللثوي 25 غرام على سرير الظفر",
        segments: [
          {
            enHtml: `<h4>Slide 11 — Probing force</h4>
              <p><mark class="hl-num" data-pair="1">A light probing force of 25 g</mark>, <mark class="hl-def" data-pair="2">equivalent to the force required to blanch a fingernail</mark>, <mark class="hl-func" data-pair="3">is used when probing the periodontal tissues</mark></p>
              <p><em>Clinical photos: Left finger shows normal pink vascular nail bed; Right finger shows periodontal probe gently depressing the nail bed until localized blanching occurs.</em></p>`,
            iqHtml: `<span class="iq-speaker-label">أول مهارة عملية لازم تضبطها بإيدك بالعيادة قبل لا تفحص أي مريض:</span>
              <p>من تلزم البروب وتفحص اللثة ما يصير تضغط حيل وكأنك تحفر بالعظم لأن الضغط الزايد يجرح الـ Junctional epithelium وينطيك قراءة كاذبة ونزف كاذب! القاعدة تقول لازم تستخدم <mark class="hl-num" data-pair="1">قوة سبر خفيفة مقدارها 25 غرام فقط</mark></p>
              <p>شلون تعرف إيدك صارت تضغط بـ 25 غرام بالضبط؟ تسوي اختبار بسيط على إيدك: <mark class="hl-def" data-pair="2">هي نفس القوة الخفيفة اللي من تضغط بيها بطرف البروب على ظفرك يصير بياض خفيف تحت الظفر (Blanch a fingernail)</mark> ومثل ما تشوف بالصورتين على السلايد الظفر الطبيعي وردي ولما تحط البروب بقوة 25 غرام يبيض شوية</p>
              <p>هاي القوة المعايرة هي اللي <mark class="hl-func" data-pair="3">نستخدمها بفحص كل الأنسجة الداعمة حتى تكون القراءات حقيقية ودقيقة بدون أذى</mark></p>`
          }
        ],
        review: {
          simpleWay: "قوة البروب باللثة لازم تكون خفيفة كلش بمقدار 25 g وتعايرها بالبيت أو العيادة من خلال ضغط البروب على ظفرك لحد ما يبيض شوية (blanch a fingernail)",
          focusPoints: [
            "القوة القياسية الصحيحة للسبر هي 25 g (سؤال أرقام مهم جداً بالامتحان)",
            "المكافئ السريري لها هو القوة الكافية لـ blanch a fingernail",
            "الضغط الأكثر من 25 g يخترق الارتباط الطلائي ويعطي قياس PPD أكبر من الحقيقي ونزف كاذب"
          ],
          terms: [
            { en: "25 g Probing Force", iq: "القوة القياسية المعتمدة لفحص الجيوب اللثوية دون إتلاف الأنسجة" },
            { en: "Blanch a fingernail", iq: "ابيضاض سرير الظفر نتيجة انضغاط الشعيرات الدموية بقوة خفيفة تساوي 25 غرام" }
          ],
          compare: {
            title: "تأثير قوة السبر على دقة الفحص",
            aLabel: "قوة 25 g (الصحيحة)",
            aText: "تصل للـ base of pocket بدقة وتعكس الالتهاب الحقيقي في BOP",
            bLabel: "قوة مفرطة (> 50 g)",
            bText: "تؤلم المريض وتخترق الأنسجة وتسبب False positive BOP وزيادة وهمية في PPD"
          }
        }
      },
      {
        id: "p4-t2",
        indexLabel: "الموضوع 8 · شريحة 12",
        titleEn: "Bleeding on Probing (BOP) Index Charting & Percentage Formula",
        titleAr: "مؤشر النزف عند السبر (BOP) وتخطيط الأسنان الستة ومعادلة الحساب (الشريحة 12)",
        simId: "p4-bop-probing",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): فحص النزف عند السبر 6 أسطح للسن وحساب نسبة BOP",
        segments: [
          {
            enHtml: `<h4>Slide 12 — Bleeding on probing (BOP) index (1st visit)</h4>
              <p><strong>BOP (%):</strong> <mark class="hl-num" data-pair="1">20%, 60%, 80%, .....</mark></p>
              <table class="rad-table">
                <thead>
                  <tr><th>Tooth</th><th>17</th><th>16</th><th>15</th><th>14</th><th>13</th><th>12</th><th>11</th><th>21</th><th>22</th><th>23</th><th>24</th><th>25</th><th>26</th><th>27</th></tr>
                </thead>
                <tbody>
                  <tr><td>Buccal (D/M/M)</td><td>1 0 1</td><td>1 0 0</td><td>1 0 0</td><td>1 1 0</td><td>1 0 1</td><td>0 0 0</td><td>0 0 0</td><td>1 1 0</td><td>0 0 0</td><td>0 0 0</td><td>1 0 0</td><td>0 1 1</td><td>X</td><td>X</td></tr>
                  <tr><td>Palatal (D/M/M)</td><td>0 0 1</td><td>1 0 0</td><td>1 0 0</td><td>1 1 1</td><td>0 0 1</td><td>0 0 0</td><td>0 0 0</td><td>1 0 0</td><td>0 1 0</td><td>0 0 0</td><td>1 0 0</td><td>0 1 1</td><td>X</td><td>X</td></tr>
                </tbody>
              </table>
              <p><em>Lower arch teeth (47 to 37) shown for recording in the bottom section of the chart.</em></p>
              <p><strong>Bleeding on probing (BOP) index:</strong></p>
              <p><mark class="hl-def" data-pair="2">Assess each quadrant for the presence (1) or absence (0) of bleeding, and calculate a percentage score for the whole mouth as follows:</mark></p>
              <p><mark class="hl-exam" data-pair="3">% BOP score = Number of surfaces with bleeding X 100 / Total number of teeth X 6</mark></p>`,
            iqHtml: `<span class="iq-speaker-label">شوف جدول النزف بأول زيارة شلون ينملي وينحسب بدقة:</span>
              <p>بأول زيارة نفحص الفم كله ونطلع <mark class="hl-num" data-pair="1">نسبة الـ BOP مثل 20% أو 60% أو 80%</mark> شوف الجدول يبدي من الـ 17 إلى 27 والأسنان المفقودة مثل 26 و 27 نحط عليها علامة XX حتى ما نحسبها بالمقام</p>
              <p>الطريقة بالعيادة: <mark class="hl-def" data-pair="2">نفحص كل ربع بالفم ونسجل رقم 1 إذا طلع نزف ونسجل 0 إذا ماكو نزف</mark> ولكل سن نفحص 6 نقاط (3 من جهة الخد Buccal وهي Distal و Mid و Mesial و 3 من جهة اللسان أو الحنك)</p>
              <p>وهذا القانون تحفظه مثل عينك للامتحان والعيادة: <mark class="hl-exam" data-pair="3">نسبة BOP تساوي عدد الأسطح النازفة مضروب في 100 مقسوم على (العدد الكلي للأسنان الموجودة مضروب في 6)</mark> انتبه تضرب في 6 لأن كل سن ينفحص بـ 6 مواقع للـ BOP بينما بمؤشر البلاك بعدين نضرب في 4</p>`
          }
        ],
        review: {
          simpleWay: "مؤشر BOP يقيس النزف بـ 6 مواقع لكل سن موجود (1 موجود نزف و 0 ماكو) ونقسم مجموع النزف على (عدد الأسنان × 6) ونضرب في 100",
          focusPoints: [
            "تُسجل القيمة (1) لوجود النزف و (0) لغياب النزف في كل ربع (Quadrant)",
            "المقام في معادلة BOP هو Total number of teeth × 6 (انتبه: 6 مواقع للسن)",
            "الأسنان المقلوعة أو الغائبة (مثل XX على 26 و 27) تُستثنى من إجمالي عدد الأسنان",
            "نسبة أقل من 10% هي مفتاح تشخيص Health أو الحالة Stable"
          ],
          terms: [
            { en: "BOP (Bleeding on Probing)", iq: "ظهور نزف من قعر الجيب أو الميزاب اللثوي خلال ثوان من السبر بقوة 25 غرام" },
            { en: "6 Sites per tooth", iq: "ثلاث نقاط دهليزية (Buccal) وثلاث نقاط حنكية أو لسانية (Palatal/Lingual) لكل سن" }
          ],
          compare: {
            title: "انتبه للفرق بالامتحان بين مقام BOP ومقام Plaque Index",
            aLabel: "معادلة BOP (%)",
            aText: "المقام = Total number of teeth × 6 (ستة أسطح للسن)",
            bLabel: "معادلة Plaque Index (%)",
            bText: "المقام = Total number of teeth × 4 (أربعة أسطح للسن حسب Slide 32)"
          }
        }
      }
    ]
  },
  {
    pageNumber: 5,
    slideRangeLabel: "Slides 13–14",
    titleAr: "تعريف عمق الجيب (PPD) ومستوى الارتباط السريري (CAL) والعلاقة بينهما",
    titleEn: "PPD & CAL Definitions and Their Three Clinical Relationships (Slides 13–14)",
    topics: [
      {
        id: "p5-t1",
        indexLabel: "الموضوع 9 · شريحة 13",
        titleEn: "Probing Pocket Depth (PPD) vs Clinical Attachment Level (CAL) Definitions",
        titleAr: "تعريف عمق الجيب (PPD) ومستوى الارتباط السريري (CAL) ونقطة المرجع (الشريحة 13)",
        simId: "p5-ppd-cal-anatomy",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): مقارنة نقطة بداية PPD (حافة اللثة) vs CAL (خط CEJ)",
        segments: [
          {
            enHtml: `<h4>Slide 13 — Key Clinical Measurements</h4>
              <ul>
                <li><strong><mark class="hl-def" data-pair="1">Probing pocket depth (PPD):</mark></strong> <mark class="hl-func" data-pair="2">The distance between the gingival margin and base of the sulcus/pocket.</mark></li>
                <li><strong><mark class="hl-def" data-pair="3">Clinical attachment level (CAL):</mark></strong> <mark class="hl-exam" data-pair="4">The distance between the cemento-enamel junction (CEJ) and base of the sulcus/pocket.</mark></li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">دكتور ركزلي بهالتعريفين لأن هما أساس علم اللثة كله:</span>
              <p>أولا: <mark class="hl-def" data-pair="1">عمق الجيب اللثوي عند السبر (PPD)</mark> شنو يعني؟ <mark class="hl-func" data-pair="2">هو المسافة من حافة اللثة (Gingival margin) لحد قاع الميزاب أو الجيب (Base of sulcus/pocket)</mark> يعني هذا يعتمد على مكان اللثة إذا ورمت يكبر الـ PPD حتى لو العظم ما ذاب</p>
              <p>ثانيا: <mark class="hl-def" data-pair="3">مستوى الارتباط السريري (CAL)</mark> وهذا الأدق والأثبت بالتاريخ كله لأن نقطة بدايته ثابتة ما تتحرك: <mark class="hl-exam" data-pair="4">هو المسافة من خط التقاء المينا بالملاط (CEJ) لحد قاع الميزاب أو الجيب</mark> فالـ CEJ نقطة تشريحية ثابتة بالسن ما تتغير لا بورم اللثة ولا بانحسارها</p>`
          }
        ],
        review: {
          simpleWay: "الفرق كله بنقطة البداية: الـ PPD يبدي من حافة اللثة المتحركة بينما الـ CAL يبدي من خط الـ CEJ الثابت واثنينهم ينتهون بـ base of the sulcus/pocket",
          focusPoints: [
            "PPD = Gingival margin إلى Base of sulcus/pocket",
            "CAL = Cemento-enamel junction (CEJ) إلى Base of sulcus/pocket",
            "الـ CEJ هو المرجع التشريحي الثابت لقياس فقدان الارتباط الحقيقي"
          ],
          terms: [
            { en: "CEJ (Cemento-enamel junction)", iq: "الخط الفاصل بين مينا التاج وملاط الجذر وهو نقطة المرجع الثابتة لحساب CAL" },
            { en: "Sulcus / Pocket Base", iq: "النهاية الذروية للميزاب أو الجيب اللثوي حيث يتوقف طرف البروب عند قوة 25 g" }
          ],
          compare: {
            title: "نقطة المرجع بين PPD و CAL",
            aLabel: "PPD (حافة اللثة)",
            aText: "يبدأ من Gingival margin لذلك يتأثر بتورم اللثة أو انحسارها",
            bLabel: "CAL (خط الـ CEJ)",
            bText: "يبدأ من CEJ الثابت فيكشف فقدان الأنسجة الحقيقي بدقة"
          }
        }
      },
      {
        id: "p5-t2",
        indexLabel: "الموضوع 10 · شريحة 14",
        titleEn: "Relationship Between PPD and CAL (Recession, Overgrowth & Normal Margin)",
        titleAr: "العلاقة الحسابية بين PPD و CAL في الحالات الثلاث (الشريحة 14)",
        simId: "p5-cal-scenarios",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): الحالات الثلاث (انحسار + / تضخم - / عند CEJ) مع أشعة حقيقية",
        segments: [
          {
            enHtml: `<h4>Slide 14 — Relationship between PPD and CAL</h4>
              <ol>
                <li><strong><mark class="hl-warn" data-pair="1">In case of recession (+)</mark></strong>
                  <ul>
                    <li>Recession = <mark class="hl-num" data-pair="2">3mm</mark></li>
                    <li>PPD = <mark class="hl-num" data-pair="2">6mm</mark></li>
                    <li><mark class="hl-exam" data-pair="3">CAL = 6 + 3 = 9mm</mark></li>
                  </ul>
                </li>
                <li><strong><mark class="hl-diff" data-pair="4">In case of gingival overgrowth (-)</mark></strong>
                  <ul>
                    <li>Gingival margin-CEJ = <mark class="hl-num" data-pair="5">3mm</mark></li>
                    <li>PPD = <mark class="hl-num" data-pair="5">6mm</mark></li>
                    <li><mark class="hl-exam" data-pair="6">CAL = 6 - 3 = 3mm</mark></li>
                  </ul>
                </li>
                <li><strong><mark class="hl-func" data-pair="7">In case of gingival at CEJ</mark></strong>
                  <ul>
                    <li>PPD = <mark class="hl-num" data-pair="8">6mm</mark></li>
                    <li><mark class="hl-exam" data-pair="9">CAL = PPD = 6mm</mark></li>
                  </ul>
                </li>
              </ol>`,
            iqHtml: `<span class="iq-speaker-label">هذا السلايد يجي منه مسائل حسابية بالامتحان كل سنة لا تضيع درجته:</span>
              <p>أولا: <mark class="hl-warn" data-pair="1">بحالة الانحسار اللثوي (Recession) تكون الإشارة جمع (+)</mark> لييش؟ لأن اللثة نازلة جوة الـ CEJ فإذا عندك <mark class="hl-num" data-pair="2">انحسار 3 ملم وعمق جيب 6 ملم</mark> إذن المسافة الكلية من الـ CEJ للقاع شكد؟ <mark class="hl-exam" data-pair="3">CAL = 6 + 3 = 9 ملم</mark> يعني الخسارة الحقيقية 9 ملم</p>
              <p>ثانيا: <mark class="hl-diff" data-pair="4">بحالة تضخم اللثة (Gingival overgrowth) تكون الإشارة طرح (-)</mark> لييش؟ لأن اللثة صاعدة فوك الـ CEJ ومغطية التاج فجزء من الجيب هو جيب كاذب (Pseudopocket)! فإذا <mark class="hl-num" data-pair="5">زيادة اللثة فوك الـ CEJ تساوي 3 ملم وعمق الجيب 6 ملم</mark> إذن الخسارة الحقيقية تحت الـ CEJ شكد؟ <mark class="hl-exam" data-pair="6">CAL = 6 - 3 = 3 ملم فقط</mark></p>
              <p>ثالثا: <mark class="hl-func" data-pair="7">إذا حافة اللثة قاعدة بالضبط على خط الـ CEJ</mark> ماكو لا صعود ولا نزول إذن <mark class="hl-num" data-pair="8">PPD يساوي 6 ملم</mark> و<mark class="hl-exam" data-pair="9">الـ CAL يساوي PPD ويساوي 6 ملم</mark></p>`
          }
        ],
        review: {
          simpleWay: "احفظ الإشارات بالقاعدة العراقية السريعة: انحسار اللثة لجوّه نجمع (+) تضخم اللثة لفوك نطرح (-) على خط الـ CEJ يبقون متساويين (=)",
          focusPoints: [
            "في حالة Recession (+): CAL = PPD + Recession (مثال: 6 + 3 = 9 mm)",
            "في حالة Gingival overgrowth (-): CAL = PPD - (GM to CEJ) (مثال: 6 - 3 = 3 mm)",
            "في حالة Gingiva at CEJ: CAL = PPD (مثال: 6 = 6 mm)",
            "تضخم اللثة يصنع جيب كاذب (Pseudopocket) يرفع الـ PPD بدون فقدان عظم حقيقي"
          ],
          terms: [
            { en: "Gingival overgrowth (-)", iq: "تضخم اللثة للأعلى فوق خط الـ CEJ فينقص هذا الارتفاع من قيمة PPD لإيجاد CAL" },
            { en: "Gingival recession (+)", iq: "انحسار اللثة للأسفل كاشفة الجذر فيُجمع مقدار الانحسار مع PPD لإيجاد CAL" }
          ],
          compare: {
            title: "معادلة CAL في الانحسار vs التضخم اللثوي",
            aLabel: "Recession (+)",
            aText: "PPD 6mm + Recession 3mm = CAL 9mm (أكبر من الجيب)",
            bLabel: "Overgrowth (-)",
            bText: "PPD 6mm - Overgrowth 3mm = CAL 3mm (أصغر من الجيب)"
          }
        }
      }
    ]
  },
  {
    pageNumber: 6,
    slideRangeLabel: "Slides 15–17",
    titleAr: "تخطيط الأساس (Baseline Charting) وتعريف صحة اللثة والأنسجة الداعمة",
    titleEn: "Baseline PPD/CAL Charting & Case Definition for Healthy Periodontium (Slides 15–17)",
    topics: [
      {
        id: "p6-t1",
        indexLabel: "الموضوع 11 · شريحة 15",
        titleEn: "Baseline Periodontal Charting: PPD (Baseline) and CAL (Baseline)",
        titleAr: "مخطط الأساس السريري لقياسات عمق الجيب (PPD) ومستوى الارتباط (CAL) (الشريحة 15)",
        simId: "p6-baseline-charting",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): قراءة وتسجيل تخطيط الأساس Baseline PPD و CAL",
        segments: [
          {
            enHtml: `<h4>Slide 15 — Baseline Charting</h4>
              <p><strong><mark class="hl-def" data-pair="1">PPD (Baseline)</mark></strong></p>
              <table class="rad-table">
                <thead>
                  <tr><th>Tooth</th><th>17</th><th>16</th><th>15</th><th>14</th><th>13</th><th>12</th><th>11</th><th>21</th><th>22</th><th>23</th><th>24</th><th>25</th><th>26</th><th>27</th></tr>
                </thead>
                <tbody>
                  <tr><td>Upper PPD</td><td><mark class="hl-num" data-pair="2">5</mark></td><td>-</td><td>-</td><td>-</td><td>-</td><td><mark class="hl-num" data-pair="2">5</mark></td><td>-</td><td>-</td><td>-</td><td>-</td><td><mark class="hl-num" data-pair="2">4</mark></td><td>-</td><td>-</td><td>-</td></tr>
                  <tr><th>Tooth</th><th>47</th><th>46</th><th>45</th><th>44</th><th>43</th><th>42</th><th>41</th><th>31</th><th>32</th><th>33</th><th>34</th><th>35</th><th>36</th><th>37</th></tr>
                  <tr><td>Lower PPD</td><td>-</td><td><mark class="hl-num" data-pair="2">4</mark></td><td>-</td><td>-</td><td>-</td><td>-</td><td><mark class="hl-num" data-pair="2">4</mark></td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td><mark class="hl-num" data-pair="2">6</mark></td><td>-</td></tr>
                </tbody>
              </table>
              <p><strong><mark class="hl-def" data-pair="3">CAL (Baseline)</mark></strong></p>
              <table class="rad-table">
                <thead>
                  <tr><th>Tooth</th><th>17</th><th>16</th><th>15</th><th>14</th><th>13</th><th>12</th><th>11</th><th>21</th><th>22</th><th>23</th><th>24</th><th>25</th><th>26</th><th>27</th></tr>
                </thead>
                <tbody>
                  <tr><td>Upper CAL</td><td><mark class="hl-num" data-pair="4">4</mark></td><td>-</td><td>-</td><td>-</td><td>-</td><td><mark class="hl-exam" data-pair="5">7 (worst)</mark></td><td><mark class="hl-num" data-pair="4">3</mark></td><td>-</td><td>-</td><td>-</td><td><mark class="hl-num" data-pair="4">4</mark></td><td>-</td><td>-</td><td>-</td></tr>
                  <tr><th>Tooth</th><th>47</th><th>46</th><th>45</th><th>44</th><th>43</th><th>42</th><th>41</th><th>31</th><th>32</th><th>33</th><th>34</th><th>35</th><th>36</th><th>37</th></tr>
                  <tr><td>Lower CAL</td><td>-</td><td><mark class="hl-num" data-pair="4">3</mark></td><td>-</td><td>-</td><td>-</td><td><mark class="hl-num" data-pair="4">1</mark></td><td><mark class="hl-num" data-pair="4">5</mark></td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td><mark class="hl-num" data-pair="4">4</mark></td><td>-</td></tr>
                </tbody>
              </table>`,
            iqHtml: `<span class="iq-speaker-label">شوف هذا التخطيط مال العيادة شلون يقارن قياسات الـ PPD ويه الـ CAL لنفس الأسنان:</span>
              <p>فوك عدنا <mark class="hl-def" data-pair="1">جدول قياس الأساس للـ PPD</mark> ومسجلين بيه القراءات المرضية بالأحمر: <mark class="hl-num" data-pair="2">بالعلوي سن 17 مسجل 5 ملم و 12 مسجل 5 ملم و 24 مسجل 4 ملم وبالسفلي 46 مسجل 4 ملم و 41 مسجل 4 ملم و 36 مسجل 6 ملم</mark></p>
              <p>وجوّه عدنا <mark class="hl-def" data-pair="3">جدول قياس الأساس للـ CAL</mark> لنفس الأسنان شوف شلون القراءات تختلف: <mark class="hl-num" data-pair="4">بالعلوي 17 مسجل 4 و 11 مسجل 3 و 24 مسجل 4 وبالسفلي 46 مسجل 3 و 42 مسجل 1 و 41 مسجل 5 و 36 مسجل 4</mark></p>
              <p>ليش المربع مال سن 12 بالجدول الجواني مظلل بالوردي وعليه رقم 7؟ <mark class="hl-exam" data-pair="5">لأن السن 12 هو أسوأ موقع لخسارة الارتباط (CAL = 7 mm) رغم إنو عمق جيبه جان بس 5 mm</mark> وهذا دليل عملي إنو الـ CAL يختلف عن الـ PPD ولازم نحدد أسوأ موقع (Worst site) حتى نستخدمه بعدين بالـ Staging</p>`
          }
        ],
        review: {
          simpleWay: "مخطط الـ Baseline يسجل 6 نقاط لكل سن للـ PPD و CAL ودايماً ننتبه للرقم الأعلى أو المظلل مثل سن 12 (CAL = 7 mm) لأنه يمثل أسوأ موقع للتشخيص",
          focusPoints: [
            "كل سن مقسم لثلاث نقاط Buccal وثلاث نقاط Lingual/Palatal بالـ Chart",
            "بالمثال بالمحاضرة سن 36 جان عنده أعلى PPD (6 mm) لكن سن 12 جان عنده أعلى CAL (7 mm)",
            "تحديد أسوأ موقع CAL هو الأساس بحساب Stage و Grade لاحقاً"
          ],
          terms: [
            { en: "Baseline Charting", iq: "التسجيل الأولي الشامل لقياسات اللثة قبل بدء أي علاج لمراقبة التحسن لاحقاً" },
            { en: "Worst Site", iq: "أكثر موقع متضرر بالسن واللي على أساسه يتم تحديد مرحلة ودرجة المرض" }
          ],
          compare: {
            title: "قراءة سن 12 vs سن 36 في شريحة 15",
            aLabel: "السن 12 (مظلل بالوردي)",
            aText: "PPD = 5 mm بينما CAL = 7 mm (يعني يوجد انحسار 2 mm وأسوأ فقدان ارتباط)",
            bLabel: "السن 36",
            bText: "PPD = 6 mm بينما CAL = 4 mm (يعني يوجد تضخم لثوي 2 mm فوق الـ CEJ)"
          }
        }
      },
      {
        id: "p6-t2",
        indexLabel: "الموضوع 12 · شرائح 16–17",
        titleEn: "Case Definition for Healthy Periodontium (Intact vs Reduced)",
        titleAr: "تعريف الحالة السريرية للثة السليمة: السليمة الكاملة مقابل السليمة المختزلة (الشرائح 16–17)",
        simId: "p6-healthy-periodontium",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): اللثة السليمة Intact و Reduced بدون تاريخ مرضي",
        segments: [
          {
            enHtml: `<h4>Slides 16 &amp; 17 — Case definition for healthy periodontium</h4>
              <p><em>(Note: Slide 17 reinforces the exact same criteria and clinical photographs as Slide 16.)</em></p>
              <p><strong>Health:</strong></p>
              <ul>
                <li><strong>BOP:</strong> <mark class="hl-num" data-pair="1">&lt; 10%</mark></li>
                <li><strong>PPD:</strong> <mark class="hl-num" data-pair="2">&le; 3 mm</mark></li>
                <li><strong>CAL:</strong> <mark class="hl-diff" data-pair="3">No (intact), Yes (reduced)</mark></li>
                <li><strong>Radiographic bone loss:</strong> <mark class="hl-diff" data-pair="4">No (intact), Possible (reduced)</mark></li>
                <li><strong>For reduced:</strong> <mark class="hl-exam" data-pair="5">No history of periodontitis</mark></li>
              </ul>
              <p><strong>Diagnostic Checkbox:</strong> <mark class="hl-class" data-pair="6">Healthy &#9744;; intact &#9744;, reduced &#9744;</mark></p>`,
            iqHtml: `<span class="iq-speaker-label">شوف تعريف الصحة بتصنيف 2017 (ومكرر بشريحتين 16 و 17 لأهميته):</span>
              <p>يمتى نكتب بملف المريض إنو لثته سليمة (Healthy)؟ لازم يتحققون شرطين ذهبيين: أول شي <mark class="hl-num" data-pair="1">نسبة النزف BOP أقل من 10%</mark> (يعني نزف بسيط بموقع أو اثنين ما يخرجها من الصحة!) وثاني شي <mark class="hl-num" data-pair="2">عمق الجيب PPD أصغر أو يساوي 3 ملم</mark></p>
              <p>زين شنو الفرق بين اللثة السليمة الـ Intact والـ Reduced؟ شوف الصور: بالـ Intact ماكو لا <mark class="hl-diff" data-pair="3">فقدان ارتباط CAL</mark> ولا <mark class="hl-diff" data-pair="4">ذوبان عظم بالأشعة</mark> يعني طقم أسنان كامل وعظم كامل مثل الصورة الفوك</p>
              <p>أما بالـ Reduced (مثل الصورة الجوة) المريض عنده انحسار أو فقدان عظم بس شنو الشرط حتى نسميه Healthy reduced؟ <mark class="hl-exam" data-pair="5">لازم ما يكون عنده تاريخ سابق لمرض Periodontitis (مثل انحسار بسبب التفريج القوي أو تقويم الأسنان أو قطع تاج جراحي)</mark> لأن مريض الـ Periodontitis السابق حتى لو طاب نسميه Stable وليس Healthy! وبصندوق التشخيص نختار: <mark class="hl-class" data-pair="6">Healthy ثم نحدد intact أو reduced</mark></p>`
          }
        ],
        review: {
          simpleWay: "الصحة اللثوية تحتاج شرطين أساسيين: BOP أقل من 10% و PPD يساوي 3 mm أو أقل وتتقسم إلى Intact (عظم كامل) أو Reduced (انحسار بدون تاريخ Periodontitis مثل أذى الفرشاة)",
          focusPoints: [
            "BOP < 10% و PPD ≤ 3 mm هما حدّي الصحة المعتمدين",
            "Intact health: لا يوجد CAL ولا Radiographic bone loss",
            "Reduced health: يوجد CAL وقد يوجد bone loss لكن الشرط الصارم No history of periodontitis",
            "إذا كان هناك تاريخ سابق للـ Periodontitis لا يُسمى Healthy بل Periodontitis currently stable"
          ],
          terms: [
            { en: "Intact periodontium", iq: "أنسجة داعمة كاملة بدون أي خسارة ارتباط أو ذوبان عظم" },
            { en: "Reduced periodontium (non-periodontitis)", iq: "أنسجة منحسرة بسبب مثل التفريج الخشن أو إزالة ضرس عقل أو تقويم وليس بسبب Periodontitis" }
          ],
          compare: {
            title: "مقارنة Intact Health مقابل Reduced Health",
            aLabel: "Healthy Intact",
            aText: "BOP < 10% و PPD ≤ 3 mm و CAL = No و Bone loss = No",
            bLabel: "Healthy Reduced",
            bText: "BOP < 10% و PPD ≤ 3 mm و CAL = Yes و Bone loss = Possible مع No history of periodontitis"
          }
        }
      }
    ]
  },
  {
    pageNumber: 7,
    slideRangeLabel: "Slides 18–20",
    titleAr: "التعريف التشخيصي لالتهاب اللثة (Gingivitis) والتهاب الأنسجة الداعمة (Periodontitis)",
    titleEn: "Case Definitions for Gingivitis & Periodontitis (Slides 18–20)",
    topics: [
      {
        id: "p7-t1",
        indexLabel: "الموضوع 13 · شريحة 18",
        titleEn: "Case Definition for Gingivitis: Localized vs Generalized & Intact vs Reduced",
        titleAr: "تعريف التهاب اللثة (Gingivitis): الموضعي والعام والكامل والمختزل (الشريحة 18)",
        simId: "p7-gingivitis-clinical",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): التهاب اللثة بالبلاك وعتبات النزف 10%-30%",
        segments: [
          {
            enHtml: `<h4>Slide 18 — Case definition for gingivitis)</h4>
              <p><strong>Gingivitis:</strong></p>
              <ul>
                <li><strong>BOP:</strong> <mark class="hl-num" data-pair="1">&ge; 10%-30% (localized), &gt; 30% (generalized)</mark></li>
                <li><strong>PPD:</strong> <mark class="hl-num" data-pair="2">&le; 3 mm</mark></li>
                <li><strong>CAL:</strong> <mark class="hl-diff" data-pair="3">No (intact), Yes (reduced)</mark></li>
                <li><strong>Radiographic bone loss:</strong> <mark class="hl-diff" data-pair="4">No (intact), Possible (reduced)</mark></li>
                <li><strong>For reduced:</strong> <mark class="hl-exam" data-pair="5">No history of periodontitis</mark></li>
              </ul>
              <p><strong>Diagnostic Checkbox:</strong> <mark class="hl-class" data-pair="6">Gingivitis &#9744;; intact &#9744;, reduced &#9744;, localized &#9744;, generalized &#9744;</mark></p>`,
            iqHtml: `<span class="iq-speaker-label">شوف شلون من تعبر نسبة النزف 10% ننتقل من الصحة إلى الـ Gingivitis:</span>
              <p>التعريف السريري لالتهاب اللثة يبدي من نسبة النزف: <mark class="hl-num" data-pair="1">إذا BOP بين 10% إلى 30% نسميه التهاب لثة موضعي (Localized) وإذا عبر 30% نسميه التهاب لثة عام (Generalized)</mark></p>
              <p>وشكد عمق الجيب هنا؟ بعده سطحي يعني <mark class="hl-num" data-pair="2">PPD أصغر أو يساوي 3 ملم</mark> (ماكو جيوب حقيقية عميقة!)</p>
              <p>ونفس فكرة الصحة من ناحية العظم: إذا لثة كاملة فماكو <mark class="hl-diff" data-pair="3">خسارة ارتباط CAL</mark> ولا <mark class="hl-diff" data-pair="4">فقدان عظم بالأشعة</mark> أما إذا لثة منحسرة مسبقاً فيمكن أكو CAL وعظم ناقص بشرط: <mark class="hl-exam" data-pair="5">ماكو أي تاريخ سابق لمرض Periodontitis</mark></p>
              <p>فبمربع التشخيص نحدد 3 شغلات: <mark class="hl-class" data-pair="6">Gingivitis ثم intact أو reduced ثم localized أو generalized</mark></p>`
          }
        ],
        review: {
          simpleWay: "الـ Gingivitis يفرق عن الصحة برقم واحد هو BOP ≥ 10% (من 10 إلى 30 موضعي وفوك 30 عام) مع بقاء PPD ≤ 3 mm وبدون تاريخ Periodontitis",
          focusPoints: [
            "Localized gingivitis: BOP من 10% إلى 30% | Generalized gingivitis: BOP أكثر من 30%",
            "عمق الجيب PPD يبقى ≤ 3 mm (بدون جيوب عميقة)",
            "في حالة Reduced gingivitis: يشترط No history of periodontitis",
            "انتبه: لو وصل BOP أكبر أو يساوي 10% عند مريض عنده تاريخ Periodontitis ما يتشخص Gingivitis بل Periodontitis in remission!"
          ],
          terms: [
            { en: "Localized Gingivitis (10%–30%)", iq: "التهاب لثة يكون فيه النزف عند السبر ما بين 10 بالمئة و 30 بالمئة من المواقع" },
            { en: "Generalized Gingivitis (> 30%)", iq: "التهاب لثة عام يتجاوز فيه النزف عند السبر 30 بالمئة من مواقع الفم" }
          ],
          compare: {
            title: "الفارق الدقيق بين Health و Gingivitis",
            aLabel: "Health",
            aText: "BOP < 10% و PPD ≤ 3 mm",
            bLabel: "Gingivitis",
            bText: "BOP 10%–30% (Localized) أو > 30% (Generalized) مع PPD ≤ 3 mm"
          }
        }
      },
      {
        id: "p7-t2",
        indexLabel: "الموضوع 14 · شرائح 19–20",
        titleEn: "Case Definition of Periodontitis (Interdental vs Buccal/Oral Criteria)",
        titleAr: "التعريف التشخيصي لالتهاب الأنسجة الداعمة (Periodontitis): الشرط الأول والشرط الثاني (الشرائح 19–20)",
        simId: "p7-periodontitis-probe",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): الجيب الحقيقي وفقدان الارتباط Interdental vs Buccal/Oral",
        segments: [
          {
            enHtml: `<h4>Slide 19 — Case definition (Periodontitis) — Criterion 1</h4>
              <p><mark class="hl-exam" data-pair="1">1- Interdental CAL &ge; 2 non-adjacent teeth,</mark> <mark class="hl-def" data-pair="2">(True pocket = loss of attachment)</mark></p>
              <p><em>Clinical photos: Anterior interdental tissue loss and periodontal probe measuring deep true pockets around molar and incisor.</em></p>
              <h4>Slide 20 — Criterion 2</h4>
              <p><mark class="hl-exam" data-pair="3">2- OR Buccal or Oral CAL &ge; 3 mm with PPD &gt; 3 mm is detectable at &ge;2 teeth.</mark></p>
              <p><em>Anatomical diagram: Periodontal probe descending inside a true pocket alongside subgingival calculus and resorbed alveolar bone versus healthy sulcus.</em></p>`,
            iqHtml: `<span class="iq-speaker-label">ركز كلش زين بهالشرطين لأن عليهم يتبنى تشخيص الـ Periodontitis كله:</span>
              <p>يمتى نقول على المريض هذا عنده Periodontitis مو مجرد التهاب لثة؟ إذا تحقق واحد من هالشرطين (OR):</p>
              <p>الشرط الأول (شريحة 19): <mark class="hl-exam" data-pair="1">نلقى فقدان ارتباط بين الأسنان (Interdental CAL) في سنّين أو أكثر غير متجاورين (Non-adjacent teeth)</mark> يعني مو سنّين واحد بصف الثاني حتى نستبعد أخطاء القلع أو الحشوات! وهذا يسموه <mark class="hl-def" data-pair="2">الجيب الحقيقي اللي يساوي خسارة ارتباط (True pocket = loss of attachment)</mark></p>
              <p>الشرط الثاني البديل (شريحة 20): <mark class="hl-exam" data-pair="3">أو نلقى بالجهة الخدية أو اللسانية (Buccal or Oral) فقدان ارتباط CAL ≥ 3 ملم مع وجود جيب PPD أكبر من 3 ملم في سنّين أو أكثر (≥ 2 teeth)</mark> ليش طلبنا وياها جيب أكبر من 3 ملم بجهة الخد؟ حتى ما نغلط ويه انحسار الفرشاة العادي اللي يصير بجهة الخد بدون جيوب! شوف رسمة البروب بشريحة 20 توضح شلون البروب ينزل داخل جيب حقيقي ويه تكلس تحت اللثة وذوبان عظم</p>`
          }
        ],
        review: {
          simpleWay: "المريض يتشخص Periodontitis بأحد شرطين: إما Interdental CAL بسنين مو متجاورين أو على السطح الـ Buccal/Oral يكون CAL ≥ 3 mm ومعاه PPD > 3 mm بسنين أو أكثر",
          focusPoints: [
            "الشرط 1: Interdental CAL في ≥ 2 non-adjacent teeth (هنا أي قيمة CAL بين الأسنان محسوبة)",
            "الشرط 2: Buccal أو Oral CAL ≥ 3 mm مقترن مع PPD > 3 mm في ≥ 2 teeth",
            "اشتراط غير متجاورين بالشرط الأول واشتراط PPD > 3 mm بالشرط الثاني هدفهم استبعاد الانحسار الرضي البسيط",
            "True pocket تعني فقدان فعلي للارتباط (Loss of attachment)"
          ],
          terms: [
            { en: "Non-adjacent teeth", iq: "أسنان غير متجاورة (بيناتهم سن على الأقل أو بفكين مختلفين) حتى نستبعد تأثير قلع سن مجاور" },
            { en: "True pocket", iq: "الجيب اللثوي الحقيقي الناتج عن هجرة الارتباط الطلائي ذروياً تحت الـ CEJ مع خسارة عظم" }
          ],
          compare: {
            title: "شروط تشخيص Periodontitis: بين الأسنان vs السطح الخدي واللساني",
            aLabel: "Interdental (الشرط 1)",
            aText: "يكفي وجود Interdental CAL في سنين أو أكثر غير متجاورين (≥ 2 non-adjacent teeth)",
            bLabel: "Buccal or Oral (الشرط 2)",
            bText: "يشترط CAL ≥ 3 mm + PPD > 3 mm معاً في ≥ 2 teeth"
          }
        }
      }
    ]
  },
  {
    pageNumber: 8,
    slideRangeLabel: "Slides 21–25",
    titleAr: "نموذج التشخيص الكامل والامتداد (Extent) وتحديد المراحل (Staging)",
    titleEn: "Complete Diagnosis Form, Extent Classification & Disease Staging (Slides 21–25)",
    topics: [
      {
        id: "p8-t1",
        indexLabel: "الموضوع 15 · شرائح 21–22",
        titleEn: "Complete Periodontitis Diagnosis Template & Extent Rules",
        titleAr: "قالب التشخيص الكامل وقواعد الامتداد (Extent): موضعي وعام ونمط الرحى والقواطع (الشرائح 21–22)",
        simId: "p8-extent-distribution",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): مقارنة الامتداد <30% و >30% ونمط الرحى والقواطع مع أشعة حقيقية",
        segments: [
          {
            enHtml: `<h4>Slide 21 — Complete Diagnosis Template</h4>
              <p><strong>DIAGNOSIS:</strong></p>
              <ul>
                <li>Periodontitis: Molar incisor pattern &#9744;; Generalised &#9744;; Localised &#9744;</li>
                <li>Stage 1 &#9744;; Stage 2 &#9744;; Stage 3 &#9744;; Stage 4 &#9744;</li>
                <li>Grade A &#9744;; Grade B &#9744;; Grade C &#9744;</li>
                <li>Status: Stable &#9744; In remission &#9744; Unstable &#9744;</li>
                <li>Risk Factors _____________________________________________</li>
              </ul>
              <h4>Slide 22 — Diagnosis (periodontitis) — Extent</h4>
              <p><strong>Extent:</strong> Periodontitis Molar incisor pattern &#9744;; Generalised &#9744;; Localised &#9744;</p>
              <ul>
                <li><strong><mark class="hl-class" data-pair="1">Periodontitis molar/incisor pattern:</mark></strong> <mark class="hl-def" data-pair="2">bone loss is isolated to molar and incisor</mark></li>
                <li><strong><mark class="hl-class" data-pair="3">Localized periodontitis:</mark></strong> <mark class="hl-num" data-pair="4">&lt; 30% of teeth have periodontal disease associated bone loss</mark></li>
                <li><strong><mark class="hl-class" data-pair="5">Generalized periodontitis:</mark></strong> <mark class="hl-num" data-pair="6">bone loss exceeds 30% of teeth</mark></li>
              </ul>
              <p><mark class="hl-func" data-pair="7">Once a periodontitis has been identified, the next step is to ‘stage’ the patient.</mark></p>`,
            iqHtml: `<span class="iq-speaker-label">شوف الخمس أسطر بشريحة 21 هاي هي الجملة التشخيصية النهائية اللي تكتبها بالامتحان والعيادة:</span>
              <p>كل تشخيص للـ Periodontitis يتكون من 5 أركان بالترتيب: أولا النوع والامتداد (Extent) ثانيا المرحلة (Stage 1–4) ثالثا الدرجة (Grade A–C) رابعا الحالة الحالية (Status) خامسا عوامل الخطورة (Risk Factors)</p>
              <p>هسه نجي للركن الأول وهو الامتداد (شريحة 22): عندنا 3 خيارات:
              <br />1) <mark class="hl-class" data-pair="1">نمط الرحى والقواطع (Molar/incisor pattern)</mark> وهنا <mark class="hl-def" data-pair="2">ذوبان العظم يكون محصور فقط بالرحى والقواطع</mark> (اللي جان اسمه سابقاً Localized aggressive)
              <br />2) <mark class="hl-class" data-pair="3">الموضعي (Localized periodontitis)</mark> وهنا <mark class="hl-num" data-pair="4">أقل من 30% من الأسنان بيها ذوبان عظم بسبب المرض</mark>
              <br />3) <mark class="hl-class" data-pair="5">العام (Generalized periodontitis)</mark> وهنا <mark class="hl-num" data-pair="6">ذوبان العظم يتجاوز 30% من الأسنان</mark></p>
              <p><mark class="hl-func" data-pair="7">وبمجرد ما شخصنا الـ Periodontitis وحددنا امتداده ننتقل للخطوة الجاية وهي تحديد المرحلة (Staging)</mark></p>`
          }
        ],
        review: {
          simpleWay: "السطر التشخيصي الكامل بي 5 خانات: Extent ثم Stage ثم Grade ثم Status ثم Risk Factors وأرقام الامتداد المهمة هي أقل من 30% Localized وأكثر من 30% Generalized",
          focusPoints: [
            "Molar/incisor pattern: ذوبان العظم محصور بالرحى والقواطع فقط",
            "Localized: < 30% of teeth | Generalized: > 30% of teeth",
            "الخطوة المباشرة بعد تشخيص وتحديد امتداد Periodontitis هي Staging"
          ],
          terms: [
            { en: "Molar/incisor pattern", iq: "نمط توزيع خاص يتركز فيه فقدان العظم حول الأرحاء الأولى والقواطع" },
            { en: "Extent (30% threshold)", iq: "نسبة الأسنان المصابة بفقدان عظم لثوي وتُستخدم عتبة 30% للتمييز بين موضعي وعام" }
          ],
          compare: {
            title: "عتبة الـ 30% في Extent للـ Periodontitis",
            aLabel: "Localized (< 30%)",
            aText: "أقل من 30% من الأسنان الموجودة فيها فقدان عظم مرتبط بالمرض",
            bLabel: "Generalized (> 30%)",
            bText: "أكثر من 30% من الأسنان فيها فقدان عظم مرتبط بالمرض"
          }
        }
      },
      {
        id: "p8-t2",
        indexLabel: "الموضوع 16 · شرائح 23–25",
        titleEn: "Disease Staging (I–IV), Biologic Width Formula & Clinical Bone Loss Example",
        titleAr: "تحديد مراحل المرض (Staging I–IV) ومعادلة العرض البايولوجي وتقسيم الجذر (الشرائح 23–25)",
        simId: "p8-staging-root-thirds",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): تقسيم الجذر 15 ملم لأثلاث وحساب Stage I–IV",
        segments: [
          {
            enHtml: `<h4>Slide 23 — Disease staging</h4>
              <p><strong>Stage 1 &#9744;; Stage 2 &#9744;; Stage 3 &#9744;; Stage 4 &#9744;</strong></p>
              <p><mark class="hl-def" data-pair="1">Staging aims to indicate the severity of disease, which will reflect the complexity of patient management.</mark></p>
              <p><mark class="hl-exam" data-pair="2">Staging utilizes the percentage bone loss at the worst site due to periodontal disease</mark></p>
              <p><strong>Assessed either by:</strong></p>
              <ul>
                <li>Radiograph</li>
                <li>Clinically <mark class="hl-func" data-pair="3">by measuring recession and pocket depth using the worse tooth with interproximal recession, adding the biological width (~2 mm) to give an estimate of the distance that the bone crest is from the CEJ.</mark></li>
              </ul>
              <h4>Slide 24 — Measuring the severity of bone loss (Example: root length assumed 15 mm)</h4>
              <table class="rad-table">
                <thead>
                  <tr><th>STAGE</th><th>Clinical/Radiographic</th></tr>
                </thead>
                <tbody>
                  <tr><td><mark class="hl-class" data-pair="4">IV</mark></td><td>Apical 1/3</td></tr>
                  <tr><td><mark class="hl-class" data-pair="4">III</mark></td><td>Middle 1/3</td></tr>
                  <tr><td><mark class="hl-class" data-pair="4">II</mark></td><td>Coronal 1/3</td></tr>
                  <tr><td><mark class="hl-class" data-pair="4">I</mark></td><td>1 to 2 mm</td></tr>
                </tbody>
              </table>
              <ul>
                <li>Biologic width = <mark class="hl-num" data-pair="5">2 mm</mark></li>
                <li>PPD = <mark class="hl-num" data-pair="5">4 mm</mark></li>
                <li>Recession = <mark class="hl-num" data-pair="5">2 mm</mark></li>
                <li><strong><mark class="hl-exam" data-pair="6">Bone loss = 8 mm</mark></strong></li>
                <li><strong><mark class="hl-num" data-pair="7">% of bone loss is about 50%</mark></strong> — This will be used in the next step (Grading)</li>
              </ul>
              <h4>Slide 25 — Clinical Staging Progression (CAL &amp; Clinical Presentation)</h4>
              <ul>
                <li><strong>CAL = 1-2 mm &rarr; Stage I:</strong> Initial periodontitis</li>
                <li><strong>CAL = 3-4 mm &rarr; Stage II:</strong> Moderate periodontitis</li>
                <li><strong>CAL = &ge; 5 mm &rarr; Stage III:</strong> Severe periodontitis with potential for additional tooth loss</li>
                <li><strong>CAL = &ge; 5 mm &rarr; Stage IV:</strong> Advanced periodontitis with extensive tooth loss and potential for loss of dentition</li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">شوف دكتور هاي أهم صفحة عملية بالمحاضرة شلون تحدد الـ Stage بالأشعة وبدون أشعة:</span>
              <p><mark class="hl-def" data-pair="1">الـ Staging هدفه يبين شدة المرض واللي تعكس صعوبة وتعقيد علاج المريض</mark> وشلون نحدده؟ <mark class="hl-exam" data-pair="2">يستخدم نسبة فقدان العظم بأسوأ موقع بسبب مرض اللثة</mark> ونقدر نقيسه بطريقتين: إما مباشرة على الأشعة أو سريرياً بالعيادة: <mark class="hl-func" data-pair="3">تقيس الانحسار وعمق الجيب على أسوأ سن بيه انحسار بين الأسنان وتضيف عليهم العرض البايولوجي (~2 ملم) حتى تطلع المسافة التقديرية بين الـ CEJ وحافة العظم</mark></p>
              <p>شوف جدول الشريحة 24 (بافتراض طول الجذر 15 ملم): <mark class="hl-class" data-pair="4">المرحلة 1 من 1 إلى 2 ملم والمرحلة 2 بالثلث التاجي (Coronal 1/3) والمرحلة 3 بالثلث الوسطي (Middle 1/3) والمرحلة 4 بالثلث الذروي (Apical 1/3)</mark></p>
              <p>وهذا المثال المحلول: <mark class="hl-num" data-pair="5">عدنا Biologic width = 2 mm و PPD = 4 mm و Recession = 2 mm</mark> نجمعهم يطلع <mark class="hl-exam" data-pair="6">فقدان العظم = 8 ملم</mark> وبما إنو الجذر طوله 15 ملم فـ 8 من 15 تساوي <mark class="hl-num" data-pair="7">تقريبا 50% فقدان عظم</mark> (واصل للثلث الوسطي يعني Stage III!) وهاي الـ 50% نفسها راح ناخذها للخطوة الجاية اللي هي Grading</p>
              <p>وبالشريحة 25 يراويك بالصور الحقيقية قيم الـ CAL المقابلة للمراحل: Stage I (1-2 ملم) و Stage II (3-4 ملم) و Stage III و IV (أكبر أو يساوي 5 ملم بحيث الثالث يهدد بفقدان أسنان إضافية والرابع يهدد بفقدان طقم الأسنان كله)</p>`
          }
        ],
        review: {
          simpleWay: "الـ Stage يقيس الشدة بأسوأ موقع على طول جذر 15 ملم: 1-2 ملم Stage I وبالتاجي Stage II وبالوسطي Stage III وبالذروي Stage IV وسريريا نجمع Recession + PPD + 2 mm biologic width",
          focusPoints: [
            "معادلة حساب موقع العظم سريرياً: Bone loss = Recession + PPD + Biologic width (~2 mm)",
            "الجدول حسب ثلث الجذر: Stage I (1–2 mm) | Stage II (Coronal 1/3) | Stage III (Middle 1/3) | Stage IV (Apical 1/3)",
            "المثال القياسي في Slide 24: 2 + 4 + 2 = 8 mm bone loss ÷ 15 mm root ≈ 50%",
            "تصنيف CAL في Slide 25: 1–2 mm (Stage I) و 3–4 mm (Stage II) و ≥ 5 mm (Stage III & IV)"
          ],
          terms: [
            { en: "Biologic width (~2 mm)", iq: "الأنسجة الرابطة والارتباط الطلائي فوق قمة العظم تُضاف دائماً (2 ملم) لتقدير مستوى العظم سريرياً" },
            { en: "Complexity of Management", iq: "صعوبة العلاج السريري والتعويضي التي تزداد كلما انتقل المريض من Stage I إلى Stage IV" }
          ],
          compare: {
            title: "مقارنة Stage III vs Stage IV عند CAL ≥ 5 mm",
            aLabel: "Stage III (Middle 1/3)",
            aText: "التهاب شديد مع احتمال فقدان أسنان إضافية (potential for additional tooth loss)",
            bLabel: "Stage IV (Apical 1/3)",
            bText: "التهاب متقدم مع فقدان واسع للأسنان واحتمال فقدان طقم الأسنان بالكامل (loss of dentition)"
          }
        }
      }
    ]
  },
  {
    pageNumber: 9,
    slideRangeLabel: "Slides 26–29",
    titleAr: "تحديد الدرجة (Grading) والحالة الحالية (Status) وعوامل الخطورة",
    titleEn: "Disease Grading (A, B, C), Disease Status & Risk Factors (Slides 26–29)",
    topics: [
      {
        id: "p9-t1",
        indexLabel: "الموضوع 17 · شرائح 26–27",
        titleEn: "Disease Grading Formula (% Bone Loss / Patient's Age) & Thresholds",
        titleAr: "درجة المرض (Grading A و B و C) ومعادلة نسبة العظم على العمر (الشرائح 26–27)",
        simId: "p9-grading-bone-age",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): مقارنة سرعة تطور المرض (A / B / C) بمعادلة العمر",
        segments: [
          {
            enHtml: `<h4>Slide 26 — Disease grading</h4>
              <p><strong>Grade A &#9744;; Grade B &#9744;; Grade C &#9744;</strong></p>
              <p><mark class="hl-def" data-pair="1">‘Grading’ aims to help identify how susceptible a patient is to periodontal disease</mark></p>
              <p><mark class="hl-func" data-pair="2">Grading assessed by using the worst site of bone loss due to periodontal disease along with the patient’s age. This will give an assessment of the rate of progression.</mark></p>
              <p>It is calculated according to the following formula:</p>
              <p><strong><mark class="hl-exam" data-pair="3">% Bone loss (worst site of periodontal bone loss) / Patient’s age</mark></strong></p>
              <h4>Slide 27 — Grading Thresholds &amp; Worked Examples</h4>
              <ul>
                <li><strong><mark class="hl-num" data-pair="4">&lt; 0.5 &rarr; Grade A:</mark></strong> Slow rate of progression</li>
                <li><strong><mark class="hl-num" data-pair="5">0.5-1.0 &rarr; Grade B:</mark></strong> Moderate rate of progression</li>
                <li><strong><mark class="hl-num" data-pair="6">&gt; 1.0 &rarr; Grade C:</mark></strong> Rapid rate of progression</li>
              </ul>
              <p>In the previous example, the % of bone loss (at worst site) = 50%</p>
              <ul>
                <li>Assuming the age was <mark class="hl-exam" data-pair="7">30 years then the result will be &gt; 1.0 (Grade C)</mark></li>
                <li>If the age was <mark class="hl-exam" data-pair="8">60 years then the result will be 0.5-1.0 (Grade B)</mark></li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">هسه نجي للخطوة الثالثة اللي هي الـ Grading وهاي كلش ذكية بالمنطق السريري:</span>
              <p>شنو يعني Grade؟ <mark class="hl-def" data-pair="1">تساعدنا نعرف شكد قابلية واستعداد المريض لمرض اللثة</mark> وليش نربطها بالعمر؟ لأن المريض اللي خسر نص عظمه وعمره 30 سنة مناعته ومرضه أخطر وأسرع بهواي من واحد خسر نفس النص وعمره 70 سنة! لذلك <mark class="hl-func" data-pair="2">نقيمها باستخدام أسوأ موقع لفقدان العظم ويه عمر المريض حتى نحسب معدل التقدم (Rate of progression)</mark></p>
              <p>القانون الذهبي (شريحة 26): <mark class="hl-exam" data-pair="3">نسبة فقدان العظم % في أسوأ موقع مقسومة على عمر المريض بالسنوات</mark></p>
              <p>والنتائج بشريحة 27 تحفظها مثل اسمك: <mark class="hl-num" data-pair="4">أقل من 0.5 يعني Grade A تطور بطيء</mark> و<mark class="hl-num" data-pair="5">من 0.5 إلى 1.0 يعني Grade B تطور متوسط</mark> و<mark class="hl-num" data-pair="6">أكبر من 1.0 يعني Grade C تطور سريع</mark></p>
              <p>شوف تطبيق المثال السابق اللي طلعنا بيه 50% فقدان عظم: <mark class="hl-exam" data-pair="7">لو عمره 30 سنة نقسم 50 ÷ 30 = 1.66 يعني أكبر من 1.0 فورا Grade C</mark> بس <mark class="hl-exam" data-pair="8">لو عمره 60 سنة نقسم 50 ÷ 60 = 0.83 يعني بين 0.5 و 1.0 فيطلع Grade B</mark></p>`
          }
        ],
        review: {
          simpleWay: "معادلة الـ Grade بسيطة كلش: نقسم (% فقدان العظم بأسوأ سن) على (عمر المريض)؛ أقل من 0.5 يصير A ومن 0.5 إلى 1.0 يصير B وفوك 1.0 يصير C",
          focusPoints: [
            "القانون: % Bone loss (worst site) ÷ Patient's age",
            "Grade A (< 0.5): Slow rate of progression",
            "Grade B (0.5–1.0): Moderate rate of progression",
            "Grade C (> 1.0): Rapid rate of progression",
            "نفس الـ 50% bone loss بعمر 30 تعطي Grade C (1.66) وبعمر 60 تعطي Grade B (0.83)"
          ],
          terms: [
            { en: "Susceptibility", iq: "قابلية المريض الوراثية والمناعية لتدمير الأنسجة الداعمة" },
            { en: "Rate of progression", iq: "سرعة تطور فقدان العظم عبر الزمن والمقدرة بنسبة العظم المفقود إلى العمر" }
          ],
          compare: {
            title: "تأثير العمر على Grade لنفس 50% Bone Loss",
            aLabel: "عمر 30 سنة (50 ÷ 30 = 1.67)",
            aText: "أكبر من 1.0 → Grade C (تدمير سريع وقابلية عالية)",
            bLabel: "عمر 60 سنة (50 ÷ 60 = 0.83)",
            bText: "بين 0.5 و 1.0 → Grade B (تدمير متوسط)"
          }
        }
      },
      {
        id: "p9-t2",
        indexLabel: "الموضوع 18 · شرائح 28–29",
        titleEn: "Disease Status (Stable, In Remission, Unstable) & Risk Factors",
        titleAr: "الحالة الحالية للمرض (Status) وعوامل الخطورة (Risk Factors) (الشرائح 28–29)",
        simId: "p9-status-risk-clinic",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): تقييم استقرار الحالة السريرية وعوامل الخطورة (السكري والتدخين)",
        segments: [
          {
            enHtml: `<h4>Slide 28 — Disease status</h4>
              <p><strong>Status: Stable &#9744; In remission &#9744; Unstable &#9744;</strong></p>
              <p><mark class="hl-def" data-pair="1">‘Status’ aims to determine the patient’s current disease status.</mark></p>
              <p><mark class="hl-warn" data-pair="2">Patients who have had a history of periodontal disease are at higher risk of further periodontal disease progression and require long-term maintenance.</mark></p>
              <table class="rad-table">
                <thead>
                  <tr><th>Currently Stable</th><th>Currently In Remission</th><th>Currently Unstable</th></tr>
                </thead>
                <tbody>
                  <tr>
                    <td><mark class="hl-func" data-pair="3">&bull; BOP &lt; 10%<br />&bull; PPD &le; 4mm<br />&bull; No BOP at 4mm sites</mark></td>
                    <td><mark class="hl-diff" data-pair="4">&bull; BOP &ge; 10%<br />&bull; PPD &le; 4mm<br />&bull; No BOP at 4mm sites</mark></td>
                    <td><mark class="hl-warn" data-pair="5">&bull; PPD &ge; 5mm<br />or<br />&bull; PPD &ge; 4mm and BOP</mark></td>
                  </tr>
                </tbody>
              </table>
              <h4>Slide 29 — Identification of ‘risk factors’</h4>
              <p><strong>Risk Factors ______________________</strong></p>
              <p><mark class="hl-cause" data-pair="6">Certain risk factors have the potential to impact development and progression of periodontal disease directly.</mark></p>
              <p>Examples include:</p>
              <ul>
                <li><mark class="hl-exam" data-pair="7">Poorly controlled type 2 diabetes</mark></li>
                <li><mark class="hl-exam" data-pair="7">Smoking</mark></li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">شوف الجدول الثلاثي مال Status بشريحة 28 هذا كلش مهم للتفريق بالامتحان:</span>
              <p><mark class="hl-def" data-pair="1">الـ Status يحدد وضع المريض الحالي هسه بالعيادة</mark> ولاحظ الجملة الذهبية: <mark class="hl-warn" data-pair="2">أي مريض عنده تاريخ سابق بالـ Periodontitis يبقى معرض لخطر عودة المرض ويحتاج متابعة طويلة الأمد (Long-term maintenance)</mark> يعني ما يتسمى Healthy أبداً</p>
              <p>شوف الحالات الثلاثة بالجدول:
              <br />1) <mark class="hl-func" data-pair="3">Currently Stable (مستقر حالياً): BOP أقل من 10% و PPD أصغر أو يساوي 4 ملم وماكو أي نزف بالمواقع اللي عمقها 4 ملم</mark>
              <br />2) <mark class="hl-diff" data-pair="4">Currently In Remission (في مرحلة هدوء): BOP أكبر أو يساوي 10% (عنده التهاب سطحي بسيط) و PPD أصغر أو يساوي 4 ملم وماكو نزف بالمواقع اللي عمقها 4 ملم</mark>
              <br />3) <mark class="hl-warn" data-pair="5">Currently Unstable (غير مستقر ونشط): إذا لقييت أي جيب ≥ 5 ملم OR لقييت جيب ≥ 4 ملم ومعاه نزف BOP</mark></p>
              <p>والركن الخامس والأخير هو تحديد عوامل الخطورة (شريحة 29): <mark class="hl-cause" data-pair="6">هي العوامل اللي تأثر مباشرة على ظهور وتفاقم مرض اللثة</mark> وأشهر مثالين معتمدين هما: <mark class="hl-exam" data-pair="7">السكري النوع الثاني غير المسيطر عليه والتدخين</mark></p>`
          }
        ],
        review: {
          simpleWay: "الفرق بين Stable و In Remission و Unstable يعتمد على الجيب 4 ملم والنزف: إذا الجيوب ≤ 4 وبدون نزف بالـ 4 ملم فإذا BOP < 10% يصير Stable وإذا ≥ 10% يصير In Remission أما إذا PPD ≥ 5 mm أو PPD ≥ 4 mm مع نزف ففوراً Unstable",
          focusPoints: [
            "Currently Stable: BOP < 10% و PPD ≤ 4 mm و No BOP at 4 mm sites",
            "Currently In Remission: BOP ≥ 10% و PPD ≤ 4 mm و No BOP at 4 mm sites",
            "Currently Unstable: PPD ≥ 5 mm أو (PPD ≥ 4 mm + BOP)",
            "أهم عاملي خطورة مباشرين في Slide 29: Poorly controlled type 2 diabetes و Smoking"
          ],
          terms: [
            { en: "In Remission", iq: "حالة هدوء نسبي لجيوب ≤ 4 ملم بدون نزف في جيوب 4 ملم لكن يوجد نزف سطحي ≥ 10% بمناطق أخرى" },
            { en: "Long-term maintenance", iq: "برنامج الزيارات الدورية المستمرة لمنع انتكاس مريض الـ Periodontitis بعد العلاج" }
          ],
          compare: {
            title: "الفرق الدقيق بين Stable و In Remission و Unstable",
            aLabel: "Stable vs In Remission",
            aText: "اثنينهم بيهم PPD ≤ 4 mm وبدون نزف بمواقع 4 mm والفرق فقط نسبة BOP أقل من 10% (Stable) مقابل ≥ 10% (In Remission)",
            bLabel: "Currently Unstable",
            bText: "وجود PPD ≥ 5 mm أو وجود جيب ≥ 4 mm مع BOP"
          }
        }
      }
    ]
  },
  {
    pageNumber: 10,
    slideRangeLabel: "Slides 30–34",
    titleAr: "مخطط القرار التشخيصي ومؤشر البلاك (PI%) ونقطة نهاية العلاج",
    titleEn: "Diagnostic Decision Flowchart, Plaque Index (PI%), Therapy Endpoint & Index Summary (Slides 30–34)",
    topics: [
      {
        id: "p10-t1",
        indexLabel: "الموضوع 19 · شريحة 30",
        titleEn: "Step-by-Step Clinical Diagnostic Flowchart (From Start to Final Diagnosis)",
        titleAr: "المخطط الانسيابي للتشخيص السريري خطوة بخطوة (الشريحة 30)",
        simId: "p10-diagnostic-pathway",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): مسار الفحص السريري من Interdental CAL إلى التشخيص النهائي",
        segments: [
          {
            enHtml: `<h4>Slide 30 — Diagnostic Decision Flowchart</h4>
              <ol>
                <li><strong>Start &rarr; <mark class="hl-exam" data-pair="1">Interdental CAL &ge; 2 teeth?</mark></strong>
                  <ul>
                    <li><strong>Yes &rarr; <mark class="hl-class" data-pair="2">Periodontitis</mark> &rarr; Record full chart BOP, PPD, CAL &rarr; Define Extent, Stage, Grade, Status, Risk factor</strong></li>
                    <li><strong>No &rarr; <mark class="hl-exam" data-pair="3">Facial/lingual CAL &ge; 2 teeth?</mark></strong>
                      <ul>
                        <li><strong>Yes &rarr; <mark class="hl-diff" data-pair="4">PPD &gt; 3 mm?</mark></strong>
                          <ul>
                            <li>Yes &rarr; Periodontitis</li>
                            <li>No &rarr; <mark class="hl-class" data-pair="5">Reduced &rarr; Record BOP</mark></li>
                          </ul>
                        </li>
                        <li><strong>No &rarr; <mark class="hl-class" data-pair="6">Intact &rarr; Record BOP</mark></strong></li>
                      </ul>
                    </li>
                  </ul>
                </li>
                <li><strong>Final BOP Branch (for Reduced or Intact):</strong>
                  <ul>
                    <li><mark class="hl-num" data-pair="7">&lt; 10% Healthy periodontium</mark></li>
                    <li><mark class="hl-num" data-pair="7">10%-30% Localized gingivitis</mark></li>
                    <li><mark class="hl-num" data-pair="7">&gt; 30% Generalized gingivitis</mark></li>
                  </ul>
                </li>
              </ol>`,
            iqHtml: `<span class="iq-speaker-label">شوف هاي الخريطة بشريحة 30 تختصرلك كل قرار التشخيص بدقيقة وحدة:</span>
              <p>تبدي الفحص من اليسار وتسأل نفسك أول سؤال: <mark class="hl-exam" data-pair="1">هل أكو Interdental CAL بسنين أو أكثر (غير متجاورين)؟</mark> إذا الجواب <strong>نعم</strong> فورا تروح لخانة <mark class="hl-class" data-pair="2">Periodontitis وتسجل الفول تشارت (BOP و PPD و CAL) وتحدد الأركان الخمسة: Extent و Stage و Grade و Status و Risk factor</mark></p>
              <p>أما إذا الجواب <strong>لا</strong> نروح نسأل السؤال الثاني: <mark class="hl-exam" data-pair="3">هل أكو CAL بالجهة الوجهية أو اللسانية (Facial/lingual) بسنين أو أكثر؟</mark> إذا <strong>نعم</strong> نسأل: <mark class="hl-diff" data-pair="4">هل معاه PPD أكبر من 3 ملم؟</mark> إذا <strong>نعم</strong> هم يرجع يودينا لـ Periodontitis! أما إذا <strong>لا</strong> (يعني بس انحسار بدون جيوب عميقة) معناها <mark class="hl-class" data-pair="5">أنسجة مختزلة (Reduced)</mark></p>
              <p>وإذا أصلا ماكو CAL لا بين الأسنان ولا بوجه السن معناها <mark class="hl-class" data-pair="6">أنسجة كاملة (Intact)</mark> وبالحالتين (Reduced أو Intact) نسجل الـ BOP: <mark class="hl-num" data-pair="7">أقل من 10% يعني لثة سليمة ومن 10%-30% التهاب لثة موضعي وأكثر من 30% التهاب لثة عام</mark></p>`
          }
        ],
        review: {
          simpleWay: "مخطط القرار السريري يسأل أولا عن Interdental CAL إذا نعم فهو Periodontitis وإذا لا يسأل عن Facial/lingual CAL + PPD > 3 mm وإذا لا يروح للـ BOP (<10% صحة و 10-30% موضعي و >30% عام)",
          focusPoints: [
            "إذا كان Interdental CAL ≥ 2 teeth موجود: نتوجه مباشرة لـ Periodontitis ونسجل BOP و PPD و CAL",
            "إذا غاب Interdental CAL نختبر Facial/lingual CAL ≥ 2 teeth مع شرط PPD > 3 mm",
            "إذا غاب الجيب (> 3 mm) مع وجود CAL بالسطح الوجهي ننتقل لفرع Reduced ونفحص BOP",
            "تفرع BOP النهائي: <10% Healthy و 10%-30% Localized gingivitis و >30% Generalized gingivitis"
          ],
          terms: [
            { en: "Facial/lingual CAL pathway", iq: "المسار التشخيصي الثاني اللي يفحص الانحسار على السطوح الحرة للسن ويتحقق من وجود جيب > 3 ملم" },
            { en: "Full chart BOP, PPD, CAL", iq: "الفحص الشامل لكل أسنان الفم الستة مواقع بعد تأكيد تشخيص Periodontitis" }
          ],
          compare: {
            title: "متى يكون Facial/lingual CAL مجرد Reduced vs Periodontitis؟",
            aLabel: "PPD ≤ 3 mm",
            aText: "يدخل مسار Reduced وتفحص BOP لتحديد صحة أو التهاب لثة مختزلة",
            bLabel: "PPD > 3 mm",
            bText: "يتحول فوراً إلى تشخيص Periodontitis مع شرط CAL ≥ 3 mm"
          }
        }
      },
      {
        id: "p10-t2",
        indexLabel: "الموضوع 20 · شرائح 31–34",
        titleEn: "Plaque Index (PI %), Therapy Endpoint, Follow-Up & Index Summary Map",
        titleAr: "مؤشر البلاك (PI %) ونقطة نهاية العلاج ومتابعة 3 أشهر وخريطة المؤشرات (الشرائح 31–34)",
        simId: "p10-plaque-disclosing",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): كاشف البلاك على 4 أسطح وحساب نسبة PI% ونهاية العلاج",
        segments: [
          {
            enHtml: `<h4>Slide 31 — Plaque Index (PI %) — 2nd Visit</h4>
              <ul>
                <li>Disclose and allow to rinse.</li>
                <li>A probe may be used to confirm the presence of plaque.</li>
                <li><mark class="hl-def" data-pair="1">Scores recorded on four surfaces; distal, mid and mesial points on the facial (buccal) and lingual (palatal) aspects.</mark></li>
                <li>Score as follows:
                  <ul>
                    <li><mark class="hl-num" data-pair="2">0 = no plaque (left blank)</mark></li>
                    <li><mark class="hl-num" data-pair="2">1 = plaque present (recorded &radic;)</mark></li>
                  </ul>
                </li>
              </ul>
              <h4>Slide 32 — Calculating Plaque Percentage</h4>
              <p><mark class="hl-exam" data-pair="3">Number of surfaces with plaque / (Total number of teeth X 4) X 100</mark></p>
              <ul>
                <li>According to previous example, plaque present on <mark class="hl-num" data-pair="4">30 surfaces out of 112</mark></li>
                <li>The plaque % = <mark class="hl-num" data-pair="4">26.7% (27%)</mark></li>
                <li><mark class="hl-exam" data-pair="5">The target is to achieve &lt;10% plaque score</mark></li>
              </ul>
              <h4>Slide 33 — Endpoint of periodontal therapy &amp; Follow-up visit</h4>
              <ul>
                <li><strong>Endpoint of periodontal therapy:</strong> <mark class="hl-func" data-pair="6">No periodontal pockets &gt; 4 mm with bleeding on probing or no deep periodontal pockets &ge; 6 mm</mark></li>
                <li><strong>Follow-up visit:</strong>
                  <ul>
                    <li><mark class="hl-num" data-pair="7">3 months after termination of the treatment</mark></li>
                    <li>Repeat measuring all clinical indices</li>
                  </ul>
                </li>
              </ul>
              <h4>Slide 34 — For periodontitis patient (Clinical Index Summary Map)</h4>
              <ul>
                <li><strong><mark class="hl-class" data-pair="8">CAL is used to determine:</mark></strong> Extent, Stage, Grade</li>
                <li><strong><mark class="hl-class" data-pair="9">PPD is used to determine:</mark></strong> Endpoint of periodontal therapy, Status</li>
                <li><strong><mark class="hl-class" data-pair="10">BOP is used to determine:</mark></strong> Status (Stable, In remission, Unstable)</li>
              </ul>`,
            iqHtml: `<span class="iq-speaker-label">شوف هاي الأربع شرائح الأخيرة (31–34) تجمعلك شغل الزيارة الثانية والمقارنة النهائية كلها:</span>
              <p>بـ Slide 31 نقيس مؤشر البلاك بالزيارة الثانية: نحط صبغة كاشفة للبلاك (Disclosing solution) والمريض يتمضمض وممكن نستخدم البروب للتأكد <mark class="hl-def" data-pair="1">التسجيل يصير على 4 أسطح للسن (محيط السن على نقاط distal و mid و mesial على الجهة الـ facial و lingual)</mark> <mark class="hl-num" data-pair="2">الـ 0 معناه ماكو بلاك ونتركه فارغ والـ 1 معناه موجود بلاك ونسجله</mark></p>
              <p>بـ Slide 32 قانون البلاك: <mark class="hl-exam" data-pair="3">عدد الأسطح اللي بيها بلاك مقسوم على (عدد الأسنان × 4) مضروب في 100</mark> وبالمثال طلع <mark class="hl-num" data-pair="4">30 سطح من أصل 112 (يعني 28 سن × 4) فالنسبة 26.7% تقريبا 27%</mark> و<mark class="hl-exam" data-pair="5">هدفنا العلاجي نوصل لنسبة بلاك أقل من 10%</mark></p>
              <p>بـ Slide 33 شلون نعرف علاجنا نجح ووصلنا للـ Endpoint؟ <mark class="hl-func" data-pair="6">لما ما يظل أي جيب أكبر من 4 ملم ينزف عند السبر أو ما تظل أي جيوب عميقة أكبر أو تساوي 6 ملم</mark> ومتى نسوي زيارة المتابعة؟ <mark class="hl-num" data-pair="7">بعد 3 أشهر من انتهاء العلاج ونعيد قياس كل المؤشرات السريرية</mark></p>
              <p>وبـ Slide 34 هذا أروع ملخص يجي نصاً بالامتحان: <mark class="hl-class" data-pair="8">الـ CAL يحدد 3 شغلات: Extent و Stage و Grade</mark> و<mark class="hl-class" data-pair="9">الـ PPD يحدد شغلتين: Endpoint of therapy و Status</mark> و<mark class="hl-class" data-pair="10">الـ BOP يحدد Status (مستقر أو هدوء أو غير مستقر)</mark></p>`
          }
        ],
        review: {
          simpleWay: "احفظ ملخص Slide 34 حرفياً: CAL للـ Extent والـ Stage والـ Grade بينما PPD للـ Endpoint والـ Status والـ BOP للـ Status وموعد المتابعة بعد 3 أشهر والهدف <10% بلاك",
          focusPoints: [
            "معادلة Plaque %: عدد الأسطح × 100 ÷ (عدد الأسنان × 4) والهدف < 10%",
            "المثال في Slide 32: 30 ÷ 112 × 100 = 26.7% (27%)",
            "Endpoint of therapy: لا توجد جيوب > 4 mm مع BOP ولا جيوب عميقة ≥ 6 mm",
            "Follow-up visit: بعد 3 months من نهاية العلاج",
            "CAL → Extent + Stage + Grade | PPD → Endpoint + Status | BOP → Status"
          ],
          terms: [
            { en: "Endpoint of periodontal therapy", iq: "هدف نجاح العلاج اللثوي وهو اختفاء الجيوب > 4 ملم النازفة والجيوب ≥ 6 ملم" },
            { en: "Disclosing agent", iq: "صبغة طبية خاصة تلون طبقة البلاك وتكشفها بوضوح قبل المضمضة والتسجيل" }
          ],
          compare: {
            title: "مهام المقاييس السريرية الثلاثة (Slide 34)",
            aLabel: "CAL (الأنسجة الداعمة الثابتة)",
            aText: "يُستخدم لتحديد Extent و Stage و Grade",
            bLabel: "PPD & BOP (الوضع والنشاط الحالي)",
            bText: "PPD يحدد Endpoint و Status بينما BOP يحدد Status"
          }
        }
      }
    ]
  },
  {
    pageNumber: 11,
    slideRangeLabel: "Slide 35",
    titleAr: "الحل التفصيلي للحالة السريرية الأولى (مريض السكري 70 سنة)",
    titleEn: "Solved Clinical Case 1: Generalized Periodontitis, Stage 4, Grade C, Currently Stable (Slide 35)",
    topics: [
      {
        id: "p11-t1",
        indexLabel: "الموضوع 21 · شريحة 35",
        titleEn: "Solved Case 1: Full Diagnostic Breakdown & Mathematical Proof",
        titleAr: "الحل النموذجي للحالة الأولى: كل خطوة بالحساب والتشخيص النهائي (الشريحة 35)",
        simId: "p11-solved-case1",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): الحل الكامل للحالة الأولى (Stage 4 / Grade C / Stable)",
        segments: [
          {
            enHtml: `<h4>Slide 35 — Solved Clinical Case 1</h4>
              <p><strong>History:</strong> 70-year-old male, regular attender; Poorly controlled diabetic, never smoker; Manual brushes x2/day, no interdental cleaning; Previous tooth loss due to periodontal disease; Poorly controlled type 2 diabetic.</p>
              <p><strong>Examination:</strong> Plaque score 20%; BOP &lt;10% of sites; Obvious interdental recession affecting 80% of teeth; PPD (2 mm for all teeth); Recession (worst site = 8 mm).</p>
              <ul>
                <li><strong>Diagnosis, extent ?</strong> <mark class="hl-class" data-pair="1">Generalized periodontitis (80% &gt; 30%)</mark></li>
                <li><strong>Staging ?</strong> <mark class="hl-num" data-pair="2">8 mm + 2 mm PPD + 2 mm biologic width = 12 mm &rarr; Stage 4</mark></li>
                <li><strong>Grading ?</strong> <mark class="hl-num" data-pair="3">80% bone loss / 70 years = 1.14 &gt; 1.0 &rarr; Grade C</mark></li>
                <li><strong>Status?</strong> <mark class="hl-func" data-pair="4">PPD 2 mm (&le;4 mm) and BOP &lt; 10% &rarr; Currently stable</mark></li>
                <li><strong>Risk factor?</strong> <mark class="hl-cause" data-pair="5">Unstable (poorly controlled) type 2 diabetic</mark></li>
              </ul>
              <p><strong><mark class="hl-exam" data-pair="6">Final Diagnosis: Generalized periodontitis, Stage 4, Grade c, currently stable, unstable diabetic</mark></strong></p>`,
            iqHtml: `<span class="iq-speaker-label">رجعنا للحالة الأولى اللي عرضها الدكتور بالبداية وهسه نحلها سوا خطوة بخطوة:</span>
              <p>1) <strong>التشخيص والامتداد:</strong> عنده فقدان ارتباط بين الأسنان واضح وعنده أسنان مفقودة بسبب مرض اللثة والانحسار صايب 80% من الأسنان يعني أكبر من 30% فإذن <mark class="hl-class" data-pair="1">Generalized periodontitis</mark></p>
              <p>2) <strong>المرحلة (Stage):</strong> نجمع <mark class="hl-num" data-pair="2">8 ملم انحسار + 2 ملم جيب + 2 ملم عرض بايولوجي = 12 ملم فقدان عظم</mark> (من أصل 15 ملم جذر يعني واصل للثلث الذروي) وفقد أسنان سابقاً بسبب المرض فإذن <mark class="hl-num" data-pair="2">Stage 4</mark></p>
              <p>3) <strong>الدرجة (Grade):</strong> نقسم <mark class="hl-num" data-pair="3">80% فقدان عظم ÷ عمر 70 سنة = 1.14 وبما إنو أكبر من 1.0 فإذن Grade C</mark></p>
              <p>4) <strong>الحالة الحالية (Status):</strong> انتبه! رغم إنو عظم سنونه رايح هواي لكن حالياً بالعيادة لأن حجي ملتزم بالمراجعة: <mark class="hl-func" data-pair="4">كل جيوبه 2 ملم ونزفه أقل من 10% إذن حالته حالياً Currently stable</mark></p>
              <p>5) <strong>عامل الخطورة:</strong> <mark class="hl-cause" data-pair="5">مريض سكري غير مسيطر عليه (unstable diabetic)</mark> وهذا السطر النهائي: <mark class="hl-exam" data-pair="6">Generalized periodontitis, Stage 4, Grade c, currently stable, unstable diabetic</mark></p>`
          }
        ],
        review: {
          simpleWay: "لا تنخدع بكون المريض Stable حالياً وتقول Stage 1! العظم المفقود تاريخياً 12 ملم (Stage 4) ونسبة 80% ÷ 70 سنة = 1.14 (Grade C) لكن بسبب التزامه صار حالياً Stable",
          focusPoints: [
            "80% teeth affected (> 30%) → Generalized periodontitis",
            "8 mm recession + 2 mm PPD + 2 mm biologic width = 12 mm (apical 1/3) → Stage 4",
            "80 ÷ 70 = 1.14 (> 1.0) → Grade C",
            "PPD = 2 mm (≤ 4 mm) و BOP < 10% → Currently stable",
            "Risk factor: Unstable (poorly controlled) diabetic"
          ],
          terms: [
            { en: "Stage 4 currently stable", iq: "خسارة عظم تاريخية متقدمة جداً لكن المرض حالياً متوقف ومسيطر عليه بالصيانة الدورية" },
            { en: "80 / 70 = 1.14", iq: "حاصل قسمة نسبة فقدان العظم على العمر وفيها تتجاوز النتيجة عتبة 1.0 فتكون Grade C" }
          ],
          compare: {
            title: "الفرق بين الشدة التاريخية (Stage 4) والاستقرار الحالي (Stable)",
            aLabel: "Stage 4 & Grade C",
            aText: "يعكسان حجم الضرر التاريخي المتراكم بالعظم (80% bone loss و 12 mm)",
            bLabel: "Currently Stable",
            bText: "يعكس هدوء الالتهاب اليوم (BOP < 10% و PPD 2 mm) ويحتاج صيانة مستمرة"
          }
        }
      }
    ]
  },
  {
    pageNumber: 12,
    slideRangeLabel: "Slides 36–37",
    titleAr: "الحل التفصيلي للحالة السريرية الثانية والختام",
    titleEn: "Solved Clinical Case 2 (30-Year-Old Pregnant Female) & Lecture Conclusion (Slides 36–37)",
    topics: [
      {
        id: "p12-t1",
        indexLabel: "الموضوع 22 · شرائح 36–37",
        titleEn: "Solved Case 2: Generalized Periodontitis, Stage 4, Grade C, Currently Unstable & Closing",
        titleAr: "الحل النموذجي للحالة الثانية (الحامل بعمر 30 سنة) وختام المحاضرة (الشرائح 36–37)",
        simId: "p12-solved-case2",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): الحل الكامل للحالة الثانية (Stage 4 / Grade C / Unstable)",
        segments: [
          {
            enHtml: `<h4>Slide 36 — Solved Clinical Case 2</h4>
              <p><strong>History:</strong> 30-year-old female, symptomatic attender; Pregnant with no other relevant medical history, never smoker; Manual brushes x1/day; Previous loss of teeth due to excessive mobility.</p>
              <p><strong>Examination:</strong> Plaque score 70%; BOP 80% of sites; Obvious loss of interdental papillae; PPD (&gt; 5 mm for all teeth); CAL ?.</p>
              <ul>
                <li><strong>Diagnosis, extent ?</strong> <mark class="hl-class" data-pair="1">Generalized periodontitis (all teeth involved &gt; 30%)</mark></li>
                <li><strong>Staging ?</strong> <mark class="hl-num" data-pair="2">Radiographic bone loss at apical 1/3 and apex + previous loss due to mobility &rarr; Stage 4</mark></li>
                <li><strong>Grading ?</strong> <mark class="hl-num" data-pair="3">90% bone loss in some teeth / 30 years = 3.0 &gt; 1.0 &rarr; Grade C</mark></li>
                <li><strong>Status?</strong> <mark class="hl-warn" data-pair="4">PPD &gt; 5 + 80% BOP &rarr; Currently unstable</mark></li>
                <li><strong>Risk factor?</strong> <mark class="hl-diff" data-pair="5">No specific risk factors (non-diabetic, never smoker)</mark></li>
              </ul>
              <p><strong><mark class="hl-exam" data-pair="6">Final Diagnosis: Generalized periodontitis, Stage 4, Grade c, currently unstable, no specific risk factors</mark></strong></p>
              <h4>Slide 37 — Closing</h4>
              <p><strong>Thank you</strong></p>`,
            iqHtml: `<span class="iq-speaker-label">وهاي الحالة الثانية والأخيرة شوف شلون حلّها الدكتور بالتفصيل:</span>
              <p>1) <strong>التشخيص والامتداد:</strong> كل الأسنان بيها جيوب > 5 ملم وفقدان الحليمات اللثوية واضح وواصلة لأغلب الفم (> 30%) فإذن <mark class="hl-class" data-pair="1">Generalized periodontitis</mark></p>
              <p>2) <strong>المرحلة (Stage):</strong> بالـ OPG البانوراما مبين <mark class="hl-num" data-pair="2">ذوبان العظم واصل للثلث الذروي وقمة الجذر (Apical 1/3 and apex) وعدها خلع سابق بسبب الحركة الشديدة</mark> فهذا مباشرة <mark class="hl-num" data-pair="2">Stage 4</mark></p>
              <p>3) <strong>الدرجة (Grade):</strong> نقسم <mark class="hl-num" data-pair="3">90% فقدان عظم ÷ عمر 30 سنة = 3.0 وهي أكبر بهواي من 1.0 يعني Grade C</mark></p>
              <p>4) <strong>الحالة الحالية (Status):</strong> <mark class="hl-warn" data-pair="4">جيوبها أكبر من 5 ملم والنزف 80%</mark> إذن المرض بنص نشاطه وتدميره يعني <mark class="hl-warn" data-pair="4">Currently unstable</mark></p>
              <p>5) <strong>عامل الخطورة:</strong> <mark class="hl-diff" data-pair="5">الحمل يزيد التفاعل اللثوي لكن بالتصنيف الرسمي مو هو عامل الخطورة الأساسي مثل السكري والتدخين فهنا نكتب no specific risk factors</mark> وهذه الجملة النهائية: <mark class="hl-exam" data-pair="6">Generalized periodontitis, Stage 4, Grade c, currently unstable, no specific risk factors</mark> وبسلايد 37 يقولكم الدكتور Thank you وعاشوا الأبطال اللي وصلوا للنهاية</p>`
          }
        ],
        review: {
          simpleWay: "بنية عمرها 30 سنة عندها ذوبان عظم 90% لقمة الجذر يعني Stage 4 و Grade C (90÷30=3.0) ولأن الجيوب > 5 mm والنزف 80% فهي Unstable وبدون Risk factor معتمد",
          focusPoints: [
            "كل الأسنان فيها PPD > 5 mm → Generalized periodontitis",
            "فقدان عظم بالـ Apical 1/3 والذروة + خلع سابق بسبب الحركة → Stage 4",
            "90% ÷ 30 = 3.0 (> 1.0) → Grade C",
            "PPD > 5 mm + 80% BOP → Currently unstable",
            "حامل وغير مدخنة وبدون تاريخ مرضي جهازي → No specific risk factors"
          ],
          terms: [
            { en: "Currently Unstable", iq: "وجود التهاب نشط مع جيوب ≥ 5 ملم أو ≥ 4 ملم مع نزف يتطلب علاجاً نشطاً فورياً" },
            { en: "90 / 30 = 3.0", iq: "أعلى نسبة سرعة تدمير في الأمثلة وتثبت Grade C بشكل قاطع" }
          ],
          compare: {
            title: "خلاصة الفرق بين الحالة الأولى (Slide 35) والثانية (Slide 36)",
            aLabel: "Case 1 (70 سنة سكري)",
            aText: "Generalized, Stage 4, Grade C, Currently Stable, Unstable Diabetic",
            bLabel: "Case 2 (30 سنة حامل)",
            bText: "Generalized, Stage 4, Grade C, Currently Unstable, No Specific Risk Factors"
          }
        }
      }
    ]
  }
];

export const PAGE_REVIEWS = {
  1: {
    title: "ملخص الصفحة 1: الافتتاحية والحالة السريرية الأولى (Slides 1–3)",
    simpleWay: "انطلاق المحاضرة بالتأكيد على رسالة طب الأسنان ثم أول حالة سريرية لرجّال 70 سنة سكري غير منتظم عنده انحسار 8 ملم على 80% من الأسنان مع PPD 2 ملم و BOP < 10%",
    takeaways: [
      "عنوان المحاضرة: Classification of Periodontal disease للدكتور طالب الموسوي",
      "في Case 1: انحسار 8 ملم + 2 ملم PPD + 2 ملم biologic width = 12 ملم فقدان عظم",
      "80% من الأسنان متأثرة مع سكري نوع ثاني غير مسيطر عليه ومريض غير مدخن"
    ],
    traps: [
      "لا تغلط وتشخص الحالة الأولى Healthy لمجرد إن الـ BOP أقل من 10% والـ PPD يساوي 2 ملم لأن عنده خسارة عظم 80% وسابقة قلع بسبب مرض اللثة"
    ]
  },
  2: {
    title: "ملخص الصفحة 2: الحالة السريرية الثانية وتصنيف 2017 العام (Slides 4–5)",
    simpleWay: "الحالة الثانية لشابة 30 سنة عندها 90% ذوبان عظم وجيوب >5 ملم ونزف 80% وتصنيف 2017 يقسم كل الحالات إلى 4 أبواب رئيسية",
    takeaways: [
      "تصنيف 2017 يتكون من: 1) صحة اللثة والـ Gingivitis بنوعيه 2) الـ Periodontitis بأشكاله الثلاثة 3) حالات أخرى مثل الخراج والإطباق 4) أمراض ما حول الزرعة",
      "الحالة الثانية (Slide 4) تمثل مرضاً نشطاً وشديداً بعمر صغير مع حركة أسنان سابقة وفقدان الحليمات"
    ],
    traps: [
      "تذكر إن قسم الـ Peri-implant disease and conditions أُضيف كباب رابع مستقل بالكامل في تصنيف 2017"
    ]
  },
  3: {
    title: "ملخص الصفحة 3: تفصيل الأقسام الأربعة ومقارنة 1999 vs 2017 (Slides 6–10)",
    simpleWay: "الفرق التاريخي: سنة 1999 جان عندنا Chronic و Aggressive بينما بسنة 2017 اندمجوا تحت Periodontitis بتقييم Stage I–IV و Grade A–C",
    takeaways: [
      "أشكال Periodontitis في 2017: 1) Necrotizing (Herrera 2018) 2) Systemic ICD (Jepsen/Caton/Albandar 2018) 3) Periodontitis (Fine/Needleman/Billings 2018)",
      "Stages I–IV تعتمد على Severity و Complexity of Management",
      "Grades A–C تعتمد على Rate of progression و Anticipated treatment response"
    ],
    traps: [
      "بعض الطلاب ينسون إن Necrotizing Periodontal Diseases تضم 3 مستويات: Gingivitis و Periodontitis و Stomatitis"
    ]
  },
  4: {
    title: "ملخص الصفحة 4: قوة السبر 25 g ومؤشر النزف BOP (Slides 11–12)",
    simpleWay: "قوة البروب تساوي 25 g (ابيضاض الظفر) ونحسب %BOP بتقسيم الأسطح النازفة × 100 على (عدد الأسنان × 6)",
    takeaways: [
      "قوة السبر القياسية: 25 g تكافئ القوة اللازمة لـ blanch a fingernail",
      "في جدول BOP نضع 1 لوجود النزف و 0 لغيابه عبر 6 مواقع لكل سن",
      "الأسنان المفقودة مثل XX (26 و 27) لا تدخل في المقام"
    ],
    traps: [
      "انتبه للمقام في معادلة BOP: نضرب عدد الأسنان في 6 مواقع وليس في 4"
    ]
  },
  5: {
    title: "ملخص الصفحة 5: تعريف PPD و CAL والحالات الثلاث (Slides 13–14)",
    simpleWay: "PPD من حافة اللثة للقاع و CAL من خط CEJ للقاع؛ مع الانحسار نجمع (+) ومع تضخم اللثة نطرح (-) وعند CEJ يبقون متساويين",
    takeaways: [
      "Recession 3 mm + PPD 6 mm → CAL = 9 mm",
      "Overgrowth 3 mm و PPD 6 mm → CAL = 6 - 3 = 3 mm",
      "Gingiva at CEJ و PPD 6 mm → CAL = PPD = 6 mm"
    ],
    traps: [
      "بأسئلة الـ Overgrowth لا تجمع الرقمين أبداً! التضخم يصنع جيب كاذب فلازم تطرحه من PPD"
    ]
  },
  6: {
    title: "ملخص الصفحة 6: تخطيط الأساس Baseline وتعريف الصحة اللثوية (Slides 15–17)",
    simpleWay: "جدول الأساس يقارن PPD و CAL ويكشف أسوأ موقع (سن 12 CAL=7) والصحة اللثوية تحتاج BOP <10% و PPD ≤3 mm سواء Intact أو Reduced بدون تاريخ Periodontitis",
    takeaways: [
      "Health: BOP < 10% و PPD ≤ 3 mm",
      "Intact: بدون CAL وبدون Radiographic bone loss",
      "Reduced: يوجد CAL وقد يوجد bone loss لكن الشرط الصارم No history of periodontitis"
    ],
    traps: [
      "شريحتي 16 و 17 تؤكدان نفس الشرط: أي تاريخ سابق للـ Periodontitis يمنع تشخيص المريض كـ Healthy حتى لو شُفي"
    ]
  },
  7: {
    title: "ملخص الصفحة 7: تعريف Gingivitis و Periodontitis (Slides 18–20)",
    simpleWay: "Gingivitis يعني BOP ≥10% (موضعي 10-30% وعام >30%) مع PPD ≤3 mm بينما Periodontitis يعني Interdental CAL بسنين غير متجاورين أو Buccal/Oral CAL ≥3 mm مع PPD >3 mm",
    takeaways: [
      "Gingivitis: BOP 10%–30% Localized و >30% Generalized و PPD ≤ 3 mm",
      "Periodontitis Criterion 1: Interdental CAL ≥ 2 non-adjacent teeth",
      "Periodontitis Criterion 2: Buccal or Oral CAL ≥ 3 mm with PPD > 3 mm at ≥ 2 teeth"
    ],
    traps: [
      "لا تشخص Gingivitis إذا جان جيب السن > 3 mm مع فقدان ارتباط لأنك دخلت بتعريف Periodontitis"
    ]
  },
  8: {
    title: "ملخص الصفحة 8: الامتداد Extent وتحديد المراحل Staging (Slides 21–25)",
    simpleWay: "Extent إما موضعي (<30%) أو عام (>30%) أو Molar/Incisor والـ Staging يعتمد على أسوأ موقع بالعظم (1–2 ملم I و ثلث تاجي II و ثلث وسطي III و ثلث ذروي IV) وسريرياً نجمع Recession + PPD + 2 mm",
    takeaways: [
      "قالب التشخيص الكامل يضم: Extent + Stage + Grade + Status + Risk Factors",
      "حساب العظم سريرياً (Slide 24): Biologic width (2 mm) + PPD (4 mm) + Recession (2 mm) = 8 mm (حوالي 50% من جذر 15 mm)",
      "تقسيم CAL حسب Slide 25: 1–2 mm (Stage I) و 3–4 mm (Stage II) و ≥5 mm (Stage III & IV)"
    ],
    traps: [
      "نسيان إضافة 2 mm للـ Biologic width عند تقدير موقع قمة العظم سريرياً من الـ CEJ"
    ]
  },
  9: {
    title: "ملخص الصفحة 9: Grading و Status وعوامل الخطورة (Slides 26–29)",
    simpleWay: "Grade = نسبة العظم بأسوأ موقع ÷ العمر (<0.5 A و 0.5-1.0 B و >1.0 C) والـ Status يتحدد حسب BOP و PPD (≤4 بدون نزف أو ≥5) وأشهر Risk factors السكري والتدخين",
    takeaways: [
      "مثال Slide 27: 50% bone loss بعمر 30 → >1.0 (Grade C) وبعمر 60 → 0.5–1.0 (Grade B)",
      "Stable: BOP < 10% و PPD ≤ 4 mm و No BOP at 4 mm",
      "In Remission: BOP ≥ 10% و PPD ≤ 4 mm و No BOP at 4 mm",
      "Unstable: PPD ≥ 5 mm أو PPD ≥ 4 mm مع BOP"
    ],
    traps: [
      "الخلط بين Stable و In Remission: كلاهما PPD ≤ 4 mm وبدون نزف بالـ 4 mm والفرق فقط في نسبة BOP الكلية (<10% مقابل ≥10%)"
    ]
  },
  10: {
    title: "ملخص الصفحة 10: خريطة القرار ومؤشر البلاك ونهاية العلاج (Slides 30–34)",
    simpleWay: "مخطط Slide 30 يحدد مسار التشخيص ومؤشر البلاك يحسب على 4 أسطح والهدف <10% ونهاية العلاج اختفاء الجيوب >4 ملم النازفة أو ≥6 ملم ومراجعة بعد 3 أشهر",
    takeaways: [
      "معادلة PI%: الأسطح المصابة × 100 ÷ (عدد الأسنان × 4) والمثال = 30 ÷ 112 = 26.7% (27%)",
      "الهدف النهائي للبلاك < 10% وفحص المتابعة بعد 3 months",
      "خريطة Slide 34: CAL للـ Extent/Stage/Grade و PPD للـ Endpoint/Status و BOP للـ Status"
    ],
    traps: [
      "تذكر دائماً أن البلاك يُفحص على 4 أسطح للسن بينما BOP يُفحص على 6 أسطح"
    ]
  },
  11: {
    title: "ملخص الصفحة 11: الحل الكامل للحالة الأولى (Slide 35)",
    simpleWay: "النتيجة النهائية للرجّال 70 سنة: Generalized periodontitis Stage 4 Grade C currently stable unstable diabetic",
    takeaways: [
      "الامتداد: 80% teeth affected > 30% → Generalized",
      "المرحلة: 8 mm + 2 mm + 2 mm = 12 mm + فقدان أسنان → Stage 4",
      "الدرجة: 80% ÷ 70 = 1.14 (> 1.0) → Grade C",
      "الحالة وعامل الخطورة: PPD 2 mm + BOP < 10% → Currently stable وعنده Unstable diabetic"
    ],
    traps: [
      "انتبه لنقطة إنو المريض يكون Stage 4 Grade C وبنفس الوقت Currently Stable لأن العلاج والمواظبة وقفت الالتهاب الحالي"
    ]
  },
  12: {
    title: "ملخص الصفحة 12: الحل الكامل للحالة الثانية والختام (Slides 36–37)",
    simpleWay: "النتيجة النهائية للشابة 30 سنة الحامل: Generalized periodontitis Stage 4 Grade C currently unstable no specific risk factors",
    takeaways: [
      "الامتداد: كل الأسنان متأثرة > 30% → Generalized",
      "المرحلة: عظم واصل للثلث الذروي وقمة الجذر + فقدان أسنان بالحركة → Stage 4",
      "الدرجة: 90% ÷ 30 = 3.0 (> 1.0) → Grade C",
      "الحالة وعامل الخطورة: PPD > 5 mm + 80% BOP → Currently unstable وبدون Risk factor محدد"
    ],
    traps: [
      "الحمل هنا ليس عامل خطورة مستقل في خانة Risk Factors الخاصة بتصنيف 2017 مقارنة بالسكري غير المسيطر عليه والتدخين"
    ]
  }
};
