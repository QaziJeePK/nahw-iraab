import { useState, useCallback, useEffect } from "react";

const T = {
  en: {
    dir: "ltr",
    appTitle: "Arabic Nahw I'rāb System",
    appSubtitle: "Classical Grammar Training for Madarsa Students",
    bismillah: "﷽",
    footer: "Nahw I'rāb System — Classical Arabic Grammar for Seminary Students",
    nav: { levels: "Levels", student: "Student Dashboard", teacher: "Teacher Panel" },
    levels: { locked: "Locked", required: "Required accuracy", passed: "✓ Passed", quranicNote: "Includes Qur'anic verses", more: "...and more" },
    exam: { question: "Question", of: "of", correct: "Correct", parseInstruction: "Parse the following sentence", classifyInstruction: "Classify the following word", mcInstruction: "Choose the correct answer", selectWord: "Select a word to parse", grammaticalRole: "Grammatical Role", caseState: "Case State", caseSign: "Case Sign", choose: "— Choose —", verify: "Check Answer", next: "Next Question →", showResults: "View Results", correctAnswer: "✓ Correct!", wrongAnswer: "✗ Correct answer:", correctParsing: "Correct I'rāb:", quranicLabel: "Qur'ānic Verse" },
    result: { excellent: "Excellent! You have passed", failed: "You did not reach the required accuracy", retryMsg: ". Please review the topics again.", summary: "Performance Summary", totalQ: "Total Questions", correctA: "Correct Answers", errors: "Errors", accuracy: "Accuracy", resultLabel: "Result", pass: "Pass", fail: "Fail", mistakeTitle: "Error Details", enterName: "Enter student name for certificate", showCert: "View Certificate", nextLevel: "Next Level", retry: "Retry", back: "Back" },
    cert: { title: "Level Completion Certificate", subtitle: "Nahw I'rāb Classical Grammar System", body1: "This certifies that the student", body2: "has successfully completed", body3: "with an accuracy of", date: "Date:", print: "Print Certificate", backBtn: "Back to Levels" },
    student: { title: "Student Progress Dashboard", stats: "General Statistics", passedLevels: "Levels Passed", avgAccuracy: "Average Accuracy", currentLevel: "Current Level", level: "Level", weak: "Topics Needing Review", noWeak: "Excellent! No weak areas found.", progress: "Level Progress" },
    teacher: { title: "Teacher Panel", addTitle: "Add Custom Training Sentence", sentenceLabel: "Arabic Sentence", sentencePlaceholder: "Write the sentence here...", levelLabel: "Appropriate Level", noteLabel: "Teacher Note (optional)", notePlaceholder: "Note...", addBtn: "Add Sentence", addedBtn: "✓ Added", addedTitle: "Added Sentences", analyticsTitle: "Class Analytics", students: "students", avg: "Average:" },
    levelTitles: [{ title: "Foundations of Kalām", sub: "Level One" },{ title: "Verbal Sentences", sub: "Level Two" },{ title: "The ʿAwāmil (Governors)", sub: "Level Three" },{ title: "Mansūbāt (Accusatives)", sub: "Level Four" },{ title: "Advanced Structures", sub: "Level Five" },{ title: "Advanced Classical Parsing", sub: "Level Six" }],
    topics: [["Word Classes (Noun/Verb/Particle)","Nominal Sentence","Mubtadaʾ & Khabar","Signs of Rafʿ","Basic I'rāb States"],["Verbal Sentence","Fāʿil (Subject)","Mafʿūl bihi (Object)","Verb Types","Jazm Particles","Hidden Subject"],["Kāna & Sisters","Inna & Sisters","Prepositions","Quasi-Sentence","Majrūr Noun"],["Absolute Object","Adverbial Object","Causative Object","Ḥāl","Tamyīz","Exception"],["Naʿt & Manʿūt","Badal","ʿAtf","Tawkīd","Five Nouns","Dual","Sound Masc. Plural"],["Sentences with I'rāb Position","Conditional Particles","Diptotes","Ishtighal","Tanāzuʿ"]],
    roles: ["Mubtadaʾ (Subject)","Khabar (Predicate)","Fāʿil (Doer)","Mafʿūl bihi (Object)","Past Verb","Present Verb","Imperative Verb","Jazm Particle","Nāsikh Verb","Ism Kāna","Khabar Kāna","Emphatic Particle (Inna)","Ism Inna","Khabar Inna","Preposition","Majrūr Noun","Mafʿūl Muṭlaq","Ẓarf Zamān (Time Adverb)","Ẓarf Makān (Place Adverb)","Exception Particle","Mustathnā","Naʿt (Adjective)","Dual Subject","Ishtighal Object","Muḍāf Ilayhi","Conditional Particle","Conditional Verb","Jawāb Sharṭ","Diptote Subject","Verb+Subject+Object"],
    cases: ["Marfūʿ (Nominative)","Manṣūb (Accusative)","Majrūr (Genitive)","Majzūm (Jussive)","Mabnī (Indeclinable)"],
    signs: ["Ḍamma (ـُ)","Fatḥa (ـَ)","Kasra (ـِ)","Sukūn (ـْ)","Alif (ا)","Yāʾ (ي)","Wāw (و)","Dropping of Nūn","Opening (Fatḥ)"],
  },
  ur: {
    dir: "rtl",
    appTitle: "عربی نحو اعراب سسٹم",
    appSubtitle: "مدرسہ طلباء کے لیے کلاسیکی نحو تربیتی نظام",
    bismillah: "﷽",
    footer: "نحو اعراب سسٹم — دینی مدارس کے طلباء کے لیے کلاسیکی عربی گرامر",
    nav: { levels: "مستویات", student: "طالب علم ڈیش بورڈ", teacher: "استاذ پینل" },
    levels: { locked: "مقفل", required: "مطلوبہ درستگی", passed: "✓ کامیاب", quranicNote: "قرآنی آیات شامل ہیں", more: "...اور مزید" },
    exam: { question: "سوال", of: "میں سے", correct: "درست", parseInstruction: "درج ذیل جملے کا اعراب کریں", classifyInstruction: "درج ذیل کلمے کی قسم بتائیں", mcInstruction: "درست جواب منتخب کریں", selectWord: "اعراب کے لیے کلمہ منتخب کریں", grammaticalRole: "نحوی موقع", caseState: "اعرابی حالت", caseSign: "اعراب کی علامت", choose: "— منتخب کریں —", verify: "جواب جانچیں", next: "اگلا سوال ←", showResults: "نتائج دیکھیں", correctAnswer: "✓ درست جواب!", wrongAnswer: "✗ درست جواب:", correctParsing: "درست اعراب:", quranicLabel: "آیتِ کریمہ" },
    result: { excellent: "شاباش! آپ نے کامیابی سے", failed: "آپ مطلوبہ درستگی حاصل نہ کر سکے", retryMsg: "۔ براہ کرم ابواب دوبارہ پڑھیں۔", summary: "کارکردگی کا خلاصہ", totalQ: "کل سوالات", correctA: "درست جوابات", errors: "غلطیاں", accuracy: "درستگی کی شرح", resultLabel: "نتیجہ", pass: "پاس", fail: "فیل", mistakeTitle: "غلطیوں کی تفصیل", enterName: "شہادت نامے کے لیے طالب علم کا نام لکھیں", showCert: "شہادت نامہ دیکھیں", nextLevel: "اگلا مستوی", retry: "دوبارہ کوشش", back: "واپس" },
    cert: { title: "مستوی مکمل کرنے کا شہادت نامہ", subtitle: "نحو اعراب کلاسیکی نظام", body1: "اس سند کے ذریعے تصدیق کی جاتی ہے کہ طالب علم", body2: "نے کامیابی سے مکمل کیا", body3: "درستگی کی شرح کے ساتھ", date: "تاریخ:", print: "شہادت نامہ پرنٹ کریں", backBtn: "مستویات پر واپس" },
    student: { title: "طالب علم پیشرفت ڈیش بورڈ", stats: "عمومی اعداد و شمار", passedLevels: "مکمل مستویات", avgAccuracy: "اوسط درستگی", currentLevel: "موجودہ مستوی", level: "مستوی", weak: "مراجعت کے محتاج موضوعات", noWeak: "بہترین! کوئی کمزور موضوع نہیں۔", progress: "مستویات میں پیشرفت" },
    teacher: { title: "استاذ پینل", addTitle: "مخصوص تربیتی جملہ شامل کریں", sentenceLabel: "عربی جملہ", sentencePlaceholder: "یہاں جملہ لکھیں...", levelLabel: "مناسب مستوی", noteLabel: "استاذ کا نوٹ (اختیاری)", notePlaceholder: "نوٹ...", addBtn: "جملہ شامل کریں", addedBtn: "✓ شامل ہو گیا", addedTitle: "شامل کردہ جملے", analyticsTitle: "جماعت کے اعداد و شمار", students: "طلباء", avg: "اوسط:" },
    levelTitles: [{ title: "کلام کی بنیادیں", sub: "پہلا مستوی" },{ title: "فعلیہ جملہ", sub: "دوسرا مستوی" },{ title: "نحوی عوامل", sub: "تیسرا مستوی" },{ title: "منصوبات", sub: "چوتھا مستوی" },{ title: "اعلیٰ تراکیب", sub: "پانچواں مستوی" },{ title: "اعلیٰ کلاسیکی اعراب", sub: "چھٹا مستوی" }],
    topics: [["اقسام الکلمہ (اسم، فعل، حرف)","جملہ اسمیہ","مبتداء و خبر","رفع کی علامات","اعراب کی حالتیں"],["جملہ فعلیہ","فاعل","مفعول بہ","افعال کی اقسام","ادوات جزم","فاعل مستتر"],["کان و اخواتها","ان و اخواتها","حروف جارہ","شبہ جملہ","اسم مجرور"],["مفعول مطلق","مفعول فیہ","مفعول لأجلہ","حال","تمییز","استثناء"],["نعت و منعوت","بدل","عطف","توکید","اسماء خمسہ","مثنیٰ","جمع مذکر سالم"],["محل اعراب والے جملے","ادوات شرط","ممنوع من الصرف","اشتغال","تنازع"]],
    roles: ["مبتداء","خبر","فاعل","مفعول بہ","فعل ماضی","فعل مضارع","فعل امر","حرف جازم","فعل ناسخ","اسم کان","خبر کان","حرف توکید (ان)","اسم ان","خبر ان","حرف جر","اسم مجرور","مفعول مطلق","ظرف زمان","ظرف مکان","حرف استثناء","مستثنیٰ","نعت","فاعل مثنیٰ","مفعول اشتغال","مضاف الیہ","حرف شرط","فعل شرط","جواب شرط","فاعل ممنوع من الصرف","فعل+فاعل+مفعول"],
    cases: ["مرفوع","منصوب","مجرور","مجزوم","مبنی"],
    signs: ["ضمہ (ـُ)","فتحہ (ـَ)","کسرہ (ـِ)","سکون (ـْ)","الف (ا)","یاء (ي)","واو (و)","نون کا حذف","فتح"],
  },
  ar: {
    dir: "rtl",
    appTitle: "نظام الإعراب النحوي",
    appSubtitle: "منظومة تعليمية لعلم النحو الكلاسيكي",
    bismillah: "﷽",
    footer: "نظام الإعراب النحوي — منظومة تعليمية لطلاب المدارس الشرعية",
    nav: { levels: "المستويات", student: "لوحة الطالب", teacher: "لوحة المعلم" },
    levels: { locked: "مقفل", required: "الدقة المطلوبة", passed: "✓ تمت بنجاح", quranicNote: "يشمل آيات قرآنية كريمة", more: "...وأكثر" },
    exam: { question: "السؤال", of: "من", correct: "الصواب", parseInstruction: "أَعرب الجملة التالية", classifyInstruction: "صنّف الكلمة التالية", mcInstruction: "اختر الإجابة الصحيحة", selectWord: "اختر كلمة لإعرابها", grammaticalRole: "الموقع الإعرابي", caseState: "حالة الإعراب", caseSign: "علامة الإعراب", choose: "— اختر —", verify: "تحقق من الإجابة", next: "السؤال التالي →", showResults: "عرض النتائج", correctAnswer: "✓ إجابة صحيحة", wrongAnswer: "✗ الإجابة الصحيحة:", correctParsing: "الإعراب الصحيح:", quranicLabel: "آيةٌ كريمة" },
    result: { excellent: "أحسنتَ! لقد اجتزتَ", failed: "لم تبلغ الدقة المطلوبة", retryMsg: "۔ يُنصح بمراجعة الأبواب مرةً أخرى", summary: "ملخص الأداء", totalQ: "الأسئلة الكلية", correctA: "الإجابات الصحيحة", errors: "الأخطاء", accuracy: "نسبة الدقة", resultLabel: "النتيجة", pass: "ناجح", fail: "راسب", mistakeTitle: "مواضع الخطأ", enterName: "أدخل اسم الطالب للشهادة", showCert: "عرض الشهادة", nextLevel: "إلى المستوى التالي", retry: "إعادة المحاولة", back: "العودة" },
    cert: { title: "شهادة إتمام المستوى", subtitle: "نظام الإعراب النحوي الكلاسيكي", body1: "يُشهد بموجب هذه الوثيقة أن الطالب", body2: "قد أتمّ بنجاح", body3: "بدقةٍ بلغت", date: "التاريخ:", print: "طباعة الشهادة", backBtn: "العودة للمستويات" },
    student: { title: "لوحة متابعة الطالب", stats: "الإحصاءات العامة", passedLevels: "المستويات المُجتازة", avgAccuracy: "متوسط الدقة", currentLevel: "المستوى الحالي", level: "المستوى", weak: "المواضع التي تحتاج مراجعة", noWeak: "ممتاز! لا توجد مواضع ضعف", progress: "التقدم في المستويات" },
    teacher: { title: "لوحة المعلم", addTitle: "إضافة جملة مخصصة للتدريب", sentenceLabel: "الجملة العربية", sentencePlaceholder: "اكتب الجملة هنا...", levelLabel: "المستوى المناسب", noteLabel: "ملاحظة المعلم (اختياري)", notePlaceholder: "ملاحظة...", addBtn: "إضافة الجملة", addedBtn: "✓ تمت الإضافة", addedTitle: "الجمل المضافة", analyticsTitle: "إحصاءات الفصل الدراسي", students: "طالب", avg: "متوسط:" },
    levelTitles: [{ title: "أسس الكلام", sub: "المستوى الأول" },{ title: "الجملة الفعلية", sub: "المستوى الثاني" },{ title: "العوامل النحوية", sub: "المستوى الثالث" },{ title: "المنصوبات", sub: "المستوى الرابع" },{ title: "التراكيب المتقدمة", sub: "المستوى الخامس" },{ title: "الإعراب الكلاسيكي المتقدم", sub: "المستوى السادس" }],
    topics: [["أقسام الكلمة","الجملة الاسمية","المبتدأ والخبر","علامات الرفع","حالات الإعراب الأساسية"],["الجملة الفعلية","الفاعل","المفعول به","الأفعال","أدوات الجزم","الفاعل المستتر"],["كان وأخواتها","إن وأخواتها","الحروف الجارة","شبه الجملة","الاسم المجرور"],["المفعول المطلق","المفعول فيه","المفعول لأجله","الحال","التمييز","الاستثناء"],["النعت والمنعوت","البدل","العطف","التوكيد","الأسماء الخمسة","المثنى","جمع المذكر السالم"],["الجمل ذات المحل","أدوات الشرط","الممنوع من الصرف","الاشتغال","التنازع"]],
    roles: ["مبتدأ","خبر","فاعل","مفعول به","فعل ماضٍ","فعل مضارع","فعل أمر","أداة جزم","فعل ناسخ","اسم كان","خبر كان","حرف توكيد ونصب","اسم إن","خبر إن","حرف جر","اسم مجرور","مفعول مطلق","مفعول فيه (ظرف زمان)","مفعول فيه (ظرف مكان)","أداة استثناء","مستثنى","نعت","فاعل مثنى","مفعول به (اشتغال)","مضاف إليه","أداة شرط جازمة","فعل الشرط","جواب الشرط","فاعل ممنوع من الصرف","فعل وفاعل ومفعول به"],
    cases: ["مرفوع","منصوب","مجرور","مجزوم","مبني"],
    signs: ["الضمة","الفتحة","الكسرة","السكون","الألف","الياء","الواو","حذف النون","الفتح"],
  },
};

const QB = {
  1: [
    { id:"1-1", sentence:"العِلْمُ نُورٌ", type:"parsing", words:[
      { word:"العِلْمُ", role:"مبتدأ", case:"مرفوع", sign:"الضمة", exp:{ar:"مبتدأ مرفوع وعلامة رفعه الضمة الظاهرة",ur:"مبتدا مرفوع، علامت ضمہ ظاہرہ",en:"Mubtadaʾ, nominative, marked by visible Ḍamma"} },
      { word:"نُورٌ", role:"خبر", case:"مرفوع", sign:"الضمة", exp:{ar:"خبر مرفوع وعلامة رفعه الضمة الظاهرة",ur:"خبر مرفوع، علامت ضمہ ظاہرہ",en:"Khabar (predicate), nominative, visible Ḍamma"} },
    ]},
    { id:"1-2", sentence:"الطَّالِبُ مُجْتَهِدٌ", type:"parsing", words:[
      { word:"الطَّالِبُ", role:"مبتدأ", case:"مرفوع", sign:"الضمة", exp:{ar:"مبتدأ مرفوع بالضمة",ur:"مبتدا مرفوع بالضمہ",en:"Mubtadaʾ, nominative by Ḍamma"} },
      { word:"مُجْتَهِدٌ", role:"خبر", case:"مرفوع", sign:"الضمة", exp:{ar:"خبر مرفوع بالضمة",ur:"خبر مرفوع بالضمہ",en:"Khabar, nominative by Ḍamma"} },
    ]},
    { id:"1-3", sentence:"مَا نَوْعُ كَلِمَةِ: كَتَبَ", type:"classify", answer:"فعل", options:["اسم","فعل","حرف"], exp:{ar:"كَتَبَ فعلٌ ماضٍ دلّ على حدثٍ مقترنٍ بزمن",ur:"کَتَبَ فعل ماضی ہے",en:"كَتَبَ is a past verb; verbs denote an action tied to time"} },
    { id:"1-4", sentence:"مَا نَوْعُ كَلِمَةِ: مِنْ", type:"classify", answer:"حرف", options:["اسم","فعل","حرف"], exp:{ar:"مِن حرف جر لا يستقل بالمعنى",ur:"مِن حرف جر ہے",en:"مِن is a preposition (particle); particles have no independent meaning"} },
    { id:"1-5", sentence:"الكِتَابُ مُفِيدٌ", type:"parsing", words:[
      { word:"الكِتَابُ", role:"مبتدأ", case:"مرفوع", sign:"الضمة", exp:{ar:"مبتدأ مرفوع بالضمة",ur:"مبتدا مرفوع بالضمہ",en:"Mubtadaʾ, nominative by Ḍamma"} },
      { word:"مُفِيدٌ", role:"خبر", case:"مرفوع", sign:"الضمة", exp:{ar:"خبر مرفوع بالضمة",ur:"خبر مرفوع بالضمہ",en:"Khabar, nominative by Ḍamma"} },
    ]},
    { id:"1-6", sentence:"مَا نَوْعُ كَلِمَةِ: مَسْجِدٌ", type:"classify", answer:"اسم", options:["اسم","فعل","حرف"], exp:{ar:"مسجدٌ اسمٌ يقبل التنوين وأل التعريف",ur:"مسجد اسم ہے، تنوین اور ال قبول کرتا ہے",en:"مسجد is a noun; nouns accept tanwīn and the definite article ال"} },
    { id:"1-7", sentence:"ما حالة الفاعل من الإعراب دائماً؟", type:"mc", answer:"مرفوع", options:["مرفوع","منصوب","مجرور","مجزوم"], exp:{ar:"الفاعل مرفوع دائماً بالضمة أو ما ينوب عنها",ur:"فاعل ہمیشہ مرفوع ہوتا ہے",en:"The Fāʿil is always nominative (Marfūʿ), signed by Ḍamma or its substitute"} },
    { id:"1-8", sentence:"ما علامة رفع الاسم المفرد الصحيح الآخر؟", type:"mc", answer:"الضمة", options:["الضمة","الفتحة","الكسرة","السكون"], exp:{ar:"علامة رفع الاسم المفرد الصحيح الآخر هي الضمة الظاهرة",ur:"صحیح آخر مفرد اسم کی علامت رفع ظاہر ضمہ ہے",en:"The Rafʿ sign for a sound singular noun is the visible Ḍamma"} },
    { id:"1-9", sentence:"المَدِينَةُ جَمِيلَةٌ", type:"parsing", words:[
      { word:"المَدِينَةُ", role:"مبتدأ", case:"مرفوع", sign:"الضمة", exp:{ar:"مبتدأ مرفوع بالضمة",ur:"مبتدا مرفوع بالضمہ",en:"Mubtadaʾ, nominative by Ḍamma"} },
      { word:"جَمِيلَةٌ", role:"خبر", case:"مرفوع", sign:"الضمة", exp:{ar:"خبر مرفوع بالضمة",ur:"خبر مرفوع بالضمہ",en:"Khabar, nominative by Ḍamma"} },
    ]},
    { id:"1-10", sentence:"ما الجزء الذي لا يدخله الإعراب؟", type:"mc", answer:"الحرف", options:["الاسم","الفعل المضارع","الحرف","المبتدأ"], exp:{ar:"الحرف مبنيٌّ دائماً فلا يتغير آخره بتغير موضعه",ur:"حرف ہمیشہ مبنی ہوتا ہے",en:"Particles are always Mabnī (indeclinable); their ending never changes"} },
  ],
  2: [
    { id:"2-1", sentence:"كَتَبَ الطَّالِبُ الدَّرْسَ", type:"parsing", words:[
      { word:"كَتَبَ", role:"فعل ماضٍ", case:"مبني", sign:"الفتح", exp:{ar:"فعل ماضٍ مبني على الفتح",ur:"فعل ماضی فتح پر مبنی",en:"Past verb, indeclinable on Fatḥ"} },
      { word:"الطَّالِبُ", role:"فاعل", case:"مرفوع", sign:"الضمة", exp:{ar:"فاعل مرفوع وعلامة رفعه الضمة",ur:"فاعل مرفوع بالضمہ",en:"Fāʿil, nominative by Ḍamma"} },
      { word:"الدَّرْسَ", role:"مفعول به", case:"منصوب", sign:"الفتحة", exp:{ar:"مفعول به منصوب وعلامة نصبه الفتحة",ur:"مفعول بہ منصوب بالفتحہ",en:"Mafʿūl bihi, accusative by Fatḥa"} },
    ]},
    { id:"2-2", sentence:"يَقْرَأُ الشَّيْخُ الكِتَابَ", type:"parsing", words:[
      { word:"يَقْرَأُ", role:"فعل مضارع", case:"مرفوع", sign:"الضمة", exp:{ar:"فعل مضارع مرفوع لتجرده من النواصب والجوازم",ur:"فعل مضارع مرفوع",en:"Present verb, nominative — free of Nāṣib and Jāzim"} },
      { word:"الشَّيْخُ", role:"فاعل", case:"مرفوع", sign:"الضمة", exp:{ar:"فاعل مرفوع بالضمة",ur:"فاعل مرفوع بالضمہ",en:"Fāʿil, nominative by Ḍamma"} },
      { word:"الكِتَابَ", role:"مفعول به", case:"منصوب", sign:"الفتحة", exp:{ar:"مفعول به منصوب بالفتحة",ur:"مفعول بہ منصوب بالفتحہ",en:"Mafʿūl bihi, accusative by Fatḥa"} },
    ]},
    { id:"2-3", sentence:"لَمْ يَذْهَبِ الطَّالِبُ", type:"parsing", words:[
      { word:"لَمْ", role:"أداة جزم", case:"مبني", sign:"السكون", exp:{ar:"حرف جزم ونفي مبني على السكون",ur:"حرف جازم و نافی، سکون پر مبنی",en:"Jazm particle of negation, indeclinable on Sukūn"} },
      { word:"يَذْهَبْ", role:"فعل مضارع مجزوم", case:"مجزوم", sign:"السكون", exp:{ar:"فعل مضارع مجزوم بلم وعلامة جزمه السكون",ur:"فعل مضارع مجزوم بلم، علامت سکون",en:"Present verb jussive by لم, marked by Sukūn"} },
      { word:"الطَّالِبُ", role:"فاعل", case:"مرفوع", sign:"الضمة", exp:{ar:"فاعل مرفوع بالضمة",ur:"فاعل مرفوع بالضمہ",en:"Fāʿil, nominative by Ḍamma"} },
    ]},
    { id:"2-4", sentence:"ما حالة المفعول به من الإعراب؟", type:"mc", answer:"منصوب", options:["مرفوع","منصوب","مجرور","مجزوم"], exp:{ar:"المفعول به منصوبٌ دائماً وعلامة نصبه الفتحة",ur:"مفعول بہ ہمیشہ منصوب، علامت فتحہ",en:"Mafʿūl bihi is always Manṣūb (accusative), signed by Fatḥa or its substitute"} },
    { id:"2-5", sentence:"فَهِمَ الطُّلَّابُ الشَّرْحَ", type:"parsing", words:[
      { word:"فَهِمَ", role:"فعل ماضٍ", case:"مبني", sign:"الفتح", exp:{ar:"فعل ماضٍ مبني على الفتح",ur:"فعل ماضی فتح پر مبنی",en:"Past verb, indeclinable on Fatḥ"} },
      { word:"الطُّلَّابُ", role:"فاعل", case:"مرفوع", sign:"الضمة", exp:{ar:"فاعل مرفوع بالضمة",ur:"فاعل مرفوع بالضمہ",en:"Fāʿil, nominative by Ḍamma"} },
      { word:"الشَّرْحَ", role:"مفعول به", case:"منصوب", sign:"الفتحة", exp:{ar:"مفعول به منصوب بالفتحة",ur:"مفعول بہ منصوب بالفتحہ",en:"Mafʿūl bihi, accusative by Fatḥa"} },
    ]},
  ],
  3: [
    { id:"3-1", sentence:"كَانَ الطَّالِبُ مُجْتَهِداً", type:"parsing", words:[
      { word:"كَانَ", role:"فعل ناسخ", case:"مبني", sign:"الفتح", exp:{ar:"فعل ناسخ مبني على الفتح يرفع الاسم وينصب الخبر",ur:"فعل ناسخ فتح پر مبنی",en:"Nāsikh verb on Fatḥ; raises its ism and makes khabar accusative"} },
      { word:"الطَّالِبُ", role:"اسم كان", case:"مرفوع", sign:"الضمة", exp:{ar:"اسم كان مرفوع بالضمة",ur:"اسم کان مرفوع بالضمہ",en:"Ism Kāna, nominative by Ḍamma"} },
      { word:"مُجْتَهِداً", role:"خبر كان", case:"منصوب", sign:"الفتحة", exp:{ar:"خبر كان منصوب بالفتحة",ur:"خبر کان منصوب بالفتحہ",en:"Khabar Kāna, accusative by Fatḥa"} },
    ]},
    { id:"3-2", sentence:"إِنَّ العِلْمَ نُورٌ", type:"parsing", words:[
      { word:"إِنَّ", role:"حرف توكيد ونصب", case:"مبني", sign:"الفتح", exp:{ar:"حرف توكيد ونصب ينصب الاسم ويرفع الخبر",ur:"حرف توکید ونصب",en:"Emphatic particle; makes ism accusative and khabar nominative"} },
      { word:"العِلْمَ", role:"اسم إن", case:"منصوب", sign:"الفتحة", exp:{ar:"اسم إن منصوب بالفتحة",ur:"اسم ان منصوب بالفتحہ",en:"Ism Inna, accusative by Fatḥa"} },
      { word:"نُورٌ", role:"خبر إن", case:"مرفوع", sign:"الضمة", exp:{ar:"خبر إن مرفوع بالضمة",ur:"خبر ان مرفوع بالضمہ",en:"Khabar Inna, nominative by Ḍamma"} },
    ]},
    { id:"3-3", sentence:"ذَهَبْتُ إِلَى المَسْجِدِ", type:"parsing", words:[
      { word:"إِلَى", role:"حرف جر", case:"مبني", sign:"السكون", exp:{ar:"حرف جر مبني على السكون",ur:"حرف جر سکون پر مبنی",en:"Preposition, indeclinable on Sukūn"} },
      { word:"المَسْجِدِ", role:"اسم مجرور", case:"مجرور", sign:"الكسرة", exp:{ar:"اسم مجرور بـ(إلى) وعلامة جره الكسرة",ur:"اسم مجرور بالیٰ، علامت کسرہ",en:"Majrūr noun by إلى, marked by Kasra"} },
    ]},
    { id:"3-4", sentence:"ماذا تفعل (إن) بالاسم الذي بعدها؟", type:"mc", answer:"تنصبه", options:["ترفعه","تنصبه","تجره","تجزمه"], exp:{ar:"إن وأخواتها تنصب الاسم وترفع الخبر",ur:"ان وأخواتها اسم کو نصب اور خبر کو رفع دیتی ہے",en:"Inna & sisters make the ism accusative and khabar nominative"} },
    { id:"3-5", sentence:"ماذا تفعل (كان) بالخبر؟", type:"mc", answer:"تنصبه", options:["ترفعه","تنصبه","تجره","تجزمه"], exp:{ar:"كان وأخواتها ترفع الاسم وتنصب الخبر",ur:"کان وأخواتها اسم کو رفع اور خبر کو نصب دیتی ہے",en:"Kāna & sisters raise the ism and make khabar accusative"} },
  ],
  4: [
    { id:"4-1", sentence:"ضَرَبْتُ ضَرْباً شَدِيداً", type:"parsing", words:[
      { word:"ضَرْباً", role:"مفعول مطلق", case:"منصوب", sign:"الفتحة", exp:{ar:"مفعول مطلق منصوب جاء لتوكيد الفعل",ur:"مفعول مطلق منصوب، فعل کی تاکید کے لیے",en:"Mafʿūl Muṭlaq, accusative; came to emphasise the verb"} },
      { word:"شَدِيداً", role:"نعت", case:"منصوب", sign:"الفتحة", exp:{ar:"نعت منصوب تبعاً للمنعوت",ur:"نعت منصوب، منعوت کی تبعیت میں",en:"Naʿt (adjective), accusative following its Manʿūt"} },
    ]},
    { id:"4-2", sentence:"جِئْتُ يَوْمَ الجُمُعَةِ", type:"parsing", words:[
      { word:"يَوْمَ", role:"مفعول فيه (ظرف زمان)", case:"منصوب", sign:"الفتحة", exp:{ar:"ظرف زمان منصوب بالفتحة",ur:"ظرف زمان منصوب بالفتحہ",en:"Ẓarf Zamān (time adverb), accusative by Fatḥa"} },
    ]},
    { id:"4-3", sentence:"جَاءَ الطُّلَّابُ إِلَّا زَيْداً", type:"parsing", words:[
      { word:"إِلَّا", role:"أداة استثناء", case:"مبني", sign:"السكون", exp:{ar:"حرف استثناء مبني على السكون",ur:"حرف استثناء سکون پر مبنی",en:"Exception particle, indeclinable on Sukūn"} },
      { word:"زَيْداً", role:"مستثنى", case:"منصوب", sign:"الفتحة", exp:{ar:"مستثنى بـ(إلا) منصوب بالفتحة",ur:"مستثنیٰ بالا منصوب بالفتحہ",en:"Mustathnā by إلا, accusative by Fatḥa"} },
    ]},
    { id:"4-4", sentence:"ما الفرق بين المفعول المطلق والمفعول فيه؟", type:"mc", answer:"المطلق يؤكد الفعل أو يبين نوعه، والظرفي يبين زمان أو مكان الحدث", options:["لا فرق بينهما","المطلق يؤكد الفعل أو يبين نوعه، والظرفي يبين زمان أو مكان الحدث","المطلق منصوب والظرفي مجرور","المطلق للزمان والظرفي للمكان"], exp:{ar:"المفعول المطلق مصدر لتوكيد الفعل، والمفعول فيه ظرف زمان أو مكان",ur:"مفعول مطلق مصدر ہے تاکید کے لیے",en:"Mafʿūl Muṭlaq emphasises the verb; Mafʿūl fīhi is a time/place adverb"} },
    { id:"4-5", sentence:"جَلَسْتُ أَمَامَ المَسْجِدِ", type:"parsing", words:[
      { word:"أَمَامَ", role:"مفعول فيه (ظرف مكان)", case:"منصوب", sign:"الفتحة", exp:{ar:"ظرف مكان منصوب بالفتحة",ur:"ظرف مکان منصوب بالفتحہ",en:"Ẓarf Makān (place adverb), accusative by Fatḥa"} },
    ]},
  ],
  5: [
    { id:"5-1", sentence:"جَاءَ طَالِبٌ مُجْتَهِدٌ", type:"parsing", words:[
      { word:"طَالِبٌ", role:"فاعل", case:"مرفوع", sign:"الضمة", exp:{ar:"فاعل مرفوع وهو المنعوت",ur:"فاعل مرفوع، اور یہ منعوت ہے",en:"Fāʿil, nominative — it is the Manʿūt (described noun)"} },
      { word:"مُجْتَهِدٌ", role:"نعت", case:"مرفوع", sign:"الضمة", exp:{ar:"نعت مرفوع تبع منعوته في الإعراب والجنس والعدد والتعريف",ur:"نعت مرفوع، منعوت کی اعراب جنس عدد تعریف میں تابع",en:"Naʿt, nominative, following Manʿūt in case, gender, number, definiteness"} },
    ]},
    { id:"5-2", sentence:"جَاءَ الطَّالِبَانِ", type:"parsing", words:[
      { word:"الطَّالِبَانِ", role:"فاعل مثنى", case:"مرفوع", sign:"الألف", exp:{ar:"فاعل مرفوع وعلامة رفعه الألف لأنه مثنى",ur:"فاعل مرفوع، علامت الف کیونکہ مثنیٰ ہے",en:"Dual Fāʿil, nominative by Alif — sign of the dual"} },
    ]},
    { id:"5-3", sentence:"مَا عَلامَةُ رَفْعِ جَمْعِ المُذَكَّرِ السَّالِمِ؟", type:"mc", answer:"الواو", options:["الضمة","الواو","الألف","النون"], exp:{ar:"علامة رفع جمع المذكر السالم الواو نحو: المسلمون",ur:"جمع مذکر سالم کی علامت رفع واو ہے، جیسے: المسلمون",en:"Rafʿ sign of sound masculine plural is Wāw, e.g. المسلمون"} },
    { id:"5-4", sentence:"رَأَيْتُ مُعَلِّمِيكَ الكِرَامَ", type:"parsing", words:[
      { word:"مُعَلِّمِيكَ", role:"مفعول به", case:"منصوب", sign:"الياء", exp:{ar:"مفعول به منصوب وعلامة نصبه الياء لأنه جمع مذكر سالم",ur:"مفعول بہ منصوب، علامت یاء کیونکہ جمع مذکر سالم",en:"Mafʿūl bihi, accusative by Yāʾ — sound masculine plural"} },
      { word:"الكِرَامَ", role:"نعت", case:"منصوب", sign:"الفتحة", exp:{ar:"نعت منصوب تبعاً لمنعوته",ur:"نعت منصوب، منعوت کی تبعیت میں",en:"Naʿt, accusative following its Manʿūt"} },
    ]},
    { id:"5-5", sentence:"لا النافية للجنس: حالة الاسم المفرد بعدها؟", type:"mc", answer:"مبني على الفتح في محل نصب", options:["مبني على الفتح في محل نصب","منصوب بالفتحة الظاهرة","مرفوع بالضمة","مجرور بالكسرة"], exp:{ar:"اسم لا النافية للجنس المفرد مبني على ما يُنصب به في محل نصب",ur:"لا نافیہ للجنس کا مفرد اسم فتح پر مبنی، محلاً منصوب",en:"Ism of Lā Nāfiya lil-Jins when singular: indeclinable on Fatḥ, in position of Naṣb"} },
  ],
  6: [
    { id:"6-1", sentence:"﴿اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ﴾", type:"quranic", words:[
      { word:"اقْرَأْ", role:"فعل أمر", case:"مبني", sign:"السكون", exp:{ar:"فعل أمر مبني على السكون",ur:"فعل امر سکون پر مبنی",en:"Imperative verb, indeclinable on Sukūn"} },
      { word:"بِاسْمِ", role:"حرف جر", case:"مجرور", sign:"الكسرة", exp:{ar:"الباء حرف جر، واسم مجرور بها وعلامة جره الكسرة",ur:"باء حرف جر، اسم مجرور بالکسرہ",en:"Bāʾ is a preposition; ism is Majrūr by Kasra"} },
      { word:"رَبِّكَ", role:"مضاف إليه", case:"مجرور", sign:"الكسرة", exp:{ar:"مضاف إليه مجرور وعلامة جره الكسرة",ur:"مضاف الیہ مجرور بالکسرہ",en:"Muḍāf ilayhi, genitive by Kasra"} },
    ]},
    { id:"6-2", sentence:"إِنْ تَنْصُرُوا اللهَ يَنْصُرْكُمْ", type:"parsing", words:[
      { word:"إِنْ", role:"أداة شرط جازمة", case:"مبني", sign:"السكون", exp:{ar:"حرف شرط جازم يجزم فعلين: الشرط وجوابه",ur:"حرف شرط جازم، دو فعلوں کو جزم دیتا ہے",en:"Conditional particle, jussive; governs two verbs — condition and response"} },
      { word:"تَنْصُرُوا", role:"فعل الشرط", case:"مجزوم", sign:"حذف النون", exp:{ar:"فعل الشرط مجزوم وعلامة جزمه حذف النون من الأفعال الخمسة",ur:"فعل شرط مجزوم، علامت نون کا حذف کیونکہ افعال خمسہ",en:"Conditional verb, jussive; sign = deletion of Nūn (five verbs)"} },
      { word:"يَنْصُرْكُمْ", role:"جواب الشرط", case:"مجزوم", sign:"السكون", exp:{ar:"جواب الشرط مجزوم وعلامة جزمه السكون",ur:"جواب شرط مجزوم، علامت سکون",en:"Jawāb al-Sharṭ, jussive by Sukūn"} },
    ]},
    { id:"6-3", sentence:"جَاءَنِي أَحْمَدُ", type:"parsing", words:[
      { word:"أَحْمَدُ", role:"فاعل ممنوع من الصرف", case:"مرفوع", sign:"الضمة", exp:{ar:"فاعل مرفوع ممنوع من الصرف للعلمية ووزن الفعل",ur:"فاعل مرفوع، ممنوع من الصرف بسبب علمیت اور وزن فعل",en:"Fāʿil, nominative; diptote — proper noun on verb pattern"} },
    ]},
    { id:"6-4", sentence:"﴿وَالسَّمَاءَ بَنَيْنَاهَا بِأَيْدٍ﴾", type:"quranic", words:[
      { word:"السَّمَاءَ", role:"مفعول به (اشتغال)", case:"منصوب", sign:"الفتحة", exp:{ar:"مفعول به مقدم منصوب من باب الاشتغال",ur:"مفعول بہ مقدم منصوب، باب اشتغال سے",en:"Preposed Mafʿūl bihi (Ishtighal): verb is occupied with its pronoun"} },
      { word:"بَنَيْنَاهَا", role:"فعل وفاعل ومفعول به", case:"مبني", sign:"السكون", exp:{ar:"فعل وفاعل مبنيان والهاء ضمير في محل نصب مفعول به",ur:"فعل اور فاعل مبنی، ہاء محلاً منصوب مفعول بہ",en:"Verb+subject (indeclinable), Hāʾ pronoun = Mafʿūl bihi in position of Naṣb"} },
    ]},
    { id:"6-5", sentence:"ما الجملة التي لها محل من الإعراب؟", type:"mc", answer:"الجملة الواقعة خبراً", options:["الجملة الاستئنافية","الجملة الواقعة خبراً","جملة جواب القسم","جملة صلة الموصول"], exp:{ar:"الجملة الواقعة خبراً لها محل من الإعراب رفعاً",ur:"جملہ واقعہ خبر کو محل اعراب حاصل ہے — رفعاً",en:"A sentence functioning as Khabar has an I'rāb position (Rafʿ)"} },
  ],
};

const BASE_LEVELS = [
  { id:1, required:80, unlocked:true },
  { id:2, required:80, unlocked:false },
  { id:3, required:80, unlocked:false },
  { id:4, required:80, unlocked:false },
  { id:5, required:80, unlocked:false },
  { id:6, required:80, unlocked:false, quranic:true },
];

function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }
function getQ(lvl) { return shuffle(QB[lvl] || []); }
function qExp(q, lang) { return q.exp ? (q.exp[lang] || q.exp.ar) : ""; }
function wExp(w, lang) { return w.exp ? (w.exp[lang] || w.exp.ar) : ""; }

const CSS = (lang) => {
  const rtl = lang !== "en";
  const font = lang === "ur" ? "'Noto Nastaliq Urdu','Amiri',serif" : "'Amiri',serif";
  const align = rtl ? "right" : "left";
  const side = rtl ? "right" : "left";
  return `
@import url('https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Amiri+Quran&family=Noto+Nastaliq+Urdu&display=swap');
:root{--p:#f5edd6;--pd:#e8d8b0;--pp:#ccb87a;--ink:#1a1208;--inkl:#3d2e10;--g:#1a4a2e;--gm:#2d6b45;--gl:#4a9063;--gold:#b08030;--red:#8b1a1a;--cream:#faf4e4;}
*{box-sizing:border-box;margin:0;padding:0;}
body{direction:${rtl?"rtl":"ltr"};font-family:${font};background:var(--p);color:var(--ink);min-height:100vh;}
.app{max-width:920px;margin:0 auto;padding:14px 18px 40px;}
.lang-bar{display:flex;justify-content:${rtl?"flex-start":"flex-end"};gap:6px;margin-bottom:10px;}
.lang-btn{padding:4px 13px;border:1.5px solid var(--pp);background:var(--cream);font-size:.82rem;cursor:pointer;border-radius:2px;transition:all .15s;font-family:inherit;color:var(--inkl);}
.lang-btn.active,.lang-btn:hover{background:var(--g);color:var(--cream);border-color:var(--g);}
.header{text-align:center;padding:26px 20px 18px;border-bottom:3px double var(--gold);margin-bottom:26px;}
.header h1{font-size:2rem;color:var(--g);margin-bottom:3px;line-height:1.3;}
.header h2{font-size:.95rem;color:var(--gold);font-weight:400;}
.bismillah{font-family:'Amiri',serif;font-size:1.45rem;color:var(--gold);margin:8px 0 3px;}
.nav{display:flex;gap:8px;justify-content:center;margin-bottom:0;flex-wrap:wrap;margin-top:14px;}
.nav-btn{padding:7px 17px;border:1.5px solid var(--g);background:transparent;color:var(--g);font-family:inherit;font-size:.9rem;cursor:pointer;transition:all .2s;border-radius:2px;}
.nav-btn:hover,.nav-btn.active{background:var(--g);color:var(--cream);}
.lvl-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(255px,1fr));gap:16px;}
.lvl-card{background:var(--cream);border:1.5px solid var(--pp);padding:20px 16px 16px;position:relative;cursor:pointer;transition:all .2s;box-shadow:3px 3px 0 var(--pd);}
.lvl-card:hover:not(.locked){transform:translateY(-2px);box-shadow:4px 5px 0 var(--pp);}
.lvl-card.locked{opacity:.5;cursor:not-allowed;}
.lvl-card.quranic{border-color:var(--gold);}
.lvl-title{font-size:1.18rem;color:var(--g);margin-bottom:2px;}
.lvl-sub{font-size:.82rem;color:var(--gold);margin-bottom:9px;}
.topics-list{list-style:none;}
.topics-list li{font-size:.79rem;color:var(--inkl);padding:1px 0;}
.topics-list li::before{content:'• ';color:var(--gold);}
.prog-wrap{margin-top:10px;background:var(--pd);height:5px;border-radius:2px;}
.prog-bar{height:5px;background:var(--g);border-radius:2px;transition:width .4s;}
.pass-badge{display:inline-block;margin-top:7px;padding:2px 10px;background:var(--g);color:var(--cream);font-size:.75rem;border-radius:2px;}
.exam-wrap{max-width:720px;margin:0 auto;}
.exam-hdr{display:flex;justify-content:space-between;align-items:center;padding-bottom:12px;border-bottom:2px solid var(--pd);margin-bottom:22px;gap:10px;flex-wrap:wrap;}
.exam-title{font-size:1.28rem;color:var(--g);}
.exam-meta{font-size:.85rem;color:var(--inkl);}
.prog-strip{height:6px;background:var(--pd);border-radius:3px;margin-bottom:22px;}
.prog-fill{height:6px;background:var(--gm);border-radius:3px;transition:width .3s;}
.sent-box{background:var(--cream);border:1.5px solid var(--pp);border-top:4px solid var(--g);padding:24px 20px 16px;text-align:center;margin-bottom:20px;position:relative;}
.sent-box.quran{border-color:var(--gold);border-top-color:var(--gold);background:#fffcf0;}
.quran-lbl{position:absolute;top:6px;${side}:11px;font-size:.72rem;color:var(--gold);font-family:'Amiri',serif;}
.sent-ar{font-family:'Amiri',serif;font-size:1.85rem;color:var(--ink);line-height:1.9;margin-bottom:5px;direction:rtl;}
.sent-box.quran .sent-ar{font-family:'Amiri Quran','Amiri',serif;color:var(--g);}
.sent-type{font-size:.8rem;color:var(--inkl);}
.word-row{display:flex;gap:9px;flex-wrap:wrap;justify-content:center;margin-bottom:16px;direction:rtl;}
.word-chip{padding:6px 14px;background:var(--pd);border:1.5px solid var(--pp);font-family:'Amiri',serif;font-size:1.2rem;cursor:pointer;transition:all .15s;border-radius:2px;}
.word-chip:hover{background:var(--gl);color:#fff;border-color:var(--g);}
.word-chip.sel{background:var(--g);color:#fff;border-color:var(--gm);}
.pform{background:var(--cream);border:1.5px solid var(--pp);padding:16px;margin-bottom:16px;}
.pform h4{font-size:.9rem;color:var(--g);margin-bottom:10px;}
.frow{display:grid;grid-template-columns:1fr 1fr 1fr;gap:9px;}
.fg label{display:block;font-size:.75rem;color:var(--inkl);margin-bottom:3px;}
.fg select{width:100%;padding:6px 8px;border:1.5px solid var(--pp);background:var(--p);font-family:'Amiri',serif;font-size:.84rem;color:var(--ink);border-radius:2px;direction:rtl;cursor:pointer;}
.fg select:focus{outline:none;border-color:var(--g);}
.mc-opts{display:flex;flex-direction:column;gap:8px;margin-bottom:16px;}
.mc-opt{padding:12px 16px;background:var(--cream);border:1.5px solid var(--pp);font-family:'Amiri',serif;font-size:1rem;cursor:pointer;transition:all .15s;text-align:${align};border-radius:2px;}
.mc-opt:hover{border-color:var(--g);background:rgba(26,74,46,.06);}
.mc-opt.ok{background:rgba(26,74,46,.12);border-color:var(--g);color:var(--g);}
.mc-opt.bad{background:rgba(139,26,26,.08);border-color:var(--red);color:var(--red);}
.fdbk{padding:13px 16px;border-${side}:4px solid;margin-bottom:16px;font-size:.9rem;line-height:1.7;border-radius:2px;}
.fdbk.ok{border-color:var(--g);background:rgba(26,74,46,.07);color:var(--g);}
.fdbk.bad{border-color:var(--red);background:rgba(139,26,26,.07);color:var(--red);}
.fdbk-exp{margin-top:7px;color:var(--inkl);font-size:.84rem;line-height:1.6;}
.btn{padding:9px 24px;border:none;font-family:inherit;font-size:.95rem;cursor:pointer;transition:all .2s;border-radius:2px;}
.btn-p{background:var(--g);color:var(--cream);}
.btn-p:hover{background:var(--gm);}
.btn-s{background:transparent;border:1.5px solid var(--g);color:var(--g);}
.btn-s:hover{background:var(--g);color:var(--cream);}
.btn-g{background:var(--gold);color:var(--cream);}
.btn-g:hover{background:#d4a040;}
.btn-row{display:flex;gap:9px;flex-wrap:wrap;}
.wtbl{width:100%;border-collapse:collapse;margin-top:10px;direction:rtl;}
.wtbl th{background:var(--g);color:var(--cream);padding:7px 9px;font-size:.79rem;text-align:right;}
.wtbl td{padding:7px 9px;border-bottom:1px solid var(--pd);font-size:.8rem;}
.wtbl tr:nth-child(even) td{background:var(--p);}
.tok{color:var(--g);}.tbad{color:var(--red);}
.res-screen{text-align:center;max-width:620px;margin:0 auto;}
.res-icon{font-size:3.2rem;margin-bottom:12px;}
.res-score{font-size:3rem;color:var(--g);font-weight:700;margin-bottom:5px;}
.res-msg{font-size:1rem;color:var(--inkl);margin-bottom:22px;}
.bdown{background:var(--cream);border:1.5px solid var(--pp);padding:16px;margin-bottom:18px;text-align:${align};}
.bdown h3{font-size:.9rem;color:var(--g);margin-bottom:10px;border-bottom:1px solid var(--pd);padding-bottom:5px;}
.rrow{display:flex;justify-content:space-between;padding:5px 0;font-size:.86rem;border-bottom:1px solid var(--pd);}
.rrow:last-child{border-bottom:none;}
.sv{color:var(--g);font-weight:700;}
.cert{border:8px double var(--gold);padding:34px;text-align:center;background:var(--cream);margin:14px auto;max-width:580px;position:relative;}
.cert-orn{font-size:2rem;color:var(--gold);margin-bottom:10px;}
.cert-ttl{font-size:1.5rem;color:var(--g);margin-bottom:5px;}
.cert-sub{font-size:.86rem;color:var(--gold);margin-bottom:18px;}
.cert-body{font-size:1rem;color:var(--ink);line-height:2.1;margin-bottom:14px;}
.cert-name{font-size:1.4rem;color:var(--g);border-bottom:2px solid var(--gold);display:inline-block;padding:0 16px 3px;margin:5px 0;font-family:'Amiri',serif;}
.cert-date{font-size:.82rem;color:var(--inkl);margin-top:14px;}
.cert-seal{font-size:2.2rem;margin-top:10px;}
.dash-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:18px;}
.dcard{background:var(--cream);border:1.5px solid var(--pp);padding:16px;}
.dcard h3{font-size:.9rem;color:var(--gold);margin-bottom:9px;border-bottom:1px solid var(--pd);padding-bottom:4px;}
.dstat{display:flex;justify-content:space-between;padding:5px 0;font-size:.86rem;border-bottom:1px solid var(--pd);}
.dstat:last-child{border-bottom:none;}
.dsv{color:var(--g);font-weight:700;}
.weak-item{padding:5px 0;font-size:.84rem;color:var(--red);border-bottom:1px solid var(--pd);}
.abar-wrap{margin:7px 0;}
.abar-lbl{display:flex;justify-content:space-between;font-size:.8rem;margin-bottom:3px;}
.abar{height:10px;background:var(--pd);border-radius:2px;}
.afill{height:10px;background:var(--gm);border-radius:2px;}
.tform{background:var(--cream);border:1.5px solid var(--pp);padding:18px;margin-bottom:16px;}
.tform h3{font-size:1rem;color:var(--g);margin-bottom:12px;}
.tg{margin-bottom:11px;}
.tg label{display:block;font-size:.82rem;color:var(--inkl);margin-bottom:4px;}
.tg input,.tg select,.tg textarea{width:100%;padding:7px 10px;border:1.5px solid var(--pp);background:var(--p);font-family:inherit;font-size:.9rem;color:var(--ink);border-radius:2px;direction:rtl;}
.tg textarea{min-height:75px;resize:vertical;}
.tg input:focus,.tg select:focus,.tg textarea:focus{outline:none;border-color:var(--g);}
.divider{text-align:center;color:var(--gold);font-size:1.1rem;letter-spacing:6px;margin:18px 0;}
@media(max-width:600px){.header h1{font-size:1.5rem;}.frow{grid-template-columns:1fr;}.dash-grid{grid-template-columns:1fr;}.sent-ar{font-size:1.4rem;}}
@media print{.no-print{display:none;}}
`;
};

function ParsingQ({ q, t, lang, onSubmit, answered, results }) {
  const [sel, setSel] = useState(null);
  const [ans, setAns] = useState({});
  const upd = (word, field, val) => setAns(p => ({...p,[word]:{...p[word],[field]:val}}));

  if (answered && results) {
    return (
      <table className="wtbl">
        <thead><tr><th>الكلمة</th><th>{t.exam.grammaticalRole}</th><th>{t.exam.caseState}</th><th>{t.exam.caseSign}</th><th>✓/✗</th></tr></thead>
        <tbody>
          {q.words.map(w => {
            const ur = results[w.word]||{};
            const ok = ur.role===w.role && ur.case===w.case && ur.sign===w.sign;
            return (
              <tr key={w.word}>
                <td style={{fontFamily:"Amiri",fontSize:"1.1rem"}}>{w.word}</td>
                <td className={ok?"tok":"tbad"}>{ur.role||"—"}</td>
                <td className={ok?"tok":"tbad"}>{ur.case||"—"}</td>
                <td className={ok?"tok":"tbad"}>{ur.sign||"—"}</td>
                <td>{ok?"✓":"✗"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    );
  }

  return (
    <div>
      <div className="word-row">
        {q.words.map(w => (
          <button key={w.word} className={`word-chip${sel===w.word?" sel":""}`} onClick={() => setSel(w.word)}>{w.word}</button>
        ))}
      </div>
      {sel && (
        <div className="pform">
          <h4>{t.exam.selectWord}: <span style={{color:"var(--g)",fontSize:"1.1rem",fontFamily:"Amiri"}}>{sel}</span></h4>
          <div className="frow">
            {[["role",t.exam.grammaticalRole,t.roles],["case",t.exam.caseState,t.cases],["sign",t.exam.caseSign,t.signs]].map(([f,lbl,opts]) => (
              <div className="fg" key={f}>
                <label>{lbl}</label>
                <select value={(ans[sel]||{})[f]||""} onChange={e => upd(sel,f,e.target.value)}>
                  <option value="">{t.exam.choose}</option>
                  {opts.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="btn-row"><button className="btn btn-p" onClick={() => onSubmit(ans)}>{t.exam.verify}</button></div>
    </div>
  );
}

function McQ({ q, t, onAnswer, answered, userAnswer }) {
  return (
    <div className="mc-opts">
      {q.options.map(opt => {
        let cls = "mc-opt";
        if (answered) { if(opt===q.answer) cls+=" ok"; else if(opt===userAnswer) cls+=" bad"; }
        return <button key={opt} className={cls} onClick={() => !answered && onAnswer(opt)}>{opt}</button>;
      })}
    </div>
  );
}

function ExamScreen({ ld, lt, lang, t, onFinish, onBack }) {
  const [questions] = useState(() => getQ(ld.id));
  const [idx, setIdx] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [userAns, setUserAns] = useState(null);
  const [parseRes, setParseRes] = useState(null);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState([]);
  const [finished, setFinished] = useState(false);
  const [showCert, setShowCert] = useState(false);
  const [sName, setSName] = useState("");

  const q = questions[idx];
  if (!q) return null;
  const isQ = q.type === "quranic";

  const handleMc = (opt) => {
    if (answered) return;
    setUserAns(opt); setAnswered(true);
    if (opt===q.answer) setScore(s=>s+1);
    else setMistakes(m=>[...m,{sentence:q.sentence,explanation:qExp(q,lang)}]);
  };

  const handleParse = (ans) => {
    setParseRes(ans); setAnswered(true);
    let allOk = true;
    q.words.forEach(w => {
      const ur = ans[w.word]||{};
      if (ur.role!==w.role||ur.case!==w.case||ur.sign!==w.sign) {
        allOk = false;
        setMistakes(m=>[...m,{sentence:q.sentence,explanation:wExp(w,lang)}]);
      }
    });
    if (allOk) setScore(s=>s+1);
  };

  const next = () => {
    if (idx+1>=questions.length) setFinished(true);
    else { setIdx(i=>i+1); setAnswered(false); setUserAns(null); setParseRes(null); }
  };

  const acc = Math.round((score/questions.length)*100);
  const passed = acc>=ld.required;

  if (showCert) return (
    <div className="exam-wrap">
      <div className="cert">
        <div className="cert-orn">❧</div>
        <div className="cert-ttl">{t.cert.title}</div>
        <div className="cert-sub">{t.cert.subtitle}</div>
        <div className="cert-body">
          {t.cert.body1}<br/>
          <span className="cert-name">{sName||"..."}</span><br/>
          {t.cert.body2}<br/>
          <strong style={{color:"var(--g)",fontSize:"1.15rem"}}>{lt.sub}: {lt.title}</strong><br/>
          {t.cert.body3} <strong style={{color:"var(--g)"}}>{acc}%</strong>
        </div>
        <div className="cert-date">{t.cert.date} {new Date().toLocaleDateString()}</div>
        <div className="cert-seal">🕌</div>
      </div>
      <div className="btn-row no-print" style={{justifyContent:"center",marginTop:"14px"}}>
        <button className="btn btn-p" onClick={() => window.print()}>{t.cert.print}</button>
        <button className="btn btn-s" onClick={onBack}>{t.cert.backBtn}</button>
      </div>
    </div>
  );

  if (finished) return (
    <div className="res-screen">
      <div className="res-icon">{passed?"🎓":"📖"}</div>
      <div className="res-score">{acc}%</div>
      <div className="res-msg">{passed?`${t.result.excellent} ${lt.sub}`:`${t.result.failed} (${ld.required}%)${t.result.retryMsg}`}</div>
      <div className="bdown">
        <h3>{t.result.summary}</h3>
        {[[t.result.totalQ,questions.length],[t.result.correctA,score],[t.result.errors,mistakes.length],[t.result.accuracy,`${acc}%`]].map(([k,v])=>(
          <div className="rrow" key={k}><span>{k}</span><span className="sv">{v}</span></div>
        ))}
        <div className="rrow"><span>{t.result.resultLabel}</span><span className="sv" style={{color:passed?"var(--g)":"var(--red)"}}>{passed?t.result.pass:t.result.fail}</span></div>
      </div>
      {mistakes.length>0 && (
        <div className="bdown">
          <h3>{t.result.mistakeTitle}</h3>
          {mistakes.slice(0,5).map((m,i)=>(
            <div key={i} style={{marginBottom:"9px",padding:"8px",background:"var(--p)",borderRight:"3px solid var(--red)"}}>
              <div style={{fontFamily:"Amiri",fontSize:"1rem",direction:"rtl",marginBottom:"4px"}}>{m.sentence}</div>
              <div style={{fontSize:".82rem",color:"var(--inkl)"}}>{m.explanation}</div>
            </div>
          ))}
        </div>
      )}
      {passed && <input type="text" placeholder={t.result.enterName} style={{width:"100%",padding:"9px",fontFamily:"inherit",fontSize:".9rem",border:"1.5px solid var(--pp)",background:"var(--p)",marginBottom:"12px",direction:lang==="en"?"ltr":"rtl",borderRadius:"2px"}} value={sName} onChange={e=>setSName(e.target.value)}/>}
      <div className="btn-row" style={{justifyContent:"center"}}>
        {passed && <button className="btn btn-g" onClick={()=>setShowCert(true)}>{t.result.showCert}</button>}
        <button className="btn btn-p" onClick={()=>onFinish(acc,passed)}>{passed?t.result.nextLevel:t.result.retry}</button>
        <button className="btn btn-s" onClick={onBack}>{t.result.back}</button>
      </div>
    </div>
  );

  const instrMap = {parsing:t.exam.parseInstruction,quranic:t.exam.parseInstruction,classify:t.exam.classifyInstruction,mc:t.exam.mcInstruction};

  return (
    <div className="exam-wrap">
      <div className="exam-hdr">
        <div className="exam-title">{lt.sub}: {lt.title}</div>
        <div className="exam-meta">{t.exam.question} {idx+1} {t.exam.of} {questions.length} | {t.exam.correct}: {score}</div>
      </div>
      <div className="prog-strip"><div className="prog-fill" style={{width:`${(idx/questions.length)*100}%`}}/></div>
      <div className={`sent-box${isQ?" quran":""}`}>
        {isQ && <div className="quran-lbl">{t.exam.quranicLabel}</div>}
        <div className="sent-ar">{q.sentence}</div>
        <div className="sent-type">{instrMap[q.type]||""}</div>
      </div>
      {(q.type==="parsing"||q.type==="quranic") && <ParsingQ q={q} t={t} lang={lang} onSubmit={handleParse} answered={answered} results={parseRes}/>}
      {(q.type==="classify"||q.type==="mc") && <McQ q={q} t={t} lang={lang} onAnswer={handleMc} answered={answered} userAnswer={userAns}/>}
      {answered && (
        <div>
          {(q.type==="classify"||q.type==="mc") && (
            <div className={`fdbk${userAns===q.answer?" ok":" bad"}`}>
              {userAns===q.answer?t.exam.correctAnswer:`${t.exam.wrongAnswer} ${q.answer}`}
              <div className="fdbk-exp">{qExp(q,lang)}</div>
            </div>
          )}
          {(q.type==="parsing"||q.type==="quranic") && (
            <div style={{marginTop:"14px"}}>
              <div style={{fontWeight:"bold",color:"var(--g)",marginBottom:"8px",fontSize:".88rem"}}>{t.exam.correctParsing}</div>
              {q.words.map(w=>(
                <div key={w.word} style={{padding:"8px 12px",background:"var(--cream)",borderRight:"3px solid var(--g)",marginBottom:"7px",fontSize:".84rem",lineHeight:1.6}}>
                  <strong style={{fontFamily:"Amiri",fontSize:"1.05rem"}}>{w.word}:</strong> {wExp(w,lang)}
                </div>
              ))}
            </div>
          )}
          <div className="btn-row" style={{marginTop:"14px"}}>
            <button className="btn btn-p" onClick={next}>{idx+1>=questions.length?t.exam.showResults:t.exam.next}</button>
          </div>
        </div>
      )}
    </div>
  );
}

function StudentDash({ t, levelProgress }) {
  const passed = Object.values(levelProgress).filter(p=>p.passed).length;
  const vals = Object.values(levelProgress);
  const avg = vals.length ? Math.round(vals.reduce((a,v)=>a+(v.accuracy||0),0)/vals.length) : 0;
  const weakTopics = t.topics[0].slice(0,Math.max(0,3-passed));
  return (
    <div>
      <div style={{marginBottom:"14px",borderBottom:"2px solid var(--pd)",paddingBottom:"8px"}}><h2 style={{color:"var(--g)",fontSize:"1.2rem"}}>{t.student.title}</h2></div>
      <div className="dash-grid">
        <div className="dcard">
          <h3>{t.student.stats}</h3>
          <div className="dstat"><span>{t.student.passedLevels}</span><span className="dsv">{passed} / 6</span></div>
          <div className="dstat"><span>{t.student.avgAccuracy}</span><span className="dsv">{avg}%</span></div>
          <div className="dstat"><span>{t.student.currentLevel}</span><span className="dsv">{t.student.level} {passed+1}</span></div>
        </div>
        <div className="dcard">
          <h3>{t.student.weak}</h3>
          {weakTopics.length===0
            ? <div style={{color:"var(--g)",fontSize:".88rem"}}>{t.student.noWeak}</div>
            : weakTopics.map(tp=><div key={tp} className="weak-item">⚠ {tp}</div>)}
        </div>
      </div>
      <div className="dcard">
        <h3>{t.student.progress}</h3>
        {t.levelTitles.map((lt,i)=>{
          const p = levelProgress[i+1]||{};
          return (
            <div className="abar-wrap" key={i}>
              <div className="abar-lbl"><span>{lt.title}</span><span style={{color:p.passed?"var(--g)":"var(--inkl)"}}>{p.accuracy||0}%</span></div>
              <div className="abar"><div className="afill" style={{width:`${p.accuracy||0}%`}}/></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TeacherDash({ t }) {
  const [sentences, setSentences] = useState([]);
  const [form, setForm] = useState({sentence:"",level:"1",note:""});
  const [added, setAdded] = useState(false);
  const handleAdd = () => {
    if (!form.sentence.trim()) return;
    setSentences(p=>[...p,{...form,id:Date.now()}]);
    setForm({sentence:"",level:"1",note:""});
    setAdded(true); setTimeout(()=>setAdded(false),2000);
  };
  const analytics = t.levelTitles.map((lt,i)=>({name:lt.title,students:[24,18,12,7,3,1][i],score:[87,79,73,68,81,90][i]}));
  return (
    <div>
      <div style={{marginBottom:"14px",borderBottom:"2px solid var(--pd)",paddingBottom:"8px"}}><h2 style={{color:"var(--g)",fontSize:"1.2rem"}}>{t.teacher.title}</h2></div>
      <div className="tform">
        <h3>{t.teacher.addTitle}</h3>
        <div className="tg"><label>{t.teacher.sentenceLabel}</label>
          <textarea value={form.sentence} onChange={e=>setForm(p=>({...p,sentence:e.target.value}))} placeholder={t.teacher.sentencePlaceholder} style={{fontFamily:"Amiri",fontSize:"1.2rem"}}/>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px"}}>
          <div className="tg"><label>{t.teacher.levelLabel}</label>
            <select value={form.level} onChange={e=>setForm(p=>({...p,level:e.target.value}))}>
              {t.levelTitles.map((lt,i)=><option key={i} value={i+1}>{lt.sub}: {lt.title}</option>)}
            </select>
          </div>
          <div className="tg"><label>{t.teacher.noteLabel}</label>
            <input value={form.note} onChange={e=>setForm(p=>({...p,note:e.target.value}))} placeholder={t.teacher.notePlaceholder}/>
          </div>
        </div>
        <button className="btn btn-p" onClick={handleAdd}>{added?t.teacher.addedBtn:t.teacher.addBtn}</button>
      </div>
      {sentences.length>0 && (
        <div className="dcard" style={{marginBottom:"14px"}}>
          <h3>{t.teacher.addedTitle} ({sentences.length})</h3>
          {sentences.map(s=>(
            <div key={s.id} style={{padding:"8px",borderBottom:"1px solid var(--pd)",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <span style={{fontFamily:"Amiri",fontSize:"1.05rem",direction:"rtl"}}>{s.sentence}</span>
              <span style={{fontSize:".78rem",color:"var(--gold)"}}>{t.levelTitles[s.level-1]?.sub}</span>
            </div>
          ))}
        </div>
      )}
      <div className="dcard">
        <h3>{t.teacher.analyticsTitle}</h3>
        {analytics.map((d,i)=>(
          <div className="abar-wrap" key={i}>
            <div className="abar-lbl"><span>{d.name} — {d.students} {t.teacher.students}</span><span style={{color:d.score>=80?"var(--g)":"var(--red)"}}>{t.teacher.avg} {d.score}%</span></div>
            <div className="abar"><div className="afill" style={{width:`${d.score}%`,background:d.score>=80?"var(--gm)":"var(--red)"}}/></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState("ar");
  const [view, setView] = useState("levels");
  const [levels, setLevels] = useState(BASE_LEVELS);
  const [activeLd, setActiveLd] = useState(null);
  const [levelProgress, setLevelProgress] = useState({});
  const t = T[lang];

  const getLt = (id) => ({...t.levelTitles[id-1], topics:t.topics[id-1]});
  const handleLevelClick = useCallback((ld)=>{setActiveLd(ld);setView("exam");},[]);
  const handleFinish = useCallback((acc, passed)=>{
    if (!activeLd) return;
    const lid = activeLd.id;
    setLevelProgress(p=>({...p,[lid]:{accuracy:acc,passed}}));
    if (passed && lid<6) setLevels(p=>p.map(l=>l.id===lid+1?{...l,unlocked:true}:l));
    setActiveLd(null); setView("levels");
  },[activeLd]);
  const handleBack = useCallback(()=>{setActiveLd(null);setView("levels");},[]);

  return (
    <>
      <style>{CSS(lang)}</style>
      <div className="app" dir={t.dir}>
        <div className="lang-bar">
          {[["ar","العربية"],["ur","اردو"],["en","English"]].map(([l,label])=>(
            <button key={l} className={`lang-btn${lang===l?" active":""}`} onClick={()=>setLang(l)}>{label}</button>
          ))}
        </div>
        <div className="header">
          <div className="bismillah">{t.bismillah}</div>
          <h1>{t.appTitle}</h1>
          <h2>{t.appSubtitle}</h2>
          <nav className="nav">
            {[["levels",t.nav.levels],["student",t.nav.student],["teacher",t.nav.teacher]].map(([v,label])=>(
              <button key={v} className={`nav-btn${view===v?" active":""}`} onClick={()=>{setView(v);setActiveLd(null);}}>{label}</button>
            ))}
          </nav>
        </div>
        {view==="levels" && (
          <div className="lvl-grid">
            {levels.map(ld=>(
              <div key={ld.id} className={`lvl-card${!ld.unlocked?" locked":""}${ld.quranic?" quranic":""}`} onClick={()=>ld.unlocked&&handleLevelClick(ld)}>
                {!ld.unlocked && <span style={{position:"absolute",top:11,right:13,fontSize:"1.2rem"}}>🔒</span>}
                <div className="lvl-title">{getLt(ld.id).title}</div>
                <div className="lvl-sub">{getLt(ld.id).sub}</div>
                {ld.quranic && <div style={{fontSize:".76rem",color:"var(--gold)",marginBottom:"7px"}}>{t.levels.quranicNote}</div>}
                <ul className="topics-list">
                  {(getLt(ld.id).topics||[]).slice(0,4).map(tp=><li key={tp}>{tp}</li>)}
                  {(getLt(ld.id).topics||[]).length>4 && <li style={{color:"var(--gold)"}}>{t.levels.more}</li>}
                </ul>
                {ld.unlocked && (
                  <>
                    <div className="prog-wrap"><div className="prog-bar" style={{width:`${(levelProgress[ld.id]||{}).accuracy||0}%`}}/></div>
                    {(levelProgress[ld.id]||{}).passed
                      ? <span className="pass-badge">{t.levels.passed}</span>
                      : <div style={{marginTop:"8px",fontSize:".8rem",color:"var(--inkl)"}}>{t.levels.required}: {ld.required}%</div>}
                  </>
                )}
              </div>
            ))}
          </div>
        )}
        {view==="exam" && activeLd && <ExamScreen ld={activeLd} lt={getLt(activeLd.id)} lang={lang} t={t} onFinish={handleFinish} onBack={handleBack}/>}
        {view==="student" && <StudentDash t={t} levelProgress={levelProgress}/>}
        {view==="teacher" && <TeacherDash t={t}/>}
        <div className="divider" style={{marginTop:"34px"}}>﷽</div>
        <div style={{textAlign:"center",fontSize:".76rem",color:"var(--gold)",paddingBottom:"6px"}}>{t.footer}</div>
        <div style={{textAlign:"center",fontSize:".78rem",color:"var(--inkl)",paddingBottom:"4px"}}>
          A project of{" "}
          <a href="https://darsenizami.net" target="_blank" rel="noopener noreferrer" style={{color:"var(--g)",textDecoration:"none",fontWeight:"bold",borderBottom:"1px solid var(--g)"}}>darsenizami.net</a>
        </div>
        <div style={{textAlign:"center",fontSize:".76rem",color:"var(--inkl)",paddingBottom:"14px"}}>
          Contributions &amp; Feedback:{" "}
          <a href="tel:+923132020392" style={{color:"var(--gold)",textDecoration:"none",fontFamily:"Georgia,serif",letterSpacing:".5px"}}>+92 313 2020392</a>
        </div>
      </div>
    </>
  );
}
