/* HCT × Ametros · fictional faculty rehearsal */
(function(){
  'use strict';
  const TASKS = [
  {
    "id": "measure",
    "name": {
      "en": "Read the numbers",
      "ar": "تفسير الأرقام"
    }
  },
  {
    "id": "clarify",
    "name": {
      "en": "Clarify with a partner",
      "ar": "الاستيضاح من الشريك"
    }
  },
  {
    "id": "own",
    "name": {
      "en": "Identify your decision",
      "ar": "تحديد مسؤولية القرار"
    }
  },
  {
    "id": "limit",
    "name": {
      "en": "Identify the evidence limit",
      "ar": "تحديد حدود الأدلة"
    }
  }
];
  const DOMAINS = [
  {
    "id": "communication",
    "name": {
      "en": "Professional Communication & Collaboration",
      "ar": "التواصل والتعاون المهني"
    },
    "criterion": {
      "en": "Written Communication",
      "ar": "التواصل الكتابي"
    }
  },
  {
    "id": "thinking",
    "name": {
      "en": "Critical Thinking & Problem-Solving",
      "ar": "التفكير النقدي وحل المشكلات"
    },
    "criterion": {
      "en": "Analysis & Evaluation",
      "ar": "التحليل والتقييم"
    }
  },
  {
    "id": "technology",
    "name": {
      "en": "Technology & Digital Literacy",
      "ar": "التكنولوجيا والثقافة الرقمية"
    },
    "criterion": {
      "en": "Data Management & Information Literacy",
      "ar": "إدارة البيانات والثقافة المعلوماتية"
    }
  },
  {
    "id": "teamwork",
    "name": {
      "en": "Teamwork & Collaboration",
      "ar": "العمل الجماعي والتعاون"
    },
    "criterion": {
      "en": "Team Collaboration & Contribution",
      "ar": "التعاون والمساهمة ضمن الفريق"
    }
  },
  {
    "id": "leadership",
    "name": {
      "en": "Leadership",
      "ar": "القيادة"
    },
    "criterion": {
      "en": "Decision-Making & Accountability",
      "ar": "اتخاذ القرار والمساءلة"
    }
  },
  {
    "id": "professionalism",
    "name": {
      "en": "Professionalism",
      "ar": "المهنية"
    },
    "criterion": {
      "en": "Reliability & Accountability",
      "ar": "الموثوقية والمساءلة"
    }
  },
  {
    "id": "development",
    "name": {
      "en": "Career Development & Self-Awareness",
      "ar": "التطور المهني والوعي بالذات"
    },
    "criterion": {
      "en": "Continuous Learning & Growth Mindset",
      "ar": "التعلم المستمر وعقلية النمو"
    }
  }
];
  const ANCHORS = [
  {
    "en": "Not Evident",
    "ar": "لم يظهر"
  },
  {
    "en": "Needs Improvement",
    "ar": "يحتاج إلى تحسين"
  },
  {
    "en": "Progressing",
    "ar": "في طور التقدم"
  },
  {
    "en": "Competent",
    "ar": "متمكن"
  },
  {
    "en": "Proficient",
    "ar": "متقن"
  }
];
  const TASK_LABELS = {
  "baseline": {
    "en": "Baseline",
    "ar": "التقييم القبلي"
  },
  "placement": {
    "en": "Placement",
    "ar": "التدريب الميداني"
  },
  "debrief": {
    "en": "Debrief",
    "ar": "المراجعة البعدية"
  },
  "review": {
    "en": "Faculty review",
    "ar": "مراجعة المُقيّم"
  }
};
  const PERSONAS = {
  "omar": {
    "name": {
      "en": "Omar Haddad",
      "ar": "عمر حداد"
    },
    "role": {
      "en": "International Development Partnerships Co-op · Toronto",
      "ar": "تدريب تعاوني في شراكات التنمية الدولية · تورونتو"
    },
    "context": {
      "en": "At Cedar Quay Partnerships, Omar prepares a short comparison for the programme officer. His file follows training partners in Toronto and Amman.",
      "ar": "يُعدّ عمر في مؤسسة سيدار كواي للشراكات مقارنة موجزة لمسؤول البرنامج. يتناول ملفه شريكين تدريبيين في تورونتو وعمّان."
    },
    "evidence": [
      {
        "id": "counts",
        "title": {
          "en": "O4 · Aggregate source comparison",
          "ar": "O4 · المقارنة المجمعة"
        },
        "text": {
          "en": "A worked reconstruction preserves three rows: Toronto, 24 interviews / 30 starters (80%); first Amman return, 18 interviews / 20 finishers (90%); corrected Amman comparison, 18 interviews / 25 starters (72%).",
          "ar": "تحتفظ إعادة البناء التدريبية بثلاثة صفوف: تورونتو، 24 مقابلة من 30 ممن بدؤوا (80٪)؛ عمّان في أول تقرير، 18 مقابلة من 20 ممن أنهوا (90٪)؛ وعمّان بعد التصحيح، 18 مقابلة من 25 ممن بدؤوا (72٪)."
        },
        "limit": {
          "en": "Reconstructed from the fictional learner account. It permits recalculation. Independent partner registers are absent.",
          "ar": "أعيد بناء الجدول من رواية المتعلم الافتراضية. يمكن إعادة الحساب. ولا تتوفر سجلات مستقلة للشريكين."
        }
      },
      {
        "id": "handoff",
        "title": {
          "en": "O3 · One-page partner brief",
          "ar": "O3 · مذكرة الشريك من صفحة واحدة"
        },
        "text": {
          "en": "The reconstructed brief gives both counts, removes the ranking and proposes using starter and finisher counts in the next return. The programme officer decides on circulation.",
          "ar": "تبيّن المذكرة المعاد بناؤها العددين وتحذف الترتيب وتقترح ذكر من بدؤوا ومن أنهوا في التقرير التالي. ويعود قرار التعميم إلى مسؤولة البرنامج."
        },
        "limit": {
          "en": "An authored reconstruction of O2, rather than independent confirmation of the learner’s account.",
          "ar": "مادة تدريبية أعيد بناؤها من O2؛ لا تشكل تحققاً مستقلاً من رواية المتعلم."
        }
      },
      {
        "id": "next",
        "title": {
          "en": "O2 · End-of-placement report",
          "ar": "O2 · تقرير نهاية التدريب"
        },
        "text": {
          "en": "Omar reports that the partners agreed to record both starters and finishers. His term ended before the next return. He did not observe job outcomes.",
          "ar": "ذكر عمر أن الشريكين اتفقا على تسجيل من بدؤوا ومن أنهوا. وانتهت فترة تدريبه قبل التقرير التالي. لم يلاحظ نتائج التوظيف."
        },
        "limit": {
          "en": "Fictional learner recollection. A dated next return or independent workplace observation is missing.",
          "ar": "رواية افتراضية للمتعلم. لا يتوفر تقرير لاحق مؤرّخ أو ملاحظة مستقلة من مكان العمل."
        }
      },
      {
        "id": "resume",
        "title": {
          "en": "O1 · Post-placement résumé",
          "ar": "O1 · السيرة الذاتية بعد التدريب"
        },
        "text": {
          "en": "Omar describes checking the participant definition, updating the workbook and revising a brief for the programme officer.",
          "ar": "يصف عمر التحقق من تعريف المشاركين وتحديث جدول البيانات وتعديل مذكرة لمسؤولة البرنامج."
        },
        "limit": {
          "en": "Fictional learner-authored summary. Read the longer O2 account for attribution and limits.",
          "ar": "ملخص افتراضي كتبه المتعلم. يوضّح تقرير O2 المسؤوليات وحدود الأدلة بمزيد من التفصيل."
        }
      }
    ],
    "tasks": {
      "measure": {
        "pre": {
          "en": "In your transit project, what changed your recommendation?",
          "ar": "في مشروع أجور النقل، ماذا غيّر توصيتك؟"
        },
        "post": {
          "en": "What did the 20 represent, and why did you replace it with 25?",
          "ar": "ماذا مثّل العدد 20؟ ولماذا استبدلته بالعدد 25؟"
        },
        "hint": {
          "en": "Take two fractions and name what each denominator counts. Recalculate only after the populations match.",
          "ar": "اختر كسرين وحدّد ما يمثله مقام كل منهما. أعد الحساب بعد التأكد من تشابه المجموعتين."
        },
        "preSample": {
          "en": "It came down to trips. A pass made sense for the student who travelled often. With fewer trips, single fares could cost less. I showed all three schedules in Excel.",
          "ar": "اعتمد الأمر على عدد الرحلات. فالاشتراك مناسب لمن يتنقل كثيراً، وقد تكون الأجرة الفردية أقل كلفة لمن يتنقل أقل. عرضت الجداول الثلاثة في إكسل."
        },
        "postSample": {
          "en": "The 20 were finishers. Toronto had counted starters. The Amman coordinator confirmed 25 starters and the same 18 interviews. That gave me 18 out of 25, or 72%, alongside Toronto’s 24 out of 30, or 80%.",
          "ar": "كان العدد 20 لمن أنهوا التدريب، في حين استخدمت تورونتو عدد من بدؤوا. أكّد منسق عمّان أن 25 بدؤوا وأن عدد المقابلات ظل 18، فأصبح المعدل 18 من 25، أي 72٪، مقابل 24 من 30، أي 80٪ في تورونتو."
        },
        "ref": "counts",
        "probeSample": {
          "en": "The reconstructed O4 exhibit gives the three fractions. It is possible to recompute them; the original partner source would independently verify the starting counts.",
          "ar": "يورد المستند التدريبي O4 الكسور الثلاثة ويمكن إعادة حسابها. أما التحقق المستقل من أعداد من بدؤوا فيتطلب سجل الشريك الأصلي."
        },
        "probe": {
          "en": "Which two counts let someone reproduce the result?",
          "ar": "ما العددان اللذان يتيحان إعادة حساب النتيجة؟"
        }
      },
      "clarify": {
        "pre": {
          "en": "At orientation, who could confirm the room changes, and what did you do next?",
          "ar": "من كانت لديه صلاحية تأكيد تغيير القاعات أثناء التهيئة؟ وماذا فعلت بعد ذلك؟"
        },
        "post": {
          "en": "What did you ask the Amman coordinator, and what came back?",
          "ar": "ماذا سألت منسق عمّان وما إجابته؟"
        },
        "hint": {
          "en": "Ask one neutral question naming the numerator, denominator and time window. Record who supplied each clarification.",
          "ar": "اطرح سؤالاً محايداً يحدّد البسط والمقام والفترة الزمنية. وسجّل مصدر كل توضيح."
        },
        "preSample": {
          "en": "I checked with the events lead, updated our desk list, and walked the waiting students to the right room. There was still one timetable question. I left it in the shift note.",
          "ar": "تحققت من مسؤول الفعاليات وحدّثت قائمة الاستقبال ورافقت الطلبة إلى القاعة الصحيحة. بقي سؤال عن الجدول وسجّلته في مذكرة المناوبة."
        },
        "postSample": {
          "en": "I asked how many people had started that same cohort. They confirmed 25. That let me keep the numerator at 18 and use the same basis as Toronto.",
          "ar": "سألت كم شخصاً بدأ التدريب في الدفعة نفسها. أكّد المنسق أنهم 25. أبقيت عدد المقابلات عند 18 واستخدمت أساس المقارنة نفسه الذي استُخدم في تورونتو."
        },
        "ref": "counts",
        "probeSample": {
          "en": "I can point to the clarification in my report. I would ask the coordinator to verify it against their register.",
          "ar": "أستطيع الإشارة إلى التوضيح الوارد في تقريري. وللتحقق منه سأطلب من المنسق مطابقته مع سجله."
        },
        "probe": {
          "en": "How would you phrase the clarification to someone reading it after their shift?",
          "ar": "كيف تصوغ التوضيح لشخص يطّلع عليه بعد نهاية مناوبته؟"
        }
      },
      "own": {
        "pre": {
          "en": "Which part of the orientation handoff was yours?",
          "ar": "أي جزء من تسليم المهمة في التهيئة كان من مسؤوليتك؟"
        },
        "post": {
          "en": "What did you change yourself, and who decided to send the brief?",
          "ar": "ماذا غيّرت بنفسك؟ ومن قرر إرسال المذكرة؟"
        },
        "hint": {
          "en": "Describe your action in the first person. Then name the job title responsible for approval.",
          "ar": "صف الإجراء الذي اتخذته بصيغة المتكلم، ثم اذكر المسمى الوظيفي لصاحب صلاحية الاعتماد."
        },
        "preSample": {
          "en": "Updating the list and writing the note were mine. The events lead confirmed the changes. I couldn’t move a session myself.",
          "ar": "تحديث القائمة وكتابة المذكرة من مسؤوليتي. أما مسؤول الفعاليات فأكّد التغييرات، ولم يكن باستطاعتي نقل جلسة بنفسي."
        },
        "postSample": {
          "en": "I removed the ranking, corrected the sheet and named the group behind each count. I sent the revised brief to the programme officer. She decided to circulate it.",
          "ar": "أزلت الترتيب وصححت الجدول وحددت المجموعة المرتبطة بكل عدد. أرسلت المذكرة المعدلة إلى مسؤولة البرنامج، وهي من قررت تعميمها."
        },
        "ref": "handoff",
        "probeSample": {
          "en": "The record attributes circulation to the officer. I can take credit for the correction and recommendation; a supervisor could corroborate the handoff.",
          "ar": "ينسب السجل قرار التعميم إلى المسؤول. دوري هو التصحيح والتوصية، ويمكن للمشرف تأكيد تسليم المهمة."
        },
        "probe": {
          "en": "Which piece could a colleague independently check?",
          "ar": "أي جزء يمكن أن يتحقق منه زميل بصورة مستقلة؟"
        }
      },
      "limit": {
        "pre": {
          "en": "What couldn’t the fare table tell you about a real student’s choice?",
          "ar": "ما الذي لم تستطع معرفته من جدول الأجور عن اختيار طالب حقيقي؟"
        },
        "post": {
          "en": "Did the revised brief lead to more people finding jobs?",
          "ar": "هل أدّت المذكرة المعدلة إلى حصول المزيد من الناس على وظائف؟"
        },
        "hint": {
          "en": "Separate an observed decision, an agreed next step and a longer-term outcome. For the last one, specify the missing record.",
          "ar": "ميّز بين القرار الملاحظ والخطوة المتفق عليها والنتيجة البعيدة. حدّد السجل الناقص لإثبات النتيجة الأخيرة."
        },
        "preSample": {
          "en": "It priced three schedules. It couldn’t tell me why someone chose a route or whether that schedule matched their family or work commitments.",
          "ar": "احتسب الجدول تكلفة ثلاثة مواعيد تنقل. لم يبيّن سبب اختيار شخص لمسار أو مدى ملاءمته لالتزاماته الأسرية أو المهنية."
        },
        "postSample": {
          "en": "I saw the brief go out and heard both partners agree to include starters and finishers next time. My term ended before the next return. I can’t establish adoption or job outcomes from this.",
          "ar": "شهدت تعميم المذكرة وسمعت الشريكين يتفقان على تسجيل أعداد من بدؤوا ومن أنهوا التدريب في المرة التالية. انتهت فترة تدريبي قبل التقرير التالي، ولذلك لا يمكنني إثبات التطبيق اللاحق أو نتائج التوظيف."
        },
        "ref": "next",
        "probeSample": {
          "en": "A dated return from the next cycle would verify adoption; follow-up employment records would be necessary for a jobs claim.",
          "ar": "يمكن التحقق من تطبيق التغيير عبر تقرير مؤرّخ للدورة التالية. أما ادعاء تحسن التوظيف فيتطلب سجلات متابعة للتوظيف."
        },
        "probe": {
          "en": "What follow-up record would answer the question?",
          "ar": "ما سجل المتابعة الذي يساعد على الإجابة؟"
        }
      }
    },
    "ratings": [
      {
        "value": 4,
        "ref": "work:handoff",
        "why": {
          "en": "The brief gives a busy programme officer both counts, explains the correction in plain English, and ends with one decision the partners can act on.",
          "ar": "تقدم المذكرة العددين وتشرح التصحيح بوضوح وتختم بقرار يمكن للشريكين العمل به."
        },
        "gap": {
          "en": "Oral presentation and networking need separate evidence.",
          "ar": "يتطلب العرض الشفوي وبناء العلاقات أدلة منفصلة."
        }
      },
      {
        "value": 4,
        "ref": "post:measure",
        "why": {
          "en": "Omar catches a change in denominator across sources, verifies the replacement count, recalculates both rates and identifies claims the comparison cannot support.",
          "ar": "لاحظ عمر تغير المقام وتحقق من العدد البديل وأعاد حساب النسب وحدد ما لا يمكن المقارنة أن تثبته."
        },
        "gap": {
          "en": "One exercise cannot establish consistency across placements.",
          "ar": "لا يثبت تمرين واحد ثبات الأداء في مواقف أخرى."
        }
      },
      {
        "value": 4,
        "ref": "work:counts",
        "why": {
          "en": "The worked sheet retains the original finishers row and a labelled starter comparison with numerator, denominator, source and period. Only aggregate counts appear in the shared brief.",
          "ar": "يحتفظ جدول العمل بالسجل الأصلي ومقارنة موثقة لمن بدؤوا مع البسط والمقام والمصدر والفترة. لا تتضمن المذكرة المشتركة سوى أعداد مجمعة."
        },
        "gap": {
          "en": "A fresh file or observed task would test independent digital performance.",
          "ar": "يمكن اختبار الاستقلالية بملف جديد أو مهمة ملاحظة."
        }
      },
      {
        "value": 3,
        "ref": "work:resume",
        "why": {
          "en": "Omar contacts the coordinator, uses the reply and contributes a revised brief to a shared meeting. The officer and partners retain their own decisions.",
          "ar": "تواصل عمر مع المنسق واستخدم الرد وأضاف المذكرة المعدلة إلى اجتماع مشترك. وظلت قرارات المسؤول والشركاء ضمن صلاحياتهم."
        },
        "gap": {
          "en": "The record supplies little evidence of sustained consensus-building or facilitation.",
          "ar": "أدلة بناء التوافق المستمر أو تيسير العمل محدودة."
        }
      },
      {
        "value": 3,
        "ref": "post:own",
        "why": {
          "en": "Omar removes the ranking, owns his draft error and explains his reasons to the officer. He respects the officer’s release authority.",
          "ar": "أزال عمر الترتيب وتحمّل مسؤولية الخطأ وشرح أسبابه للمسؤولة واحترم صلاحيتها في التعميم."
        },
        "gap": {
          "en": "A second decision under pressure or a corroborating observer could strengthen this judgement.",
          "ar": "قد يقوّي التقييم قرار ثانٍ تحت الضغط أو ملاحظة مستقلة."
        }
      },
      {
        "value": 3,
        "ref": "work:next",
        "why": {
          "en": "Omar corrects the brief, tells the officer what changed, and limits his impact claim to what he saw by the end of his term.",
          "ar": "صحّح عمر المذكرة وأبلغ المسؤولة بالتغيير وحصر ادعاء الأثر في ما لاحظه قبل انتهاء تدريبه."
        },
        "gap": {
          "en": "The pack covers a single work episode. A supervisor could check the consistency of follow-through.",
          "ar": "يتناول الملف واقعة واحدة؛ يمكن للمشرف التحقق من استمرارية المتابعة."
        }
      },
      {
        "value": 3,
        "ref": "post:limit",
        "why": {
          "en": "Omar names his first error and changes his next briefing practice to check the population before drafting a conclusion.",
          "ar": "سمّى عمر خطأه الأول وعدّل طريقة إعداد المذكرة اللاحقة ليبدأ بالتحقق من المجموعة قبل استنتاج النتيجة."
        },
        "gap": {
          "en": "Independent evidence of repeated use or helping a colleague learn would support a higher band.",
          "ar": "قد يدعم مستوى أعلى دليل مستقل على تكرار السلوك أو مساعدة زميل على التعلم."
        }
      }
    ]
  },
  "marian": {
    "name": {
      "en": "Marian Mansour",
      "ar": "ماريان منصور"
    },
    "role": {
      "en": "Logistics Operations Co-op · Dubai",
      "ar": "تدريب تعاوني في عمليات الخدمات اللوجستية · دبي"
    },
    "context": {
      "en": "Marian works a fictional dispatch handover. A shipment is delayed and a customer needs a reliable update.",
      "ar": "تشارك ماريان في تسليم مناوبة افتراضية ضمن قسم الإرسال. تأخرت شحنة ويحتاج العميل إلى تحديث موثوق."
    },
    "evidence": [
      {
        "id": "check",
        "title": {
          "en": "Practice record · handoff checklist",
          "ar": "سجل تدريبي · قائمة تسليم المناوبة"
        },
        "text": {
          "en": "In the fictional example, 10 of 50 records were incomplete before the checklist and 4 of 50 after it.",
          "ar": "في المثال الافتراضي كان 10 من أصل 50 سجلاً ناقصاً قبل استخدام القائمة ثم 4 من أصل 50 بعدها."
        },
        "limit": {
          "en": "These counts show completeness in two samples. Delivery speed and cause were not measured.",
          "ar": "توضح الأعداد اكتمال السجلات في عينتين. لم تقس سرعة التسليم أو العلاقة السببية."
        }
      },
      {
        "id": "dispatch",
        "title": {
          "en": "Practice record · dispatch call",
          "ar": "سجل تدريبي · اتصال بقسم الإرسال"
        },
        "text": {
          "en": "The rehearsal log records a shipment reference check and a request to dispatch for a confirmed timestamp and next update.",
          "ar": "يشير سجل التدريب إلى التحقق من رقم مرجع الشحنة وطلب توقيت مؤكد وتحديث تالٍ من قسم الإرسال."
        },
        "limit": {
          "en": "The record is authored for this scenario and gives no guaranteed delivery time.",
          "ar": "أُعد هذا السجل خصيصاً للسيناريو ولا يتضمن موعد تسليم مضموناً."
        }
      },
      {
        "id": "shift",
        "title": {
          "en": "Practice record · shift handoff",
          "ar": "سجل تدريبي · تسليم المناوبة"
        },
        "text": {
          "en": "The outgoing learner documents the escalation, the owner of the next update and an agreed customer contact time.",
          "ar": "توثق المتدربة عند نهاية المناوبة التصعيد والمسؤول عن التحديث التالي ووقت التواصل المتفق عليه مع العميل."
        },
        "limit": {
          "en": "A customer contact time is recorded separately from the delivery time.",
          "ar": "وقت التواصل مع العميل مستقل عن وقت تسليم الشحنة."
        }
      }
    ],
    "tasks": {
      "measure": {
        "pre": {
          "en": "How would you check whether handoff records are complete across two shifts?",
          "ar": "كيف تتحققين من اكتمال سجلات التسليم بين مناوبتين؟"
        },
        "post": {
          "en": "What changed between the two handoff samples? What did you measure?",
          "ar": "ماذا تغير بين عينتي تسليم المناوبة؟ وماذا قستِ؟"
        },
        "hint": {
          "en": "Keep the sample size and the definition of an incomplete record beside each percentage.",
          "ar": "سجلي حجم العينة وتعريف السجل الناقص بجانب كل نسبة."
        },
        "preSample": {
          "en": "I would define the required fields and compare equally sized samples.",
          "ar": "سأحدد الحقول المطلوبة وأقارن عينتين متساويتين في الحجم."
        },
        "postSample": {
          "en": "Incomplete records fell from 10/50 to 4/50, or from 20% to 8%. The measure was missing fields in the two samples.",
          "ar": "تراجع عدد السجلات الناقصة من 10 من 50 إلى 4 من 50، أي من 20٪ إلى 8٪. وكان المقياس هو الحقول الناقصة في العينتين."
        },
        "ref": "check",
        "probeSample": {
          "en": "The checklist contains the counts. It does not include elapsed delivery times or a comparison group.",
          "ar": "تضم القائمة الأعداد ولا تتضمن أزمنة تسليم أو مجموعة للمقارنة."
        },
        "probe": {
          "en": "Which part of this claim can an evaluator check independently?",
          "ar": "أي جزء من هذا الادعاء يستطيع المقيّم التحقق منه بصورة مستقلة؟"
        }
      },
      "clarify": {
        "pre": {
          "en": "A customer asks when a delayed shipment will arrive. What do you verify before replying?",
          "ar": "يسأل عميل عن موعد وصول شحنة متأخرة. ما الذي تتحققين منه قبل الرد؟"
        },
        "post": {
          "en": "Which information did you verify with dispatch, and what could you tell the customer?",
          "ar": "ما المعلومات التي تحققتِ منها مع قسم الإرسال؟ وماذا استطعتِ إبلاغ العميل؟"
        },
        "hint": {
          "en": "Verify the shipment reference and timestamp. Promise a time for your next update only if you can meet it.",
          "ar": "تحققي من رقم الشحنة والتوقيت. التزمي بموعد تحديث يمكنك الوفاء به."
        },
        "preSample": {
          "en": "I would check the shipment reference and last scan and contact dispatch for the next reliable update.",
          "ar": "سأتحقق من مرجع الشحنة وآخر مسح وأتصل بقسم الإرسال للحصول على التحديث التالي الموثوق."
        },
        "postSample": {
          "en": "I checked the reference and requested the latest timestamp from dispatch. I gave the customer the next contact time and left the delivery estimate open.",
          "ar": "تحققت من المرجع وطلبت أحدث وقت من قسم الإرسال. أعطيت العميل موعد التواصل التالي وتركت وقت التسليم مفتوحاً."
        },
        "ref": "dispatch",
        "probeSample": {
          "en": "The rehearsal log documents the reference check. It cannot verify an arrival time.",
          "ar": "يوثق سجل التدريب التحقق من المرجع. ولا يمكنه تأكيد وقت الوصول."
        },
        "probe": {
          "en": "Which part of this claim can an evaluator check independently?",
          "ar": "أي جزء من هذا الادعاء يستطيع المقيّم التحقق منه بصورة مستقلة؟"
        }
      },
      "own": {
        "pre": {
          "en": "A shipment is still unresolved when you finish your shift. Which step is yours and who owns the next action?",
          "ar": "تنتهي مناوبتك وما زالت شحنة دون حل. ما خطوتك ومن يتولى الإجراء التالي؟"
        },
        "post": {
          "en": "Name what you recorded yourself and the handoff another person needed to accept.",
          "ar": "اذكري ما سجّلته بنفسك وما كان على شخص آخر تسلمه."
        },
        "hint": {
          "en": "Make the escalation owner, next check and customer contact time explicit.",
          "ar": "حددي مسؤول التصعيد وموعد التحقق التالي ووقت التواصل مع العميل."
        },
        "preSample": {
          "en": "I can record the issue and next update, then confirm which dispatcher will own it.",
          "ar": "يمكنني تسجيل المشكلة والتحديث التالي ثم تأكيد المرسل الذي سيتابعها."
        },
        "postSample": {
          "en": "I documented the escalation and who would contact the customer. Dispatch retained authority over the delivery estimate.",
          "ar": "وثقت التصعيد والمسؤول عن التواصل مع العميل. وظلت صلاحية تحديد موعد التسليم لدى قسم الإرسال."
        },
        "ref": "shift",
        "probeSample": {
          "en": "The handoff records the next contact owner. It does not show the shipment arriving.",
          "ar": "يذكر سجل التسليم مسؤول التواصل التالي ولا يثبت وصول الشحنة."
        },
        "probe": {
          "en": "Which part of this claim can an evaluator check independently?",
          "ar": "أي جزء من هذا الادعاء يستطيع المقيّم التحقق منه بصورة مستقلة؟"
        }
      },
      "limit": {
        "pre": {
          "en": "A shorter checklist appears to help. What would you need before claiming it makes deliveries faster?",
          "ar": "يبدو أن قائمة التحقق الأقصر تساعد. ما الذي تحتاجينه قبل القول إنها تسرع التسليم؟"
        },
        "post": {
          "en": "Did the checklist cause faster deliveries? How would you test that claim?",
          "ar": "هل تسببت القائمة في تسريع التسليم؟ كيف تختبرين هذا الادعاء؟"
        },
        "hint": {
          "en": "Define the outcome separately from the process measure, then find an appropriate comparison.",
          "ar": "عرّفي النتيجة بصورة منفصلة عن مقياس سير العمل، ثم اختاري مقارنة مناسبة."
        },
        "preSample": {
          "en": "I would need shipment timestamps and comparable groups. Complete notes are useful but do not measure delivery speed.",
          "ar": "أحتاج إلى توقيتات الشحنات ومجموعات قابلة للمقارنة. اكتمال السجلات مهم لكنه لا يقيس سرعة التسليم."
        },
        "postSample": {
          "en": "The two samples support a difference in missing fields. I would need dispatch and arrival times, a suitable comparison and agreement on the test to investigate delivery speed.",
          "ar": "تدعم العينتان وجود فرق في الحقول الناقصة. ولدراسة سرعة التسليم أحتاج إلى توقيتات الإرسال والوصول ومقارنة مناسبة واتفاق على الاختبار."
        },
        "ref": "check",
        "probeSample": {
          "en": "The record has no timing data. A future comparison would still need to account for route and workload.",
          "ar": "لا يتضمن السجل بيانات زمنية. كما يجب أن تراعي المقارنة المقبلة المسار وحجم العمل."
        },
        "probe": {
          "en": "Which part of this claim can an evaluator check independently?",
          "ar": "أي جزء من هذا الادعاء يستطيع المقيّم التحقق منه بصورة مستقلة؟"
        }
      }
    },
    "ratings": [
      {
        "value": 3,
        "ref": "post:clarify",
        "why": {
          "en": "Marian verifies a reference and communicates the next update.",
          "ar": "تحققت ماريان من المرجع وحددت التحديث التالي."
        }
      },
      {
        "value": 4,
        "ref": "post:limit",
        "why": {
          "en": "She separates record completeness from delivery performance and identifies the missing comparison.",
          "ar": "ميّزت بين اكتمال السجلات وأداء التسليم وحددت المقارنة الناقصة."
        }
      },
      {
        "value": 3,
        "ref": "post:measure",
        "why": {
          "en": "She correctly interprets the two sample proportions.",
          "ar": "فسّرت نسبتي العينتين بصورة صحيحة."
        }
      },
      {
        "value": 3,
        "ref": "work:shift",
        "why": {
          "en": "A named next action makes the shift handoff checkable.",
          "ar": "يجعل تحديد الإجراء التالي تسليم المناوبة قابلاً للتحقق."
        }
      },
      {
        "value": 2,
        "ref": "post:own",
        "why": {
          "en": "She escalates appropriately. Broader leadership is not evidenced in this episode.",
          "ar": "صعّدت المسألة بصورة ملائمة. ولا يقدّم هذا الموقف دليلاً على قيادة أوسع."
        }
      },
      {
        "value": 3,
        "ref": "work:dispatch",
        "why": {
          "en": "She avoids promising an unconfirmed delivery time.",
          "ar": "تجنبت الوعد بوقت تسليم غير مؤكد."
        }
      },
      {
        "value": "IE",
        "ref": "none",
        "why": {
          "en": "A specific career-development action is missing from this short exchange.",
          "ar": "لا يتضمن هذا التبادل القصير إجراءً محدداً للتطور المهني."
        }
      }
    ]
  }
};

  const VERSION = 1;
  const RUBRIC = 'HCT proposed seven-domain framework · faculty rehearsal, 27 Nov 2026';
  const STAGES = ['baseline', 'placement', 'debrief', 'review'];
  const cap = (value, limit = 1200) => typeof value === 'string' ? value.trim().slice(0, limit) : '';
  const stamp = () => new Date().toISOString();
  const byId = id => TASKS.find(row => row.id === id);
  const key = (persona, run) => `hct-career-studio-v${VERSION}:${persona}:${run}`;
  function fresh(persona, run = 'practice') {
    return { v: VERSION, persona, run, rev: 0, id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`, created: stamp(), stage: 'baseline',
      pre: {}, post: {}, drafts: { pre: {}, post: {} }, preAt: null, postAt: null, placementAt: null, work: [], coaching: [], flags: [], rubric: {}, history: [], release: null };
  }
  function allowedStage(s, stage) {
    if (stage === 'baseline') return true;
    if (stage === 'placement') return !!s.preAt;
    if (stage === 'debrief') return !!s.preAt && !!s.placementAt;
    return stage === 'review' && !!s.postAt;
  }
  function saveAnswer(s, phase, id, answer, language, ref, challenge) {
    if (!['pre','post'].includes(phase) || !byId(id) || (phase === 'pre' ? s.preAt : s.postAt || !allowedStage(s, 'debrief'))) return false;
    const text = cap(answer), follow = cap(challenge);
    if (!text || (phase === 'post' && (!['unverified', ...s.work].includes(ref) || !follow))) return false;
    s[phase][id] = { text, lang: language, at: stamp(), ...(phase === 'post' ? { ref, challenge: follow } : {}) };
    delete s.drafts[phase][id]; return true;
  }
  function lock(s, phase) {
    if (!['pre','post'].includes(phase) || s[phase + 'At'] || (phase === 'post' && !allowedStage(s, 'debrief')) || Object.keys(s.drafts[phase]).length || !TASKS.every(t => s[phase][t.id]?.text)) return false;
    s[phase+'At'] = stamp(); s.drafts[phase] = {}; s.stage = phase === 'pre' ? 'placement' : 'review'; return true;
  }
  function recordWork(s, refs) {
    if (!s.preAt || s.placementAt || !Array.isArray(refs)) return false;
    const ids = new Set(PERSONAS[s.persona].evidence.map(e => e.id));
    if (refs.some(r => !ids.has(r))) return false;
    s.work = [...new Set(refs)]; s.placementAt = stamp(); s.stage = 'debrief'; return true;
  }
  function availableRefs(s) {
    return [...Object.keys(s.pre).map(k=>'pre:'+k), ...s.work.map(k=>'work:'+k), ...Object.keys(s.post).map(k=>'post:'+k)];
  }
  function moderate(s, id, value, ref, reason, actor, rationaleLang) {
    if (!s.postAt || s.release || !DOMAINS.some(d => d.id === id)) return false;
    if (!(value === 'IE' || (Number.isInteger(value) && value >= 0 && value <= 4))) return false;
    if (!['none', ...availableRefs(s)].includes(ref) || (value !== 'IE' && ref === 'none')) return false;
    const why = cap(reason,600); if (!why) return false;
    if (!['faculty','illustrative'].includes(actor)) return false;
    const old = s.rubric[id] || null;
    const current = { value, ref, why, actor, lang: rationaleLang || 'en', at: stamp() };
    s.rubric[id] = current; s.history.push({ area: 'rubric', id, before: old, after: current, at: current.at }); return true;
  }
  function addFlag(s, stage, source, ref, note, offset) {
    const txt = cap(note,600); if (s.release || !txt || !STAGES.includes(stage) || !['live','replay'].includes(source) || !['session',...availableRefs(s)].includes(ref)) return false;
    if (source === 'replay' && (!Number.isSafeInteger(offset) || offset < 0 || offset > 359999)) return false;
    const id = globalThis.crypto?.randomUUID?.() || `flag-${Date.now()}-${s.flags.length}`;
    s.flags.push({ id, stage, source, ref, note: txt, offset: Number.isSafeInteger(offset)?offset:null, at: stamp(), resolution: null }); return true;
  }
  function resolveFlag(s, id, reason) {
    const f = s.flags.find(v => v.id === id), note = cap(reason,600); if (s.release || !f || f.resolution || !note) return false;
    f.resolution = { why: note, at: stamp() }; return true;
  }
  function release(s, reason) {
    if (s.release || !s.postAt || DOMAINS.some(d => !s.rubric[d.id]) || s.flags.some(f => !f.resolution) || !cap(reason,600)) return false;
    s.release = { at: stamp(), reason: cap(reason,600), authority: 'local rehearsal faculty' }; return true;
  }
  function score(s) {
    const reviewed = Object.values(s.rubric), scored = reviewed.filter(row => Number.isInteger(row.value));
    return { points: scored.reduce((n,r) => n + r.value,0), possible: scored.length * 4, scored: scored.length, reviewed: reviewed.length, insufficient: reviewed.filter(r=>r.value==='IE').length, domains: DOMAINS.length };
  }
  function seeded(persona, lang = 'en') {
    const s = fresh(persona, 'example'), p = PERSONAS[persona];
    for (const t of TASKS) saveAnswer(s, 'pre', t.id, p.tasks[t.id].preSample[lang], lang);
    lock(s,'pre'); recordWork(s, p.evidence.map(e => e.id));
    for (const t of TASKS) {const q = p.tasks[t.id];saveAnswer(s,'post',t.id,q.postSample[lang],lang,q.ref,q.probeSample[lang]);}
    lock(s, 'post');
    DOMAINS.forEach((d, i) => { const row = p.ratings[i]; moderate(s, d.id, row.value,row.ref,row.why[lang],'illustrative',lang); });
    return s;
  }
  function validRecord(s,p,r) {
    return !!s && s.v === VERSION && s.persona === p && s.run === r && typeof s.id === 'string' && Number.isInteger(s.rev) && s.rev >= 0
      && ['pre','post','drafts','rubric'].every(k => s[k] && typeof s[k] === 'object' && !Array.isArray(s[k]))
      && s.drafts.pre && s.drafts.post && ['work','flags','history','coaching'].every(k => Array.isArray(s[k])) && STAGES.includes(s.stage)
      && Object.values(s.pre).every(a=>a && typeof a.text==='string') && Object.values(s.post).every(a=>a && typeof a.text==='string')
      && Object.values(s.rubric).every(a=>a && (a.value==='IE'||Number.isInteger(a.value)) && typeof a.why==='string')
      && s.flags.every(f=>f && typeof f.id==='string' && typeof f.note==='string') && s.history.every(h=>h&&h.after&&typeof h.after.why==='string')
      && s.coaching.every(c=>c&&typeof c.id==='string') && s.work.every(x=>typeof x==='string');
  }
  function exportRecord(s) {
    const p = PERSONAS[s.persona];
    return { type: 'HCT fictional browser rehearsal', schemaVersion: VERSION, rubric: RUBRIC, generatedAt: stamp(),
      notice: 'Local faculty decisions and linked excerpts are rehearsal records. Official identity, LMS transmission and media upload are outside this workflow.',
      persona: s.persona, run: s.run, sessionId: s.id, createdAt: s.created, baselineLockedAt: s.preAt, placementEvidenceFiledAt: s.placementAt, postLockedAt: s.postAt,
      questions: TASKS.map(t => ({ taskId:t.id, theme:t.name, baselineQuestion:p.tasks[t.id].pre, baselineResponse:s.pre[t.id]||null, postQuestion:p.tasks[t.id].post, postResponse:s.post[t.id]||null })),
      workplaceEvidence: p.evidence.filter(e=>s.work.includes(e.id)), coachingExposure:s.coaching, rubricDomains:DOMAINS.map(d=>({id:d.id,domain:d.name,decision:s.rubric[d.id]||null})),
      score:score(s), observations:s.flags, assessmentHistory:s.history, facultyRelease:s.release };
  }
  function csvCell(v) {
    let a = v == null ? '' : String(v); if (/^[\s\uFEFF]*[=+\-@]/u.test(a) || /^[\t\r\n]/.test(a)) a = "'"+a;
    return '"'+a.replaceAll('"','""')+'"';
  }
  function reportCsv(s) {
    const ex=exportRecord(s), rows=[['Section','Item ID','Date / time','Question or label','Response / value','Source reference','Reason / evidence challenge','Actor / phase']];
    rows.push(['Session',s.id,s.created,s.persona,s.run,'',RUBRIC,'fictional rehearsal']);
    for (const q of ex.questions) {for (const [type,ans,prompt] of [['Baseline',q.baselineResponse,q.baselineQuestion],['Debrief',q.postResponse,q.postQuestion]]) if (ans) rows.push([type,q.taskId,ans.at,prompt[ans.lang]||prompt.en,ans.text,ans.ref,ans.challenge,ans.lang]);}
    for (const e of ex.workplaceEvidence) rows.push(['Placement',e.id,s.placementAt,e.title.en,e.text.en,'',e.limit.en,'fictional source']);
    for (const c of s.coaching) rows.push(['Coaching',c.id,c.at,'Practice prompt opened','','','After baseline lock',c.lang]);
    for (const d of ex.rubricDomains) {const a=d.decision;if(a) rows.push(['Domain',d.id,a.at,d.domain.en,a.value,a.ref,a.why,a.actor]);}
    for (const h of s.history) rows.push(['Score history',h.id,h.at,h.before?.value??'',h.after.value,h.after.ref,h.after.why,h.after.actor]);
    for (const f of s.flags) { rows.push(['Observation',f.id,f.at,f.stage,f.note,f.ref,f.offset==null?'':`${f.offset}s`,f.source]); if(f.resolution) rows.push(['Resolution',f.id,f.resolution.at,'Faculty disposition',f.resolution.why,f.ref,'','faculty']); }
    rows.push(['Summary','score',s.postAt,'Points / available',`${ex.score.points}/${ex.score.possible}`,'',`${ex.score.scored}/${ex.score.domains} domains scored`,'']);
    if(s.release) rows.push(['Release',s.id,s.release.at,'Local faculty release',s.release.reason,'','','faculty']);
    return '\uFEFF'+rows.map(row=>row.map(csvCell).join(',')).join('\r\n')+'\r\n';
  }

  const active = new WeakMap(), memory = new Map();
  const escape = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const attr = escape;
  function open(container, options = {}) {
    if (!container?.appendChild) throw new TypeError('PilotWorkshop.open requires a DOM container');
    active.get(container)?.destroy();
    const persona = options.persona === 'marian' ? 'marian' : 'omar';
    const p = PERSONAS[persona], doc = container.ownerDocument, win = doc.defaultView;
    let settings = {}, storageOK = true, corrupt = false, dead = false;
    const prefKey = `hct-career-studio-settings-v${VERSION}:${persona}`;
    try {settings = JSON.parse(win.localStorage.getItem(prefKey) || '{}') || {};} catch {storageOK = false;}
    let lang = (options.lang || settings.lang || (persona === 'omar'?'en':'ar')) === 'ar'?'ar':'en';
    let mode = (options.mode || settings.mode) === 'studio'?'studio':'text';
    let run = ['practice','example'].includes(options.run) ? options.run : (settings.run==='example'?'example':'practice');
    let stage = STAGES.includes(options.stage) ? options.stage : null;
    const T = (en, ar) => lang === 'ar' ? ar : en;
    const V = obj => obj?.[lang] ?? obj?.en ?? '';
    const root = doc.createElement('section'); root.className = 'pw-studio';
    container.replaceChildren(root);
    let msg = '', session, taskId, detailsOpen = new Set(), infoConfirm = '', recording, stream, chunks = [], movie, movieUrl = '', capturePending = false, captureVersion = 0, consent = false, withCamera = false, capturingSince = 0, stopAt = 0;
    let observer, openDialog, blockWrites = false, activeKind = 'audio', captureError = '', mediaStopping = false;
    function notify() { if(typeof options.onChange==='function') options.onChange({persona,run,stage,lang,mode,baselineLocked:!!session.preAt,postLocked:!!session.postAt,released:!!session.release,score:score(session)}); }
    function setPrefs() { if(storageOK) try {win.localStorage.setItem(prefKey,JSON.stringify({lang,mode,run}));} catch {storageOK=false;} }
    function getSession() {
      corrupt = false; blockWrites = false; let raw;
      if(storageOK) try {raw=win.localStorage.getItem(key(persona,run));} catch {storageOK=false;}
      if(raw){try{const parsed=JSON.parse(raw); if(validRecord(parsed,persona,run)) return parsed;throw Error();}catch{corrupt=true; blockWrites=true;}}
      return memory.get(key(persona,run)) || (run==='example'?seeded(persona,lang):fresh(persona));
    }
    function write(next, reset=false) {
      if(storageOK && !blockWrites) try {
        const raw=reset?null:win.localStorage.getItem(key(persona,run)); const latest=raw && JSON.parse(raw);
        if(!reset && latest && (latest.id!==session.id || latest.rev!==session.rev)) {session=getSession();msg=T('Another tab updated this rehearsal. The latest saved record is open. Re-enter your last change.','قام تبويب آخر بتحديث التدريب. فُتح أحدث سجل محفوظ. أعِد إدخال تغييرك الأخير.'); render(); return false;}
        next.rev = (session?.rev || 0) + 1; win.localStorage.setItem(key(persona,run),JSON.stringify(next));
      } catch {storageOK=false;}
      session=next;memory.set(key(persona,run),session); return true;
    }
    function change(fn,message='',repaint=true) {
      const next=JSON.parse(JSON.stringify(session)); if(!fn(next)) return false;
      if(!write(next)) return false;
      if(message) msg=message; if(repaint) {render();notify();} return true;
    }
    function phaseForStage() { return stage==='baseline'?'pre':stage==='debrief'?'post':null; }
    function setTask() {const phase=phaseForStage();taskId=phase?(TASKS.find(t=>!session[phase][t.id])||TASKS[0]).id:TASKS[0].id;}
    function time(iso) { try{return new Intl.DateTimeFormat(lang==='ar'?'ar-AE':'en-CA',{dateStyle:'medium',timeStyle:'short'}).format(new Date(iso));}catch{return String(iso||'');} }
    const mark=(yes,aria)=>yes?` ${aria}`:'';
    const el=(cmd,label,extra='',css='')=>`<button type="button" data-pw-act="${attr(cmd)}" class="pw-btn ${css}" ${extra}>${escape(label)}</button>`;
    const opt=(value,label,selected='')=>`<option value="${attr(value)}"${mark(value===selected,'selected')}>${escape(label)}</option>`;
    const tag=(s)=>`<span class="pw-tag">${escape(s)}</span>`;
    const note=(s)=>`<p class="pw-note">${escape(s)}</p>`;
    const section=(id,title,body)=>`<details class="pw-detail" data-pw-detail="${id}"${mark(detailsOpen.has(id),'open')}><summary>${escape(title)}</summary><div class="pw-detailbody">${body}</div></details>`;
    const stageButton=(id,label)=>el('stage',label,`data-id="${id}"`,'pw-primary');
    const title=s=>`<h3 class="pw-title" data-pw-title tabindex="-1">${escape(s)}</h3>`;
    const refLabel=ref=>{
      if(ref==='none')return T('No supporting evidence','لا يوجد دليل مؤيد');
      if(ref==='unverified')return T('Outcome unverified','النتيجة غير متحققة');
      if(ref==='session')return T('Session as a whole','الجلسة ككل');
      const [phase,id]=ref.split(':'); if(phase==='work')return V(p.evidence.find(e=>e.id===id)?.title)||id;
      if(phase==='post'||phase==='pre')return V(TASK_LABELS[phase==='pre'?'baseline':'debrief'])+' · '+V(byId(id)?.name);
      return V(p.evidence.find(e=>e.id===ref)?.title)||ref;
    };
    const settingsPanel=()=>section('settings',T('Language, bandwidth & session time','اللغة وسعة الاتصال وتوقيت الجلسة'),`<div class="pw-duo"><label>${T('Interface language','لغة الواجهة')}<select data-pw-change="lang" lang="en">${opt('en','English',lang)}${opt('ar','العربية',lang)}</select></label><label>${T('Delivery mode','وضع تقديم الجلسة')}<select data-pw-change="mode">${opt('text',T('Text only','نص فقط'),mode)}${opt('studio',T('Text + optional local recorder','نص مع مسجّل محلي اختياري'),mode)}</select></label></div>${note(T('Both modes use the same prompts and evidence anchors. Text mode loads no audio, video or inference service. Learners can pause and return on this browser.','يستخدم الوضعان الأسئلة ومعايير الأدلة نفسها. لا يحمّل وضع النص أي صوت أو فيديو أو خدمة استدلال. يمكن للمتعلم التوقف والعودة من المتصفح نفسه.'))}${note(T('Example cross-campus appointment · 14 January 2027, 11:00 Toronto (EST) / 20:00 UAE (GST). This fictional session is asynchronous.','مثال لموعد مشترك بين الموقعين · 14 يناير 2027، 11:00 بتوقيت تورونتو الشتوي / 20:00 بتوقيت الإمارات. تُجرى هذه الجلسة الافتراضية بشكل غير متزامن.'))}`);
    function shell() {
      const isExample=run==='example';
      const notice=corrupt?T('This browser holds an unreadable saved record. Your new work is held in memory. Use reset below to replace the damaged entry.','يوجد سجل محفوظ تعذّرت قراءته. يُحتفظ بالعمل الجديد في الذاكرة. استخدم إعادة الضبط لاستبدال السجل التالف.'):!storageOK?T('Browser storage is unavailable. Keep this page open and download your report before leaving.','التخزين في المتصفح غير متاح. أبقِ الصفحة مفتوحة ونزّل التقرير قبل مغادرتها.'):'';
      return `<header class="pw-head"><div>${tag(T('Fictional rehearsal','تدريب افتراضي'))} ${tag(isExample?T('Presenter example','مثال العرض'):T('My practice','تدريبي'))}<h2>${escape(V(p.name))}</h2><p>${escape(V(p.role))}</p></div><label class="pw-run">${T('Session','الجلسة')}<select data-pw-change="run"${mark(capturePending || recording || movieUrl || mediaStopping,'disabled')}>${opt('practice',T('My practice','تدريبي'),run)}${opt('example',T('Presenter example','مثال العرض'),run)}</select></label></header>${notice?`<p class="pw-alert" role="status">${escape(notice)}</p>`:''}${settingsPanel()}<nav class="pw-tabs" aria-label="${T('Rehearsal stages','مراحل التدريب')}">${STAGES.map((s,i)=>`<button type="button" data-pw-act="stage" data-id="${s}"${s===stage?' aria-current="step"':''}><span aria-hidden="true">${i+1}</span>${escape(V(TASK_LABELS[s]))}</button>`).join('')}</nav><div class="pw-body">${mainPanel()}</div><div class="pw-extras">${observationPanel()}${capturePanel()}${controlPanel()}</div><p class="pw-status" role="status" aria-live="polite">${escape(msg)}</p>`;
    }
    function mainPanel() {
      if(!allowedStage(session,stage)) { const next=!session.preAt?'baseline':!session.placementAt?'placement':'debrief';
        return title(T('This station needs an earlier record','تحتاج هذه المحطة إلى سجل سابق'))+note(T(`Complete ${V(TASK_LABELS[next])} first, or open the presenter example to inspect a completed learner journey. Your practice stays separate.`,`أكمل مرحلة «${V(TASK_LABELS[next])}» أولاً، أو افتح مثال العرض للاطلاع على مسار مكتمل. يُحفظ تدريبك بصورة مستقلة.`))+`<div class="pw-actions">${stageButton(next,T('Continue my practice','متابعة تدريبي'))}${el('example',T('Open presenter example','فتح مثال العرض'))}</div>`; }
      if(stage==='placement')return placement();if(stage==='review')return review();return questions();
    }
    function questions() {
      const phase=phaseForStage(), pre=phase==='pre', locked=session[phase+'At']; const row=p.tasks[taskId], rec=session[phase][taskId];
      const draft=session.drafts[phase][taskId] || rec || {}; const done=Object.keys(session[phase]).length;
      const tabs=TASKS.map((t,i)=>el('task',`${i+1} · ${V(t.name)}`,`data-id="${t.id}"${t.id===taskId?' aria-pressed="true"':' aria-pressed="false"'}${!locked && !session[phase][t.id] && t.id!==(TASKS.find(q=>!session[phase][q.id])||TASKS[0]).id?' disabled':''}`,'pw-task')).join('');
      let body=title(pre?T('Uncoached baseline','التقييم القبلي دون توجيه'):T('Post-placement interview','مقابلة ما بعد التدريب'))+note(pre?T('Use only the pre-placement résumé and role description. Answer one question at a time. Coaching opens after the original four answers are locked.','استخدم السيرة الذاتية قبل التدريب والوصف الوظيفي فقط. أجب عن سؤال واحد في كل مرة. يُفتح التوجيه بعد تثبيت الإجابات الأصلية الأربع.'):T('Use the updated résumé and placement report. Identify your action, a supporting passage and the limit of what it establishes.','استخدم السيرة المحدّثة وتقرير التدريب. حدّد الإجراء الذي اتخذته والمقطع الداعم وحدود ما يثبته.'))+`<div class="pw-tasknav" aria-label="${T('Interview questions','أسئلة المقابلة')}">${tabs}</div><div class="pw-question">${tag(`${done}/4 · ${locked?T('Locked','مثبّت'):T('saved','محفوظ')}`)}<h4>${escape(V(pre?row.pre:row.post))}</h4>`;
      if(locked) { body+=`<blockquote dir="auto">${escape(rec?.text)}</blockquote>${!pre?`<p><strong>${T('Linked evidence','الدليل المرتبط')}</strong> · ${escape(refLabel(rec.ref))}</p><p dir="auto"><strong>${T('Evidence challenge','سؤال التحقّق')}</strong> · ${escape(rec.challenge)}</p>`:''}${note(T('Original answer locked','ثُبّتت الإجابة الأصلية')+' · '+time(locked))}</div>${stageButton(pre?'placement':'review',pre?T('Continue to placement','المتابعة إلى التدريب'):T('Open faculty review','فتح مراجعة المُقيّم'))}`;return body;}
      const refOptions=[opt('',T('Choose a source','اختر مصدراً'),draft.ref),...session.work.map(k=>opt(k,refLabel(k),draft.ref)),opt('unverified',T('Evidence missing / outcome unverified','الدليل مفقود / النتيجة غير متحققة'),draft.ref)];
      body+=`<form data-pw-form="answer"><label>${T('Your response','إجابتك')}<textarea dir="auto" name="answer" rows="4" required maxlength="1200">${escape(draft.text||'')}</textarea></label>${!pre?`<label>${T('Source you can point to','المصدر الذي تستند إليه')}<select name="ref" required>${refOptions.join('')}</select></label><label>${escape(V(row.probe))} <small data-pw-prompt>${draft.ref==='unverified'?T('Name the missing record and who could verify it.','حدّد السجل الناقص ومن يمكنه التحقق منه.'):T('Explain what the selected source can establish and what would independently verify it.','بيّن ما الذي يثبته المصدر المحدد وكيف يمكن التحقق منه بصورة مستقلة.')}</small><textarea dir="auto" name="challenge" rows="2" required maxlength="1200">${escape(draft.challenge||'')}</textarea></label>`:''}<button class="pw-btn pw-primary" type="submit">${T('Save response','حفظ الإجابة')}</button></form></div>`;
      if(done===4 && Object.keys(session.drafts[phase]).length)body+=note(T('Save the edited response before locking the four answers.','احفظ الإجابة المعدّلة قبل تثبيت الإجابات الأربع.'));
      if(done===4 && !Object.keys(session.drafts[phase]).length)body+=`<aside class="pw-callout"><strong>${T('Four responses saved','حُفظت أربع إجابات')}</strong>${note(T('Review each question, then lock this record. The original responses stay available for comparison.','راجِع الأسئلة ثم ثبّت السجل. ستظل الإجابات الأصلية متاحة للمقارنة.'))}${el('lock',pre?T('Lock baseline & open coaching','تثبيت التقييم القبلي وفتح التوجيه'):T('Lock debrief & open review','تثبيت المراجعة البعدية وفتح التقييم'),'','pw-primary')}</aside>`;
      return body;
    }
    function placement() {
      let html=title(T('Field evidence & coaching','أدلة التدريب والتوجيه'))+`<p>${escape(V(p.context))}</p>`+note(T('Select the document excerpts available to the faculty reviewer. Each is a fictional record with an explicit source limit. No supervisor attestation is supplied.','حدّد مقتطفات الوثائق المتاحة للمقيّم. كل مقتطف سجل افتراضي بحدود موضحة. لا تتضمن المواد إفادة من المشرف.'));
      html+=`<form data-pw-form="work"><fieldset><legend>${T('Placement evidence file','ملف أدلة التدريب')}</legend>${p.evidence.map(e=>`<label class="pw-checkcard"><input type="checkbox" name="record" value="${e.id}"${mark(session.placementAt&&session.work.includes(e.id),'checked')}${mark(session.placementAt,'disabled')}><span><strong>${escape(V(e.title))}</strong><span>${escape(V(e.text))}</span><small>${escape(V(e.limit))}</small></span></label>`).join('')}</fieldset>${session.placementAt?note(T('Evidence file locked','ثُبّت ملف الأدلة')+' · '+time(session.placementAt)):note(T('If no source is available, leave all entries clear and file the gap. The debrief will allow an unverified outcome.','إذا لم يتوفر مصدر فاترك الخانات فارغة وسجّل الفجوة. ستتيح المراجعة البعدية اختيار نتيجة غير متحققة.'))+'<button type="submit" class="pw-btn pw-primary">'+T('File evidence & open debrief','حفظ الأدلة وفتح المقابلة البعدية')+'</button>'}</form>`;
      if(session.placementAt)html+=stageButton('debrief',T('Continue to debrief','المتابعة إلى المقابلة البعدية'));
      html+=section('coaching',T('Guided practice after the baseline','التدريب الموجّه بعد التقييم القبلي'), note(T('Choose a practice prompt. Its use is recorded apart from assessed responses.','اختر تمريناً. يُسجّل استخدامه بمعزل عن الإجابات الخاضعة للتقييم.'))+TASKS.map(t=>{const seen=session.coaching.some(c=>c.id===t.id);return `<div class="pw-coach">${seen?`<strong>${escape(V(t.name))}</strong><p>${escape(V(p.tasks[t.id].hint))}</p>`:el('coach',V(t.name),`data-id="${t.id}"${mark(session.release,'disabled')}`)}</div>`;}).join(''));
      return html;
    }
    function review() {
      const sc=score(session), locked=!!session.release, isExample=run==='example';
      let html=title(T('Faculty moderation','مراجعة المُقيّم الأكاديمي'))+note(isExample?T('These pre-filled bands belong to this scripted example. Open a domain, examine the matched evidence, and record your own judgement.','تخص الدرجات المعبأة مسبقاً هذا المثال المكتوب. افتح أحد المجالات وراجع الأدلة المرتبطة وسجّل حكمك المهني.'):T('The seven judgements are assigned by the reviewer. Cite an excerpt for each band, or record insufficient evidence. Language fluency is assessed separately from workplace judgement.','يُصدر المُقيّم الأحكام السبعة. استشهد بمقتطف لكل مستوى أو سجّل عدم كفاية الأدلة. وتُقيّم الطلاقة اللغوية بصورة مستقلة عن الحكم المهني.'));
      html+=`<div class="pw-score"><strong dir="ltr">${sc.possible?`${sc.points}/${sc.possible}`:'—'}</strong><div><b>${sc.possible?T('Points on scored domains','نقاط المجالات المُقيّمة'):T('Awaiting faculty scoring','بانتظار تقييم المُقيّم')}</b><small>${escape(`${sc.scored}/7 · ${T('scored domains','المجالات ذات الدرجة')}${sc.insufficient?' · '+sc.insufficient+' '+T('insufficient','غير كافٍ'):''}`)}</small></div></div>`;
      html+=section('comparison',T('Compare the matched learner evidence','مقارنة أدلة المتعلم المتطابقة'),TASKS.map(t=>{const a=session.pre[t.id],b=session.post[t.id];return `<article class="pw-compare"><h4>${escape(V(t.name))}</h4><strong>${T('Uncoached baseline','التقييم القبلي دون توجيه')}</strong><p dir="auto">${escape(a.text)}</p><strong>${T('Post-placement response','الإجابة بعد التدريب')}</strong><p dir="auto">${escape(b.text)}</p><strong>${T('Evidence challenge','سؤال التحقّق')}</strong><p dir="auto">${escape(b.challenge)}</p><small>${escape(refLabel(b.ref))}</small></article>`;}).join(''));
      html+=section('exhibits',T('Inspect the placement file','فحص ملف التدريب'),p.evidence.filter(e=>session.work.includes(e.id)).map(e=>`<article class="pw-compare"><h4>${escape(V(e.title))}</h4><p>${escape(V(e.text))}</p><small>${escape(V(e.limit))}</small></article>`).join('')||note(T('There is no workplace source on file.','لا يوجد مصدر من مكان العمل في الملف.')));
      html+=`<div class="pw-domainlist">${DOMAINS.map(d=>{
        const rec=session.rubric[d.id], options=[opt('',T('Choose a judgement','اختر التقييم'),''),...ANCHORS.map((a,i)=>opt(String(i),`${i} · ${V(a)}`,String(rec?.value??''))),opt('IE',T('Insufficient evidence','أدلة غير كافية'),rec?.value)];
        const refs=[opt('none',T('No supporting excerpt','لا يوجد مقتطف داعم'),rec?.ref||'none'),...availableRefs(session).map(r=>opt(r,refLabel(r),rec?.ref))];
        const history=session.history.filter(h=>h.id===d.id);
        let inner=d.criterion?note(T('Selected criterion','المعيار المختار')+' · '+V(d.criterion)):'';
        if(rec)inner+=`<p dir="auto">${escape(rec.why)}</p><small>${escape(refLabel(rec.ref))} · ${rec.actor==='illustrative'?T('Scripted suggestion','اقتراح مكتوب'):T('Faculty decision','قرار المُقيّم')}</small>`;
        if(isExample&&persona==='omar'){const example=p.ratings[DOMAINS.indexOf(d)];if(example.gap)inner+=note(T('Evidence limit','حدود الدليل')+' · '+V(example.gap));}
        if(!locked) inner+=`<form data-pw-form="rate" data-id="${d.id}"><div class="pw-duo"><label>${T('Evidence level','مستوى الدليل')}<select name="score" required>${options.join('')}</select></label><label>${T('Supporting excerpt','المقتطف الداعم')}<select name="ref">${refs.join('')}</select></label></div><label>${T('Reason for this decision','سبب هذا القرار')}<textarea dir="auto" rows="2" name="reason" maxlength="600" required></textarea></label><button type="submit" class="pw-btn">${rec?T('Record faculty decision','تسجيل قرار المُقيّم'):T('Save judgement','حفظ التقييم')}</button></form>`;
        if(history.length)inner+=`<h5>${T('Decision history','سجل القرارات')}</h5><ol class="pw-history">${history.map(h=>`<li><b>${escape(h.before?String(h.before.value)+' → ':'')}${escape(h.after.value)}</b> · ${escape(time(h.at))}<span dir="auto">${escape(h.after.why)}</span></li>`).join('')}</ol>`;
        return section(`domain-${d.id}`,`${V(d.name)} · ${rec?rec.value==='IE'?T('Insufficient evidence','أدلة غير كافية'):rec.value+'/4':T('Awaiting review','بانتظار المراجعة')}`,inner);
      }).join('')}</div>`;
      if(locked)html+=`<aside class="pw-callout"><strong>${T('Faculty released this rehearsal locally','أصدر المُقيّم هذا التقييم محلياً')}</strong><p dir="auto">${escape(session.release.reason)}</p><small>${escape(time(session.release.at))}</small></aside>`;
      else {const hasOpen=session.flags.some(f=>!f.resolution);html+=`<aside class="pw-callout"><h4>${T('Release review','اعتماد المراجعة')}</h4>${note(T('Confirm all seven decisions and resolve every open observation before releasing. This release is recorded on this device. Blackboard grade return requires an approved institutional integration.','أكّد القرارات السبعة وعالج جميع الملاحظات المفتوحة قبل الاعتماد. يُسجّل الاعتماد على هذا الجهاز. ويتطلب إرسال الدرجات إلى بلاكبورد تكاملاً مؤسسياً معتمداً.'))}${sc.reviewed===7&&!hasOpen?`<form data-pw-form="release"><label>${T('Faculty release note','توضيح اعتماد المُقيّم')}<input name="reason" required maxlength="600"></label><button type="submit" class="pw-btn pw-primary">${T('Release local review','اعتماد المراجعة محلياً')}</button></form>`:tag(`${sc.reviewed}/7 · ${T('decisions','قرارات')} / ${session.flags.filter(f=>!f.resolution).length} · ${T('open observations','ملاحظات مفتوحة')}`)}</aside>`;}
      return html;
    }
    function observationPanel() {
      const refs=['session',...availableRefs(session)]; const closed=session.release;
      let body=note(T('A facilitator can enter a live observation or a timestamped replay note. A faculty member then records a disposition. This local prototype tests the review workflow; it supplies no remote invigilator, identity check or automated misconduct score.','يمكن للميسّر تدوين ملاحظة مباشرة أو ملاحظة مرتبطة بوقت في التسجيل، ثم يسجّل المُقيّم قرار المعالجة. يختبر هذا النموذج المحلي سير المراجعة. المراقبة عن بُعد والتحقق من الهوية وكشف المخالفات آلياً خارج نطاقه.'));
      if(!closed)body+=`<form data-pw-form="flag"><div class="pw-duo"><label>${T('When observed','وقت الملاحظة')}<select name="source">${opt('live',T('Live / now','مباشر / الآن'))}${opt('replay',T('Afterward / replay','لاحقاً / إعادة تشغيل'))}</select></label><label>${T('Evidence reference','مرجع الدليل')}<select name="ref">${refs.map(r=>opt(r,refLabel(r))).join('')}</select></label></div><label data-pw-offset hidden>${T('Replay time in seconds','وقت التسجيل بالثواني')}<input type="number" min="0" max="359999" step="1" name="offset" inputmode="numeric"></label><label>${T('What did you see or hear? Use fictional details.','ماذا رأيت أو سمعت؟ استخدم تفاصيل افتراضية.')}<textarea dir="auto" rows="2" name="observation" maxlength="600" required></textarea></label><button class="pw-btn" type="submit">${T('Log observation','تسجيل الملاحظة')}</button></form>`;
      if(session.flags.length)body+=`<ol class="pw-history">${session.flags.map(f=>`<li><b>${f.resolution?T('Resolved','تمت المعالجة'):T('Open for faculty review','مفتوحة لمراجعة المُقيّم')}</b> · ${escape(f.source==='live'?T('Live','مباشر'):T('Replay','إعادة تشغيل'))}${f.offset!=null?' · '+escape(f.offset)+' s':''}<span>${escape(V(TASK_LABELS[f.stage]))} · ${escape(refLabel(f.ref))} · ${escape(time(f.at))}</span><span dir="auto">${escape(f.note)}</span>${f.resolution?`<span dir="auto">${T('Disposition','القرار')} · ${escape(f.resolution.why)}</span>`:`<form data-pw-form="resolve" data-id="${attr(f.id)}"><label>${T('Review and resolution','المراجعة وسبب المعالجة')}<input dir="auto" name="reason" required maxlength="600"></label><button type="submit" class="pw-btn">${T('Resolve observation','معالجة الملاحظة')}</button></form>`}</li>`).join('')}</ol>`;
      return section('observations',`${T('Live & replay observations','ملاحظات مباشرة ومن التسجيل')} · ${session.flags.length}`,body);
    }
    const canCapture=()=>!!(win.isSecureContext && win.navigator.mediaDevices?.getUserMedia && win.MediaRecorder);
    function capturePanel() {
      let b='';
      if(mode==='text') b=note(T('Text-only delivery is active. No media is requested. Switch modes under Language, bandwidth & session time to rehearse recording.','وضع النص فقط مفعّل. لا يتم طلب وسائط. لتجربة التسجيل غيّر الوضع ضمن إعدادات اللغة والاتصال والتوقيت.'));
      else if(!canCapture()) b=note(T('This browser or embedding policy does not support local capture. Continue in text and attach a timestamped observation in the review notes.','لا يدعم المتصفح أو عرضه المضمَّن الالتقاط المحلي. تابع بالنص وأضف ملاحظة مؤقتة في سجل المراجعة.'));
      else if(recording||capturePending||mediaStopping) b=`<div class="pw-capturestate" role="status"><strong>${mediaStopping?T('Finishing recording…','جارٍ إنهاء التسجيل…'):capturePending?T('Waiting for device permission…','بانتظار إذن الجهاز…'):T('Recording on this device','جارٍ التسجيل على هذا الجهاز')}</strong>${el('stop',capturePending?T('Cancel request','إلغاء الطلب'):T('Stop recording','إيقاف التسجيل'))}</div>${recording&&activeKind==='video'?'<video data-pw-live muted autoplay playsinline></video>':''}`;
      else if(!movieUrl)b=note(T('Record a fictional rehearsal for local replay and manual review. Audio is the default. Video is optional. Everyone captured must agree. Download or delete the recording before switching sessions or closing this workshop; no media leaves the device. Limit: five minutes per take.','يمكن تسجيل تدريب افتراضي لإعادة تشغيله ومراجعته يدوياً على الجهاز. الصوت هو الخيار الافتراضي والفيديو اختياري. يجب أن يوافق جميع المشاركين. نزّل التسجيل أو احذفه قبل تغيير الجلسة أو إغلاق التدريب؛ تبقى الوسائط على الجهاز. مدة المقطع القصوى خمس دقائق.'))+`<label class="pw-check"><input type="checkbox" data-pw-change="camera"${mark(withCamera,'checked')}>${T('Include camera video','تضمين فيديو الكاميرا')}</label><label class="pw-check"><input type="checkbox" data-pw-change="consent"${mark(consent,'checked')}>${T('Everyone in this rehearsal consents to local recording for review.','يوافق جميع المشاركين في هذا التدريب على التسجيل المحلي للمراجعة.')}</label>${el('record',T('Start local recording','بدء التسجيل المحلي'),!consent?'disabled':'','pw-primary')}`;
      if(movieUrl)b+=`<div class="pw-playback">${mode==='studio'?`<${activeKind==='video'?'video':'audio'} data-pw-play controls preload="none" playsinline src="${attr(movieUrl)}"></${activeKind==='video'?'video':'audio'}>`:''}<div class="pw-actions">${el('download-recording',T('Download recording','تنزيل التسجيل'))}${el('delete-recording',T('Delete recording','حذف التسجيل'))}</div></div>`;
      if(captureError)b+=`<p role="status" class="pw-alert">${escape(captureError)}</p>`;
      return section('capture',T('Optional session recorder','مسجّل الجلسة الاختياري'),b);
    }
    function controlPanel() {
      let b=note(T('Download the responses, evidence references, coaching exposure, rubric changes, observations and release decision. Reports contain the fictional text entered here. Media uses a separate download.','نزّل الإجابات ومراجع الأدلة والتمارين المستخدمة وتعديلات التقييم والملاحظات وقرار الاعتماد. تتضمن التقارير النص الافتراضي المدخل هنا. وللوسائط تنزيل منفصل.'))+`<div class="pw-actions">${el('json',T('Download JSON','تنزيل JSON'))}${el('csv',T('Download CSV','تنزيل CSV'))}</div>`;
      if(infoConfirm==='reset')b+=`<aside class="pw-alert"><p>${T('Reset this persona’s selected rehearsal on this browser? Download the current report first if you need it.','هل تريد إعادة ضبط التدريب المحدد لهذه الشخصية على هذا المتصفح؟ نزّل التقرير الحالي أولاً إذا كنت بحاجة إليه.')}</p>${el('reset-confirm',T('Confirm reset','تأكيد إعادة الضبط'))} ${el('reset-cancel',T('Keep current record','الاحتفاظ بالسجل الحالي'))}</aside>`;else b+=el('reset',T('Reset this rehearsal','إعادة ضبط هذا التدريب'),'','pw-quiet');
      return section('files',T('Export & manage this rehearsal','تصدير التدريب وإدارته'),b);
    }
    function render() {
      if(dead)return;
      root.lang=lang;root.dir=lang==='ar'?'rtl':'ltr'; root.innerHTML=shell();
      const live=root.querySelector('[data-pw-live]');if(live&&stream)live.srcObject=stream;
    }
    function focusHeading(){root.querySelector('[data-pw-title]')?.focus({preventScroll:true});}
    function navigate(id){if(!STAGES.includes(id))return;stage=id;msg='';infoConfirm='';setTask();render();focusHeading();notify();}
    function download(blob, name) {
      const url=win.URL.createObjectURL(blob), a=doc.createElement('a');a.href=url;a.download=name;doc.body.append(a);a.click();a.remove();win.setTimeout(()=>win.URL.revokeObjectURL(url),2000);
    }
    function forgetMovie(){if(movieUrl)win.URL.revokeObjectURL(movieUrl);movieUrl='';movie=null;}
    function stopCapture(discard=false) {
      captureVersion++;capturePending=false;consent=false;if(stopAt)win.clearTimeout(stopAt);stopAt=0;
      if(recording){const r=recording;if(discard){r.onstop=null;r.ondataavailable=null;recording=null;chunks=[];mediaStopping=false;}else mediaStopping=true;
        if(r.state!=='inactive')try{r.stop();}catch{mediaStopping=false;recording=null;}}
      if(stream){stream.getTracks().forEach(t=>t.stop());stream=null;}if(discard)forgetMovie();capturingSince=0;
    }
    async function startCapture(){
      if(mode!=='studio'||!consent||dead||capturePending||recording||mediaStopping||movieUrl||!canCapture())return;
      const generation=++captureVersion;capturePending=true;captureError='';activeKind=withCamera?'video':'audio';render();
      let acquired;
      try{
        acquired=await win.navigator.mediaDevices.getUserMedia({audio:true,video:withCamera?{width:{ideal:640},height:{ideal:360},frameRate:{ideal:15,max:24}}:false});
        if(dead||generation!==captureVersion||mode!=='studio'){acquired.getTracks().forEach(t=>t.stop());return;}
        stream=acquired;const types=withCamera?['video/webm;codecs=vp8,opus','video/webm','video/mp4']:['audio/webm;codecs=opus','audio/webm','audio/mp4'];
        const type=types.find(m=>win.MediaRecorder.isTypeSupported?.(m));
        const rec=new win.MediaRecorder(stream,type?{mimeType:type,...(withCamera?{videoBitsPerSecond:500000}:{audioBitsPerSecond:64000})}:undefined);
        recording=rec;chunks=[];rec.ondataavailable=e=>{if(e.data?.size)chunks.push(e.data);};
        rec.onerror=()=>{captureError=T('The device interrupted this take. Check the saved portion or continue with text.','قاطع الجهاز التسجيل. تحقق من الجزء المحفوظ أو تابع بالنص.');stopCapture();render();};
        rec.onstop=()=>{if(dead || rec!==recording)return;const pieces=chunks;chunks=[];if(stream){stream.getTracks().forEach(t=>t.stop());stream=null;}if(stopAt)win.clearTimeout(stopAt);stopAt=0;recording=null;mediaStopping=false;capturePending=false;capturingSince=0;consent=false;
          if(pieces.length){movie=new win.Blob(pieces,{type:rec.mimeType||pieces[0].type});movieUrl=win.URL.createObjectURL(movie);msg=T('Recording is ready for local replay or download.','التسجيل جاهز لإعادة التشغيل أو التنزيل محلياً.');}else captureError=T('No media was captured. You can retry or continue in text.','لم يتم التقاط وسائط. يمكنك المحاولة مجدداً أو المتابعة بالنص.');render();};
        rec.start(1000);capturePending=false;capturingSince=Date.now();stopAt=win.setTimeout(()=>{stopCapture();render();},300000);render();
      }catch{if(acquired)acquired.getTracks().forEach(t=>t.stop());if(generation!==captureVersion||dead)return;recording=null;stream=null;capturePending=false;consent=false;captureError=T('Recording could not start. Device permission or embedded-page access may be unavailable. Continue with the text rehearsal.','تعذّر بدء التسجيل. قد لا يتوفر إذن الجهاز أو صلاحية الالتقاط للصفحة المضمّنة. تابع التدريب بالنص.');render();}
    }
    function chooseRun(next){if(!['practice','example'].includes(next)||next===run)return;stopCapture(true);run=next;setPrefs();session=getSession();memory.set(key(persona,run),session);setTask();captureError='';infoConfirm='';msg='';detailsOpen=new Set();render();focusHeading();notify();}
    function field(form,name){return form.elements.namedItem(name)?.value||'';}
    function alert(t){msg=t;const status=root.querySelector('.pw-status');if(status){status.textContent=t;status.scrollIntoView?.({block:'nearest'});}}
    function draft(form){const phase=phaseForStage();if(!phase||session[phase+'At'])return;const v={text:field(form,'answer'),ref:field(form,'ref'),challenge:field(form,'challenge')};change(s=>{s.drafts[phase][taskId]=v;return true;},'',false);}
    function onInput(e){const form=e.target.closest('[data-pw-form="answer"]');if(form)draft(form);}
    function onChange(e){
      const control=e.target, action=control.dataset.pwChange;
      if(action==='lang'){lang=control.value==='ar'?'ar':'en';setPrefs();msg='';render();notify();return;}
      if(action==='mode'){const next=control.value==='studio'?'studio':'text';if(next!==mode){if(next==='text'){stopCapture(false);if(movieUrl)msg=T('Your local take can still be downloaded or deleted below.','لا يزال بإمكانك تنزيل التسجيل المحلي أو حذفه أدناه.');}mode=next;setPrefs();render();notify();}return;}
      if(action==='run'){chooseRun(control.value);return;}
      if(action==='consent'){consent=!!control.checked;const start=root.querySelector('[data-pw-act="record"]');if(start)start.disabled=!consent;return;}
      if(action==='camera'){withCamera=!!control.checked;return;}
      const form=control.closest('form');if(!form)return;
      if(form.dataset.pwForm==='flag'&&control.name==='source'){const offset=form.querySelector('[data-pw-offset]');offset.hidden=control.value!=='replay';offset.querySelector('input').required=!offset.hidden;return;}
      if(form.dataset.pwForm==='answer'&&control.name==='ref'){draft(form);const prompt=form.querySelector('[data-pw-prompt]');if(prompt)prompt.textContent=control.value==='unverified'?T('Name the missing record and who could verify it.','حدّد السجل الناقص ومن يمكنه التحقق منه.'):T('Explain what the selected source can establish and what would independently verify it.','بيّن ما الذي يثبته المصدر المحدد وكيف يمكن التحقق منه بصورة مستقلة.');}
    }
    function onSubmit(e){const f=e.target.closest('form[data-pw-form]');if(!f)return;e.preventDefault();if(!f.checkValidity()){f.reportValidity();return;}
      const a=f.dataset.pwForm;
      if(a==='answer'){const phase=phaseForStage(), ok=change(s=>saveAnswer(s,phase,taskId,field(f,'answer'),lang,field(f,'ref'),field(f,'challenge')),'',false);if(ok){setTask();msg=T('Response saved.','حُفظت الإجابة.');render();focusHeading();notify();}else alert(T('Enter a response and complete the evidence challenge where shown.','أدخل إجابة وأكمل سؤال التحقق من الدليل عند ظهوره.'));return;}
      if(a==='work'){if(change(s=>recordWork(s,[...f.querySelectorAll('input[name="record"]:checked')].map(x=>x.value)),'',false))navigate('debrief');return;}
      if(a==='rate'){const val=field(f,'score'), scoreValue=val==='IE'?val:Number(val);if(!change(s=>moderate(s,f.dataset.id,scoreValue,field(f,'ref'),field(f,'reason'),'faculty',lang),T('Faculty decision recorded.','سُجّل قرار المُقيّم.')))alert(T('Select a supporting excerpt and enter a reason. Use “Insufficient evidence” when no excerpt supports a band.','اختر مقتطفاً داعماً وأدخل السبب. استخدم «أدلة غير كافية» عندما لا يدعم مقتطف تحديد المستوى.'));return;}
      if(a==='flag'){const src=field(f,'source');const offset=src==='replay'?Number(field(f,'offset')):capturingSince?Math.floor((Date.now()-capturingSince)/1000):null;
        if(!change(s=>addFlag(s,stage,src,field(f,'ref'),field(f,'observation'),offset),T('Observation saved for faculty review.','حُفظت الملاحظة لمراجعة المُقيّم.')))alert(T('Enter the observation and, for a replay, its time in seconds.','أدخل الملاحظة ووقتها بالثواني عند مراجعة التسجيل.'));return;}
      if(a==='resolve'){if(!change(s=>resolveFlag(s,f.dataset.id,field(f,'reason')),T('Observation resolved.','تمت معالجة الملاحظة.')))alert(T('Enter a resolution reason.','أدخل سبب المعالجة.'));return;}
      if(a==='release'){if(!change(s=>release(s,field(f,'reason')),T('Local review released.','اعتُمدت المراجعة محلياً.')))alert(T('Complete the seven judgements, resolve open observations and enter a release note.','أكمل الأحكام السبعة وعالج الملاحظات المفتوحة وأدخل ملاحظة الاعتماد.'));}
    }
    function onClick(e){const b=e.target.closest('[data-pw-act]');if(!b||!root.contains(b)||b.disabled)return;const a=b.dataset.pwAct,id=b.dataset.id;
      if(a==='stage'){navigate(id);return;}if(a==='task'){if(byId(id)){taskId=id;msg='';render();root.querySelector('.pw-question h4')?.scrollIntoView?.({block:'nearest'});}return;}
      if(a==='lock'){const phase=phaseForStage();if(change(s=>lock(s,phase),'',false))navigate(phase==='pre'?'placement':'review');else alert(T('Save each edited answer before locking the record.','احفظ كل إجابة معدّلة قبل تثبيت السجل.'));return;}
      if(a==='example'){chooseRun('example');return;}
      if(a==='coach'){if(byId(id)&&session.preAt&&!session.release)change(s=>{if(!s.coaching.some(c=>c.id===id))s.coaching.push({id,at:stamp(),lang});return true;},T('Practice prompt opened after baseline lock.','فُتح التمرين بعد تثبيت التقييم القبلي.'));return;}
      if(a==='record'){startCapture();return;}if(a==='stop'){stopCapture();render();return;}
      if(a==='download-recording'&&movie){const ext=movie.type.includes('mp4')?(activeKind==='video'?'mp4':'m4a'):movie.type.includes('ogg')?'ogg':'webm';download(movie,`${persona}-rehearsal-${session.id}.${ext}`);return;}
      if(a==='delete-recording'){forgetMovie();consent=false;msg=T('Local recording deleted.','حُذف التسجيل المحلي.');render();return;}
      if(a==='csv'||a==='json'){const data=a==='csv'?reportCsv(session):JSON.stringify(exportRecord(session),null,2);download(new win.Blob([data],{type:a==='csv'?'text/csv;charset=utf-8':'application/json;charset=utf-8'}),`${persona}-${run}-${session.id}.${a}`);return;}
      if(a==='reset'){infoConfirm='reset';render();return;}if(a==='reset-cancel'){infoConfirm='';render();return;}
      if(a==='reset-confirm'){stopCapture(true);corrupt=false;blockWrites=false;infoConfirm='';const next=run==='example'?seeded(persona,lang):fresh(persona);if(write(next,true)){stage=run==='example'?'review':'baseline';setTask();detailsOpen=new Set();msg=T('This rehearsal has been reset.','أُعيد ضبط هذا التدريب.');render();focusHeading();notify();}}
    }
    function trackDetail(e){const div=e.target;if(!div.matches?.('details[data-pw-detail]')||!root.contains(div))return;if(div.open)detailsOpen.add(div.dataset.pwDetail);else detailsOpen.delete(div.dataset.pwDetail);}
    function onStorage(e){if(e.key!==key(persona,run)||!e.newValue||dead)return;try{const next=JSON.parse(e.newValue);if(validRecord(next,persona,run)&&(next.id!==session.id||next.rev>session.rev)){session=next;memory.set(key(persona,run),next);setTask();msg=T('Updated from another tab.','تم التحديث من تبويب آخر.');render();notify();}}catch{/* Ignore unrelated or malformed external changes. */}}
    function destroy(){if(dead)return;dead=true;stopCapture(true);observer?.disconnect();win.removeEventListener('storage',onStorage);win.removeEventListener('pagehide',destroy);openDialog?.removeEventListener('close',destroy);root.removeEventListener('click',onClick);root.removeEventListener('change',onChange);root.removeEventListener('input',onInput);root.removeEventListener('submit',onSubmit);root.removeEventListener('toggle',trackDetail,true);root.remove();active.delete(container);}
    session=getSession();memory.set(key(persona,run),session);stage=stage||session.stage;setTask();
    root.addEventListener('click',onClick);root.addEventListener('change',onChange);root.addEventListener('input',onInput);root.addEventListener('submit',onSubmit);root.addEventListener('toggle',trackDetail,true);
    win.addEventListener('storage',onStorage);win.addEventListener('pagehide',destroy);openDialog=container.closest('dialog');openDialog?.addEventListener('close',destroy);
    if(win.MutationObserver){observer=new win.MutationObserver(()=>{if(!root.isConnected)destroy();});observer.observe(doc.documentElement,{childList:true,subtree:true});}
    const handle={destroy,navigate,setLanguage(code){lang=code==='ar'?'ar':'en';setPrefs();render();notify();},setMode(next){if(next==='text')stopCapture();mode=next==='studio'?'studio':'text';setPrefs();render();notify();},getReport(){return JSON.parse(JSON.stringify(exportRecord(session)));}};
    active.set(container,handle);render();return handle;
  }
  if(typeof window!=='undefined')window.PilotWorkshop=Object.freeze({open});
  if(typeof module!=='undefined'&&module.exports)module.exports={PERSONAS,DOMAINS,TASKS,ANCHORS,fresh,allowedStage,saveAnswer,lock,recordWork,availableRefs,moderate,addFlag,resolveFlag,release,score,seeded,validRecord,exportRecord,reportCsv,csvCell,open};

})();
