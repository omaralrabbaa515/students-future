#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
مولّد الموسوعة الشاملة والتفصيلية لكل ميزة وأداة وزاوية في منصة «الطلاب والمستقبل»
الإصدار: Enterprise Platform Encyclopedia v3.0 (ديسمبر 2026)
يولّد:
  1. PLATFORM_COMPLETE_FEATURES_GUIDE.md (نسخة Markdown فائقة التفصيل)
  2. public/platform-complete-guide.html (نسخة ويب وطباعة فاخرة)
  3. public/platform-complete-guide.pdf  (ملف PDF احترافي عالي الدقة)
"""

import os
import subprocess
import shutil
import base64

BASE_DIR = "/Users/mahmoudjaw/.gemini/antigravity/scratch/students-future"
PUBLIC_DIR = os.path.join(BASE_DIR, "public")
LOGO_PATH = os.path.join(PUBLIC_DIR, "logo.png")

logo_data_uri = ""
if os.path.exists(LOGO_PATH):
    with open(LOGO_PATH, "rb") as img_f:
        b64 = base64.b64encode(img_f.read()).decode("utf-8")
        logo_data_uri = f"data:image/png;base64,{b64}"

# ==============================================================================
# 1. بناء ملف الـ HTML الفاخر المخصص للطباعة وتوليد الـ PDF (18 فصلاً تفصيلياً)
# ==============================================================================

HTML_CONTENT = f"""<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>الموسوعة التفصيلية الشاملة لمنصة الطلاب والمستقبل — الإصدار v3.0 (ديسمبر 2026)</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Fira+Code:wght@400;500;600&display=swap" rel="stylesheet" />
  <style>
    @page {{
      size: A4;
      margin: 12mm 13mm 14mm 13mm;
    }}
    @page :first {{
      margin: 0;
    }}
    * {{
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }}
    body {{
      margin: 0;
      padding: 0;
      font-family: "IBM Plex Sans Arabic", "Cairo", system-ui, sans-serif;
      color: #0F172A;
      background: #FFFFFF;
      line-height: 1.65;
      font-size: 9.15pt;
    }}

    /* ================= COVER PAGE ================= */
    .cover {{
      width: 210mm;
      height: 297mm;
      background: linear-gradient(155deg, #020617 0%, #0F172A 38%, #1E3A8A 74%, #4C1D95 100%);
      color: #FFFFFF;
      padding: 20mm 18mm 18mm 18mm;
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      page-break-after: always;
    }}
    .cover::before {{
      content: "";
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(to left, rgba(255,255,255,0.06) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px);
      background-size: 36px 36px;
      pointer-events: none;
    }}
    .cover-glow-1 {{
      position: absolute;
      top: -60px;
      left: -60px;
      width: 300px;
      height: 300px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(56,189,248,0.28), transparent 70%);
    }}
    .cover-glow-2 {{
      position: absolute;
      bottom: -80px;
      right: -80px;
      width: 340px;
      height: 340px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(168,85,247,0.32), transparent 70%);
    }}
    .cover-top {{
      position: relative;
      z-index: 2;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid rgba(255,255,255,0.18);
      padding-bottom: 12px;
    }}
    .cover-badge {{
      display: inline-block;
      background: rgba(56,189,248,0.18);
      border: 1px solid rgba(56,189,248,0.45);
      color: #BAE6FD;
      padding: 5px 14px;
      border-radius: 999px;
      font-size: 8.5pt;
      font-weight: 700;
    }}
    .cover-version {{
      font-family: "Fira Code", monospace;
      font-size: 8.5pt;
      color: #E2E8F0;
      background: rgba(255,255,255,0.1);
      padding: 4px 12px;
      border-radius: 999px;
    }}
    .cover-center {{
      position: relative;
      z-index: 2;
      text-align: center;
      margin: 8mm 0;
    }}
    .cover-logo {{
      width: 96px;
      height: 96px;
      object-fit: contain;
      border-radius: 22px;
      background: rgba(255,255,255,0.08);
      padding: 8px;
      border: 1px solid rgba(255,255,255,0.22);
      box-shadow: 0 18px 40px rgba(0,0,0,0.45);
      margin-bottom: 14px;
    }}
    .cover-kicker {{
      font-family: "Cairo", sans-serif;
      font-size: 11pt;
      font-weight: 800;
      color: #38BDF8;
      letter-spacing: 0.4px;
      margin-bottom: 6px;
    }}
    .cover-title {{
      font-family: "Cairo", sans-serif;
      font-size: 27pt;
      font-weight: 900;
      line-height: 1.25;
      margin: 0 0 10px 0;
      color: #FFFFFF;
    }}
    .cover-subtitle {{
      font-size: 11.2pt;
      line-height: 1.75;
      color: #CBD5E1;
      max-width: 162mm;
      margin: 0 auto 18px auto;
    }}
    .cover-kpis {{
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 9px;
      margin-top: 10px;
    }}
    .cover-kpi {{
      background: rgba(255,255,255,0.09);
      border: 1px solid rgba(255,255,255,0.18);
      border-radius: 14px;
      padding: 10px 8px;
      text-align: center;
    }}
    .cover-kpi .num {{
      font-family: "Cairo", sans-serif;
      font-size: 17pt;
      font-weight: 900;
      color: #38BDF8;
      display: block;
      line-height: 1.15;
    }}
    .cover-kpi .lbl {{
      font-size: 7.8pt;
      color: #E2E8F0;
      font-weight: 600;
      margin-top: 3px;
      display: block;
    }}
    .cover-meta {{
      position: relative;
      z-index: 2;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      background: rgba(15,23,42,0.72);
      border: 1px solid rgba(56,189,248,0.3);
      border-radius: 16px;
      padding: 13px 16px;
      font-size: 8.6pt;
    }}
    .cover-meta-item strong {{
      color: #7DD3FC;
    }}
    .cover-footer {{
      position: relative;
      z-index: 2;
      text-align: center;
      font-size: 8.2pt;
      color: #94A3B8;
      border-top: 1px solid rgba(255,255,255,0.14);
      padding-top: 10px;
    }}

    /* ================= CONTENT STYLING ================= */
    .chapter {{
      margin-bottom: 14px;
    }}
    .page-break {{
      page-break-before: always;
    }}
    .chapter-banner {{
      background: linear-gradient(135deg, #0F172A 0%, #1E3A8A 65%, #3730A3 100%);
      color: #FFFFFF;
      border-radius: 14px;
      padding: 11px 16px;
      margin: 14px 0 12px 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      page-break-after: avoid;
      break-after: avoid;
    }}
    .chapter-banner h2 {{
      font-family: "Cairo", sans-serif;
      font-size: 13.5pt;
      font-weight: 900;
      margin: 0;
      color: #FFFFFF;
    }}
    .chapter-num {{
      font-family: "Fira Code", monospace;
      font-size: 8.2pt;
      font-weight: 700;
      background: rgba(56,189,248,0.22);
      border: 1px solid rgba(56,189,248,0.45);
      color: #BAE6FD;
      padding: 3px 10px;
      border-radius: 999px;
      white-space: nowrap;
    }}
    h3 {{
      font-family: "Cairo", sans-serif;
      font-size: 11.2pt;
      font-weight: 800;
      color: #1D4ED8;
      margin: 13px 0 6px 0;
      padding-right: 9px;
      border-right: 4px solid #2563EB;
      page-break-after: avoid;
      break-after: avoid;
    }}
    h4 {{
      font-family: "Cairo", sans-serif;
      font-size: 9.8pt;
      font-weight: 800;
      color: #0F172A;
      margin: 9px 0 4px 0;
      page-break-after: avoid;
      break-after: avoid;
    }}
    p {{
      margin: 0 0 7px 0;
      text-align: justify;
    }}
    ul, ol {{
      margin: 4px 0 8px 0;
      padding-right: 18px;
    }}
    li {{
      margin-bottom: 3.5px;
    }}
    code {{
      font-family: "Fira Code", monospace;
      font-size: 8.2pt;
      background: #F1F5F9;
      color: #1E3A8A;
      padding: 1px 5px;
      border-radius: 5px;
      border: 1px solid #E2E8F0;
      direction: ltr;
      display: inline-block;
    }}
    pre {{
      font-family: "Fira Code", monospace;
      font-size: 7.0pt;
      line-height: 1.42;
      background: #0F172A;
      color: #E2E8F0;
      padding: 8px 10px;
      border-radius: 10px;
      overflow-x: auto;
      direction: ltr;
      text-align: left;
      margin: 5px 0 8px 0;
      page-break-inside: avoid;
      break-inside: avoid;
    }}
    table {{
      width: 100%;
      border-collapse: collapse;
      margin: 6px 0 9px 0;
      font-size: 8.15pt;
    }}
    thead {{
      display: table-header-group;
    }}
    tr {{
      page-break-inside: avoid;
      break-inside: avoid;
    }}
    th {{
      background: #1E293B;
      color: #FFFFFF;
      font-weight: 700;
      padding: 5px 7px;
      border: 1px solid #334155;
      text-align: right;
    }}
    td {{
      padding: 4.5px 7px;
      border: 1px solid #CBD5E1;
      vertical-align: top;
    }}
    tbody tr:nth-child(even) {{
      background: #F8FAFC;
    }}

    /* Cards & Callouts */
    .grid-2 {{
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 9px;
      margin: 7px 0 10px 0;
    }}
    .grid-3 {{
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 8px;
      margin: 7px 0 10px 0;
    }}
    .card {{
      border: 1px solid #CBD5E1;
      background: #F8FAFC;
      border-radius: 11px;
      padding: 9px 11px;
      page-break-inside: avoid;
      break-inside: avoid;
    }}
    .card-title {{
      font-family: "Cairo", sans-serif;
      font-weight: 800;
      font-size: 9.4pt;
      color: #1E3A8A;
      margin-bottom: 4px;
    }}
    .callout {{
      border-radius: 11px;
      padding: 9px 12px;
      margin: 8px 0 10px 0;
      font-size: 8.9pt;
      page-break-inside: avoid;
      break-inside: avoid;
    }}
    .callout-blue {{
      background: #EFF6FF;
      border: 1px solid #BFDBFE;
      border-right: 4px solid #2563EB;
    }}
    .callout-emerald {{
      background: #ECFDF5;
      border: 1px solid #A7F3D0;
      border-right: 4px solid #059669;
    }}
    .callout-amber {{
      background: #FFFBEB;
      border: 1px solid #FDE68A;
      border-right: 4px solid #D97706;
    }}
    .callout-violet {{
      background: #F5F3FF;
      border: 1px solid #DDD6FE;
      border-right: 4px solid #7C3AED;
    }}
    .pill {{
      display: inline-block;
      padding: 1.5px 8px;
      border-radius: 999px;
      font-size: 7.5pt;
      font-weight: 700;
    }}
    .pill-good {{ background: #D1FAE5; color: #065F46; }}
    .pill-warn {{ background: #FEF3C7; color: #92400E; }}
    .pill-bad {{ background: #FEE2E2; color: #991B1B; }}
    .pill-blue {{ background: #DBEAFE; color: #1E40AF; }}
    .pill-violet {{ background: #EDE9FE; color: #5B21B6; }}

    .toc-grid {{
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px 14px;
      margin-top: 8px;
    }}
    .toc-item {{
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 9px;
      border-radius: 8px;
      border: 1px solid #E2E8F0;
      background: #F8FAFC;
      font-size: 8.6pt;
      font-weight: 700;
    }}
    .toc-num {{
      font-family: "Fira Code", monospace;
      background: #1D4ED8;
      color: #FFFFFF;
      width: 24px;
      height: 24px;
      border-radius: 6px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 7.8pt;
      flex-shrink: 0;
    }}
    .closing-box {{
      background: linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%);
      color: #FFFFFF;
      border-radius: 14px;
      padding: 12px 16px;
      text-align: center;
      margin-top: 8px;
      page-break-inside: avoid;
      break-inside: avoid;
    }}
  </style>
</head>
<body>

<!-- ============================= COVER PAGE ============================= -->
<section class="cover">
  <div class="cover-glow-1"></div>
  <div class="cover-glow-2"></div>

  <div class="cover-top">
    <span class="cover-badge">المرجع الموسوعي الرسمي الكامل لكل مزايا وأدوات وزوايا المنصة</span>
    <span class="cover-version">Release v3.0 · Dec 2026</span>
  </div>

  <div class="cover-center">
    {f'<img src="{logo_data_uri}" alt="شعار منصة الطلاب والمستقبل" class="cover-logo" />' if logo_data_uri else ''}
    <div class="cover-kicker">منصة «الطلاب والمستقبل» الذكية — students-future.com</div>
    <h1 class="cover-title">الدليل الموسوعي الشامل والتفصيلي<br />لكل ميزة وأداة وزاوية في المنصة</h1>
    <p class="cover-subtitle">
      توثيق معمّق ومفصّل بأدق التفاصيل التشغيلية والوظيفية والبرمجية لجميع الصفحات والأدوات والخوارزميات
      وقواعد البيانات مع آخر التحديثات الكبرى: جدول التكميلي 2026 والمؤقت الحي، حاسبة معدل التوجيهي
      الأردني (سنة أولى + ثانية + BTEC)، بنك الـ 481 دورة مجانية، مرشد الطلبة الوافدين (22 دولة عربية)،
      استوديو اختبار المنصة ثلاثي المناظير، ومنظومة جمهورية العراق الكاملة (127 جامعة).
    </p>

    <div class="cover-kpis">
      <div class="cover-kpi"><span class="num">121</span><span class="lbl">تخصصاً أردنياً محللاً</span></div>
      <div class="cover-kpi"><span class="num">481</span><span class="lbl">دورة وشهادة مجانية</span></div>
      <div class="cover-kpi"><span class="num">19 + 127</span><span class="lbl">جامعة أردنية وعراقية</span></div>
      <div class="cover-kpi"><span class="num">14</span><span class="lbl">وحدة في لوحة الإدارة</span></div>
      <div class="cover-kpi"><span class="num">22</span><span class="lbl">دولة في مرشد الوافدين</span></div>
      <div class="cover-kpi"><span class="num">26</span><span class="lbl">موعد امتحان تكميلي 2026</span></div>
      <div class="cover-kpi"><span class="num">34 + 16</span><span class="lbl">مصدراً رسمياً موثقاً</span></div>
      <div class="cover-kpi"><span class="num">131</span><span class="lbl">رابطاً مفهرساً في SEO</span></div>
    </div>
  </div>

  <div class="cover-meta">
    <div class="cover-meta-item"><strong>إعداد وإشراف:</strong> فريق المستقبل — عمر الرباع ومحمود جوارنة</div>
    <div class="cover-meta-item"><strong>النطاق الرسمي:</strong> https://students-future.com</div>
    <div class="cover-meta-item"><strong>المستودع البرمجي:</strong> github.com/omaralrabbaa515/students-future</div>
    <div class="cover-meta-item"><strong>تاريخ التحديث الشامل:</strong> كانون الأول (ديسمبر) 2026</div>
    <div class="cover-meta-item"><strong>المعمارية البرمجية:</strong> React 19 + TanStack Start + Nitro + Vite 8</div>
    <div class="cover-meta-item"><strong>حالة النظام:</strong> Production Enterprise · Multi-Country Ready</div>
  </div>

  <div class="cover-footer">
    منصة «الطلاب والمستقبل» — نحو قرار أكاديمي مبني على الأرقام ومستقبل مهني واعٍ لشباب الأردن والعالم العربي © 2026 / 2027
  </div>
</section>

<!-- ============================= TABLE OF CONTENTS ============================= -->
<div class="chapter">
  <div class="chapter-banner">
    <h2>فهرس الموسوعة الشاملة (18 فصلاً تفصيلياً)</h2>
    <span class="chapter-num">TOC · 18 Chapters</span>
  </div>
  <p>
    صُمم هذا الدليل ليشرح <strong>كل زاوية، كل صفحة، كل تبويب، كل أداة تفاعلية، كل خوارزمية، وكل تحديث برمجي</strong>
    في منصة «الطلاب والمستقبل» بتفصيل شامل لا يترك صغيرة ولا كبيرة دون توضيح دقيق وموثّق مباشرةً من الشيفرة المصدرية للمشروع.
  </p>
  <div class="toc-grid">
    <div class="toc-item"><span class="toc-num">01</span>الهوية الاستراتيجية وسجل آخر التحديثات الكبرى v3.0</div>
    <div class="toc-item"><span class="toc-num">02</span>الغلاف العام للواجهة والشريط العلوي ونظام التصميم</div>
    <div class="toc-item"><span class="toc-num">03</span>الصفحة الرئيسية والجولة الاسترشادية التفاعلية (5 محطات)</div>
    <div class="toc-item"><span class="toc-num">04</span>بوابة «امتحاناتك الوزارية»: جدول التكميلي 2026 والمؤقت الحي</div>
    <div class="toc-item"><span class="toc-num">05</span>حاسبة معدل التوجيهي الأردني (سنتان + BTEC) ومكتشف التخصصات</div>
    <div class="toc-item"><span class="toc-num">06</span>المستشار الأكاديمي والمهني الذكي الهجين (Gemini + محلي 100%)</div>
    <div class="toc-item"><span class="toc-num">07</span>دليل التخصصات الأردنية الشامل (121 تخصصاً في 13 كلية)</div>
    <div class="toc-item"><span class="toc-num">08</span>مستكشف الجامعات الأردنية الحكومية والخاصة (19 جامعة)</div>
    <div class="toc-item"><span class="toc-num">09</span>مرشد الطلبة الوافدين «ادرس في الأردن» (9 أجزاء و22 دولة)</div>
    <div class="toc-item"><span class="toc-num">10</span>مختبر المقارنة اللحظية الثنائية والثلاثية (/compare)</div>
    <div class="toc-item"><span class="toc-num">11</span>بنك الدورات والشهادات العالمية المجانية المعتمدة (481 دورة)</div>
    <div class="toc-item"><span class="toc-num">12</span>شبكة المصادر والوثائق الرسمية المعتمدة (34 مصدراً)</div>
    <div class="toc-item"><span class="toc-num">13</span>حساب الطالب والشارات الأكاديمية + المصادقة وحذف Google</div>
    <div class="toc-item"><span class="toc-num">14</span>لوحة الإدارة العليا والتحكم الشامل (14 وحدة متكاملة)</div>
    <div class="toc-item"><span class="toc-num">15</span>استوديو اختبار المنصة والمعاينة الحية ثلاثية المناظير</div>
    <div class="toc-item"><span class="toc-num">16</span>منظومة جمهورية العراق المعزولة (127 جامعة والمؤشر المركّب)</div>
    <div class="toc-item"><span class="toc-num">17</span>منظومة محركات البحث SEO والـ APIs والمعمارية البرمجية</div>
    <div class="toc-item"><span class="toc-num">18</span>الأداء، العزل الأمني، التحمّل، وخلاصة التميز التقني</div>
  </div>
</div>

<!-- ============================= CHAPTER 1 ============================= -->
<div class="chapter page-break">
  <div class="chapter-banner">
    <h2>الفصل الأول: الهوية الاستراتيجية وسجل آخر التحديثات الكبرى (v3.0)</h2>
    <span class="chapter-num">Chapter 01</span>
  </div>

  <h3>1.1 الرسالة الوطنية والهدف الجوهري للمنصة</h3>
  <p>
    تُعد منصة <strong>«الطلاب والمستقبل»</strong> منظومة وطنية ذكية متكاملة للتوجيه الأكاديمي والمهني ومواءمة التعليم
    الجامعي مع واقع سوق العمل الحقيقي في <strong>المملكة الأردنية الهاشمية</strong> (مع توسّع إقليمي جاهز لـ
    <strong>جمهورية العراق</strong> ضمن بيئة الاختبار المعزولة). تعالج المنصة أربع مشكلات جذرية مزمنة:
  </p>
  <ol>
    <li><strong>القضاء على الاختيار العشوائي والبطالة التراكمية:</strong> تحذير الطلبة استباقياً من التخصصات الراكدة والمشبعة استناداً إلى أرقام هيئة الخدمة والإدارة العامة (ديوان الخدمة المدنية سابقاً)، وتوجيههم نحو التخصصات المطلوبة والبدائل الذكية.</li>
    <li><strong>توحيد البيانات الرسمية المتفرقة:</strong> جمع مؤشرات وزارة التعليم العالي، وحدة تنسيق القبول الموحد، هيئة الاعتماد (HEAC)، دائرة الإحصاءات العامة، منصة سجّل، والضمان الاجتماعي في نافذة واحدة مجانية وسريعة.</li>
    <li><strong>ردم فجوة المهارات العملية قبل التخرج:</strong> ربط كل تخصص جامعي بمسار شهادات ودورات مجانية معتمدة عالمياً (<strong>481 دورة</strong> من 14 جهة دولية وعربية) لتعزيز قابلية التوظيف والعمل عن بُعد.</li>
    <li><strong>مرافقة الطالب من قاعة التوجيهي حتى أول وظيفة:</strong> توفير أدوات تفاعلية عملية تبدأ من جدول الامتحان التكميلي والمؤقت التنازلي وحاسبة معدل السنتين، وصولاً للمستشار الذكي ومختبر المقارنة وملف الطالب.</li>
  </ol>

  <h3>1.2 سجل أحدث التحديثات الجوهرية في المنصة (حتى ديسمبر 2026)</h3>
  <table>
    <thead>
      <tr>
        <th style="width: 24%;">التحديث / الميزة الكبرى</th>
        <th style="width: 56%;">التفاصيل الدقيقة لما أُضيف أو عُدّل</th>
        <th style="width: 20%;">المسار / الملف</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>حذف تسجيل الدخول عبر Google نهائياً</strong></td>
        <td>إزالة زر «الدخول بحساب Google»، إزالة النافذة المنبثقة، حذف معامل <code>oauth_provider</code>، تحويل <code>/~oauth</code> إلى <code>/auth</code>، وحصر الدخول بالبريد الإلكتروني وكلمة المرور الآمنة فقط.</td>
        <td><code>src/routes/auth.tsx</code><br /><code>src/hooks/use-auth.ts</code></td>
      </tr>
      <tr>
        <td><strong>بوابة «امتحاناتك الوزارية» وجدول التكميلي 2026</strong></td>
        <td>إضافة جدول تفاعلي مطابق 100% للجدول الوزاري (جيل 2008 / 2009 / BTEC من 2026/12/29 حتى 2027/01/18) مع مؤقت تنازلي حي، حساب أيام المراجعة، نسخ للواتساب، طباعة، وتصدير تقويم <code>.ics</code>.</td>
        <td><code>/ministerial-exams</code><br /><code>ministerial-exams.ts</code></td>
      </tr>
      <tr>
        <td><strong>حاسبة معدل التوجيهي الجديد (سنتان + BTEC)</strong></td>
        <td>بناء حاسبة أردنية رسمية (30% سنة أولى + 70% سنة ثانية لجيل 2008 ذي الـ 6 حقول وجيل 2009 ذي الـ 4 حقول، و30%+35%+35% لـ BTEC بالوحدات D/M/P) مع مخطط الهدف ومطابقة فورية مع الـ 121 تخصصاً.</td>
        <td><code>TawjihiGpaCalculator</code><br /><code>?tab=calculator</code></td>
      </tr>
      <tr>
        <td><strong>توسيع بنك الدورات إلى 481 دورة مجانية</strong></td>
        <td>استيراد وتصنيف 277 دورة جديدة من Excel ودمجها في 13 قطاعاً أكاديمياً و14 جهة مانحة عالمية وعربية مع ربط تلقائي بكل تخصص جامعي والمستشار الذكي.</td>
        <td><code>/certifications</code><br /><code>certifications.ts</code></td>
      </tr>
      <tr>
        <td><strong>مرشد الطلبة الوافدين (9 أجزاء و22 دولة عربية)</strong></td>
        <td>بوابة شاملة للدراسة في الأردن تضم محاكي معادلة لـ 22 دولة عربية ضمن 4 فئات حسابية، تسكين الحقول الأربعة، استثناء الـ 5 علامات، التجسير والانتقال، والتصديقات والرسوم.</td>
        <td><code>/international-guide</code><br /><code>international-guide.ts</code></td>
      </tr>
      <tr>
        <td><strong>استوديو اختبار المنصة ثلاثي المناظير</strong></td>
        <td>بيئة معاينة حية داخل لوحة الإدارة (كمبيوتر، آيباد، هاتف، وعرض ثلاثي) مع عزل كامل لجلسة المصادقة (<code>sessionStorage</code>) والمزامنة أثناء الكتابة ونشر التعديلات بضغطة زر.</td>
        <td><code>AdminSandboxStudio</code><br /><code>/api/sandbox</code></td>
      </tr>
      <tr>
        <td><strong>منظومة جمهورية العراق المعزولة (Sandbox)</strong></td>
        <td>بناء نسخة كاملة لجمهورية العراق تضم 127 جامعة وكلية، 25 تخصصاً بالمؤشر السوقي المركّب الثلاثي، 16 مصدراً رسمياً، مستشاراً عراقياً مستقلاً، ومرشد «ادرس في العراق».</td>
        <td><code>src/data/countries/iraq</code><br /><code>src/components/iraq</code></td>
      </tr>
    </tbody>
  </table>

  <h3>1.3 لوحة الأرقام القياسية الموثقة من الشيفرة المصدرية</h3>
  <table>
    <thead>
      <tr>
        <th>المكوّن / قاعدة البيانات</th>
        <th>العدد الموثّق</th>
        <th>التفصيل الدقيق</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>دليل التخصصات الأردنية</strong></td><td><strong>121 تخصصاً</strong></td><td>موزعة على 13 كلية: <span class="pill pill-good">39 مطلوب</span> · <span class="pill pill-warn">58 مشبع</span> · <span class="pill pill-bad">24 راكد</span></td></tr>
      <tr><td><strong>دليل الجامعات الأردنية</strong></td><td><strong>19 جامعة</strong></td><td>9 جامعات حكومية + 1 حكومية بنموذج دولي (الألمانية الأردنية) + 9 جامعات خاصة</td></tr>
      <tr><td><strong>بنك الدورات المجانية المعتمدة</strong></td><td><strong>481 دورة</strong></td><td>موزعة على 13 قطاعاً أكاديمياً ومن 14 جهة مانحة عالمية وعربية معتمدة</td></tr>
      <tr><td><strong>مرشد الطلبة الوافدين (الأردن)</strong></td><td><strong>9 أجزاء · 22 دولة</strong></td><td>4 فئات حسابية + 4 حقول أكاديمية + 9 مجموعات حدود دنيا واستثناء 5 علامات</td></tr>
      <tr><td><strong>برنامج الامتحان التكميلي 2026</strong></td><td><strong>26 موعداً · 21 يوماً</strong></td><td>18 مبحثاً لجيل 2008 + 4 مباحث لجيل 2009 + 4 مباحث لمسار BTEC المهني</td></tr>
      <tr><td><strong>المصادر الرسمية الأردنية</strong></td><td><strong>34 مصدراً</strong></td><td>8 جهات حكومية ونقابية + 7 هيئات اعتماد وتصنيف دولية + 19 بوابة جامعية</td></tr>
      <tr><td><strong>منظومة العراق (وضع الاختبار)</strong></td><td><strong>127 جامعة · 25 تخصصاً</strong></td><td>35 اتحادية وتقنية + 14 كردستان + 78 أهلية + 16 مصدراً رسمياً + «ادرس في العراق»</td></tr>
      <tr><td><strong>وحدات لوحة الإدارة العليا</strong></td><td><strong>14 وحدة إدارية</strong></td><td>تشمل التحليلات، Sandbox ثلاثي المناظير، المحرر الشامل، AI Scout، وVision OCR</td></tr>
    </tbody>
  </table>
</div>

<!-- ============================= CHAPTER 2 ============================= -->
<div class="chapter page-break">
  <div class="chapter-banner">
    <h2>الفصل الثاني: الغلاف العام للواجهة والشريط العلوي ونظام التصميم</h2>
    <span class="chapter-num">Chapter 02 · __root.tsx</span>
  </div>

  <p>
    يُشكّل الملف <code>src/routes/__root.tsx</code> والملف <code>src/styles.css</code> الإطار الحاكم لتجربة المستخدم في
    كافة صفحات المنصة دون استثناء، وقد صُمم كل عنصر فيها ليحقق السرعة الفائقة والوضوح البصري باللغة العربية الكاملة (<code>dir="rtl" lang="ar"</code>).
  </p>

  <h3>2.1 تفصيل عناصر الشريط العلوي الثابت (Sticky Glassmorphic Header)</h3>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">1. الهوية والشعار + مبدّل الدول الذكي (CountrySwitcher)</div>
      <p>
        يعرض الشعار الرسمي (<code>/logo.png</code>) بتوهج سيان ناعم وتأثير تكبير سلس عند التمرير، وبجانبه مكوّن
        <code>CountrySwitcher.tsx</code>: في الوضع العادي يعرض شارة <strong>🇯🇴 الأردن</strong> بهدوء، وعند تفعيل دولة
        ثانية (مثل <strong>🇮🇶 العراق</strong> داخل استوديو الاختبار أو بعد نشرها رسمياً) يتحول تلقائياً لمفتاح تبديل فوري
        يغيّر بيانات المنصة وعملتها ومصادرها بالكامل.
      </p>
    </div>
    <div class="card">
      <div class="card-title">2. شريط التنقل الرئيسي (9 روابط بتحميل استباقي)</div>
      <p>
        يضم الروابط التسعة المباشرة: <strong>الرئيسية، المستشار الذكي، امتحاناتك الوزارية، دليل التخصصات، استكشاف الجامعات،
        مرشد الطلبة الوافدين، مختبر المقارنة، دورات مجانية، المصادر الرسمية</strong>. كل رابط مزوّد بـ
        <code>preload="intent"</code> و<code>preloadDelay=&#123;20&#125;</code> بحيث تبدأ البيانات بالتحميل بمجرد مرور
        مؤشر الفأرة لانتقال فوري بلا انتظار!
      </p>
    </div>
    <div class="card">
      <div class="card-title">3. مبدّل الوضع النهاري والليلي (ThemeToggle)</div>
      <p>
        يبدّل بسلاسة بين <strong>الوضع النهاري الفاخر</strong> (خلفية <code>#F8FAFC</code>، أزرق ملكي <code>#2563EB</code>،
        وبنفسجي <code>#7C3AED</code>) و<strong>الوضع الليلي النيوني المريح للعين</strong> (خلفية <code>#030712</code>،
        أزرق نيون <code>#38BDF8</code>، أرجواني <code>#A855F7</code>، وأخضر نمو <code>#34D399</code>)، مع سكريبت فوري في
        <code>&lt;head&gt;</code> يمنع وميض الألوان عند فتح الصفحة.
      </p>
    </div>
    <div class="card">
      <div class="card-title">4. قائمة المستخدم الذكية (UserNav) وشريط الإعلانات</div>
      <p>
        يعرض زر <strong>«دخول»</strong> للزوار، وبعد التسجيل يتحول لأفاتار شخصي بقائمة منسدلة (حسابي والملف الأكاديمي، مختبر
        المقارنة، تسجيل الخروج). وعند دخول أحد المشرفين تظهر فوراً شارة ذهبية بارزة <strong>«👑 لوحة الإدارة العليا»</strong>.
        كما يظهر أسفل الهيدر تلقائياً أي <strong>شريط إعلان عام</strong> ينشئه الأدمن من الـ Sandbox!
      </p>
    </div>
  </div>

  <h3>2.2 تجربة الانتقال البصري والتذييل الديناميكي ومعالجة الأخطاء</h3>
  <ul>
    <li><strong>انتقالات الصفحات الحديثة (View Transitions API):</strong> انتقالات <code>page-fade-in / page-fade-out</code> بمدة 120ms فائقة السلاسة مع احترام تفضيل <code>prefers-reduced-motion</code>، وخطوط <code>Noto Kufi Arabic</code> للعناوين و<code>IBM Plex Sans Arabic</code> للنصوص.</li>
    <li><strong>بطاقات الزجاج الشفاف (Glassmorphism Cards):</strong> فئة <code>.card-surface</code> بتمويه خلفي <code>backdrop-filter: blur(12px)</code> وحدود سيان شفافة وارتفاع سلس عند التمرير (<code>.card-hover</code>).</li>
    <li><strong>التذييل الذكي المتكيّف مع الدولة (Dynamic Footer):</strong> يتغيّر عنوان الدولة والملاحظة القانونية للمصادر تلقائياً حسب الدولة النشطة (الأردن أو العراق)، مع سطر الحقوق المعتمد: <em>«جميع الحقوق محفوظة — بإشراف عمر الرباع ومحمود جوارنة © 2026»</em>.</li>
    <li><strong>صفحات الخطأ المحصّنة:</strong> صفحة 404 عربية أنيقة مع توجيه آمن لمسارات <code>/~oauth</code> نحو <code>/auth</code>، ومكوّن <code>ErrorComponent</code> متكامل يتيح إعادة المحاولة الفورية بـ <code>router.invalidate()</code> دون انهيار التطبيق.</li>
  </ul>
</div>

<!-- ============================= CHAPTER 3 ============================= -->
<div class="chapter page-break">
  <div class="chapter-banner">
    <h2>الفصل الثالث: الصفحة الرئيسية والجولة الاسترشادية التفاعلية (5 محطات)</h2>
    <span class="chapter-num">Chapter 03 · / (index.tsx)</span>
  </div>

  <p>
    تُشكّل الصفحة الرئيسية (<code>src/routes/index.tsx</code>) بوابة الاستقبال التفاعلية الأولى للطالب، وهي مقسّمة هندسياً
    إلى ثلاثة أقسام متكاملة (وتبدّل تلقائياً إلى <code>IraqHomeView</code> عند تفعيل دولة العراق):
  </p>

  <h3>3.1 القسم الأول — البوابة الترحيبية ومحرك السؤال المباشر (Hero Section)</h3>
  <ul>
    <li><strong>خلفية <code>.hero-surface</code> الشبكية المتدرجة:</strong> تدرج ملكي عميق مع شبكة هندسية شفافة متلاشية وتوهج نبضي حول الشعار الرسمي.</li>
    <li><strong>شارة الحالة الوطنية الحية:</strong> نقطة خضراء نابضة تعرض «مستشار المسار الأكاديمي والمهني · الأردن · 2026».</li>
    <li><strong>شريط الاستشارة الفورية المدمج:</strong> حقل إدخال سريع («اكتب اسم تخصصك… مثال: الصيدلة») ينقل الطالب فور الضغط على <strong>«اسأل المستشار»</strong> إلى <code>/advisor?q=...</code> ويبدأ المستشار الذكي بالرد تلقائياً دون إعادة كتابة!</li>
  </ul>

  <h3>3.2 القسم الثاني — لوحة الإحصاءات الحيوية وشبكة أدلة المنصة</h3>
  <ul>
    <li><strong>شريط عدادات السوق الثلاثي الحي:</strong> يُحسب ديناميكياً من قاعدة البيانات: <span class="pill pill-good">39 تخصصاً مطلوباً</span> · <span class="pill pill-warn">58 تخصصاً مشبعاً</span> · <span class="pill pill-bad">24 تخصصاً راكداً</span>.</li>
    <li><strong>بطاقة «امتحاناتك الوزارية وحاسبة المعدل» العريضة المميزة:</strong> تتصدر شبكة الأدلة بعرض كامل (<code>lg:col-span-3</code>) بتدرج بارز لتوجيه طلبة التوجيهي مباشرةً لجدول التكميلي 2026 وحاسبة السنتين.</li>
    <li><strong>البطاقات الست التالية:</strong> دليل التخصصات (121)، استكشاف الجامعات (19)، مرشد الطلبة الوافدين (9 أجزاء و22 دولة)، مختبر المقارنة اللحظية، الدورات المجانية المعتمدة (481 دورة في 13 قطاعاً)، والمصادر الرسمية (34 مصدراً)، بالإضافة لعرض أي بطاقات مخصصة ينشرها الأدمن من الـ Sandbox!</li>
    <li><strong>وسوم «تخصصات يسأل عنها الطلبة كثيراً»:</strong> 10 أزرار كبسولية سريعة تفتح مباشرةً صفحات أبرز التخصصات.</li>
  </ul>

  <h3>3.3 القسم الثالث — الجولة الاسترشادية التفاعلية ذات المحطات الخمس</h3>
  <table>
    <thead>
      <tr>
        <th style="width: 24%;">المحطة التفاعلية</th>
        <th style="width: 76%;">الأداة الحية والوظائف المدمجة داخل المحطة</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>محطة 01: المطابقة الذكية للمعدل</strong></td>
        <td>شريط تمرير تفاعلي (Slider) للمعدل من <code>65%</code> إلى <code>99.5%</code> يفحص لحظياً فرص القبول التنافسي والموازي في أبرز التخصصات (الذكاء الاصطناعي، الأمن السيبراني، التمريض، الهندسة) مع زرين مباشرين لفتح <strong>حاسبة معدل السنتين الكاملة</strong> أو <strong>سؤال المستشار</strong>.</td>
      </tr>
      <tr>
        <td><strong>محطة 02: المستشار الذكي والبث المباشر</strong></td>
        <td>محاكي حي يعرض 3 سيناريوهات حقيقية قابلة للنقر الفوري (خيارات معدل 85%، حقيقة ركود الهندسة المدنية، وطرق الدخل بالدولار عن بُعد أثناء الجامعة) ليرى الطالب دقة وجودة ردود المستشار قبل بدء محادثته.</td>
      </tr>
      <tr>
        <td><strong>محطة 03: تقرير ديوان الخدمة وسجّل</strong></td>
        <td>مؤشرات مرئية مقارنة لمتوسط الرواتب الشهرية (البداية، متوسط الخبرة، الخبير) وفترات الانتظار بالأشهر والطلب الخليجي وإمكانية العمل عن بُعد عبر 6 قطاعات اقتصادية رئيسية.</td>
      </tr>
      <tr>
        <td><strong>محطة 04: بنك الدورات المجانية (481)</strong></td>
        <td>أزرار تصفية حية للجهات المانحة النشطة الـ 14 (مثل Alison وSaylor وNextGenU وHP LIFE وإدراك وGoogle ومعارف وزادي وهارفارد) مع عرض فوري للدورات وروابطها المباشرة.</td>
      </tr>
      <tr>
        <td><strong>محطة 05: استكشاف الجامعات (19)</strong></td>
        <td>تصفية فورية للجامعات (الكل / حكومية / خاصة) مع عرض المدينة، الإقليم، الكليات الرائدة لكل جامعة، ورابط مباشر لصفحة الدليل الكامل للجامعات.</td>
      </tr>
    </tbody>
  </table>
</div>

<!-- ============================= CHAPTER 4 ============================= -->
<div class="chapter page-break">
  <div class="chapter-banner">
    <h2>الفصل الرابع: بوابة «امتحاناتك الوزارية» — جدول التكميلي 2026 والمؤقت الحي</h2>
    <span class="chapter-num">Chapter 04 · /ministerial-exams</span>
  </div>

  <p>
    أحدث الإضافات الاستراتيجية في المنصة (<code>src/routes/ministerial-exams.tsx</code> +
    <code>src/data/ministerial-exams.ts</code> + <code>SupplementaryScheduleSection.tsx</code>)، وتجمع في صفحة واحدة
    فائقة الأناقة أداتين جوهريتين لكل طالب توجيهي أردني، مع تبويب علوي مزدوج وجسر انتقال ذكي بينهما و4 أسئلة شائعة موثقة بـ FAQ Schema.
  </p>

  <h3>4.1 مزايا الجدول التفاعلي والمؤقت التنازلي المباشر (Live Exam Countdown)</h3>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">1. المؤقت التنازلي الفوري بتوقيت الأردن (UTC+3)</div>
      <p>
        شاشة عدّ تنازلي داكنة متوهجة تعرض <strong>الأيام · الساعات · الدقائق · الثواني</strong> بالثانية الحية لأقرب
        امتحان في جدول الطالب الشخصي (أو لانطلاق الدورة التكميلية في 29/12/2026 إن لم يحدد مواد بعد).
        يكشف تلقائياً 3 حالات: <strong>قادم</strong>، <strong>يجري الآن في القاعات</strong> (مع عدّاد للوقت المتبقي لانتهاء الجلسة)،
        أو <strong>انتهى الامتحان</strong> — مع بناء SSR آمن 100% خالٍ من أخطاء Hydration.
      </p>
    </div>
    <div class="card">
      <div class="card-title">2. اختيار المسار والحزم السريعة والحفظ التلقائي</div>
      <p>
        يدعم المسارات الثلاثة الرسمية: <strong>جيل 2008 (18 مبحثاً)</strong>، <strong>جيل 2009 (4 مباحث صف 11)</strong>،
        و<strong>المسار المهني التقني BTEC (4 مباحث مشتركة)</strong>. يوفّر <strong>7 أزرار تحديد سريع</strong>
        (مواد السنة الأولى، الحقل الصحي، الهندسي/STEM، الأعمال، القانون واللغات، مواد 2009، مواد BTEC)، مع حفظ تلقائي
        فوري لاختيارات الطالب في <code>localStorage</code>.
      </p>
    </div>
    <div class="card">
      <div class="card-title">3. جدولك الشخصي وخوارزمية فجوات المراجعة</div>
      <p>
        يرتّب المواد المختارة زمنياً في بطاقات أنيقة تضم مؤقتاً مصغراً لكل مادة، وقت البداية والنهاية الدقيق،
        و<strong>مؤشراً ذكياً لأيام المراجعة بين كل امتحان والذي يليه</strong> (مثال: «يومان للمراجعة»، أو تنبيه تحذيري
        بلون كهرماني عند وجود <strong>امتحانين في نفس اليوم</strong> أو يومين متتاليين دون استراحة!).
      </p>
    </div>
    <div class="card">
      <div class="card-title">4. تصدير التقويم (.ics) والنسخ والطباعة وطريقتا العرض</div>
      <p>
        يتيح 3 أدوات إنتاجية بنقرة واحدة: <strong>توليد وتنزيل ملف تقويم معياري <code>.ics</code> (RFC-5545)</strong>
        يُضاف مباشرة لتقويم الآيفون والأندرويد وجوجل مع منبّه تلقائي قبل الامتحان بـ 12 ساعة، <strong>نسخ الجدول منسقاً للواتساب</strong>،
        و<strong>طباعة الجدول</strong>. كما يدعم التبديل بين <strong>البطاقات التفاعلية مع البحث</strong> و<strong>الجدول الوزاري الرسمي الكامل</strong> القابل للنقر المباشر مع خيار إظهار/إخفاء أيام العطل.
      </p>
    </div>
  </div>

  <h3>4.2 الجدول الرسمي الكامل المفرّغ لبرنامج الامتحان التكميلي لعام 2026</h3>
  <table>
    <thead>
      <tr>
        <th>اليوم</th>
        <th>التاريخ</th>
        <th>الجلسة</th>
        <th>المسار الأكاديمي / جيل 2008 (المدة)</th>
        <th>جيل 2009 (المدة)</th>
        <th>المهني BTEC (المدة)</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>الثلاثاء</td><td>2026/12/29</td><td>الأولى / الثانية</td><td>اللغة العربية تخصص (ساعتان) · الجغرافيا (ساعة ونصف)</td><td>—</td><td>—</td></tr>
      <tr><td>الخميس</td><td>2026/12/31</td><td>الأولى / الثانية</td><td>رياضيات الأعمال (ساعتان ونصف) · علوم النفس والاجتماع (ساعة ونصف)</td><td>—</td><td>—</td></tr>
      <tr><td>السبت</td><td>2027/01/02</td><td>الأولى</td><td>الرياضيات (ثلاث ساعات)</td><td>—</td><td>—</td></tr>
      <tr><td>الثلاثاء</td><td>2027/01/05</td><td>الأولى</td><td>اللغة الإنجليزية متقدم (ساعتان)</td><td>—</td><td>—</td></tr>
      <tr><td>الخميس</td><td>2027/01/07</td><td>الأولى / الثانية</td><td>اللغة الإنجليزية صف 11 (ساعتان) · التربية الإسلامية تخصص (ساعة ونصف)</td><td>اللغة الإنجليزية صف 11 (ساعتان)</td><td>اللغة الإنجليزية (ساعتان)</td></tr>
      <tr><td>السبت</td><td>2027/01/09</td><td>الأولى / الثانية</td><td>الفيزياء (ساعتان ونصف) · الثقافة المالية (ساعة ونصف)</td><td>—</td><td>—</td></tr>
      <tr><td>الإثنين</td><td>2027/01/11</td><td>الأولى</td><td>اللغة العربية صف 11 (ساعتان)</td><td>اللغة العربية صف 11 (ساعتان)</td><td>اللغة العربية (ساعتان)</td></tr>
      <tr><td>الثلاثاء</td><td>2027/01/12</td><td>الأولى / الثانية</td><td>الكيمياء (ساعتان) · الفلسفة (ساعة ونصف)</td><td>—</td><td>—</td></tr>
      <tr><td>الخميس</td><td>2027/01/14</td><td>الأولى / الثانية</td><td>التربية الإسلامية صف 11 (ساعة وربع) · علوم الأرض والبيئة (ساعتان)</td><td>التربية الإسلامية صف 11 (ساعة وربع)</td><td>التربية الإسلامية (ساعة وربع)</td></tr>
      <tr><td>السبت</td><td>2027/01/16</td><td>الأولى / الثانية</td><td>العلوم الحياتية (ساعتان) · التاريخ (ساعة ونصف)</td><td>—</td><td>—</td></tr>
      <tr><td>الإثنين</td><td>2027/01/18</td><td>الأولى</td><td>تاريخ الأردن صف 11 (ساعة وربع)</td><td>تاريخ الأردن صف 11 (ساعة وربع)</td><td>تاريخ الأردن (ساعة وربع)</td></tr>
    </tbody>
  </table>
  <div class="callout callout-amber">
    <strong>الملاحظات الوزارية الرسمية المدمجة في الصفحة:</strong> تبدأ الجلسة الأولى الساعة <strong>(11:00) صباحاً</strong>، وتبدأ الجلسة الثانية الساعة <strong>(2:00) ظهراً</strong> بتوقيت الأردن. ويتقدم جميع الطلبة وفق الطبعات المعتمدة للكتب المدرسية للعام الدراسي 2026/2025 ويُعمل بالتعاميم الصادرة عن إدارة المناهج والامتحانات (أيام الاستراحة العشرة بين التواريخ مدرجة بالكامل في التقويم التفاعلي).
  </div>
</div>

<!-- ============================= CHAPTER 5 ============================= -->
<div class="chapter page-break">
  <div class="chapter-banner">
    <h2>الفصل الخامس: حاسبة معدل التوجيهي الأردني الجديد ومكتشف التخصصات</h2>
    <span class="chapter-num">Chapter 05 · TawjihiGpaCalculator</span>
  </div>

  <p>
    صُممت أداة <code>TawjihiGpaCalculatorSection.tsx</code> استناداً إلى البحث الدقيق في تعليمات وزارة التربية والتعليم
    الأردنية لنظام الثانوية العامة التراكمي ذي السنتين، وربطتها مباشرةً بمحرك مطابقة يمسح جميع الـ <strong>121 تخصصاً</strong>
    و<strong>19 جامعة أردنية</strong> في المنصة لإظهار ما يطلع للطالب فورياً مع كل تحريك لأي علامة!
  </p>

  <h3>5.1 الأنظمة الرسمية الثلاثة والمعادلات الرياضية المدمجة</h3>
  <table>
    <thead>
      <tr>
        <th style="width: 24%;">النظام / الجيل</th>
        <th style="width: 34%;">الحقول / المسارات المدعومة</th>
        <th style="width: 42%;">المعادلة الرسمية وعلامات النجاح الصغرى (40%)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>المسار الأكاديمي — جيل 2008</strong><br /><span class="pill pill-blue">نظام الحقول الستة</span></td>
        <td>1) الصحي · 2) الهندسي · 3) العلوم والتكنولوجيا · 4) الأعمال · 5) القانون والشرعية · 6) اللغات والاجتماعية.</td>
        <td><strong>المعدل = (مجموع سنة أولى ÷ 10) + (مجموع سنة ثانية ÷ 10)</strong><br />السنة الأولى (30% = 300): عربي 100 (نجاح 40) + إنجليزي 100 (نجاح 40) + إسلامية 60 (نجاح 24) + تاريخ أردن 40 (نجاح 16). السنة الثانية (70% = 700): 4 مباحث × 175 علامة (نجاح 70 لكل مبحث).</td>
      </tr>
      <tr>
        <td><strong>المسار الأكاديمي — جيل 2009+</strong><br /><span class="pill pill-violet">الحقول الأربعة المحدثة</span></td>
        <td>1) الحقل الصحي · 2) العلوم والتكنولوجيا والهندسة (STEM) · 3) حقل الأعمال · 4) اللغات والعلوم الإنسانية والاجتماعية.</td>
        <td>نفس المعادلة التراكمية الرسمية (30% سنة أولى + 70% سنة ثانية من 1000 علامة) مع 3 مباحث إجبارية ومبحث اختياري واحد قابل للتغيير من قائمة الحقل المعتمدة، وتبديل فوري بين الإدخال <strong>من 100%</strong> أو <strong>من 175 الرسمية</strong>.</td>
      </tr>
      <tr>
        <td><strong>المسار المهني التقني — BTEC</strong><br /><span class="pill pill-good">30% + 35% + 35%</span></td>
        <td>7 تخصصات مهنية: IT، الهندسة، الأعمال، الضيافة والسياحة، الزراعة والبيئة، الفنون والتصميم، الرعاية الصحية.</td>
        <td><strong>المعدل = (المشتركة 30%) + (معدل BTEC س1 × 0.35) + (معدل BTEC س2 × 0.35)</strong>.<br />يدعم الإدخال السريع أو <strong>باني الوحدات الدقيق</strong> بحساب المتوسط الموزون بالساعات المعتمدة (30/60/90/120 ساعة) والتقديرات: <code>D=100</code> · <code>M=80</code> · <code>P=60</code> · <code>U=0</code>.</td>
      </tr>
    </tbody>
  </table>

  <h3>5.2 لوحة النتيجة الحية ومخطط الهدف الذكي («كم أحتاج في السنة الثانية؟»)</h3>
  <ul>
    <li><strong>بطاقة النتيجة التراكمية اللاصقة (Sticky Result Card):</strong> تعرض المعدل النهائي بدقة منزلتين عشريتين (مع المجموع من 1000)، شارة التقدير التلقائي (امتياز / جيد جداً / جيد / مقبول / تنبيه رسوب إذا كانت أي مادة دون 40%)، وشريط تقدم مكدّس يوضح بصرياً حصة السنة الأولى (بالأزرق) وحصة السنة الثانية (بالبنفسجي).</li>
    <li><strong>أداة «مخطط الهدف: كم أحتاج في السنة الثانية؟»:</strong> يختار الطالب المعدل النهائي الذي يطمح له (مثل الطب 98%، الذكاء الاصطناعي 90%، الهندسة 85%، الأعمال 80% أو أي رقم عبر الشريط) فتحسب الأداة فوراً <strong>النسبة المئوية المطلوبة في السنة الثانية ومتوسط العلامة من 175 في كل مبحث</strong>. وإذا كان الهدف مستحيلاً رياضياً بعلامة السنة الأولى الحالية، تحسب الأداة بالضبط <strong>كم علامة من 300 يحتاج لرفعها في الامتحان التكميلي للسنة الأولى!</strong></li>
  </ul>

  <h3>5.3 محرك مطابقة التخصصات الـ 121 والجامعات (<code>evaluateMajorsForStudent</code>)</h3>
  <p>
    بمجرد تغيّر أي علامة أو حقل، يفحص المحرك جميع الـ <strong>121 تخصصاً</strong> في المنصة عبر دالة التحقق من أهلية الحقل
    (<code>checkFieldEligibility</code>) ثم يصنّف التخصصات المؤهلة للطالب في 4 فئات قبول أردنية دقيقة:
  </p>
  <ol>
    <li><span class="pill pill-good">قبول تنافسي متاح ✓</span> — المعدل يساوي أو يفوق الحد التنافسي للجامعات الحكومية.</li>
    <li><span class="pill pill-blue">متاح موازي / جامعات أقاليم</span> — المعدل ضمن نطاق البرنامج الموازي وجامعات الأطراف.</li>
    <li><span class="pill pill-violet">متاح جامعات خاصة (حد أدنى)</span> — يستوفي الحد الأدنى المقرر من مجلس التعليم العالي للجامعات الخاصة.</li>
    <li><span class="pill pill-warn">قريب جداً (تكميلي)</span> — ينقص الطالب 4 علامات أو أقل للوصول إلى التخصص مع إظهار الفجوة الدقيقة.</li>
  </ol>
  <p>
    تُرتَّب النتائج تلقائياً بتفضيل التخصصات <strong>المطلوبة بسوق العمل أولاً</strong>، مع 4 فلاتر فورية (نوع القبول، حالة سوق العمل،
    الكلية، والبحث النصي). وتعرض كل بطاقة: الحد التنافسي، الحد الأدنى، نسبة التشغيل، عيّنات القبول الموحد وأسعار الساعات من
    <code>OFFICIAL_ADMISSIONS_DATA</code>، أبرز الجامعات الحكومية والخاصة، وزرين مباشرين: <strong>«تفاصيل التخصص»</strong> و<strong>«اسأل المستشار الذكي بمعدلي»</strong>!
  </p>
</div>

<!-- ============================= CHAPTER 6 ============================= -->
<div class="chapter page-break">
  <div class="chapter-banner">
    <h2>الفصل السادس: المستشار الأكاديمي والمهني الذكي الهجين</h2>
    <span class="chapter-num">Chapter 06 · /advisor &amp; /api/chat</span>
  </div>

  <p>
    يمثل <strong>المستشار الذكي</strong> (<code>src/routes/advisor.tsx</code> + <code>src/routes/api/chat.ts</code> +
    <code>src/lib/local-advisor-ai.ts</code>) العقل الإرشادي التفاعلي للمنصة. صُمم بمعمارية <strong>مزدوجة هجينة بنسبة جهوزية 100%</strong>
    تضمن عدم انقطاع الخدمة أو ظهور ردود قوالب مملة أو رسائل خطأ للطلبة مهما كان الضغط أو توفر المفاتيح الخارجية.
  </p>

  <h3>6.1 آلية العمل المزدوجة (Cloud Gemini + Local NLU Engine)</h3>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">المسار السحابي (Google Gemini 2.5 Flash)</div>
      <p>
        عند توفر مفتاح <code>AI_GATEWAY_API_KEY</code> أو <code>GEMINI_API_KEY</code> (أو مفتاح يضبطه الأدمن من لوحة
        التحكم)، يُرسل السؤال مرفقاً بموجه النظام الصارم <code>ADVISOR_SYSTEM_PROMPT</code> الذي يُلزم النموذج بالأرقام
        الرسمية للمنصة ويمنع الهلوسة، مع دفق نصي لحظي (Streaming) عبر Vercel AI SDK v7.
      </p>
    </div>
    <div class="card">
      <div class="card-title">المحرك المعرفي المحلي الفائق (+2,500 سطر)</div>
      <p>
        في حال غياب المفتاح أو حدوث أي عطل سحابي، يتولى <code>generateLocalAdvisorResponse</code> الإجابة فوراً ببث
        تدريجي حي (<code>createUIMessageStream</code> بفاصل 16ms) مستنداً إلى قواعد البيانات الحقيقية للمنصة: 121 تخصصاً،
        19 جامعة، 481 دورة، جداول الرواتب والقبول الموحد، وبيانات الـ 22 دولة عربية للوافدين!
      </p>
    </div>
  </div>

  <h3>6.2 قدرات الفهم اللغوي والذاكرة الحوارية ومزايا الواجهة</h3>
  <ul>
    <li><strong>التطبيع اللغوي وفهم اللهجة الأردنية (<code>normalizeArabic</code>):</strong> يعالج الهمزات والتاء المربوطة والتشكيل ويفهم تعابير الطلبة الطبيعية مثل «معدلي 85 علمي شو بيطلع إلي؟»، «كم راتب السايبر؟»، «التكنو ولا الأردنية؟».</li>
    <li><strong>الذاكرة متعددة الأدوار واستخراج المعدل (Multi-Turn Context):</strong> يتذكر التخصص والجامعة والمعدل المذكورين في رسائل سابقة ضمن نفس الجلسة، ويكشف نية الطالب تلقائياً (الرواتب، الرسوم وسعر الساعة، مقارنة تخصصين، مقارنة جامعتين، صعوبة الدراسة، الدورات المجانية، معادلة الوافدين، التخصصات المطلوبة/الراكدة).</li>
    <li><strong>أدوات التفاعل السريع في واجهة <code>/advisor</code>:</strong>
      <ul>
        <li><strong>10 أسئلة استهلالية جاهزة</strong> تغطي جميع احتياجات الطلبة (الطلب السوقي، المقارنات، الرواتب، المعدلات، الوافدين، الدورات، الرسوم، الجامعات، الطب، والجامعة الألمانية).</li>
        <li><strong>6 أزرار متابعة ذكية (Quick Follow-ups)</strong> تظهر بعد كل رد لاستكمال الحوار بنقرة واحدة دون كتابة.</li>
        <li><strong>التكامل العابر للصفحات (<code>?q=...</code>):</strong> أي صفحة في المنصة (الرئيسية، حاسبة المعدل، مختبر المقارنة، التخصصات، الجامعات) تستطيع فتح المستشار بسؤال جاهز يُرسل تلقائياً فور فتح الصفحة.</li>
        <li><strong>تنسيق غني وحماية صارمة:</strong> عرض جداول Markdown كاملة عبر <code>remark-gfm</code>، زر نسخ الرد بنقرة واحدة، وتدقيق أمان صارم في الخادم (حد أقصى 20 رسالة و4,000 حرف للرسالة، وأدوار <code>user/assistant</code> فقط).</li>
      </ul>
    </li>
  </ul>
</div>

<!-- ============================= CHAPTER 7 ============================= -->
<div class="chapter page-break">
  <div class="chapter-banner">
    <h2>الفصل السابع: دليل التخصصات الأردنية الشامل (121 تخصصاً في 13 كلية)</h2>
    <span class="chapter-num">Chapter 07 · /majors &amp; /majors/$slug</span>
  </div>

  <h3>7.1 صفحة الفهرس الشامل (<code>/majors</code>) وتوزيع التخصصات</h3>
  <p>
    يضم الدليل <strong>121 تخصصاً جامعياً معتمداً</strong> موزعة بدقة على <strong>13 كلية وقطاعاً أكاديمياً</strong>
    (الكليات الطبية والصحية، الهندسية، تكنولوجيا المعلومات والذكاء الاصطناعي، الإدارية والمالية، الحقوق والقانون، الآداب
    واللغات، الشريعة، الإعلام، التربية، العلوم الأساسية، الفنون والتصميم، الزراعة والبيئة، والرياضة والسياحة).
    توفّر صفحة الفهرس بحثاً فورياً وتصفية متقاطعة حسب <strong>الكلية</strong> و<strong>التصنيف السوقي</strong>
    (<span class="pill pill-good">39 مطلوب</span> · <span class="pill pill-warn">58 مشبع</span> · <span class="pill pill-bad">24 راكد</span>)،
    كما تدمج لحظياً أي تخصص جديد ينشره المشرف عبر استوديو الـ Sandbox!
  </p>

  <h3>7.2 تشريح الصفحة التفصيلية لكل تخصص (<code>/majors/$slug</code> — 121 صفحة مستقلة)</h3>
  <p>كل تخصص من الـ 121 يمتلك صفحة مستقلة متكاملة ببيانات SEO ومخطط <code>EducationalOccupationalProgram</code> وتحتوي على 8 أقسام محورية:</p>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">1. الرأس والتوثيق الزمني والتجاوزات الإدارية الحية</div>
      <p>يعرض اسم التخصص، الكلية، ملخصاً واقعياً للسوق، شارتَي «آخر تحديث للبيانات» و«آخر مراجعة للحالة»، ويقرأ تلقائياً أي تعديل فوري (<code>overridesFor</code>) أجراه الأدمن على نسبة التشغيل أو التصنيف أو الخطر من Supabase.</p>
    </div>
    <div class="card">
      <div class="card-title">2. شريط الإجراءات الذكية العابرة للمنصة</div>
      <p>أربعة أزرار محورية: <strong>اسأل المستشار الذكي عن هذا التخصص</strong>، <strong>الدورات المجانية المقترحة</strong> (مع عداد القطاع من أصل 481 دورة)، <strong>قارن في مختبر المقارنة</strong>، و<strong>شروط القبول للطلبة الوافدين</strong>.</p>
    </div>
    <div class="card">
      <div class="card-title">3. مؤشرات التشغيل والخطر والتصنيف الرسمي</div>
      <p>ثلاث بطاقات رقمية دقيقة: تقدير نسبة التشغيل خلال أول سنتين بعد التخرج، مستوى المخاطرة الوظيفية (منخفض/متوسط/مرتفع)، وتصنيف ديوان الخدمة المدنية وسوق العمل (مطلوب/مشبع/راكد).</p>
    </div>
    <div class="card">
      <div class="card-title">4. خريطة الجامعات الحكومية والخاصة (جدول تفاعلي)</div>
      <p>جدول مقارن يفصل الجامعات الحكومية عن الخاصة التي تطرح التخصص، وكل اسم جامعة قابل للنقر ليفتح فوراً ملف تلك الجامعة داخل <code>/universities?q=...</code>!</p>
    </div>
    <div class="card">
      <div class="card-title">5. الاعتمادات وملاحظات التدريب العملي</div>
      <p>يوضح حالة الاعتماد لدى هيئة <code>HEAC</code> والاعتمادات الدولية (<code>ABET, ACPE, WFME, AACSB</code>)، مع مقارنة موضوعية بين قوة الأساس النظري بالحكومي وسرعة التطبيق والمختبرات بالخاص.</p>
    </div>
    <div class="card">
      <div class="card-title">6. مؤشر الأتمتة والذكاء الاصطناعي + الدورات + البدائل</div>
      <p>تحليل تعرض التخصص للأتمتة (منخفض/متوسط/مرتفع) وكيف يحصّن الطالب نفسه، متبوعاً بقائمة <strong>6 دورات مجانية مقترحة</strong> مرتبطة بـ <code>certifications.ts</code>، و<strong>بدائل أكاديمية ذكية</strong> مع تعليل كل بديل.</p>
    </div>
  </div>
</div>

<!-- ============================= CHAPTER 8 ============================= -->
<div class="chapter page-break">
  <div class="chapter-banner">
    <h2>الفصل الثامن: مستكشف الجامعات الأردنية الحكومية والخاصة (19 جامعة)</h2>
    <span class="chapter-num">Chapter 08 · /universities</span>
  </div>

  <p>
    يغطي مستكشف الجامعات (<code>src/routes/universities.tsx</code> + <code>src/data/universities.ts</code>) كافة
    الجامعات الأردنية الـ <strong>19 الرئيسية</strong> (<strong>9 حكومية رسمية</strong> + <strong>1 حكومية بنموذج دولي:
    الجامعة الألمانية الأردنية</strong> + <strong>9 جامعات خاصة معتمدة</strong>) موزعة على أقاليم المملكة الثلاثة
    (<strong>الوسط، الشمال، الجنوب</strong>).
  </p>

  <h3>8.1 محاور التميز الأربعة والبحث والتصفية المتقدمة</h3>
  <ul>
    <li><strong>لوحة «بماذا تتميز جامعات الأردن؟» (4 محاور مقارنة):</strong> الريادة الطبية والسريرية (الأردنية، التكنو، الهاشمية، مؤتة)، القوة التكنولوجية والبرمجيات (الأميرة سمية PSUT، التكنو، الألمانية، الأردنية)، الشراكات الدولية واللغات (الألمانية الأردنية وسنة ألمانيا، الشرق الأوسط، اليرموك)، والتميز في الجامعات الخاصة (العلوم التطبيقية، البترا، عمان الأهلية، الزيتونة، فيلادلفيا).</li>
    <li><strong>نظام التصفية الثلاثي:</strong> التصفية بنوع الجامعة (الكل / حكومية / خاصة)، بالإقليم الجغرافي (الوسط / الشمال / الجنوب مع العداد الحي لكل إقليم)، والبحث النصي الذكي الذي يقبل الربط المباشر عبر <code>/universities?q=اسم_الجامعة</code>.</li>
  </ul>

  <h3>8.2 محتويات البطاقة التفصيلية لكل جامعة من الـ 19</h3>
  <div class="grid-3">
    <div class="card"><div class="card-title">الهوية والتصنيف العالمي</div><p>الاسم العربي والإنجليزي، النوع، المدينة والإقليم، سنة التأسيس، وملخص الترتيب الموثق في تصنيفات <code>QS</code> و<code>THE</code> العالمية والعربية.</p></div>
    <div class="card"><div class="card-title">الكليات والاعتمادات والمرافق</div><p>أقوى الكليات الرائدة، الاعتمادات الدولية التخصصية (<code>WFME, ABET, ACPE, AACSB, ASIIN</code>)، والمستشفيات التعليمية والمختبرات.</p></div>
    <div class="card"><div class="card-title">المزايا وتوجيه المستشار والربط</div><p>نقاط القوة التنافسية، نصيحة المستشار الذكي «لمن تناسب هذه الجامعة؟»، قائمة التخصصات المرتبطة بها في المنصة، والموقع الرسمي والمصادر.</p></div>
  </div>
</div>

<!-- ============================= CHAPTER 9 ============================= -->
<div class="chapter page-break">
  <div class="chapter-banner">
    <h2>الفصل التاسع: مرشد الطلبة الوافدين «ادرس في الأردن» (9 أجزاء · 22 دولة)</h2>
    <span class="chapter-num">Chapter 09 · /international-guide</span>
  </div>

  <p>
    يُمثل <strong>مرشد الطلبة الوافدين</strong> (<code>src/routes/international-guide.tsx</code> +
    <code>src/data/international-guide.ts</code>) أضخم مرجع عربي تفاعلي ومنهجي لمعادلة الشهادات الثانوية العربية
    وقبول الطلبة غير الأردنيين في الجامعات الأردنية، مبنياً في <strong>9 أجزاء مستقلة</strong> يبدأ كل جزء منها بـ
    <strong>بطاقة توضيحية + أبرز 3 نقاط + القاعدة التوضيحية الذهبية</strong>!
  </p>

  <h3>9.1 محاكي المعادلة التفاعلي الفوري (22 دولة عربية)</h3>
  <p>
    في الجزء الأول، يختار الطالب الوافد دولته من بين <strong>22 دولة عربية</strong>، ويختار فرعه أو مساره الثانوي،
    ويُدخل علامته (نسبة مئوية جاهزة، أو مجموع درجات مع النهاية العظمى لشعبته، أو معدل البكالوريا من 20، أو المعدل
    التراكمي لمسارات السعودية والإمارات) — فيحسب المحاكي فوراً <strong>المعدل الأردني المكافئ بدقة منزلتين عشريتين</strong>،
    ويعرض <strong>الحقول الأردنية الأربعة المفتوحة له</strong>، و<strong>حالة وثيقة المعادلة</strong>، و<strong>التخصصات المتاحة مع وبعد تطبيق استثناء خصم 5 علامات للوافدين</strong>!
  </p>

  <h3>9.2 تفصيل الأجزاء التسعة المستقلة في مرشد الطلبة الوافدين</h3>
  <table>
    <thead>
      <tr>
        <th style="width: 10%;">الجزء</th>
        <th style="width: 30%;">العنوان والمحور</th>
        <th style="width: 60%;">المحتوى التفصيلي والضوابط الرسمية المغطاة</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>01</strong></td><td>الإطار العام ومحاكي المعادلة الفوري</td><td>نظرة شاملة على بوابة «ادرس في الأردن»، الفئات الأربع للشهادات العربية، الطاقة الاستيعابية الإضافية للوافدين (50%)، ومحاكي المعادلة التفاعلي.</td></tr>
      <tr><td><strong>02</strong></td><td>الحقول الأكاديمية الأربعة وتسكين الشهادات</td><td>توضيح الحقول الأربعة (الصحي، العلوم والتكنولوجيا، الأعمال، واللغات والعلوم الإنسانية) وقواعد تسكين العلمي العام والمقسم والأدبي والشرعي والمهني.</td></tr>
      <tr><td><strong>03</strong></td><td>الفئة الأولى: دول النسبة الجاهزة (9 دول)</td><td>الأردن، فلسطين، الكويت، قطر، سلطنة عُمان، البحرين، اليمن، السودان، ليبيا — قاعدة التحويل <strong>1 إلى 1</strong> كما هي مع التصديق المباشر.</td></tr>
      <tr><td><strong>04</strong></td><td>الفئة الثانية: دول المجموع الكلي (5 دول)</td><td>مصر (410)، سوريا (2400/2600/2900)، العراق، لبنان (560/580)، الصومال — قاعدة <strong>(مجموع الطالب ÷ المجموع الكلي) × 100</strong> مع تفريق الشعب المقسمة.</td></tr>
      <tr><td><strong>05</strong></td><td>الفئة الثالثة: النظام المغاربي من 20 (6 دول)</td><td>الجزائر، المغرب، تونس، موريتانيا، جيبوتي، جزر القمر — قاعدة <strong>(المعدل من 20 × 5)</strong> مع إلزامية استخراج وثيقة معادلة رسمية من وزارة التربية الأردنية.</td></tr>
      <tr><td><strong>06</strong></td><td>الفئة الرابعة: السعودية والإمارات (المسارات)</td><td>تطابق المسارات السعودية الـ 5 واشتراط <strong>القدرات + التحصيلي (قياس)</strong> عند المعادلة الرسمية، ومسارات الإمارات (النخبة، المتقدم، العام، التطبيقي) مع صفوف 10-12.</td></tr>
      <tr><td><strong>07</strong></td><td>الحالات الإجبارية لوثيقة المعادلة والإعفاءات</td><td>إعفاء الشهادات الحكومية النظامية قبل 2016/2017، إلزامية المعادلة لما بعدها أو المنازل أو الشهادات الدولية (IGCSE/SAT/IB)، والميزة القانونية لقبول معادلة بلد الطالب الأم.</td></tr>
      <tr><td><strong>08</strong></td><td>الحدود الدنيا واستثناء 5 علامات والتجسير</td><td>جدول 9 مجموعات تخصصات: الطب/الأسنان 85% رسمية فقط دون استثناء؛ الصيدلة والهندسة 80% تنزل إلى 75%؛ الشريعة إلى 70%؛ التمريض إلى 65%؛ السقف المطلق 65% رسمي / 60% خاص؛ وضوابط التجسير والانتقال.</td></tr>
      <tr><td><strong>09</strong></td><td>سلسلة التصديقات والقبول المشروط والرسوم</td><td>مسارات التصديق مع/دون مستشار ثقافي، تصديق <code>British Council</code> و<code>AMIDEAST</code>، القبول المشروط (تسليم الأصول خلال الفصل الأول)، ورسوم الطلب (35 د.أ) والمعادلة (50 د.أ) مع 10 خيارات.</td></tr>
    </tbody>
  </table>
</div>

<!-- ============================= CHAPTER 10 ============================= -->
<div class="chapter page-break">
  <div class="chapter-banner">
    <h2>الفصل العاشر: مختبر المقارنة اللحظية الشامل (/compare)</h2>
    <span class="chapter-num">Chapter 10 · /compare</span>
  </div>

  <p>
    صُمم <strong>مختبر المقارنة اللحظية</strong> (<code>src/routes/compare.tsx</code>) ليحسم حيرة الطلبة بين التخصصات
    المتشابهة بالأرقام الموضوعية جنباً إلى جنب دون انحياز، ويتميز بالآتي:
  </p>
  <ul>
    <li><strong>المقارنة الثنائية والثلاثية الفورية:</strong> يختار الطالب أي تخصصين من الـ 121 تخصصاً مع منع التكرار الذكي، وزر <strong>تبديل التخصصين (Swap)</strong> بنقرة، بالإضافة إلى زر <strong>«+ إضافة تخصص ثالث للمقارنة الثلاثية»</strong> لوضع 3 تخصصات وجهاً لوجه!</li>
    <li><strong>حزم المقارنات الشائعة الجاهزة (Quick Presets):</strong> أزرار جاهزة لأكثر المقارنات التي يسأل عنها طلبة التوجيهي (مثل علوم الحاسوب ضد هندسة البرمجيات، الذكاء الاصطناعي ضد الأمن السيبراني، الهندسة المدنية ضد الكهربائية، وغيرها).</li>
    <li><strong>مصفوفة محاور المقارنة الـ 9:</strong> تقارن البطاقات والجدول لحظياً: (1) الكلية والتصنيف السوقي، (2) نسبة التشغيل خلال أول سنتين، (3) مستوى المخاطرة الوظيفية، (4) أثر الذكاء الاصطناعي والأتمتة، (5) عدد وأسماء الجامعات الحكومية، (6) الجامعات الخاصة، (7) الاعتمادات الدولية والوطنية، (8) ملاحظات التدريب العملي، (9) الدورات المجانية الموصى بها والبدائل الذكية.</li>
    <li><strong>التصعيد الذكي للمستشار:</strong> زر مخصص يحوّل التخصصات المختارة فوراً إلى جلسة استشارية في <code>/advisor</code> ليسأل الذكاء الاصطناعي أيهما أنسب لظروف الطالب ومعدله!</li>
  </ul>
</div>

<!-- ============================= CHAPTER 11 ============================= -->
<div class="chapter page-break">
  <div class="chapter-banner">
    <h2>الفصل الحادي عشر: بنك الدورات والشهادات العالمية المجانية (481 دورة)</h2>
    <span class="chapter-num">Chapter 11 · /certifications</span>
  </div>

  <p>
    شهد بنك الشهادات (<code>src/routes/certifications.tsx</code> + <code>src/data/certifications.ts</code>) قفزة نوعية
    هائلة من 215 دورة إلى <strong>481 دورة وشهادة مهنية مجانية معتمدة</strong> بعد استيراد وتصنيف 277 دورة جديدة،
    ليصبح أضخم مكتبة عربية موثقة للدورات المجانية المربوطة مباشرةً بالتخصصات الجامعية (ومشتركة بين نسختَي الأردن والعراق!).
  </p>

  <div class="grid-2">
    <div>
      <h3>11.1 التوزيع عبر القطاعات الأكاديمية الـ 13</h3>
      <table>
        <thead><tr><th>القطاع الأكاديمي</th><th>عدد الدورات</th></tr></thead>
        <tbody>
          <tr><td>الدورات الطبية والصحية</td><td><strong>91</strong></td></tr>
          <tr><td>الدورات الإدارية والاقتصادية والمالية</td><td><strong>87</strong></td></tr>
          <tr><td>دورات التكنولوجيا والذكاء الاصطناعي</td><td><strong>77</strong></td></tr>
          <tr><td>دورات التربية مع العلوم التربوية</td><td><strong>44</strong></td></tr>
          <tr><td>دورات الأدب واللغات والعلوم الإنسانية</td><td><strong>31</strong></td></tr>
          <tr><td>دورات الإعلام والاتصال</td><td><strong>31</strong></td></tr>
          <tr><td>دورات الزراعة والبيئة</td><td><strong>24</strong></td></tr>
          <tr><td>الدورات الهندسية</td><td><strong>21</strong></td></tr>
          <tr><td>دورات الفنون والتصميم</td><td><strong>18</strong></td></tr>
          <tr><td>دورات العلوم الأساسية والتطبيقية</td><td><strong>16</strong></td></tr>
          <tr><td>دورات الحقوق والقانون</td><td><strong>16</strong></td></tr>
          <tr><td>دورات الرياضة والسياحة</td><td><strong>14</strong></td></tr>
          <tr><td>دورات الشريعة والدراسات الإسلامية</td><td><strong>11</strong></td></tr>
        </tbody>
      </table>
    </div>
    <div>
      <h3>11.2 التوزيع عبر الجهات والمزودين الـ 14</h3>
      <table>
        <thead><tr><th>المنصة / الجهة المانحة</th><th>عدد الدورات</th></tr></thead>
        <tbody>
          <tr><td><strong>Alison</strong></td><td><strong>248</strong></td></tr>
          <tr><td><strong>Saylor Academy</strong></td><td><strong>63</strong></td></tr>
          <tr><td><strong>NextGenU.org</strong></td><td><strong>59</strong></td></tr>
          <tr><td><strong>HP LIFE</strong></td><td><strong>28</strong></td></tr>
          <tr><td><strong>منصة إدراك (Edraak)</strong></td><td><strong>21</strong></td></tr>
          <tr><td><strong>Google (Cloud &amp; Grow)</strong></td><td><strong>20</strong></td></tr>
          <tr><td><strong>منصة معارف (M3aarf)</strong></td><td><strong>19</strong></td></tr>
          <tr><td><strong>منصة زادي للتعليم الشرعي</strong></td><td><strong>11</strong></td></tr>
          <tr><td><strong>Accenture / FutureLearn</strong></td><td><strong>4</strong></td></tr>
          <tr><td><strong>Harvard University (CS50)</strong></td><td><strong>3</strong></td></tr>
          <tr><td><strong>OpenLearn (الجامعة المفتوحة)</strong></td><td><strong>2</strong></td></tr>
          <tr><td><strong>إدراك/كابيتال بنك · FutureLearn · FAO</strong></td><td><strong>3 (1 لكل جهة)</strong></td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <h3>11.3 المزايا التفاعلية لمكتبة الدورات المجانية</h3>
  <ul>
    <li><strong>تصفية ثلاثية متقاطعة:</strong> اختيار القطاع (مع العداد الحي بجانب كل قطاع) + اختيار الجهة المانحة + البحث النصي في العنوان والوصف والمجالات المستفيدة، مع دعم الروابط العميقة <code>/certifications?category=...&amp;q=...</code>.</li>
    <li><strong>بطاقة إرشاد عملية لكل دورة:</strong> تعرض العنوان، المزود، ملخص المهارات، <strong>طريقة الحصول على الشهادة مجاناً خطوة بخطوة (<code>howToGet</code>)</strong>، الرابط المباشر للالتحاق، وفحص حالة الرابط الآلي (<code>linkChecks</code>) لتنبيه المستخدم إن تعطل أي رابط خارجي!</li>
  </ul>
</div>

<!-- ============================= CHAPTER 12 ============================= -->
<div class="chapter page-break">
  <div class="chapter-banner">
    <h2>الفصل الثاني عشر: شبكة المصادر الرسمية المعتمدة (34 مصدراً)</h2>
    <span class="chapter-num">Chapter 12 · /sources</span>
  </div>

  <p>
    لضمان الشفافية الأكاديمية والمصداقية الوطنية المطلقة، توثّق صفحة <strong>المصادر الرسمية المعتمدة</strong>
    (<code>src/routes/sources.tsx</code> + <code>src/data/sources.ts</code>) شبكة من <strong>34 جهة ومصدراً رسمياً</strong>
    مع عرض تاريخ آخر فحص آلي دوري (<code>lastScan</code>) وتعليل صريح للبيانات المستخرجة من كل جهة:
  </p>
  <div class="grid-3">
    <div class="card">
      <div class="card-title">1. جهات حكومية وتنظيمية (8)</div>
      <p>وزارة التعليم العالي (MOHE)، وحدة تنسيق القبول الموحد (ADMHEC)، هيئة الاعتماد وضمان الجودة (HEAC)، هيئة الخدمة والإدارة العامة (ديوان الخدمة)، دائرة الإحصاءات العامة، منصة سجّل الوطنية للتشغيل، الضمان الاجتماعي، والجهات النقابية.</p>
    </div>
    <div class="card">
      <div class="card-title">2. هيئات اعتماد وتصنيف دولية (7)</div>
      <p>تصنيف <code>QS World Rankings</code>، تصنيف <code>Times Higher Education (THE)</code>، هيئة <code>ABET</code> للهندسة والحوسبة، <code>ACPE</code> للصيدلة، <code>WFME/ECFMG</code> للطب البشري، <code>AACSB</code> للأعمال، و<code>ASIIN</code> الألمانية.</p>
    </div>
    <div class="card">
      <div class="card-title">3. بوابات الجامعات الأردنية (19)</div>
      <p>الروابط الرسمية المعتمدة لجميع الجامعات الحكومية الـ 10 والجامعات الخاصة الـ 9 مع توضيح البيانات المستخرجة من خططها الدراسية ورسوم ساعاتها وكلياتها.</p>
    </div>
  </div>
  <p>تتضمن الصفحة شريط تصفية بالفئات الثلاث، محرك بحث نصي شامل عبر الأسماء والقطاعات والبيانات المستخرجة، ومؤشر حالة الاتصال بكل مصدر.</p>
</div>

<!-- ============================= CHAPTER 13 ============================= -->
<div class="chapter page-break">
  <div class="chapter-banner">
    <h2>الفصل الثالث عشر: حساب الطالب، بنك الشارات، والمصادقة الآمنة (حذف Google)</h2>
    <span class="chapter-num">Chapter 13 · /account &amp; /auth</span>
  </div>

  <h3>13.1 صفحة الملف الأكاديمي للطالب (<code>/account</code>)</h3>
  <p>توفر لكل طالب مسجّل لوحة شخصية أنيقة بثلاثة تبويبات متكاملة:</p>
  <ol>
    <li><strong>تبويب «ملفي الأكاديمي» (Academic Profile):</strong> نموذج تفاعلي يحفظ التخصص المستهدف (من الـ 121 تخصصاً)، الجامعة الأردنية المفضلة (من الـ 19 جامعة)، معدل الثانوية العامة، والاهتمام المهني مع إشعار حفظ فوري وتكامل مع المستشار.</li>
    <li><strong>تبويب «بنك الشارات الأكاديمية» (Gamification — 6 شارات):</strong> نظام تحفيزي متكامل بنسب إنجاز مئوية:
      <ul>
        <li><strong>مستكشف التخصصات الأردنية</strong> (الاطلاع على 5 تخصصات) · <strong>رائد المقارنة اللحظية</strong> (استخدام مختبر المقارنة) · <strong>المحاور الأكاديمي الذكي</strong> (إكمال جلسة مع المستشار) · <strong>سفير الشهادات المجانية</strong> · <strong>محلل الاعتمادات والجامعات</strong> · <strong>مخطط المستقبل المتكامل</strong>.</li>
      </ul>
    </li>
    <li><strong>تبويب «المحفوظات والتوصيات»:</strong> يعرض التخصصات والدورات المرتبطة بالمسار المختار لسهولة الرجوع إليها.</li>
  </ol>

  <h3>13.2 نظام المصادقة المحدث بعد حذف تسجيل الدخول عبر Google</h3>
  <div class="callout callout-emerald">
    <strong>أحدث تحديث أمني (Commit <code>268abf2</code>):</strong> تم <strong>حذف خيار تسجيل الدخول عن طريق Google بالكامل</strong>
    من المنصة (إزالة زر Google، إزالة نافذة تسجيل دخول Google المنبثقة، حذف معامل <code>oauth_provider</code>، وإزالة
    <code>lovable.auth</code> من صفحة الدخول، مع إعادة توجيه أي رابط قديم <code>/~oauth</code> إلى <code>/auth</code> تلقائياً).
  </div>
  <ul>
    <li><strong>تسجيل الدخول وإنشاء الحساب بالبريد الإلكتروني وكلمة المرور حصراً:</strong> يتطلب كلمة مرور لا تقل عن 8 أحرف، ويتكامل مع <code>Supabase Auth</code> (<code>signInWithPassword</code> و<code>signUp</code>) مع طبقة جلسة محلية موثوقة وتوجيه تلقائي ذكي (للمشرفين إلى <code>/updates</code> وللطلبة إلى <code>/account</code>).</li>
    <li><strong>حماية الأدوار (RBAC — <code>SUPERVISOR_EMAILS</code>):</strong> صلاحيات لوحة الإدارة محصورة حصرياً في حسابات الإدارة العليا المعتمدة (<code>mralrba0@gmail.com</code> و<code>jowmahmoud6@gmail.com</code>)، مع إظهار زر «👑 لوحة الإدارة العليا» لهم فقط في الشريط العلوي.</li>
    <li><strong>العزل التام لجلسة المعاينة الحية (<code>previewAuthStorage.ts</code>):</strong> داخل إطار استوديو الاختبار (Sandbox Preview)، تُعزل الجلسة 100% في <code>sessionStorage</code> بمفتاح مستقل <code>sf_preview_isolated_auth_v1</code> فلا تتداخل مطلقاً مع جلسة الأدمن الحقيقية!</li>
  </ul>
</div>

<!-- ============================= CHAPTER 14 ============================= -->
<div class="chapter page-break">
  <div class="chapter-banner">
    <h2>الفصل الرابع عشر: لوحة الإدارة العليا والتحكم الشامل (14 وحدة متكاملة)</h2>
    <span class="chapter-num">Chapter 14 · /updates (Admin)</span>
  </div>

  <p>
    تُعد لوحة الإدارة العليا المحمية (<code>src/routes/_authenticated/updates.tsx</code> + <code>src/lib/admin.functions.ts</code>)
    مركز قيادة مؤسسي متكامل يضم <strong>14 وحدة تشغيلية وتحليلية</strong> موزعة على 4 قطاعات (التحليلات، الإدارة، الذكاء الاصطناعي، والتدقيق):
  </p>

  <table>
    <thead>
      <tr>
        <th style="width: 6%;">#</th>
        <th style="width: 28%;">الوحدة الإدارية (Tab)</th>
        <th style="width: 66%;">الوظائف الدقيقة والأدوات المتوفرة للمشرف</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>01</strong></td><td><strong>المؤشرات العامة الحية</strong> (<code>overview</code>)</td><td>ملخص إحصائي فوري لكل أرقام المنصة (التخصصات الـ 121، الجامعات الـ 19، الدورات الـ 481، المصادر الـ 34) مع رسوم بيانية تفاعلية دقيقة عبر <code>Recharts</code> لتوزيع السوق والقطاعات.</td></tr>
      <tr><td><strong>02</strong></td><td><strong>الزيارات وسلوك الطلاب</strong> (<code>traffic</code>)</td><td>تحليل نشاط الطلبة، الصفحات والأدوات الأكثر استخداماً، ومعدلات التفاعل مع المستشار والمقارنة والدورات.</td></tr>
      <tr><td><strong>03</strong></td><td><strong>اختبار المنصة والمعاينة الحية 🧪</strong> (<code>sandbox_studio</code>)</td><td>استوديو معاينة بـ 3 مناظير (كمبيوتر، آيباد، هاتف) + وضع الشاشات الثلاث + المزامنة الحية أثناء الكتابة + إدارة ملفات الدول ومنظومة العراق (مفصّل في الفصل 15).</td></tr>
      <tr><td><strong>04</strong></td><td><strong>تعبئة وإدارة معلومات المنصة 🛠️</strong> (<code>master_editor</code>)</td><td>محرر شامل يضع كل حرف ومعلومة بالمنصة بين يدي المشرف: نصوص الواجهة، التخصصات، الجامعات، الـ 481 دورة مجانية، والمصادر مع تعديل وإضافة وحذف مباشر.</td></tr>
      <tr><td><strong>05</strong></td><td><strong>وكيل البحث والتعبئة الذاتي 🤖</strong> (<code>ai_scout</code>)</td><td>وكيل ذكي (<code>src/lib/ai-scout.ts</code>) يحدد له الأدمن مجال البحث من 4 محاور (أخبار ومقالات، شهادات عالمية مجانية، تخصصات ورواتب، معدلات قبول) فيجمعها يومياً ويعرضها بطابور موافقة لتنشر بالمنصة فور الاعتماد.</td></tr>
      <tr><td><strong>06</strong></td><td><strong>التعبئة الذكية عبر الصور 📷</strong> (<code>vision_importer</code>)</td><td>رفع صور متعددة (حتى 5 صور دفعة واحدة) لقوائم القبول، إعلانات الدورات، تقارير السوق، أو قرارات التعليم العالي عبر <code>/api/vision</code> فيقرأها الذكاء البصري Multimodal OCR ويحولها لبيانات JSON منظمة جاهزة للاعتماد!</td></tr>
      <tr><td><strong>07</strong></td><td><strong>إدارة المستخدمين والطلاب</strong> (<code>users</code>)</td><td>استعراض حسابات الطلبة المسجلين، التخصصات المستهدفة، والأدوار (طالب / مشرف).</td></tr>
      <tr><td><strong>08</strong></td><td><strong>تعديل حقول التخصصات الفوري</strong> (<code>overrides</code>)</td><td>تحديث لحظي لأي من الـ 121 تخصصاً في 7 حقول رئيسية: التصنيف، نسبة التشغيل، المخاطرة، راتب البداية، العمل عن بُعد، الطلب الخليجي، والملاحظة التوجيهية الخاصة.</td></tr>
      <tr><td><strong>09</strong></td><td><strong>إدارة المجلة الخبيرية 📰</strong> (<code>magazine</code>)</td><td>إدارة المقالات والتقارير الأكاديمية الموثقة (6 مقالات افتتاحية + إنشاء وتعديل ونشر مقالات جديدة).</td></tr>
      <tr><td><strong>10</strong></td><td><strong>معدلات القبول والجامعات 📊</strong> (<code>admissions</code>)</td><td>تحديث حدود القبول التنافسي والموازي وأسعار الساعات وعدد الساعات المعتمدة عبر الـ 19 جامعة أردنية.</td></tr>
      <tr><td><strong>11</strong></td><td><strong>استشارات ومفاتيح الذكاء الاصطناعي</strong> (<code>ai</code>)</td><td>التحكم في المحرك المزدوج (المحلي 100% + Google Gemini 2.5 Flash)، اختبار الردود، وإدارة مفتاح API الخاص.</td></tr>
      <tr><td><strong>12</strong></td><td><strong>التغييرات المقترحة</strong> (<code>pending</code>)</td><td>طابور المراجعة المركزية لاعتماد أو رفض التعديلات المكتشفة آلياً قبل ظهورها للطلبة.</td></tr>
      <tr><td><strong>13</strong></td><td><strong>سجل التدقيق والنشاط</strong> (<code>audit</code>)</td><td>سجل تاريخي كامل لكل عملية تعديل أو نشر أو فحص نُفّذت في النظام لضمان المساءلة والتتبع.</td></tr>
      <tr><td><strong>14</strong></td><td><strong>المصادر الرسمية والروابط</strong> (<code>sources</code>)</td><td>إدارة الـ 34 مصدراً رسمياً مصنفة في 3 فئات وتشغيل جولات الفحص الآلي لصحة الروابط (<code>scan.server.ts</code>).</td></tr>
    </tbody>
  </table>
</div>

<!-- ============================= CHAPTER 15 ============================= -->
<div class="chapter page-break">
  <div class="chapter-banner">
    <h2>الفصل الخامس عشر: استوديو اختبار المنصة والمعاينة الحية ثلاثية المناظير</h2>
    <span class="chapter-num">Chapter 15 · AdminSandboxStudio</span>
  </div>

  <p>
    يمثل <strong>استوديو اختبار المنصة والمعاينة الحية</strong> (<code>src/components/AdminSandboxStudio.tsx</code> +
    <code>src/lib/platform-sandbox.ts</code> + <code>src/routes/api/sandbox.ts</code>) بيئة هندسية احترافية (Staging Environment)
    مدمجة داخل لوحة الإدارة، تُمكّن المشرفين من تجربة أي إضافة أو دولة جديدة ومعاينتها بدقة على كل الأجهزة قبل أن يراها طالب واحد!
  </p>

  <h3>15.1 مناظير المعاينة الأربعة والمزامنة اللحظية</h3>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">1. المناظير الأربعة الحية + وضع ملء الشاشة</div>
      <p>
        يدعم الاستوديو التبديل الفوري بين: <strong>منظور الكمبيوتر (Desktop)</strong>، <strong>منظور الآيباد (iPad مع تدوير عمودي وأفقي)</strong>،
        <strong>منظور الهاتف الذكي (Phone)</strong>، و<strong>العرض الثلاثي المتزامن (Triple View)</strong> الذي يعرض الأجهزة
        الثلاثة جنباً إلى جنب، مع زر ملء الشاشة (<code>Fullscreen</code>) وإعادة التحميل اللحظي.
      </p>
    </div>
    <div class="card">
      <div class="card-title">2. المزامنة الحية أثناء الكتابة (Live Typing Sync)</div>
      <p>
        أثناء كتابة المشرف لعنوان إعلان أو بطاقة أو دورة أو تخصص أو ملف دولة، تُبث المسودة الحية (<code>writeSandboxLiveDraft</code>)
        فوراً إلى إطارات المعاينة بوسم <strong>«⚡ مسودة معاينة حية»</strong> ليُشاهد الشكل النهائي حرفاً بحرف قبل الحفظ!
      </p>
    </div>
  </div>

  <h3>15.2 أنواع العناصر الستة المدعومة ودورة النشر الآمنة</h3>
  <ol>
    <li><strong>ملف دولة / شهادة دولة 🌍 (<code>country_file</code>):</strong> إضافة دولة كاملة أو نظام شهادة ثانوية ومعاينته قبل الإطلاق (مثال حي: منظومة جمهورية العراق المُهيّأة مسبقاً <code>seeded-country-iraq-2026</code>).</li>
    <li><strong>شريط إعلان / تنبيه عام (<code>announcement</code>):</strong> يظهر أعلى جميع صفحات المنصة بـ 3 ألوان (أزرق، زمردي، كهرماني) مع زر إجراء مباشر.</li>
    <li><strong>بطاقة أو قسم بالرئيسية (<code>custom_card</code>)</strong> · <strong>دورة مجانية معتمدة (<code>course</code>)</strong> · <strong>تخصص جامعي جديد (<code>major</code>)</strong> · <strong>جامعة جديدة (<code>university</code>)</strong>.</li>
  </ol>
  <div class="callout callout-violet">
    <strong>دورة النشر الاحترافية الآمنة (Testing → Published):</strong> كل عنصر يُنشأ أولاً بحالة <code>testing</code> فيظهر
    <strong>حصراً داخل إطارات المعاينة</strong> بشريط تنبيه «🧪 وضع المعاينة الحية» وبجلسة مصادقة معزولة في <code>sessionStorage</code>.
    وبعد تأكد المشرف من جودة التصميم على الكمبيوتر والآيباد والهاتف، يضغط زر <strong>«إظهار / نشر رسمي»</strong> ليُحفظ عبر
    <code>POST /api/sandbox</code> ويظهر فوراً لجميع الطلبة على الموقع!
  </div>
</div>

<!-- ============================= CHAPTER 16 ============================= -->
<div class="chapter page-break">
  <div class="chapter-banner">
    <h2>الفصل السادس عشر: منظومة جمهورية العراق المعزولة (127 جامعة)</h2>
    <span class="chapter-num">Chapter 16 · Iraq Platform 🇮🇶</span>
  </div>

  <p>
    بفضل معمارية تعدد الدول (<code>PlatformCountryProvider</code> في <code>src/lib/country-context.tsx</code>)، أُنجزت
    <strong>نسخة جمهورية العراق الكاملة والمعزولة 100% عن الأردن</strong> (باستثناء المشاركة الذكية لبنك الـ 481 دورة مجانية
    العالمية)، وهي مفعّلة حالياً بوضع الاختبار الآمن داخل الـ Sandbox Studio (<code>/?country=iq</code>) وجاهزة للنشر بضغطة زر واحدة!
  </p>

  <h3>16.1 تفصيل المكونات السبعة لمنظومة جمهورية العراق</h3>
  <table>
    <thead>
      <tr>
        <th style="width: 28%;">المكوّن العراقي</th>
        <th style="width: 72%;">التفاصيل والأرقام الموثقة من <code>src/data/countries/iraq/</code></th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>1. الواجهة الرئيسية العراقية</strong><br /><code>IraqHomeView.tsx</code></td><td>واجهة بهوية جمهورية العراق الكاملة بالدينار العراقي (<code>د.ع / IQD</code>)، مرتبطة بنظام السادس الإعدادي (علمي، أدبي، مهني) والصف 12 بإقليم كردستان.</td></tr>
      <tr><td><strong>2. مستكشف الـ 127 جامعة وكلية</strong><br /><code>IraqUniversitiesView.tsx</code></td><td>أشمل دليل رقمي عراقي يغطي <strong>127 مؤسسة معتمدة</strong>: <strong>35 حكومية وتقنية اتحادية</strong> + <strong>14 حكومية في إقليم كردستان</strong> + <strong>78 جامعة وكلية أهلية</strong>، مع التصفية بالمحافظة والقطاع و<strong>7 معايير اختيار جامعي</strong> (الاعتراف النقابي، مسار بولونيا الأوروبي، المستشفيات التعليمية، الأقسام الداخلية، قنوات القبول المركزي والموازي والمسائي، التصنيف العراقي IRU).</td></tr>
      <tr><td><strong>3. دليل التخصصات والمؤشر المركّب</strong><br /><code>IraqMajorsView.tsx</code></td><td><strong>25 تخصصاً محورياً في 11 مجالاً</strong> تُقاس عبر <strong>المؤشر السوقي المركّب الثلاثي الرسمي</strong>: (1) وضع التعيين الحكومي (مجلس الخدمة العامة الاتحادي <code>fpsc.gov.iq</code>)، (2) الطلب بالقطاع الخاص (وزارة التخطيط <code>cosit.gov.iq</code> + منظمة العمل الدولية <code>ILO</code>)، و(3) فرص العمل الحر والامتياز النقابي (النقابات المهنية العراقية) + 18 نموذج حدود دنيا وأقساط + 6 قطاعات رواتب.</td></tr>
      <tr><td><strong>4. المستشار الذكي العراقي</strong><br /><code>iraq-advisor-ai.ts</code></td><td>محرك إرشاد عراقي مستقل يفهم مصطلحات القبول المركزي والموازي والمسائي والسادس الإعدادي ومعدلات الجامعات العراقية والأقساط بالدينار العراقي.</td></tr>
      <tr><td><strong>5. مختبر المقارنة العراقي</strong><br /><code>IraqCompareView.tsx</code></td><td>مقارنة مباشرة بين التخصصات العراقية وفق المؤشر المركّب الثلاثي، التعيين المركزي، الرواتب، والأقساط.</td></tr>
      <tr><td><strong>6. مرشد «ادرس في العراق»</strong><br /><code>IraqInternationalGuideView.tsx</code></td><td>دليل شامل لمبادرة <code>Study in Iraq</code> (<code>studyiniraq.scrd-gate.gov.iq</code>): <strong>3 قنوات تمويل</strong> (منح مجانية 100%، نصف مجانية 50%، نفقة خاصة)، <strong>5 خطوات تقديم</strong>، و3 أقسام إرشادية للتصديقات والإقامة.</td></tr>
      <tr><td><strong>7. المصادر الرسمية العراقية</strong><br /><code>IraqSourcesView.tsx</code></td><td><strong>16 مصدراً رسمياً عراقياً</strong> (وزارة التعليم العالي الاتحادية وكردستان، بوابة التعليم الأهلي، مجلس الخدمة الاتحادي، هيئة الإحصاء COSIT، منظمة ILO، دائرة البعثات) + مصفوفة تغطية من 9 محاور.</td></tr>
    </tbody>
  </table>
</div>

<!-- ============================= CHAPTER 17 ============================= -->
<div class="chapter page-break">
  <div class="chapter-banner">
    <h2>الفصل السابع عشر: محركات البحث SEO والـ APIs والمعمارية البرمجية</h2>
    <span class="chapter-num">Chapter 17 · Architecture &amp; SEO</span>
  </div>

  <h3>17.1 الحزمة التقنية (Full-Stack Technology Stack)</h3>
  <div class="grid-3">
    <div class="card"><div class="card-title">الواجهة والتوجيه (Frontend)</div><p><code>React 19.2</code> · <code>TanStack Start 1.168</code> · <code>TanStack Router 1.170</code> (File-based Type-Safe) · <code>TanStack React Query 5</code> · <code>TypeScript 5.8</code>.</p></div>
    <div class="card"><div class="card-title">التصميم والرسوم (UI &amp; Viz)</div><p><code>Tailwind CSS v4.2</code> · <code>Radix UI Primitives</code> · <code>Lucide React</code> · <code>Recharts 2.15</code> · <code>React Markdown + remark-gfm</code> · <code>Sonner</code>.</p></div>
    <div class="card"><div class="card-title">الخادم والذكاء والبيانات (Backend)</div><p><code>Nitro 3</code> (Cloudflare Module) · <code>Vite 8.1</code> · <code>Vercel AI SDK 7</code> · <code>Google Gemini 2.5 Flash</code> · <code>Supabase PostgreSQL</code> · <code>Zod 3</code>.</p></div>
  </div>

  <h3>17.2 خريطة المسارات ونقاط الواجهة البرمجية (Routes &amp; APIs)</h3>
  <table>
    <thead>
      <tr><th>المسار (Route / API)</th><th>النوع</th><th>الوظيفة والمسؤولية البرمجية</th></tr>
    </thead>
    <tbody>
      <tr><td><code>/</code> · <code>/advisor</code> · <code>/ministerial-exams</code></td><td>مسارات رئيسية</td><td>الرئيسية + الجولة، المستشار الذكي الهجين، وجدول التكميلي 2026 + حاسبة المعدل</td></tr>
      <tr><td><code>/majors</code> · <code>/majors/$slug</code> · <code>/universities</code></td><td>أدلة معرفية</td><td>121 تخصصاً (+121 صفحة فرعية ديناميكية) + 19 جامعة أردنية (+127 عراقية بالاختبار)</td></tr>
      <tr><td><code>/international-guide</code> · <code>/compare</code> · <code>/certifications</code> · <code>/sources</code></td><td>أدوات متخصصة</td><td>مرشد الوافدين (9 أجزاء/22 دولة)، المقارنة الثلاثية، 481 دورة، و34 مصدراً رسمياً</td></tr>
      <tr><td><code>/auth</code> · <code>/account</code> · <code>/updates</code></td><td>هوية وإدارة</td><td>الدخول بالبريد الإلكتروني، الملف الأكاديمي والشارات، ولوحة الإدارة العليا الـ 14 (محمية)</td></tr>
      <tr><td><code>POST /api/chat</code></td><td>Streaming API</td><td>تنظيف الرسائل وتوجيهها لـ Gemini أو البث المحلي الذكي بـ <code>createUIMessageStream</code></td></tr>
      <tr><td><code>POST /api/vision</code></td><td>Multimodal OCR</td><td>تحليل حتى 5 صور مستندات وتحويلها لـ JSON هيكلي مع محرك OCR محلي احتياطي</td></tr>
      <tr><td><code>GET/POST /api/sandbox</code></td><td>Staging API</td><td>مزامنة وحفظ عناصر استوديو الاختبار والمنشورات المعتمدة حتى 200 عنصر</td></tr>
      <tr><td><code>/api/public/scan</code> + <code>scan.server.ts</code></td><td>Health &amp; Scan</td><td>فحص المصادر الرسمية وروابط الدورات الـ 481 وتسجيل نتائج التدقيق الدوري</td></tr>
    </tbody>
  </table>

  <h3>17.3 منظومة محركات البحث الخارقة (Extreme SEO Engine)</h3>
  <ul>
    <li><strong>خريطة موقع ديناميكية شاملة (<code>public/sitemap.xml</code>):</strong> تُبنى تلقائياً مع كل <code>npm run build</code> عبر <code>scripts/generate-sitemap.ts</code> وتضم <strong>131 رابطاً مفهرساً</strong> (جميع الصفحات الرئيسية + <code>/ministerial-exams</code> + <code>/universities</code> + <code>/international-guide</code> + كافة الـ 121 صفحة تخصص بأولويات زحف <code>0.80–1.0</code> وصور OpenGraph).</li>
    <li><strong>ملف توجيه الروبوتات (<code>public/robots.txt</code>):</strong> يفتح الفهرسة الكاملة لـ Googlebot وBingbot وApplebot وروبوتات الشبكات الاجتماعية مع حجب المسارات الإدارية <code>/_authenticated/</code> و<code>/updates</code> و<code>/api/</code>.</li>
    <li><strong>7 مخططات بيانات مهيكلة (JSON-LD Schema.org في <code>src/lib/seo.ts</code>):</strong> <code>WebSite</code> + <code>EducationalOrganization</code> + <code>EducationalOccupationalProgram</code> + <code>Course</code> + <code>WebApplication</code> + <code>FAQPage</code> + <code>BreadcrumbList</code>، إلى جانب وسوم OpenGraph وTwitter Cards وCanonical URLs وتطبيق الويب التقدمي <code>site.webmanifest</code>.</li>
  </ul>
</div>

<!-- ============================= CHAPTER 18 ============================= -->
<div class="chapter page-break">
  <div class="chapter-banner">
    <h2>الفصل الثامن عشر: الأداء والأمان والتحمل وخلاصة المنظومة</h2>
    <span class="chapter-num">Chapter 18 · Security &amp; Performance</span>
  </div>

  <h3>18.1 هندسة الأداء والسرعة الفائقة</h3>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">التحميل والتخزين المؤقت (Caching &amp; Preload)</div>
      <p>اعتماد <code>staleTime: 5 minutes</code> على مسارات البيانات، والتحميل الاستباقي <code>preload="intent"</code> بمهلة 20ms، وبناء هجين SSR + Code Splitting عبر Vite 8 وNitro Cloudflare Module يمنح سرعة استجابة فورية حتى على الشبكات المتوسطة.</p>
    </div>
    <div class="card">
      <div class="card-title">قابلية التوسع والتحمل (Scalability)</div>
      <p>لأن 95% من صفحات الأدلة والحاسبات والمؤقت ومحرك المطابقة تعمل بكفاءة Edge / Client-side فائقة مع قواعد بيانات مهيكلة خفيفة، تتحمل المنصة عشرات الآلاف من الطلبة المتزامنين خلال ذروة نتائج التوجيهي والقبول الموحد دون أي اختناق.</p>
    </div>
  </div>

  <h3>18.2 طبقات الأمان والحماية الست</h3>
  <ol>
    <li><strong>حصر المصادقة الآمنة بالبريد الإلكتروني وكلمة المرور</strong> وإزالة ثغرات وتعارضات OAuth/Google بالكامل.</li>
    <li><strong>حماية مسارات الإدارة بـ RBAC</strong> وحصر صلاحية التعديل والنشر بحسابات المشرفين المعتمدين فقط.</li>
    <li><strong>عزل جلسة المعاينة الحية 100%</strong> عبر <code>sessionStorage</code> ومخزن <code>previewAuthStorage.ts</code> لمنع أي تسرب صلاحيات.</li>
    <li><strong>حماية نقاط الـ API ومفاتيح الذكاء الاصطناعي</strong> في الخادم (Server-Side) مع فلترة صارمة لأحجام وأدوار رسائل الدردشة.</li>
    <li><strong>تغليف خادم SSR ضد الأخطاء الكارثية (<code>src/server.ts</code>):</strong> التقاط أخطاء h3 المخفية وعرض صفحة استرداد عربية نظيفة دائماً.</li>
    <li><strong>صفر أخطاء في Hydration والتشغيل:</strong> تهيئة المؤقت الحي والتخزين المحلي حصراً داخل <code>useEffect</code> لضمان توافق الخادم والمتصفح بنسبة 100%.</li>
  </ol>

  <h3>18.3 شجرة الملفات المصدرية المختصرة للمشروع</h3>
  <pre>students-future/
├── public/
│   ├── robots.txt · sitemap.xml (131 URLs) · site.webmanifest · logo.png
│   └── platform-complete-guide.pdf / .html · platform-specification.pdf
├── scripts/
│   ├── generate-sitemap.ts       # مولد خريطة الموقع التلقائي قبل كل Build
│   └── build_complete_guide.py   # مولد هذه الموسوعة الشاملة (MD + HTML + PDF)
└── src/
    ├── routes/
    │   ├── __root.tsx            # الغلاف العام، الهيدر، مبدل الدول، الثيم، التذييل
    │   ├── index.tsx             # الصفحة الرئيسية + الجولة التفاعلية (5 محطات)
    │   ├── ministerial-exams.tsx # بوابة امتحاناتك الوزارية + حاسبة المعدل الجديدة
    │   ├── advisor.tsx           # المستشار الأكاديمي الذكي الهجين
    │   ├── majors.index.tsx &amp; majors.$slug.tsx  # دليل 121 تخصصاً
    │   ├── universities.tsx      # مستكشف 19 جامعة أردنية (+ 127 عراقية)
    │   ├── international-guide.tsx # مرشد الوافدين (9 أجزاء و22 دولة)
    │   ├── compare.tsx           # مختبر المقارنة الثنائية والثلاثية
    │   ├── certifications.tsx    # بنك الـ 481 دورة مجانية معتمدة
    │   ├── sources.tsx           # شبكة الـ 34 مصدراً رسمياً
    │   ├── auth.tsx &amp; account.tsx # الدخول بالبريد + الملف الأكاديمي والشارات
    │   ├── _authenticated/updates.tsx # لوحة الإدارة العليا (14 وحدة)
    │   └── api/ (chat.ts · vision.ts · sandbox.ts · public/scan.ts)
    ├── components/
    │   ├── ministerial/          # SupplementaryScheduleSection &amp; TawjihiGpaCalculator
    │   ├── iraq/                 # 7 واجهات كاملة لمنظومة جمهورية العراق
    │   ├── AdminSandboxStudio.tsx · CountrySwitcher.tsx · ThemeToggle.tsx · UserNav.tsx
    ├── data/                     # majors, certifications(481), universities(19), sources(34),
    │                             # international-guide(22), ministerial-exams(2026), countries/iraq/*
    └── lib/                      # local-advisor-ai, iraq-advisor-ai, ai-scout, platform-sandbox,
                                  # country-context, seo, admin.functions, scan.server</pre>

  <div class="closing-box">
    <h3 style="color:#38BDF8; border:none; padding:0; margin:0 0 8px 0; text-align:center;">خاتمة الموسوعة الرسمية لمنصة «الطلاب والمستقبل»</h3>
    <p style="color:#E2E8F0; text-align:center; margin-bottom:10px;">
      تم إعداد وتطوير وتوثيق كافة زوايا وأدوات هذه المنظومة الوطنية بعناية هندسية فائقة لتكون الرفيق الرقمي الأول
      لطلبة الثانوية العامة والجامعات في المملكة الأردنية الهاشمية والعالم العربي، من ليلة الامتحان الوزاري وحتى أول خطوة مهنية ناجحة.
    </p>
    <div style="font-family:'Cairo',sans-serif; font-weight:800; font-size:9.8pt; color:#FFFFFF;">
      منصة «الطلاب والمستقبل» · بإشراف عمر الرباع ومحمود جوارنة (فريق المستقبل) · الإصدار v3.0 · 2026 / 2027
    </div>
  </div>
</div>

</body>
</html>
"""

# ==============================================================================
# 2. بناء ملف الـ Markdown الشامل فائق التفصيل (PLATFORM_COMPLETE_FEATURES_GUIDE.md)
# ==============================================================================

MD_CONTENT = """# الموسوعة التفصيلية الشاملة لمنصة «الطلاب والمستقبل» (الإصدار v3.0 — ديسمبر 2026)
## شرح كامل ومفصّل لكل ميزة، أداة، صفحة، تبويب، خوارزمية، وزاوية في المنصة مع أحدث التحديثات

> **النطاق الرسمي:** [https://students-future.com](https://students-future.com)  
> **المستودع البرمجي:** [github.com/omaralrabbaa515/students-future](https://github.com/omaralrabbaa515/students-future)  
> **الإشراف والإدارة العليا:** فريق المستقبل — عمر الرباع ومحمود جوارنة  
> **الإصدار الحالي:** Production Enterprise v3.0 (Multi-Country Ready — كانون الأول 2026)  
> **نسخة PDF للتحميل والطباعة:** `public/platform-complete-guide.pdf` (متاحة أيضاً على `/platform-complete-guide.pdf`)

---

## الفهرس الشامل (18 فصلاً تفصيلياً)
1. [الهوية الاستراتيجية وسجل آخر التحديثات الكبرى v3.0](#1-الهوية-الاستراتيجية-وسجل-آخر-التحديثات-الكبرى-v30)
2. [الغلاف العام للواجهة والشريط العلوي ونظام التصميم](#2-الغلاف-العام-للواجهة-والشريط-العلوي-ونظام-التصميم)
3. [الصفحة الرئيسية والجولة الاسترشادية التفاعلية (5 محطات)](#3-الصفحة-الرئيسية-والجولة-الاسترشادية-التفاعلية-5-محطات)
4. [بوابة «امتحاناتك الوزارية»: جدول التكميلي 2026 والمؤقت الحي](#4-بوابة-امتحاناتك-الوزارية-جدول-التكميلي-2026-والمؤقت-الحي)
5. [حاسبة معدل التوجيهي الأردني الجديد (سنتان + BTEC) ومكتشف التخصصات](#5-حاسبة-معدل-التوجيهي-الأردني-الجديد-سنتان--btec-ومكتشف-التخصصات)
6. [المستشار الأكاديمي والمهني الذكي الهجين (Gemini + محلي 100%)](#6-المستشار-الأكاديمي-والمهني-الذكي-الهجين-gemini--محلي-100)
7. [دليل التخصصات الأردنية الشامل (121 تخصصاً في 13 كلية)](#7-دليل-التخصصات-الأردنية-الشامل-121-تخصصاً-في-13-كلية)
8. [مستكشف الجامعات الأردنية الحكومية والخاصة (19 جامعة)](#8-مستكشف-الجامعات-الأردنية-الحكومية-والخاصة-19-جامعة)
9. [مرشد الطلبة الوافدين «ادرس في الأردن» (9 أجزاء و22 دولة عربية)](#9-مرشد-الطلبة-الوافدين-ادرس-في-الأردن-9-أجزاء-و22-دولة-عربية)
10. [مختبر المقارنة اللحظية الثنائية والثلاثية (/compare)](#10-مختبر-المقارنة-اللحظية-الثنائية-والثلاثية-compare)
11. [بنك الدورات والشهادات العالمية المجانية المعتمدة (481 دورة)](#11-بنك-الدورات-والشهادات-العالمية-المجانية-المعتمدة-481-دورة)
12. [شبكة المصادر والوثائق الرسمية المعتمدة (34 مصدراً)](#12-شبكة-المصادر-والوثائق-الرسمية-المعتمدة-34-مصدراً)
13. [الملف الأكاديمي للطالب، بنك الشارات، والمصادقة الآمنة (حذف Google)](#13-الملف-الأكاديمي-للطالب-بنك-الشارات-والمصادقة-الآمنة-حذف-google)
14. [لوحة الإدارة العليا والتحكم الشامل (14 وحدة إدارية متكاملة)](#14-لوحة-الإدارة-العليا-والتحكم-الشامل-14-وحدة-إدارية-متكاملة)
15. [استوديو اختبار المنصة والمعاينة الحية ثلاثية المناظير (Sandbox Studio)](#15-استوديو-اختبار-المنصة-والمعاينة-الحية-ثلاثية-المناظير-sandbox-studio)
16. [منظومة جمهورية العراق المعزولة بالكامل (127 جامعة والمؤشر المركّب)](#16-منظومة-جمهورية-العراق-المعزولة-بالكامل-127-جامعة-والمؤشر-المركّب)
17. [منظومة محركات البحث SEO ونقاط الـ API والمعمارية البرمجية](#17-منظومة-محركات-البحث-seo-ونقاط-الـ-api-والمعمارية-البرمجية)
18. [الأداء، العزل الأمني، قابلية التحمّل، وشجرة المشروع الكاملة](#18-الأداء-العزل-الأمني-قابلية-التحمّل-وشجرة-المشروع-الكاملة)

---

## 1. الهوية الاستراتيجية وسجل آخر التحديثات الكبرى (v3.0)

تُعد منصة **«الطلاب والمستقبل»** منظومة إرشاد أكاديمي ومهني شاملة مبنية على البيانات الإحصائية الرسمية في المملكة الأردنية الهاشمية (ومجهزة ببنية تعدد الدول مع نسخة كاملة لجمهورية العراق قيد الاختبار). تهدف المنصة إلى مرافقة الطالب في كل مرحلة: بدءاً من تنظيم جدول امتحانات التوجيهي وحساب معدله التراكمي، مروراً بفحص فرص قبوله التنافسي والموازي والخاص ومقارنة التخصصات والجامعات، وانتهاءً ببناء مهاراته العملية عبر 481 دورة مجانية معتمدة.

### أحدث التحديثات الجوهرية المنفذة في المنصة (حتى ديسمبر 2026)
1. **حذف تسجيل الدخول عن طريق Google نهائياً (`268abf2`):** إزالة زر الدخول بحساب Google، حذف نافذة Google المنبثقة، تنظيف معامل `oauth_provider` و`lovable.auth`، وتوجيه أي رابط قديم `/~oauth` مباشرة إلى `/auth`، وحصر الدخول بالبريد الإلكتروني وكلمة المرور فقط.
2. **إطلاق بوابة «امتحاناتك الوزارية» وجدول التكميلي 2026 + حاسبة المعدل (`8f35531`):** جدول تفاعلي مطابق حرفياً للبرنامج الوزاري 2026 (جيل 2008 / 2009 / BTEC) مع مؤقت تنازلي حي بتوقيت الأردن وتصدير `.ics` + حاسبة معدل التوجيهي الأردني الجديد (سنة أولى 30% + سنة ثانية 70% + BTEC 30%/35%/35%) مربوطة بـ 121 تخصصاً.
3. **بناء منظومة جمهورية العراق المعزولة في وضع الاختبار (`0922b16`):** 127 جامعة وكلية عراقية، 25 تخصصاً بالمؤشر السوقي المركّب الثلاثي، 16 مصدراً رسمياً، مستشار ذكي عراقي مستقل، ومرشد «ادرس في العراق».
4. **استوديو اختبار المنصة والمعاينة الحية بـ 3 مناظير (`83f296a` و`77d9ca9`):** معاينة حية على كمبيوتر وآيباد وهاتف وعرض ثلاثي مع مزامنة لحظية أثناء الكتابة وعزل كامل 100% لجلسة المصادقة داخل إطار المعاينة (`sessionStorage`).
5. **توسيع بنك الدورات المجانية من 215 إلى 481 دورة معتمدة (`b6290a4` و`bc69a12`):** استيراد وتصنيف 277 دورة جديدة في 13 قطاعاً أكاديمياً و14 جهة مانحة عالمية وعربية وربطها بكافة أقسام المنصة والمستشار الذكي.
6. **إطلاق «مرشد الطلبة الوافدين — ادرس في الأردن»:** دليل رسمي من 9 أجزاء مستقلة مع محاكي معادلة لـ 22 دولة عربية وتسكين الحقول الأربعة واستثناء الـ 5 علامات.

### الإحصاءات الحية الموثقة من الشيفرة المصدرية
| المكوّن | الرقم الموثق | التفاصيل |
|---|---|---|
| التخصصات الأردنية | **121 تخصصاً** | 13 كلية: **39 مطلوب** · **58 مشبع** · **24 راكد** |
| الجامعات الأردنية | **19 جامعة** | 9 حكومية + 1 حكومية بنموذج دولي (الألمانية الأردنية) + 9 خاصة |
| الدورات المجانية المعتمدة | **481 دورة** | 13 قطاعاً أكاديمياً · 14 جهة ومنصة عالمية وعربية |
| مرشد الطلبة الوافدين | **9 أجزاء · 22 دولة** | 4 فئات حسابية + 4 حقول أكاديمية + 9 مجموعات حدود دنيا |
| الامتحان التكميلي 2026 | **26 موعداً · 21 يوماً** | 18 مبحثاً لجيل 2008 + 4 لجيل 2009 + 4 لـ BTEC |
| المصادر الرسمية الأردنية | **34 مصدراً** | 8 حكومية ونقابية + 7 هيئات دولية + 19 بوابة جامعية |
| منظومة العراق (اختبار) | **127 جامعة · 25 تخصصاً** | 35 اتحادية وتقنية + 14 كردستان + 78 أهلية + 16 مصدراً |
| لوحة الإدارة العليا | **14 وحدة إدارية** | تحليلات + Sandbox + محرر شامل + AI Scout + Vision OCR + تدقيق |

---

## 2. الغلاف العام للواجهة والشريط العلوي ونظام التصميم (`__root.tsx` & `styles.css`)

* **الهيدر الزجاجي الثابت (`sticky top-0 backdrop-blur-xl`):**
  * **الشعار والهوية:** `/logo.png` بتأثير حركة ناعم وتوهج سيان.
  * **مبدّل الدول الذكي (`CountrySwitcher.tsx`):** يعرض شارة `🇯🇴 الأردن` للطلبة، ويتحول تلقائياً لمفتاح تبديل فوري بين `🇯🇴 الأردن` و`🇮🇶 العراق` في وضع المعاينة الحية أو فور نشر دولة جديدة.
  * **روابط التنقل الـ 9 بتحميل استباقي (`preload="intent"`, `preloadDelay={20}`):** الرئيسية، المستشار الذكي، امتحاناتك الوزارية، دليل التخصصات، استكشاف الجامعات، مرشد الطلبة الوافدين، مختبر المقارنة، دورات مجانية، المصادر الرسمية.
  * **زر الوضع النهاري/الليلي (`ThemeToggle.tsx`):** يدعم ثيم نهاري ناصع (`#F8FAFC` / `#2563EB` / `#7C3AED`) وثيم ليلي نيوني مريح للعين (`#030712` / `#38BDF8` / `#A855F7` / `#34D399`) مع سكريبت فوري في `<head>` يمنع وميض الألوان.
  * **قائمة الحساب (`UserNav.tsx`):** زر «دخول» للزوار، وأفاتار بقائمة منسدلة للمسجلين (حسابي، مختبر المقارنة، تسجيل الخروج) + شارة ذهبية **«👑 لوحة الإدارة العليا»** تظهر حصراً لحسابات المشرفين.
* **شريط الإعلانات العام الديناميكي:** يظهر تلقائياً أسفل الهيدر عند إضافة أي إعلان من الـ Sandbox Studio بثلاث نغمات لونية (أزرق، زمردي، كهرماني) وزر CTA مخصص.
* **انتقالات الصفحات (View Transitions API):** انتقالات بمدة `120ms` فائقة النعومة، بطاقات Glassmorphism (`card-surface`)، وخطوط `Noto Kufi Arabic` و`IBM Plex Sans Arabic`.
* **التذييل المتكيّف مع الدولة (Dynamic Footer):** يعرض اسم الدولة النشطة وملاحظتها المرجعية الرسمية مع سطر الحقوق المعتمد: *«جميع الحقوق محفوظة — بإشراف عمر الرباع ومحمود جوارنة © 2026»*.

---

## 3. الصفحة الرئيسية والجولة الاسترشادية التفاعلية (5 محطات) (`/` — `index.tsx`)

1. **القسم 1 — البوابة الترحيبية (Hero Section):** شارة الحالة الحية، عنوان رئيسي بارز، نموذج بحث فوري («اكتب اسم تخصصك… مثال: الصيدلة») ينقل المستخدم مباشرة إلى `/advisor?q=...` ويبدأ الإجابة تلقائياً، وشعار متوهج متفاعل.
2. **القسم 2 — مؤشرات السوق وأدلة المنصة:**
   * 3 عدادات حية: **39 مطلوب**، **58 مشبع**، **24 راكد**.
   * بطاقة مميزة عريضة في الأعلى لـ **«امتحاناتك الوزارية وحاسبة المعدل»**، تليها بطاقات: دليل التخصصات، استكشاف الجامعات، مرشد الطلبة الوافدين، مختبر المقارنة، 481 دورة مجانية، والمصادر الرسمية (زائد أي بطاقات مخصصة من Sandbox).
   * وسوم الـ 10 تخصصات الأكثر سؤالاً بروابط فورية لصفحاتها.
3. **القسم 3 — الجولة الاسترشادية التفاعلية (5 محطات مرئية):**
   * **محطة 01 (المطابقة الذكية للمعدل):** شريط سحب تفاعلي للمعدل (`65% – 99.5%`) يقيّم فوراً القبول التنافسي والموازي مع زر مباشر لفتح حاسبة معدل السنتين الكاملة.
   * **محطة 02 (المستشار الذكي والبث المباشر):** 3 أسئلة تفاعلية جاهزة تستعرض جودة ردود المستشار.
   * **محطة 03 (تقرير ديوان الخدمة وسجّل):** مقارنة الرواتب وفترات الانتظار والطلب الخليجي لـ 6 قطاعات.
   * **محطة 04 (بنك الدورات الـ 481):** تصفية فورية عبر الـ 14 مزوداً نشطاً بعداد كل مزود.
   * **محطة 05 (استكشاف الجامعات الـ 19):** تصفية (الكل / حكومية / خاصة) مع أبرز الكليات والمناطق.

---

## 4. بوابة «امتحاناتك الوزارية»: جدول التكميلي 2026 والمؤقت الحي (`/ministerial-exams`)

تضم الصفحة تبويبين رئيسيين قابلين للتبديل والربط عبر `?tab=schedule` و`?tab=calculator`:

### ميزات جدول التكميلي 2026 التفاعلي (`SupplementaryScheduleSection.tsx`)
* **المطابقة التامة للبرنامج الوزاري الرسمي 2026 (جيل 2008 / جيل 2009 / BTEC):**
  * يغطي كامل الفترة من **الثلاثاء 2026/12/29** حتى **الإثنين 2027/01/18** (21 يوماً تقويمياً منها 10 أيام استراحة و11 يوم امتحان).
  * **جيل 2008 (18 مبحثاً):** العربية تخصص (12/29 أولى، ساعتان)، الجغرافيا (12/29 ثانية، ساعة ونصف)، رياضيات الأعمال (12/31 أولى، ساعتان ونصف)، علوم النفس والاجتماع (12/31 ثانية، ساعة ونصف)، الرياضيات (01/02 أولى، ثلاث ساعات)، الإنجليزية متقدم (01/05 أولى، ساعتان)، الإنجليزية صف 11 (01/07 أولى، ساعتان)، الإسلامية تخصص (01/07 ثانية، ساعة ونصف)، الفيزياء (01/09 أولى، ساعتان ونصف)، الثقافة المالية (01/09 ثانية، ساعة ونصف)، العربية صف 11 (01/11 أولى، ساعتان)، الكيمياء (01/12 أولى، ساعتان)، الفلسفة (01/12 ثانية، ساعة ونصف)، الإسلامية صف 11 (01/14 أولى، ساعة وربع)، علوم الأرض والبيئة (01/14 ثانية، ساعتان)، العلوم الحياتية (01/16 أولى، ساعتان)، التاريخ (01/16 ثانية، ساعة ونصف)، تاريخ الأردن صف 11 (01/18 أولى، ساعة وربع).
  * **جيل 2009 (4 مباحث صف 11):** الإنجليزية (01/07)، العربية (01/11)، التربية الإسلامية (01/14)، وتاريخ الأردن (01/18).
  * **المسار المهني التقني BTEC (4 مباحث مشتركة):** الإنجليزية (01/07)، العربية (01/11)، التربية الإسلامية (01/14)، وتاريخ الأردن (01/18).
  * **مواعيد الجلسات الرسمية:** الجلسة الأولى **11:00 صباحاً**، الجلسة الثانية **2:00 ظهراً** بتوقيت الأردن (`UTC+3`)، مع ملاحظة الطبعات المعتمدة 2026/2025.
* **المؤقت التنازلي الفوري (Live Countdown Spotlight):** عدّاد رقمي حي بالثانية (أيام · ساعات · دقائق · ثوانٍ) لأقرب امتحان اختاره الطالب، مع كشف الحالات الثلاث (قادم / يجري الآن في القاعات / انتهى الامتحان).
* **التحديد السريع والحفظ التلقائي:** 7 حزم تحديد سريعة بنقرة واحدة + حفظ تلقائي في `localStorage`.
* **جدولك الشخصي وحساب فجوات المراجعة:** ترتيب زمني + مؤقت لكل مادة + حساب عدد أيام المراجعة بين كل امتحانين والتنبيه عند وجود امتحانين في نفس اليوم أو يومين متتاليين.
* **أدوات التصدير الذكية:** تصدير ملف تقويم `.ics` (RFC-5545) مع منبّه قبل 12 ساعة، نسخ الجدول منسقاً للواتساب، وطباعة الجدول.
* **طريقتا عرض:** بطاقات تفاعلية مع بحث نصي + الجدول الوزاري الرسمي الكامل القابل للنقر المباشر مع زر إظهار/إخفاء أيام العطل.

---

## 5. حاسبة معدل التوجيهي الأردني الجديد (سنتان + BTEC) ومكتشف التخصصات

* **دعم كامل للأنظمة الرسمية الثلاثة في الأردن (`TawjihiGpaCalculatorSection.tsx`):**
  1. **جيل 2008 (الحقول الستة):** الصحي، الهندسي، العلوم والتكنولوجيا، الأعمال، القانون والعلوم الشرعية، اللغات والعلوم الاجتماعية.
  2. **جيل 2009 وما بعده (الحقول الأربعة المحدثة):** الصحي، العلوم والتكنولوجيا والهندسة (STEM)، الأعمال، اللغات والعلوم الإنسانية والاجتماعية.
  3. **المسار المهني التقني BTEC (7 تخصصات مهنية):** IT، الهندسة، الأعمال، الضيافة والسياحة، الزراعة والبيئة، الفنون والتصميم، الرعاية الصحية.
* **دقة المعادلات الرسمية وعلامات النجاح الصغرى (40%):**
  * **السنة الأولى (30% — 300 علامة):** اللغة العربية (100، نجاح 40) + اللغة الإنجليزية (100، نجاح 40) + التربية الإسلامية (60، نجاح 24) + تاريخ الأردن (40، نجاح 16).
  * **السنة الثانية الأكاديمية (70% — 700 علامة):** 4 مباحث تخصصية × 175 علامة (نجاح 70 لكل مبحث)، مع إمكانية اختيار المباحث الاختيارية من قائمة الحقل والتبديل الفوري بين الإدخال **من 100%** أو **من 175 الرسمية**.
  * **معادلة BTEC (`30% مشتركة + 35% سنة أولى + 35% سنة ثانية`):** تدعم الإدخال السريع أو **باني الوحدات الدقيق** (تحديد ساعات كل وحدة 30/60/90/120 والتقدير `D=100, M=80, P=60, U=0`).
* **مخطط الهدف الذكي («كم أحتاج في السنة الثانية؟»):** يحدد الطالب معدله المستهدف (مثل 98% للطب أو 90% للذكاء الاصطناعي) فتحسب الأداة النسبة المطلوبة في السنة الثانية ومتوسط العلامة من 175 لكل مادة، وتنبّهه بعدد علامات السنة الأولى التي يحتاج رفعها في التكميلي إن كان الهدف يتجاوز 100% في السنة الثانية.
* **محرك مطابقة الـ 121 تخصصاً (`evaluateMajorsForStudent`):** يتحقق من أهلية الحقل الأكاديمي (`checkFieldEligibility`) ويصنف التخصصات المتاحة إلى 4 فئات (تنافسي حكومي، موازي/أقاليم، جامعات خاصة، قريب جداً)، مرتّبة بالتخصصات المطلوبة أولاً، مع فلاتر القبول وسوق العمل والكلية والبحث، وعينات القبول الموحد وأسعار الساعات، وربط مباشر بصفحة كل تخصص والمستشار الذكي.

---

## 6. المستشار الأكاديمي والمهني الذكي الهجين (`/advisor` و`/api/chat`)

* **نظام مزدوج ذو جهوزية 100%:**
  * **السحابي:** `Google Gemini 2.5 Flash` عبر Vercel AI SDK v7 مع موجه نظام صارم (`ADVISOR_SYSTEM_PROMPT`) يمنع الهلوسة.
  * **المحلي الفائق (`src/lib/local-advisor-ai.ts` — 2,516 سطراً):** يضمن عمل المستشار بدفق نصي حي (`createUIMessageStream` كل 16ms) حتى دون مفتاح API، مع معالجة لغوية عربية (`normalizeArabic`) تفهم اللهجة الأردنية والفصحى، وذاكرة متعددة الأدوار، واستخراج آلي للمعدل، وربط مباشر بكافة الـ 121 تخصصاً والـ 19 جامعة والـ 481 دورة ورواتب القطاعات والقبول الموحد ومرشد الوافدين!
* **مزايا واجهة المحادثة:** 10 أسئلة استهلالية جاهزة، 6 أزرار متابعة ذكية (`QUICK_FOLLOWUPS`)، استقبال الأسئلة تلقائياً من أي صفحة عبر `?q=...`، عرض جداول Markdown عبر `remark-gfm`، نسخ الردود بنقرة واحدة، وفحص أمان الرسائل (حد أقصى 20 رسالة و4,000 حرف).

---

## 7. دليل التخصصات الأردنية الشامل (`/majors` و`/majors/$slug`)

* **121 تخصصاً جامعياً في 13 كلية:** 39 مطلوباً، 58 مشبعاً، 24 راكداً، مع بحث نصي وفلاتر الكلية والتصنيف ودمج تلقائي لتخصصات الـ Sandbox.
* **كل صفحة تخصص (`/majors/$slug`) تتضمن 8 أقسام:**
  1. الهوية، الكلية، الملخص، تاريخ آخر تحديث ومراجعة، وقراءة التجاوزات الإدارية الحية (`overridesFor`).
  2. أزرار سريعة (المستشار الذكي، الدورات المجانية للقطاع، مختبر المقارنة، شروط الوافدين).
  3. بطاقات مؤشر التشغيل (أول سنتين)، مستوى الخطر، والتصنيف الرسمي.
  4. جدول خريطة الجامعات الحكومية والخاصة (كل جامعة رابط مباشر لمستكشف الجامعات).
  5. الاعتمادات الوطنية (`HEAC`) والدولية (`ABET, ACPE, WFME, AACSB`).
  6. ملاحظات التدريب العملي والفارق بين الجامعات الحكومية والخاصة.
  7. مؤشر التعرض للأتمتة والذكاء الاصطناعي وتوصيات التحصين.
  8. 6 دورات مجانية مقترحة من بنك الـ 481 دورة + البدائل الأكاديمية الذكية.

---

## 8. مستكشف الجامعات الأردنية الحكومية والخاصة (19 جامعة — `/universities`)

* يغطي **9 جامعات حكومية رسمية + 1 حكومية بنموذج دولي (الألمانية الأردنية) + 9 جامعات خاصة** موزعة على أقاليم الوسط والشمال والجنوب.
* يضم **4 محاور تميز جامعي** (الريادة الطبية، القوة التكنولوجية، الشراكات الدولية، وتميز الجامعات الخاصة)، وتصفية بالنوع والإقليم والبحث النصي (`?q=...`).
* يعرض ملفاً تفصيلياً لكل جامعة: التصنيف العالمي (`QS/THE`)، سنة التأسيس، الكليات الرائدة، الاعتمادات الدولية، المستشفيات والمرافق التدريبية، المزايا التنافسية، توجيه المستشار الذكي، التخصصات المرتبطة، والموقع الرسمي.

---

## 9. مرشد الطلبة الوافدين «ادرس في الأردن» (9 أجزاء و22 دولة — `/international-guide`)

* **محاكي المعادلة التفاعلي:** اختيار أي دولة من الـ 22 دولة عربية + المسار + إدخال العلامة ← استخراج المعدل الأردني المكافئ والحقول المفتوحة والحدود الدنيا (مع استثناء الـ 5 علامات) فورياً.
* **الأجزاء التسعة المستقلة (لكل جزء بطاقة توضيحية + أبرز 3 نقاط + القاعدة الذهبية):**
  1. الإطار العام ومحاكي المعادلة الفوري + ميزة الطاقة الاستيعابية الإضافية (50%).
  2. هيكلية الحقول الأربعة المحدثة وتسكين الشهادات العربية (علمي عام / مقسم / أدبي / مهني).
  3. الفئة الأولى (9 دول النسبة الجاهزة 1:1): الأردن، فلسطين، الكويت، قطر، عُمان، البحرين، اليمن، السودان، ليبيا.
  4. الفئة الثانية (5 دول المجموع الكلي): مصر، سوريا، العراق، لبنان، الصومال.
  5. الفئة الثالثة (6 دول النظام المغاربي من 20 × 5): الجزائر، المغرب، تونس، موريتانيا، جيبوتي، جزر القمر.
  6. الفئة الرابعة: السعودية (نظام المسارات الـ 5 + اشتراط القدرات والتحصيلي عند المعادلة) والإمارات (النخبة، المتقدم، العام، التطبيقي).
  7. الحالات الإجبارية لوثيقة المعادلة والإعفاءات (قبل/بعد 2016/2017)، الشهادات الأجنبية (IGCSE/SAT/IB)، والميزة القانونية للوافد.
  8. مصفوفة الحدود الدنيا لـ 9 مجموعات تخصصات، استثناء خصم 5 علامات (لا يشمل الطب والأسنان)، السقف المطلق (65% رسمي / 60% خاص)، وشروط التجسير والانتقال.
  9. سلسلة التصديقات الرسمية (بوجود/عدم وجود مستشار ثقافي + British Council وAMIDEAST)، القبول المشروط، والرسوم (35 د.أ طلب، 50 د.أ معادلة، 10 خيارات).

---

## 10. مختبر المقارنة اللحظية الثنائية والثلاثية (`/compare`)

* مقارنة فورية بين **تخصصين أو ثلاثة تخصصات** من أصل 121 تخصصاً مع منع التكرار، زر تبديل سريع (`Swap`)، حزم مقارنات شائعة جاهزة، و9 محاور مقارنة تفصيلية (التشغيل، التصنيف، الخطر، الأتمتة، الجامعات الحكومية والخاصة، الاعتمادات، التدريب، الدورات، والبدائل) + زر تصعيد المقارنة للمستشار الذكي.

---

## 11. بنك الدورات والشهادات العالمية المجانية المعتمدة (481 دورة — `/certifications`)

* **481 دورة تدريبية مجانية معتمدة** في **13 قطاعاً أكاديمياً**: الطبية والصحية (91)، الإدارية والمالية (87)، التكنولوجيا والذكاء الاصطناعي (77)، التربية (44)، الآداب واللغات (31)، الإعلام والاتصال (31)، الزراعة والبيئة (24)، الهندسة (21)، الفنون والتصميم (18)، العلوم الأساسية (16)، الحقوق والقانون (16)، الرياضة والسياحة (14)، والشريعة الإسلامية (11).
* **14 جهة ومزوداً معتمداً:** Alison (248)، Saylor Academy (63)، NextGenU.org (59)، HP LIFE (28)، إدراك (21)، Google (20)، معارف (19)، زادي (11)، Accenture/FutureLearn (4)، Harvard CS50 (3)، OpenLearn (2)، إدراك/كابيتال بنك (1)، FutureLearn (1)، FAO (1).
* تصفية متقاطعة بالقطاع والمزود والبحث النصي + طريقة الحصول على الشهادة مجاناً لكل دورة + مراقبة صحة الروابط (`linkChecks`).

---

## 12. شبكة المصادر الرسمية المعتمدة (34 مصدراً — `/sources`)

* **34 مصدراً رسمياً موثقاً** في 3 فئات: **8 جهات حكومية وتنظيمية ونقابية** + **7 هيئات اعتماد وتصنيف دولية** (`QS, THE, ABET, ACPE, WFME, AACSB, ASIIN`) + **19 بوابة رسمية للجامعات الأردنية**، مع عرض تاريخ آخر فحص آلي وتعليل صريح للبيانات المستخرجة من كل مصدر وبحث وتصفية فورية.

---

## 13. الملف الأكاديمي للطالب، بنك الشارات، والمصادقة الآمنة (`/account` و`/auth`)

* **صفحة حساب الطالب (`/account`):** 3 تبويبات: `ملفي الأكاديمي` (حفظ التخصص والجامعة والمعدل والاهتمام)، `بنك الشارات الأكاديمية` (6 شارات تفاعلية بنسب إنجاز مئوية)، و`المحفوظات`.
* **المصادقة المحدثة (`/auth`):** حذف تسجيل الدخول عبر Google نهائياً وحصره بالبريد الإلكتروني وكلمة المرور (8 أحرف فأكثر)، نظام صلاحيات `SUPERVISOR_EMAILS` لإظهار لوحة الإدارة للمشرفين فقط، وعزل كامل 100% لجلسة المعاينة في `sessionStorage` (`PREVIEW_ISOLATED_AUTH_KEY`).

---

## 14. لوحة الإدارة العليا والتحكم الشامل (14 وحدة متكاملة — `/updates`)

1. **المؤشرات العامة الحية (`overview`):** إحصاءات شاملة وتمثيل بياني دقيق عبر `Recharts`.
2. **الزيارات وسلوك الطلاب (`traffic`):** تحليل استخدام الصفحات والأدوات.
3. **استوديو اختبار المنصة والمعاينة الحية 🧪 (`sandbox_studio`):** معاينة ثلاثية المناظير وإدارة ملفات الدول.
4. **تعبئة وإدارة معلومات المنصة 🛠️ (`master_editor`):** تحرير كل معلومة ونص ودورة بالمنصة.
5. **وكيل البحث والتعبئة الذاتي 🤖 (`ai_scout`):** رصد دوري لـ 4 قطاعات وعرضها في طابور الاعتماد.
6. **التعبئة الذكية عبر الصور 📷 (`vision_importer`):** تفريغ حتى 5 صور عبر `/api/vision` (Multimodal OCR + محلي احتياطي).
7. **إدارة المستخدمين والطلاب (`users`).**
8. **تعديل حقول التخصصات الفوري (`overrides`):** تعديل 7 حقول لحظياً لأي من الـ 121 تخصصاً.
9. **إدارة المجلة الخبيرية 📰 (`magazine`):** إدارة المقالات والتقارير الرسمية (6 مقالات أساسية + إضافات).
10. **معدلات القبول والجامعات 📊 (`admissions`):** إدارة بيانات القبول الموحد وأسعار الساعات.
11. **استشارات ومفاتيح الذكاء الاصطناعي (`ai`):** إدارة المحرك المزدوج ومفاتيح Gemini.
12. **التغييرات المقترحة (`pending`):** طابور قبول ورفض التعديلات المقترحة.
13. **سجل التدقيق والنشاط (`audit`):** توثيق كامل لجميع الإجراءات الإدارية.
14. **المصادر الرسمية والروابط (`sources`):** إدارة الـ 34 مصدراً وتشغيل فحص الروابط الآلي.

---

## 15. استوديو اختبار المنصة والمعاينة الحية ثلاثية المناظير (`AdminSandboxStudio`)

* **4 أوضاع معاينة:** كمبيوتر (Desktop)، آيباد (عمودي/أفقي)، هاتف ذكي (Phone)، وعرض الشاشات الثلاث معاً (Triple View) + ملء الشاشة.
* **المزامنة الحية أثناء الكتابة (`Live Typing Sync`):** عرض المسودة لحظياً داخل الإطارات قبل الحفظ.
* **6 أنواع عناصر Staging:** ملف دولة 🌍، شريط إعلان، بطاقة بالرئيسية، دورة مجانية، تخصص جامعي، جامعة جديدة.
* **النشر الآمن:** الانتقال من وضع الاختبار المعزول (`testing`) إلى النشر العام (`published`) بضغطة زر عبر `/api/sandbox`.

---

## 16. منظومة جمهورية العراق المعزولة بالكامل (`Iraq Platform — Sandbox`)

* **127 جامعة وكلية عراقية معتمدة** (`IraqUniversitiesView.tsx`): 35 اتحادية وتقنية + 14 حكومية في إقليم كردستان + 78 أهلية، مع 7 معايير اختيار جامعي.
* **25 تخصصاً في 11 مجالاً بالمؤشر السوقي المركّب الثلاثي** (`IraqMajorsView.tsx`): التعيين الحكومي (`fpsc.gov.iq`) + القطاع الخاص (`cosit.gov.iq` & `ILO`) + العمل الحر والنقابي + 18 نموذج قبول وأقساط بالدينار العراقي + 6 قطاعات رواتب.
* **المستشار الذكي العراقي المستقل (`iraq-advisor-ai.ts`)** + **مختبر المقارنة العراقي** + **الواجهة الرئيسية العراقية**.
* **مرشد الطلبة الوافدين «ادرس في العراق» (`studyiniraq.scrd-gate.gov.iq`):** 3 قنوات تمويل (مجانية 100%، نصف مجانية 50%، نفقة خاصة) + 5 خطوات تقديم + 3 أقسام إرشادية.
* **16 مصدراً رسمياً عراقياً** + مصفوفة تغطية من 9 محاور، مع مشاركة بنك الـ 481 دورة مجانية عالمية.

---

## 17. منظومة محركات البحث SEO ونقاط الـ API والمعمارية البرمجية

* **التقنيات:** React 19.2 · TanStack Start / Router 1.x · Nitro 3 (Cloudflare Module) · Vite 8.1 · Tailwind CSS v4 · Radix UI · Recharts · Vercel AI SDK v7 · Google Gemini 2.5 Flash · Supabase PostgreSQL · Zod.
* **نقاط الـ API:** `POST /api/chat` · `POST /api/vision` · `GET/POST /api/sandbox` · `/api/public/scan`.
* **SEO الخارق:** `public/sitemap.xml` يضم **131 رابطاً ديناميكياً**، `public/robots.txt` محكم، `site.webmanifest`، و**7 مخططات JSON-LD Schema.org** في `src/lib/seo.ts`.

---

## 18. الأداء والأمان والتحمل وخلاصة المنظومة

* **الأداء:** كاش 5 دقائق (`staleTime`)، تحميل استباقي 20ms (`preload="intent"`)، انتقالات 120ms، وCode Splitting كامل يسمح بتحمل عشرات الآلاف من الطلبة المتزامنين في ذروة نتائج التوجيهي والقبول الموحد.
* **الأمان:** حذف Google OAuth وحصر الدخول بالبريد وكلمة المرور، صلاحيات RBAC صارمة للإدارة، عزل جلسات المعاينة بـ `sessionStorage`، تنظيف رسائل الـ API، وتغليف SSR الآمن في `src/server.ts`.

---
*منصة «الطلاب والمستقبل» — بإشراف عمر الرباع ومحمود جوارنة (فريق المستقبل) · الإصدار v3.0 · 2026 / 2027*
"""

# حفظ الملفات
html_path = os.path.join(PUBLIC_DIR, "platform-complete-guide.html")
with open(html_path, "w", encoding="utf-8") as f:
    f.write(HTML_CONTENT)
print(f"✅ HTML saved: {html_path}")

md_path = os.path.join(BASE_DIR, "PLATFORM_COMPLETE_FEATURES_GUIDE.md")
with open(md_path, "w", encoding="utf-8") as f:
    f.write(MD_CONTENT)
print(f"✅ Markdown saved: {md_path}")

# تحديث النسخة المرجعية التقنية أيضاً لتبقى متزامنة مع v3.0
spec_html_path = os.path.join(PUBLIC_DIR, "platform-specification.html")
shutil.copyfile(html_path, spec_html_path)

# توليد ملف PDF عالي الدقة عبر Headless Chrome
pdf_path = os.path.join(PUBLIC_DIR, "platform-complete-guide.pdf")
chrome_bin = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

cmd = [
    chrome_bin,
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--user-data-dir=/tmp/chrome-complete-guide-v3",
    "--no-pdf-header-footer",
    f"--print-to-pdf={pdf_path}",
    f"file://{html_path}",
]

print("⏳ Compiling high-resolution PDF via Headless Chrome...")
result = subprocess.run(cmd, capture_output=True, text=True)
if result.returncode != 0 or not os.path.exists(pdf_path):
    print("❌ Chrome PDF generation failed:")
    print(result.stderr)
    raise SystemExit(1)

size_kb = os.path.getsize(pdf_path) / 1024.0
print(f"🎉 PDF compiled successfully: {pdf_path} ({size_kb:.1f} KB)")

# نسخ وتحديث الروابط البديلة لتقديم أحدث نسخة v3.0 دائماً
shutil.copyfile(pdf_path, os.path.join(PUBLIC_DIR, "platform-specification.pdf"))
shutil.copyfile(pdf_path, os.path.join(PUBLIC_DIR, "platform-documentation.pdf"))
print("✅ Synced platform-specification.pdf and platform-documentation.pdf to v3.0")

# التحقق من عدد الصفحات باستخدام PyMuPDF أو pdfinfo إذا توفر
try:
    import pymupdf
    doc = pymupdf.open(pdf_path)
    print(f"📄 Verified PDF page count: {len(doc)} pages")
    doc.close()
except Exception as e:
    print(f"ℹ️ Page count check skipped ({e})")
