/**
 * محرك المستشار الذكي المحلي لنسخة جمهورية العراق 🇮🇶
 * منفصل 100% عن بيانات الأردن (عدا بنك الـ 481 دورة مجانية المشترك)
 * يعتمد على المصادر الرسمية العراقية: MOHESR / Dirasat / PE-Gate / MHE-KRG / FPSB / COSIT / ILO / Study in Iraq
 */

import { IRAQ_MAJORS } from "@/data/countries/iraq/majors";
import { IRAQ_UNIVERSITIES } from "@/data/countries/iraq/universities";
import {
  IRAQ_ADMISSIONS_DATA,
  IRAQ_FPSB_METRICS,
  IRAQ_PREP_SYSTEM,
  IRAQ_SALARY_BENCHMARKS,
} from "@/data/countries/iraq/market-stats";
import {
  IRAQ_INTL_GUIDE_SECTIONS,
  IRAQ_STUDY_FUNDING_TRACKS,
} from "@/data/countries/iraq/international-guide";
import { certifications, getRecommendedCoursesForMajor } from "@/data/certifications";

export function generateIraqAdvisorResponse(userMessage: string): string {
  const q = userMessage.trim();
  const qLower = q.toLowerCase();

  // 1. فحص وجود معدل السادس الإعدادي في الرسالة (مثل 95 أو 84.5 أو 100.5)
  const gpaMatch = q.match(/(?:معدل|معدلي|مجموع|درجة|جاب|جبت)?\s*(\d{2,3}(?:\.\d+)?)/);
  const gpaVal = gpaMatch ? parseFloat(gpaMatch[1]) : null;
  const isGpaQuestion =
    gpaVal !== null &&
    gpaVal >= 50 &&
    gpaVal <= 103 &&
    (q.includes("معدل") ||
      q.includes("سادس") ||
      q.includes("قبول") ||
      q.includes("أدخل") ||
      q.includes("ادخل") ||
      q.includes("يقبلني") ||
      q.includes("تخصص"));

  // 2. سؤال عن مبادرة «ادرس في العراق» أو الطلبة الوافدين
  if (
    q.includes("وافد") ||
    q.includes("ادرس في العراق") ||
    q.includes("منح") ||
    q.includes("معادلة") ||
    q.includes("أجنبي") ||
    q.includes("اجنبي") ||
    qLower.includes("study in iraq")
  ) {
    const tracksText = IRAQ_STUDY_FUNDING_TRACKS.map(
      (t) => `- **${t.title} (${t.badge}):** ${t.description}`,
    ).join("\n");
    const conds = IRAQ_INTL_GUIDE_SECTIONS[0].bulletPoints.slice(0, 4).map((b) => `- ${b}`).join("\n");
    return `### 🇮🇶 مرشد الطلبة الوافدين — مبادرة «ادرس في العراق» (Study in Iraq)

البوابة الرسمية الوحيدة للتقديم هي منصة وزارة التعليم العالي العراقية: **studyiniraq.scrd-gate.gov.iq**

#### مسارات التمويل والمنح المتاحة:
${tracksText}

#### أبرز الشروط القانونية الرسمية:
${conds}

#### التصديق والمعادلة:
تُصدَّق الشهادة الثانوية أو الجامعية من وزارة التربية/التعليم العالي ثم الخارجية في بلدك ثم **السفارة العراقية**، وتُستكمل المعادلة عبر **دائرة البعثات والعلاقات الثقافية (scrd-gate.gov.iq)** خلال السنة الأولى.

💡 يمكنك مراجعة كافة التفاصيل والخطوات في قسم **«مرشد الطلبة الوافدين»** داخل النسخة العراقية من المنصة.`;
  }

  // 3. سؤال عن جامعة عراقية محددة من الـ 127 مؤسسة
  const matchedUni = IRAQ_UNIVERSITIES.find(
    (u) =>
      q.includes(u.name) ||
      (u.name.length > 6 && q.includes(u.name.replace("جامعة ", "").replace("كلية ", ""))),
  );
  if (matchedUni && (q.includes("جامعة") || q.includes("كلية") || q.includes("ميزات") || q.includes("موقع"))) {
    return `### 🏛️ بطاقة المؤسسة التعليمية: ${matchedUni.name}

- **التصنيف الإداري:** ${matchedUni.sector}
- **المحافظة:** ${matchedUni.governorate}
- **الموقع الرسمي:** ${matchedUni.website}
- **التخصصات الرئيسية المعتمدة:** ${matchedUni.majorsText}
- **أبرز ما يميزها للطلاب:** ${matchedUni.highlight}

💡 يمكنك استعراض كافة الـ **127 جامعة وكلية عراقية معتمدة** ومقارنتها حسب المحافظة ونوع الجامعة في صفحة **«استكشاف الجامعات»**.`;
  }

  // 4. سؤال عن تخصص عراقي محدد
  const matchedMajor = IRAQ_MAJORS.find(
    (m) =>
      q.includes(m.name) ||
      m.name
        .split(/[\s،()]+/)
        .filter((w) => w.length >= 4)
        .some((w) => q.includes(w)),
  );
  if (matchedMajor && !isGpaQuestion) {
    const recCourses = getRecommendedCoursesForMajor(
      matchedMajor.field,
      matchedMajor.certificationIds,
      3,
    );
    const coursesMd = recCourses
      .map((c) => `- **${c.title}** (${c.provider}) — مجانية بالكامل`)
      .join("\n");
    return `### 🎓 التحليل الرسمي للتخصص في العراق: ${matchedMajor.name}

- **التصنيف في سوق العمل العراقي:** **${matchedMajor.classification}** (مستوى المخاطرة: ${matchedMajor.risk})
- **وضع التعيين الحكومي (مجلس الخدمة الاتحادي):** ${matchedMajor.govAppointment}
- **الطلب في القطاع الخاص العراقي (COSIT / ILO):** ${matchedMajor.privateDemand}
- **فرص العمل الحر والنقابي:** ${matchedMajor.freelanceSyndicate}
- **الحدود الدنيا الاسترشادية:** ${matchedMajor.typicalCutoff}

#### واقع التخصص في العراق:
${matchedMajor.summary}

#### أبرز الجامعات العراقية التي تدرّسه:
- **الحكومية:** ${matchedMajor.publicUniversities.slice(0, 5).join("، ")}
- **الأهلية المعتمدة:** ${matchedMajor.privateUniversities.slice(0, 4).join("، ")}

#### الاعتماد والنقابة:
${matchedMajor.accreditation}

#### دورات مجانية معتمدة مقترحة لك (من بنك الـ ${certifications.length} دورة):
${coursesMd}

#### بدائل ذكية في العراق:
${matchedMajor.alternatives.map((a) => `- **${a.name}:** ${a.reason}`).join("\n")}`;
  }

  // 5. تحليل معدل السادس الإعدادي العراقي
  if (isGpaQuestion && gpaVal !== null) {
    const eligibleCentral = IRAQ_ADMISSIONS_DATA.filter((a) => gpaVal >= a.centralCutoff - 0.5);
    const eligibleParallel = IRAQ_ADMISSIONS_DATA.filter(
      (a) => gpaVal < a.centralCutoff - 0.5 && gpaVal >= a.parallelOrPrivateMin,
    );

    const centralList =
      eligibleCentral.length > 0
        ? eligibleCentral
            .slice(0, 6)
            .map(
              (a) =>
                `- **${a.majorName}** (${a.university}) — حد أدنى ~${a.centralCutoff}% | الحالة: **${a.status}** | التعيين: ${a.govAppointment}`,
            )
            .join("\n")
        : "- معدلك يؤهلك بقوة للكليات الأهلية المعتمدة (pe-gate.org) أو الدراسة المسائية والكليات التقنية.";

    const parallelList =
      eligibleParallel.length > 0
        ? eligibleParallel
            .slice(0, 4)
            .map(
              (a) =>
                `- **${a.majorName}** — متاح عبر الموازي/الأهلي (بدءاً من ~${a.parallelOrPrivateMin}%) | القسط: ${a.annualTuitionIQD}`,
            )
            .join("\n")
        : "";

    return `### 🧭 تحليل فرص القبول في الجامعات العراقية لمعدل ${gpaVal}%

بناءً على **الحدود الدنيا للقبول المركزي (dirasat.mohesr.gov.iq)** وضوابط **بوابة التعليم الأهلي (pe-gate.org)**:

#### 1. تخصصات متاحة لك في القبول المركزي الحكومي (مجاني):
${centralList}

${
  parallelList
    ? `#### 2. تخصصات إضافية يمكنك الوصول إليها عبر «الموازي الحكومي» أو «الجامعات الأهلية»:
${parallelList}`
    : ""
}

#### 💡 نصيحة المستشار لسوق العمل العراقي:
لا تعتمد على **التعيين الحكومي المركزي** وحده (إذ يواجه فائضاً وضغط موازنة في معظم التخصصات وفق **مجلس الخدمة الاتحادي fpsc.gov.iq**). ركّز على التخصصات ذات **الطلب المرتفع في القطاع الخاص** أو **الامتياز النقابي والعمل الحر** (مثل الذكاء الاصطناعي، الأمن السيبراني، هندسة النفط، التمريض، المحاسبة والمصارف)، وادعمها بشهادات مجانية من قسم **«دورات مجانية»** في المنصة!`;
  }

  // 6. سؤال عن الرواتب والأجور بالدينار العراقي
  if (q.includes("راتب") || q.includes("رواتب") || q.includes("أجور") || q.includes("اجور") || q.includes("دينار")) {
    const rows = IRAQ_SALARY_BENCHMARKS.map(
      (s) =>
        `- **${s.sector}:** بداية المسار (${s.entrySalaryIQD}) ← ذوي الخبرة (${s.seniorSalaryIQD}) | طلب القطاع الخاص: **${s.privateDemand}**`,
    ).join("\n");
    return `### 💰 مؤشرات الرواتب والأجور في جمهورية العراق (بالدينار العراقي د.ع)

وفق **قانون رواتب موظفي الدولة رقم 22 لسنة 2008** (الدرجة السابعة للبكالوريوس: راتب اسمي **296,000 د.ع** + مخصصات الشهادة والهندسية 35%–50% والطبية والخطورة) ومسوحات **هيئة الإحصاء (COSIT) ومنظمة العمل الدولية (ILO)**:

${rows}

💡 **ملاحظة مهمة:** رواتب القطاع الخاص في شركات النفط والاتصالات والمصارف والعمل البرمجي عن بُعد تتفوق عادةً بفارق كبير على السلم الحكومي التقليدي.`;
  }

  // 7. سؤال عن التعيين المركزي / مجلس الخدمة الاتحادي / الفائض
  if (
    q.includes("تعيين") ||
    q.includes("مجلس الخدمة") ||
    q.includes("فائض") ||
    q.includes("راكد") ||
    q.includes("مطلوب") ||
    q.includes("تدرج")
  ) {
    const fpsbText = IRAQ_FPSB_METRICS.map(
      (f) =>
        `- **${f.field}:** وضع التعيين: **${f.govStatus}** | القطاع الخاص: **${f.privateDemand}** | العمل الحر/النقابي: ${f.freelanceOption}`,
    ).join("\n");
    return `### 📊 خريطة التعيين المركزي وسوق العمل في العراق (مجلس الخدمة الاتحادي fpsc.gov.iq)

يعتمد التقييم الرسمي في العراق على **المؤشر المركّب الثلاثي** (بديل النسب التشغيلية الرقمية):

${fpsbText}

⚖️ **تذكير قانوني:** التعيين الحكومي في العراق يتم حصراً عبر بوابة **مجلس الخدمة العامة الاتحادي (fpsc.gov.iq)** مع أولوية محدودة للطب البشري والتمريض والأوائل وحملة الشهادات العليا، بينما يشكّل **القطاع الخاص والعمل الحر والنقابي** المسار الأضمن للأمان الوظيفي.`;
  }

  // 8. سؤال عن الأقساط الدراسية (الموازي / الأهلي)
  if (q.includes("قسط") || q.includes("أقساط") || q.includes("اقساط") || q.includes("موازي") || q.includes("أهلي") || q.includes("اهلي")) {
    return `### 🏛️ الأقساط الدراسية السنوية في العراق بالدينار العراقي (د.ع)

#### 1. التعليم الحكومي الخاص الصباحي (الموازي — mohesr.gov.iq):
- **الطب البشري:** 9,000,000 د.ع سنوياً (قبل التخفيض الوزاري السنوي).
- **طب الأسنان:** 7,500,000 د.ع سنوياً.
- **الصيدلة:** 7,000,000 د.ع سنوياً.
- **هندسة النفط والعمارة:** 3,000,000 د.ع سنوياً | **بقية الهندسة:** 2,500,000 د.ع | **التقنيات الهندسية:** 2,000,000 د.ع.
- **الإدارة والقانون والآداب:** 1,000,000 – 1,500,000 د.ع سنوياً.
*(ملاحظة: غالباً ما تقر الوزارة تخفيضات سنوية تتراوح بين 30% و50% وفق التعليمات الوزارية).*

#### 2. الجامعات والكليات الأهلية المعتمدة (pe-gate.org):
- **الطب البشري:** 10,000,000 – 15,000,000 د.ع سنوياً.
- **طب الأسنان والصيدلة:** 7,500,000 – 10,000,000 د.ع سنوياً.
- **التقنيات الطبية والتمريض:** 2,500,000 – 4,500,000 د.ع سنوياً.
- **الهندسة وتقنية المعلومات:** 2,500,000 – 4,000,000 د.ع سنوياً.
- **القانون والإدارة والمحاسبة واللغات:** 1,200,000 – 2,500,000 د.ع سنوياً.`;
  }

  // 9. سؤال عن فروع السادس الإعدادي أو زانكولاين
  if (q.includes("سادس") || q.includes("إحيائي") || q.includes("تطبيقي") || q.includes("زانكولاين") || q.includes("كردستان")) {
    const branches = IRAQ_PREP_SYSTEM.branches
      .map((b) => `- **${b.name}:** ${b.systemNote} — ${b.eligibleColleges}`)
      .join("\n");
    return `### 📚 نظام السادس الإعدادي والقبول المركزي في العراق

${IRAQ_PREP_SYSTEM.summary}

${branches}

#### قواعد احتساب المعدل:
${IRAQ_PREP_SYSTEM.scoringRules.map((r) => `- ${r}`).join("\n")}`;
  }

  // 10. رد ترحيبي إرشادي عراقي شامل
  return `### 👋 أهلاً بك في المستشار الذكي — نسخة جمهورية العراق 🇮🇶

يمكنني مساعدتك فوراً ببيانات رسمية عراقية 100% في أي من المواضيع التالية:
- **تحليل معدلك في السادس الإعدادي:** اكتب مثلاً *"معدلي 92% علمي، ما أفضل التخصصات المتاحة لي في العراق؟"*
- **استكشاف أي جامعة من الـ 127 جامعة وكلية عراقية** (حكومية اتحادية، إقليم كردستان، تقنية، أو أهلية معتمدة).
- **معرفة وضع التعيين المركزي والقطاع الخاص** لأي تخصص وفق **مجلس الخدمة العامة الاتحادي (fpsc.gov.iq)** و**هيئة الإحصاء (cosit.gov.iq)**.
- **الأقساط الدراسية بالدينار العراقي (د.ع)** لقنوات الموازي والأهلي (pe-gate.org) ومتوسط الرواتب الشهرية في العراق.
- **مبادرة «ادرس في العراق» (studyiniraq.scrd-gate.gov.iq)** للطلبة الوافدين ومعادلة الشهادات.
- **ترشيح دورات مجانية معتمدة** من بنك الـ **${certifications.length}** دورة المشترك في المنصة.

اسألني سؤالك بالتفصيل وسأجيبك فوراً! 🚀`;
}
