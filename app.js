/* Rukhsati: learner-driver practice app. Data stays in this browser; with CFG.serverUrl set, the learner's
   details go to the school's Google Apps Script server (server/Api.gs) and supervisor results come back. */
(function () {
  'use strict';
  var CFG = window.APP_CONFIG, QS = window.QUESTIONS, CATS = window.CATEGORIES, SIGNS = window.SIGNS;
  var KEY = 'rukhsati.v1';
  var SRV = typeof CFG.serverUrl === 'string' && /^https:\/\/[^\s]+$/.test(CFG.serverUrl) ? CFG.serverUrl : '';
  // Languages, in menu order. Arabic and English live in this file; the others come from lang/*.js.
  var LANGS = [
    { code: 'ar', name: 'العربية', dir: 'rtl' }, { code: 'en', name: 'English', dir: 'ltr' },
    { code: 'ur', name: 'اردو', dir: 'rtl' }, { code: 'hi', name: 'हिन्दी', dir: 'ltr' },
    { code: 'ml', name: 'മലയാളം', dir: 'ltr' }, { code: 'ta', name: 'தமிழ்', dir: 'ltr' },
    { code: 'bn', name: 'বাংলা', dir: 'ltr' }, { code: 'ne', name: 'नेपाली', dir: 'ltr' }, { code: 'tl', name: 'Filipino', dir: 'ltr' }
  ];
  function langInfo(code) { for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code === code) return LANGS[i]; return null; }
  var QUIZ_LEN = 10;

  var T = {
    en: {
      regTitle: 'Learner registration', regIntro: 'Register once to start. Your details are used for your supervisor assessments and your feedback.', fName: 'Full name', fPhone: 'Mobile number', fPhoneHint: 'Qatar mobile, 8 digits, e.g. <bdi dir="ltr">3312 3456</bdi>', fEmail: 'Email', fRegNo: 'School admission number', consent: 'I agree that my details are saved on this device and shown to my supervisor.', regSave: 'Register', profSave: 'Save changes', profTitle: 'My details', editProf: 'Edit my details', welcome: 'Welcome,', learner: 'Learner', regNoShort: 'Admission no.', profSaved: 'Your details are saved.', eName: 'Enter your full name (at least 2 letters).', ePhone: 'Enter a Qatar mobile number: 8 digits starting with 3, 5, 6 or 7.', eEmail: 'Enter a valid email address, e.g. name@example.com.', eRegNo: 'Enter your school admission number (letters and numbers only, up to 20).', eConsent: 'Tick the box to agree before registering.', privacyNote: 'Your details stay on this device. They are not sent anywhere yet.',
      consentSrv: 'I agree that my details are sent to my driving school and shown to my supervisors.', privacyNoteSrv: 'Your details are sent to your driving school only, so your supervisors can record your results.',
      assessIntroSrv: 'Results of the assessment tests given by your supervisor. Your school records them, and they appear here.', srvWait: 'Your school still needs to confirm your registration. Your results will appear here after that.', srvNo: 'Your school could not confirm your details. Check your school admission number in My details, or contact your school.', srvOff: 'Could not reach your school. Check your internet connection and try again.', srvRefresh: 'Refresh', srvAt: 'Updated {time}', srvPending: 'Saved on this phone. It will be sent to your school when you are online.',
      progressLine: '{done} of {total} questions answered correctly', examIntro: '{n} questions, mixed from all topics. You see the answers at the end.', passNeed: 'To pass you need {score}.', fbStar: '{n} out of 5',
      tagline: 'Practise for the Qatar driving theory test', home: 'Home', practice: 'Practice', exam: 'Mock exam',
      contact: 'Contact the school', call: 'Call', chat: 'WhatsApp', lessons: 'My lessons', videos: 'Videos', videosIntro: 'Training videos from the school. Watch them in order. They need the internet.', watched: 'Watched', vidCount: '{done} of {total} watched', vidOffline: 'You are offline. Videos need the internet.', vgSchool: 'About the school', vgLessons: 'Driving lessons', vgRules: 'The 11 rules of traffic priority', premium: 'Full access', language: 'Language',
      progress: 'Your progress',
      lastExam: 'Last mock exam', noExam: 'No mock exam taken yet', passed: 'Passed', failed: 'Not passed',
      start: 'Start', questions: 'questions', free: 'free', locked: 'Locked', weak: 'My mistakes',
      weakDesc: 'Questions you last answered wrong', noWeak: 'No mistakes to review. Well done.',
      question: 'Question', next: 'Next', finish: 'Finish', correct: 'Correct', wrong: 'Wrong',
      rightAnswer: 'Correct answer', result: 'Result', score: 'Score', again: 'Try again', backHome: 'Back to home',
     
      examNote: 'The official test format is not published by the authorities. These numbers are the commonly reported ones.',
      certBtn: 'Download certificate', certDone: 'The certificate was downloaded.', book: 'Book a lesson', bookIntro: 'Ask your school for a driving lesson. The school confirms the exact time.', bookDate: 'Day', bookSlot: 'Time of day', bookNote: 'Note for the school (optional)', bookSend: 'Send request', bookSent: 'Your request was sent. The school will confirm the time.', bookClosed: 'The school takes no lessons on that day. Choose another day.', bookBadDate: 'Choose a day from tomorrow up to {n} days ahead.', bookTooMany: 'You already have 3 open requests. Wait for them, or cancel one.', bookDup: 'You already asked for that day and time.', bookWait: 'Booking opens once your school confirms your registration.', bookFail: 'Could not reach your school. Try again when you are online.', myBookings: 'My requests', noBookings: 'No requests yet.', bPending: 'Waiting', bConfirmed: 'Confirmed', bDeclined: 'Declined', bCancelled: 'Cancelled', bAt: 'Confirmed for {when}', bWith: 'Supervisor', bReply: 'School', bCancel: 'Cancel request', bCancelled2: 'The request was cancelled.', bTooLate: 'It is too late to cancel in the app. Please call your school.', bUpdated: 'Updated', startExam: 'Start mock exam', time: 'Time', examTimeLimit: 'Time limit: {min} minutes. The exam ends by itself when the time is up.', timeLeft: 'Time left', timeUp: 'Time is up. Your exam was marked with the answers you gave.', notAnswered: 'Not answered', newResultTitle: 'New assessment result', newResultText: 'New results from your supervisor: {n}', seeResult: 'See the result', newPill: 'New', review: 'Questions to review', allRight: 'Every answer was correct.',
      yourAnswer: 'Your answer', quit: 'Quit',
      lessonsIntro: 'Keep a record of your driving lessons.', date: 'Date', minutes: 'Minutes', instructor: 'Instructor',
      notes: 'Notes', add: 'Add lesson', del: 'Delete', totalHours: 'Total training', hours: 'h', min: 'min',
      noLessons: 'No lessons recorded yet.', badLesson: 'Enter a date and a duration between 1 and 600 minutes.',
      premiumOn: 'Full access is active on this device.', premiumOff: 'You are using the free version.',
      premiumGets: 'Full access includes:', gAll: 'All {n} questions in every topic', gExam: 'Unlimited mock exams',
      gWeak: 'Review of your own mistakes', price: 'Price', buy: 'Get an access code',
      askSeller: 'Ask your driving school or seller for an access code.', code: 'Access code', unlock: 'Unlock',
      badCode: 'This code is not valid.', okCode: 'Unlocked. Enjoy full access.', needPremium: 'This part needs full access.',
      seePremium: 'See full access', disclaimer: 'Unofficial practice tool. Not affiliated with the Ministry of Interior or the General Directorate of Traffic. Always follow the current traffic law and your instructor.',
      reset: 'Erase my data', resetAsk: 'Erase all progress, exams and lessons on this device?', resetYes: 'Yes, erase', cancel: 'Cancel',
      assess: 'Assessments', assessIntro: 'Results of the assessment tests given by your supervisor. Only a supervisor can add or delete a result.', supLogin: 'Supervisor sign-in', supCode: 'Supervisor code', supEnter: 'Sign in', supBad: 'This supervisor code is not valid.', supOn: 'Supervisor mode is on.', supExit: 'Sign out', supHint: 'For supervisors only.', supervisor: 'Supervisor', aResult: 'Result', aPass: 'Passed', aFail: 'Needs more training', aScore: 'Score out of 100 (optional)', addAssess: 'Add result', noAssess: 'No assessment results recorded yet.', lastAssess: 'Last supervisor assessment', badAssess: 'Enter a date and the supervisor name. The score, if given, must be between 0 and 100.', aCount: 'Assessments passed',
      feedback: 'Feedback', fbIntro: 'Tell us what you think of the app.', fbRate: 'Your rating', fbText: 'Your comment', fbSave: 'Save feedback', fbBad: 'Choose a rating or write a comment.', fbSaved: 'Thank you. Your feedback is saved on this device.', fbCopy: 'Copy my feedback', fbCopied: 'Copied. Paste it in a message to your driving school.', fbSend: 'Send it to us', fbMine: 'Your saved feedback', fbHow: 'Copy it and send it to your driving school.'
    },
    ar: {
      regTitle: 'تسجيل الطالب', regIntro: 'سجّل مرة واحدة للبدء. تُستخدم بياناتك في تقييمات المشرف وفي رأيك عن التطبيق.', fName: 'الاسم الكامل', fPhone: 'رقم الجوال', fPhoneHint: 'جوال قطري من 8 أرقام، مثل <bdi dir="ltr">3312 3456</bdi>', fEmail: 'البريد الإلكتروني', fRegNo: 'رقم التسجيل بالمدرسة', consent: 'أوافق على حفظ بياناتي على هذا الجهاز وعرضها على المشرف.', regSave: 'تسجيل', profSave: 'حفظ التعديلات', profTitle: 'بياناتي', editProf: 'تعديل بياناتي', welcome: 'أهلاً،', learner: 'الطالب', regNoShort: 'رقم التسجيل', profSaved: 'تم حفظ بياناتك.', eName: 'اكتب اسمك الكامل (حرفان على الأقل).', ePhone: 'اكتب رقم جوال قطري: 8 أرقام تبدأ بـ 3 أو 5 أو 6 أو 7.', eEmail: 'اكتب بريداً إلكترونياً صحيحاً، مثل name@example.com.', eRegNo: 'اكتب رقم التسجيل بالمدرسة (حروف وأرقام فقط، حتى 20).', eConsent: 'ضع علامة الموافقة قبل التسجيل.', privacyNote: 'بياناتك محفوظة على هذا الجهاز فقط، ولا تُرسل إلى أي جهة حالياً.',
      consentSrv: 'أوافق على إرسال بياناتي إلى مدرسة القيادة وعرضها على المشرفين.', privacyNoteSrv: 'تُرسل بياناتك إلى مدرسة القيادة فقط، ليتمكن المشرفون من تسجيل نتائجك.',
      assessIntroSrv: 'نتائج الاختبارات التقييمية التي يجريها لك المشرف. تسجّلها مدرستك وتظهر هنا.', srvWait: 'لم تؤكد مدرستك تسجيلك بعد. ستظهر نتائجك هنا بعد التأكيد.', srvNo: 'لم تتمكن مدرستك من تأكيد بياناتك. تحقّق من رقم التسجيل بالمدرسة في «بياناتي» أو تواصل مع مدرستك.', srvOff: 'تعذّر الاتصال بمدرستك. تحقّق من اتصال الإنترنت وحاول مرة أخرى.', srvRefresh: 'تحديث', srvAt: 'آخر تحديث {time}', srvPending: 'تم الحفظ على هذا الهاتف، وسيُرسل إلى مدرستك عند اتصالك بالإنترنت.',
      progressLine: '{done} من {total} سؤالاً أجبت عنه بشكل صحيح', examIntro: '{n} سؤالاً متنوعاً من جميع المواضيع. تظهر الإجابات في النهاية.', passNeed: 'للنجاح تحتاج إلى {score}.', fbStar: '{n} من 5',
      tagline: 'تدرّب على الاختبار النظري لرخصة القيادة في قطر', home: 'الرئيسية', practice: 'تدريب', exam: 'اختبار تجريبي',
      contact: 'تواصل مع المدرسة', call: 'اتصال', chat: 'واتساب', lessons: 'دروسي', videos: 'فيديوهات', videosIntro: 'فيديوهات تدريبية من المدرسة. شاهدها بالترتيب. تحتاج إلى الإنترنت.', watched: 'تمت المشاهدة', vidCount: 'شاهدت {done} من {total}', vidOffline: 'أنت غير متصل بالإنترنت. الفيديوهات تحتاج إلى الإنترنت.', vgSchool: 'عن المدرسة', vgLessons: 'دروس القيادة', vgRules: 'القواعد والأولويات المرورية الإحدى عشرة', premium: 'الوصول الكامل', language: 'اللغة',
      progress: 'تقدمك',
      lastExam: 'آخر اختبار تجريبي', noExam: 'لم تجرِ أي اختبار تجريبي بعد', passed: 'ناجح', failed: 'لم تنجح',
      start: 'ابدأ', questions: 'سؤالاً', free: 'مجاني', locked: 'مقفل', weak: 'أخطائي',
      weakDesc: 'الأسئلة التي أخطأت فيها آخر مرة', noWeak: 'لا توجد أخطاء للمراجعة. أحسنت.',
      question: 'السؤال', next: 'التالي', finish: 'إنهاء', correct: 'إجابة صحيحة', wrong: 'إجابة خاطئة',
      rightAnswer: 'الإجابة الصحيحة', result: 'النتيجة', score: 'الدرجة', again: 'حاول مرة أخرى', backHome: 'العودة إلى الرئيسية',
     
      examNote: 'الجهات الرسمية لا تنشر صيغة الاختبار. هذه الأرقام هي المتداولة.',
      certBtn: 'تحميل الشهادة', certDone: 'تم تنزيل الشهادة.', book: 'احجز حصة', bookIntro: 'اطلب حصة قيادة من مدرستك. المدرسة تؤكد الوقت بالضبط.', bookDate: 'اليوم', bookSlot: 'الفترة', bookNote: 'ملاحظة للمدرسة (اختياري)', bookSend: 'إرسال الطلب', bookSent: 'تم إرسال طلبك. ستؤكد المدرسة الوقت.', bookClosed: 'المدرسة لا تعطي حصصاً في هذا اليوم. اختر يوماً آخر.', bookBadDate: 'اختر يوماً من الغد حتى {n} يوماً قادماً.', bookTooMany: 'لديك 3 طلبات مفتوحة. انتظر الرد أو ألغِ أحدها.', bookDup: 'طلبت هذا اليوم وهذه الفترة من قبل.', bookWait: 'يُفتح الحجز بعد أن تؤكد المدرسة تسجيلك.', bookFail: 'تعذر الوصول إلى مدرستك. حاول مرة أخرى عند الاتصال بالإنترنت.', myBookings: 'طلباتي', noBookings: 'لا توجد طلبات بعد.', bPending: 'بانتظار التأكيد', bConfirmed: 'مؤكد', bDeclined: 'مرفوض', bCancelled: 'ملغى', bAt: 'مؤكد في {when}', bWith: 'المشرف', bReply: 'المدرسة', bCancel: 'إلغاء الطلب', bCancelled2: 'تم إلغاء الطلب.', bTooLate: 'فات وقت الإلغاء من التطبيق. يرجى الاتصال بالمدرسة.', bUpdated: 'تحديث', startExam: 'ابدأ الاختبار التجريبي', time: 'الوقت', examTimeLimit: 'الوقت المحدد: {min} دقيقة. ينتهي الاختبار تلقائياً عند انتهاء الوقت.', timeLeft: 'الوقت المتبقي', timeUp: 'انتهى الوقت. تم تصحيح اختبارك بالإجابات التي اخترتها.', notAnswered: 'لم تُجب', newResultTitle: 'نتيجة تقييم جديدة', newResultText: 'نتائج جديدة من المشرف: {n}', seeResult: 'اعرض النتيجة', newPill: 'جديد', review: 'أسئلة للمراجعة', allRight: 'جميع إجاباتك صحيحة.',
      yourAnswer: 'إجابتك', quit: 'خروج',
      lessonsIntro: 'سجّل دروس القيادة التي أخذتها.', date: 'التاريخ', minutes: 'الدقائق', instructor: 'المدرب',
      notes: 'ملاحظات', add: 'أضف درساً', del: 'حذف', totalHours: 'إجمالي التدريب', hours: 'س', min: 'د',
      noLessons: 'لا توجد دروس مسجلة بعد.', badLesson: 'أدخل التاريخ ومدة بين 1 و600 دقيقة.',
      premiumOn: 'الوصول الكامل مفعّل على هذا الجهاز.', premiumOff: 'أنت تستخدم النسخة المجانية.',
      premiumGets: 'الوصول الكامل يشمل:', gAll: 'جميع الأسئلة ({n}) في كل المواضيع', gExam: 'اختبارات تجريبية غير محدودة',
      gWeak: 'مراجعة أخطائك', price: 'السعر', buy: 'احصل على رمز الوصول',
      askSeller: 'اطلب رمز الوصول من مدرسة القيادة أو البائع.', code: 'رمز الوصول', unlock: 'فتح',
      badCode: 'هذا الرمز غير صحيح.', okCode: 'تم الفتح. استمتع بالوصول الكامل.', needPremium: 'هذا الجزء يحتاج إلى الوصول الكامل.',
      seePremium: 'عرض الوصول الكامل', disclaimer: 'أداة تدريب غير رسمية وغير تابعة لوزارة الداخلية أو الإدارة العامة للمرور. التزم دائماً بقانون المرور الساري وبتعليمات مدربك.',
      reset: 'مسح بياناتي', resetAsk: 'هل تريد مسح كل التقدم والاختبارات والدروس من هذا الجهاز؟', resetYes: 'نعم، امسح', cancel: 'إلغاء',
      assess: 'التقييمات', assessIntro: 'نتائج الاختبارات التقييمية التي يجريها لك المشرف. المشرف فقط يستطيع إضافة نتيجة أو حذفها.', supLogin: 'دخول المشرف', supCode: 'رمز المشرف', supEnter: 'دخول', supBad: 'رمز المشرف غير صحيح.', supOn: 'وضع المشرف مفعّل.', supExit: 'خروج المشرف', supHint: 'للمشرفين فقط.', supervisor: 'المشرف', aResult: 'النتيجة', aPass: 'ناجح', aFail: 'يحتاج تدريباً إضافياً', aScore: 'الدرجة من 100 (اختياري)', addAssess: 'أضف نتيجة', noAssess: 'لا توجد نتائج تقييم مسجلة بعد.', lastAssess: 'آخر تقييم من المشرف', badAssess: 'أدخل التاريخ واسم المشرف. الدرجة إن وُجدت يجب أن تكون بين 0 و100.', aCount: 'التقييمات الناجحة',
      feedback: 'رأيك', fbIntro: 'أخبرنا برأيك في التطبيق.', fbRate: 'تقييمك', fbText: 'تعليقك', fbSave: 'احفظ رأيي', fbBad: 'اختر تقييماً أو اكتب تعليقاً.', fbSaved: 'شكراً لك. تم حفظ رأيك على هذا الجهاز.', fbCopy: 'انسخ رأيي', fbCopied: 'تم النسخ. الصقه في رسالة إلى مدرسة القيادة.', fbSend: 'أرسله إلينا', fbMine: 'رأيك المحفوظ', fbHow: 'انسخه وأرسله إلى مدرسة القيادة.'
    }
  };

  // Fold lang/*.js into the string table, the categories and the questions. Anything a file leaves out falls back to English.
  (function mergeLanguages() {
    var ext = window.LANG_PACKS || {};
    Object.keys(ext).forEach(function (code) {
      var pack = ext[code];
      if (!langInfo(code) || !pack) return;
      T[code] = pack.ui || {};
      (pack.cats ? Object.keys(pack.cats) : []).forEach(function (id) {
        CATS.forEach(function (c) { if (c.id === id) c[code] = pack.cats[id]; });
      });
      QS.forEach(function (q) {
        var tr = (pack.q || {})[q.id] || {};
        if (tr.q) q.q[code] = tr.q; else if (!q.q[code] && pack.signQ && q.q.en === 'What does this sign mean?') q.q[code] = pack.signQ;
        if (tr.o && tr.o.length === 4) q.o[code] = tr.o;
        if (tr.e && q.e) q.e[code] = tr.e;
      });
      if (pack.appName) CFG.appName[code] = pack.appName;
    });
  })();
  // The text for the current language, falling back to English.
  function L(obj) { return obj && (obj[S.lang] !== undefined ? obj[S.lang] : obj.en); }

  /* ---------- state ---------- */
  function fresh() { return { lang: 'ar', stats: {}, exams: [], lessons: [], assessments: [], feedback: null, profile: null, unlock: '', server: null, seen: null, watched: [], bookings: [], bookSeen: {} }; }
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY));
      if (!s || typeof s !== 'object') return fresh();
      var f = fresh();
      f.lang = langInfo(s.lang) && T[s.lang] ? s.lang : 'ar';
      if (s.stats && typeof s.stats === 'object') f.stats = s.stats;
      if (Array.isArray(s.exams)) f.exams = s.exams;
      if (Array.isArray(s.lessons)) f.lessons = s.lessons;
      if (Array.isArray(s.assessments)) f.assessments = s.assessments;
      if (s.profile && typeof s.profile === 'object' && s.profile.name && s.profile.regNo) f.profile = { name: String(s.profile.name), phone: String(s.profile.phone || ''), email: String(s.profile.email || ''), regNo: String(s.profile.regNo) };
      if (s.feedback && typeof s.feedback === 'object') f.feedback = { rating: Number(s.feedback.rating) || 0, text: String(s.feedback.text || '') };
      if (typeof s.unlock === 'string') f.unlock = s.unlock;
      if (Array.isArray(s.seen)) f.seen = s.seen.map(String).slice(-1000);   // assessment results the learner has already looked at
      if (Array.isArray(s.watched)) f.watched = s.watched.map(String).slice(0, 200);   // training videos watched
      if (Array.isArray(s.bookings)) f.bookings = s.bookings.slice(0, 50).map(cleanBooking);   // lesson requests, as the school last sent them
      if (s.bookSeen && typeof s.bookSeen === 'object') Object.keys(s.bookSeen).slice(0, 100).forEach(function (k) { f.bookSeen[String(k)] = String(s.bookSeen[k]); });
      if (s.server && typeof s.server === 'object') f.server = { key: /^[a-f0-9]{64}$/.test(s.server.key) ? s.server.key : '', status: String(s.server.status || ''), dirty: !!s.server.dirty, at: String(s.server.at || '') };
      return f;
    } catch (e) { return fresh(); }
  }
  var S = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage unavailable: app still works for this visit */ } }
  // New results from the school server: ones the learner has not opened the Assessments tab to see yet.
  var freshIds = [];   // shown with a "New" label during this visit to the Assessments tab
  function unseen() { return SRV && S.seen ? S.assessments.filter(function (a) { return S.seen.indexOf(a.id) < 0; }) : []; }
  // Lesson requests whose status changed since the learner last opened the Lessons tab (new requests do not count).
  function cleanBooking(b) {
    b = b && typeof b === 'object' ? b : {};
    var o = {}; ['id', 'date', 'slot', 'note', 'status', 'confirmedDate', 'confirmedTime', 'supervisor', 'reply', 'updatedAt'].forEach(function (k) { o[k] = String(b[k] == null ? '' : b[k]).slice(0, 300); });
    if (['Pending', 'Confirmed', 'Declined', 'Cancelled'].indexOf(o.status) < 0) o.status = 'Pending';   // runs from load(), before later vars are set
    return o;
  }
  function bookChanged() { return SRV ? (S.bookings || []).filter(function (b) { var was = S.bookSeen[b.id]; return was && was !== b.status; }) : []; }
  function markBookSeen() { var m = {}; (S.bookings || []).forEach(function (b) { m[b.id] = b.status; }); S.bookSeen = m; save(); }
  function setBookings(list) {
    S.bookings = list.slice(0, 50).map(cleanBooking);
    S.bookings.forEach(function (b) { if (!S.bookSeen[b.id] && b.status === 'Pending') S.bookSeen[b.id] = b.status; });   // a new request is not news
  }
  function markSeen() {
    unseen().forEach(function (a) { if (freshIds.indexOf(a.id) < 0) freshIds.push(a.id); });
    S.seen = S.assessments.map(function (a) { return a.id; }); save();
  }

  var session = null;   // active quiz or exam
  var timer = null;
  var flash = null;     // one-time message {kind, text}
  var askReset = false; // erase-data confirmation is showing
  var supervisor = false; // supervisor mode: this visit only, ends when leaving the Assessments tab
  var bookBusy = false, bookFresh = [];   // a booking request is being sent; requests marked "Updated" this visit
  var srvBusy = false, srvErr = false, lastSync = 0;   // talking to the school's server; the last try failed

  /* ---------- school server (only when CFG.serverUrl is set) ---------- */
  function srvCall(body) {
    var ctl = window.AbortController ? new AbortController() : null, tm = ctl ? setTimeout(function () { ctl.abort(); }, 20000) : null;
    // text/plain body: no CORS preflight, which Apps Script cannot answer
    return fetch(SRV, { method: 'POST', body: JSON.stringify(body), redirect: 'follow', credentials: 'omit', signal: ctl ? ctl.signal : undefined })
      .then(function (r) { if (tm) clearTimeout(tm); if (!r.ok) throw new Error('http ' + r.status); return r.json(); },
        function (e) { if (tm) clearTimeout(tm); throw e; });
  }
  function sendDetails(retried) {
    var sv = S.server;
    if (!sv || (sv.key && !sv.dirty)) return Promise.resolve();
    var p = S.profile;
    return srvCall({ action: sv.key ? 'update' : 'register', key: sv.key || undefined, name: p.name, phone: p.phone, email: p.email, regNo: p.regNo, lang: S.lang })
      .then(function (r) {
        if (r && r.ok) { if (r.key) sv.key = r.key; sv.status = r.status; sv.dirty = false; save(); return; }
        if (r && r.error === 'unknown_key' && !retried) { sv.key = ''; sv.status = ''; return sendDetails(true); }   // removed at the school: register again
        throw new Error((r && r.error) || 'server');
      });
  }
  function results(again) {
    return srvCall({ action: 'results', key: S.server.key }).then(function (r) {
      if (r && r.error === 'unknown_key' && !again) {   // removed at the school: register again, then read
        S.server.key = ''; S.server.dirty = true;
        return sendDetails(true).then(function () { return results(true); });
      }
      return r;
    });
  }
  function syncServer(detailsChanged) {
    if (!SRV || !S.profile || srvBusy) return;
    if (!S.server) S.server = { key: '', status: '', dirty: true, at: '' };
    if (detailsChanged) S.server.dirty = true;
    srvBusy = true; lastSync = Date.now(); save();
    sendDetails(false).then(function () { return results(false); }).then(function (r) {
      if (!r || !r.ok || !Array.isArray(r.assessments)) throw new Error((r && r.error) || 'server');
      S.server.status = r.status; S.server.at = new Date().toISOString();
      S.assessments = r.assessments.slice(0, 500).map(function (a) {
        return { id: String(a.id), date: String(a.date), supervisor: String(a.supervisor || ''), pass: a.pass === true,
          score: typeof a.score === 'number' && isFinite(a.score) ? a.score : null, notes: String(a.notes || '').slice(0, 300) };
      });
      if (!S.seen) S.seen = [];   // first time: every result counts as new
      if (Array.isArray(r.bookings)) setBookings(r.bookings);
      srvErr = false;
    }).catch(function () {
      srvErr = true;
      if (detailsChanged) flash = { kind: 'no', text: t('srvPending') };
    }).then(function () {
      srvBusy = false; save();
      var r = route();   // redraw only where it shows; elsewhere it could disturb typing
      if (r === 'assess') markSeen();
      var typing = document.activeElement && document.activeElement.form;   // do not redraw a form being filled in
      if (r === 'lessons' && !typing) { bookChanged().forEach(function (b) { if (bookFresh.indexOf(b.id) < 0) bookFresh.push(b.id); }); markBookSeen(); }
      if (r === 'assess' || r === 'home' || !S.profile || (r === 'lessons' && !typing)) render();
    });
  }
  var fbRating = 0;     // rating being chosen on the feedback screen
  var FB_ICON = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-7l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M7 9h10M7 12.5h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

  /* ---------- helpers ---------- */
  function t(k) { var v = (T[S.lang] || {})[k]; return v !== undefined ? v : T.en[k]; }
  function esc(v) {
    return String(v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function shuffle(a) {
    var b = a.slice();
    for (var i = b.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = b[i]; b[i] = b[j]; b[j] = x; }
    return b;
  }
  function byId(id) { for (var i = 0; i < QS.length; i++) if (QS[i].id === id) return QS[i]; return null; }
  function unlocked() { return !CFG.paywall || !!S.unlock && CFG.codeHashes.indexOf(S.unlock) !== -1; }
  function inCat(c) { return QS.filter(function (q) { return q.c === c; }); }
  function freeIn(c) { return inCat(c).slice(0, CFG.freePerCategory); }
  function available(c) { return unlocked() ? inCat(c) : freeIn(c); }
  function weakIds() { return QS.filter(function (q) { return S.stats[q.id] && S.stats[q.id].last === 0; }).map(function (q) { return q.id; }); }
  function masteredCount() { return QS.filter(function (q) { return S.stats[q.id] && S.stats[q.id].last === 1; }).length; }
  function record(id, ok) {
    var st = S.stats[id] || { r: 0, w: 0, last: 0 };
    if (ok) st.r++; else st.w++;
    st.last = ok ? 1 : 0;
    S.stats[id] = st;
  }
  // Registration fields. Arabic-Indic and Persian digits are accepted and stored as 0-9.
  function westDigits(v) { return String(v).replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); }).replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); }); }
  function cleanPhone(v) {
    var d = westDigits(v).replace(/[\s\-().]/g, '');
    d = d.replace(/^(\+974|00974)/, '');
    if (/^974\d{8}$/.test(d)) d = d.slice(3);
    return /^[3567]\d{7}$/.test(d) ? '+974 ' + d.slice(0, 4) + ' ' + d.slice(4) : null;
  }
  function cleanEmail(v) { var e = String(v).trim().toLowerCase(); return e.length <= 100 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e) ? e : null; }
  function cleanRegNo(v) { var r = westDigits(v).trim().toUpperCase().replace(/\s+/g, ''); return /^[A-Z0-9\-\/]{1,20}$/.test(r) ? r : null; }
  function cleanName(v) { var n = String(v).trim().replace(/\s+/g, ' '); return n.length >= 2 && n.length <= 60 ? n : null; }
  function profileForm(p, isNew) {
    p = p || { name: '', phone: '', email: '', regNo: '' };
    var v = function (x) { return esc(x).replace(/^\+974 /, ''); };
    return '<form id="profForm" class="form" novalidate>' +
      '<label>' + t('fName') + '<input id="pName" name="name" type="text" autocomplete="name" maxlength="60" value="' + esc(p.name) + '" required></label>' +
      '<label>' + t('fPhone') + '<span class="inline" dir="ltr"><span class="prefix" dir="ltr">+974</span><input id="pPhone" name="phone" type="tel" dir="ltr" autocomplete="tel-national" inputmode="tel" maxlength="20" value="' + v(p.phone) + '" required></span><small class="muted">' + t('fPhoneHint') + '</small></label>' +
      '<label>' + t('fEmail') + '<input id="pEmail" name="email" type="email" dir="ltr" autocomplete="email" maxlength="100" value="' + esc(p.email) + '" required></label>' +
      '<label>' + t('fRegNo') + '<input id="pRegNo" name="regNo" type="text" dir="ltr" autocomplete="off" maxlength="20" value="' + esc(p.regNo) + '" required></label>' +
      (isNew ? '<label class="check"><input id="pConsent" name="consent" type="checkbox"> <span>' + t(SRV ? 'consentSrv' : 'consent') + '</span></label>' : '') +
      '<button class="btn big" type="submit">' + (isNew ? t('regSave') : t('profSave')) + '</button>' +
      '<p class="muted">' + t(SRV ? 'privacyNoteSrv' : 'privacyNote') + '</p></form>';
  }
  function viewRegister() { return '<section class="card"><h2>' + t('regTitle') + '</h2><p class="muted">' + t('regIntro') + '</p>' + profileForm(null, true) + '</section>'; }
  function viewProfile() { return '<section class="card"><h2>' + t('profTitle') + '</h2>' + profileForm(S.profile, false) + '</section>'; }
  function learnerLine() { return S.profile ? esc(S.profile.name) + ' · ' + t('regNoShort') + ' <bdi dir="ltr">' + esc(S.profile.regNo) + '</bdi>' : ''; }

  // "15 / 40" must read left to right even inside Arabic text
  function frac(a, b) { return '<bdi dir="ltr">' + a + ' / ' + b + '</bdi>'; }
  function fmtTime(sec) { var m = Math.floor(sec / 60), s = sec % 60; return m + ':' + (s < 10 ? '0' : '') + s; }
  function sha256(text) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
    });
  }
  function normCode(c) { return String(c).toUpperCase().replace(/[^A-Z0-9]/g, ''); }

  /* ---------- session building ---------- */
  function makeItems(questions) {
    return questions.map(function (q) {
      // order[i] = original option index shown at position i; original index 0 is the correct one
      return { id: q.id, order: shuffle([0, 1, 2, 3]), picked: null };
    });
  }
  function startQuiz(source) {
    var pool = source === 'weak' ? weakIds().map(byId) : available(source);
    if (!pool.length) return;
    session = { mode: 'quiz', source: source, items: makeItems(shuffle(pool).slice(0, QUIZ_LEN)), i: 0, done: false };
  }
  function startExam() {
    session = { mode: 'exam', items: makeItems(shuffle(QS).slice(0, CFG.examQuestions)), i: 0, done: false, t0: Date.now(), secs: 0, limit: Math.max(0, Math.round(Number(CFG.examMinutes) * 60)) || 0 };
  }
  function scoreOf(s) { return s.items.filter(function (it) { return it.picked !== null && it.order[it.picked] === 0; }).length; }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }

  /* ---------- views ---------- */
  function header(route) {
    var tabs = [['home', t('home')], ['practice', t('practice')], ['exam', t('exam')], ['videos', t('videos')], ['lessons', t('lessons')], ['assess', t('assess')]].concat(CFG.paywall ? [['premium', t('premium')]] : []);
    return '<header class="top"><div class="brand"><span class="logo" role="img" aria-label="' + esc(L(CFG.school)) + '"></span><span class="names"><span>' + esc(L(CFG.appName)) + '</span><span class="school">' + esc(L(CFG.school)) + '</span></span></div>' +
      '<div class="tools">' + (S.profile ? '<a class="btn ghost fb' + (route === 'feedback' ? ' on' : '') + '" id="fbBtn" href="#feedback">' + FB_ICON + '<span>' + t('feedback') + '</span></a>' : '') +
      '<label class="langpick"><span class="sr">' + t('language') + '</span><select id="langSel" aria-label="' + t('language') + '">' + LANGS.filter(function (l) { return T[l.code]; }).map(function (l) {
        return '<option value="' + l.code + '" lang="' + l.code + '"' + (l.code === S.lang ? ' selected' : '') + '>' + l.name + '</option>';
      }).join('') + '</select></label></div></header>' +
      (!S.profile ? '' : '<nav class="tabs">' + tabs.map(function (x) {
        var n = x[0] === 'assess' && route !== 'assess' ? unseen().length : x[0] === 'lessons' && route !== 'lessons' ? bookChanged().length : 0;
        return '<a href="#' + x[0] + '"' + (route === x[0] ? ' class="on" aria-current="page"' : '') + '>' + x[1] + (n ? ' <span class="dot" id="' + x[0] + 'Dot">' + n + '</span>' : '') + '</a>';
      }).join('') + '</nav>');
  }
  function footer() {
    var ctl = askReset
      ? '<div class="confirm" role="alertdialog" aria-label="' + t('reset') + '"><p>' + t('resetAsk') + '</p><button class="btn danger" data-act="resetYes">' + t('resetYes') + '</button> <button class="btn ghost" data-act="resetNo">' + t('cancel') + '</button></div>'
      : '<button class="link" data-act="reset">' + t('reset') + '</button>';
    return '<footer><p>' + t('disclaimer') + '</p>' + (S.profile ? ctl : '') + '</footer>';
  }
  function flashHtml() {
    if (!flash) return '';
    var h = '<p class="msg ' + flash.kind + '" role="status">' + esc(flash.text) + '</p>';
    flash = null;
    return h;
  }
  function lockBox() {
    return '<section class="card center"><h2>' + t('locked') + '</h2><p>' + t('needPremium') + '</p><a class="btn" href="#premium">' + t('seePremium') + '</a></section>';
  }

  function viewHome() {
    var last = S.exams[S.exams.length - 1];
    var done = masteredCount(), pct = Math.round(done / QS.length * 100);
    return '<section class="hero"><span class="school">' + esc(L(CFG.school)) + '</span><h1>' + esc(L(CFG.appName)) + '</h1><p>' + t('tagline') + '</p>' +
      '<p class="who" id="whoami">' + t('welcome') + ' ' + learnerLine() + ' · <a href="#profile">' + t('editProf') + '</a></p>' +
      '<a class="btn big" href="#practice">' + t('practice') + '</a></section>' + newResultCard() +
      '<section class="card"><h2>' + t('progress') + '</h2>' +
      '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><i style="width:' + pct + '%"></i></div>' +
      '<p>' + t('progressLine').replace('{done}', '<strong id="mastered">' + done + '</strong>').replace('{total}', QS.length) + '</p></section>' +
      '<section class="card"><h2>' + t('lastExam') + '</h2>' + (last
        ? '<p><span class="pill ' + (last.pass ? 'ok' : 'no') + '">' + (last.pass ? t('passed') : t('failed')) + '</span> ' + frac(last.score, last.total) + ' · ' + esc(last.date) + '</p>'
        : '<p class="muted">' + t('noExam') + '</p>') + '</section>' + lastAssessCard() + contactCard();
  }
  function contactCard() {
    var bs = CFG.branches || [];
    if (!bs.length) return '';
    return '<section class="card" id="contact"><h2>' + t('contact') + '</h2><ul class="branches">' + bs.map(function (b) {
      var n = String(b.phone || '').replace(/\D/g, ''), local = n.replace(/^974/, '');
      return '<li><strong>' + esc(L(b.name)) + '</strong> <bdi dir="ltr">' + esc(local) + '</bdi><span class="row">' +
        '<a class="btn small" href="tel:+' + n + '">' + t('call') + '</a> ' +
        '<a class="btn small ghost" href="https://wa.me/' + n + '" target="_blank" rel="noopener">' + t('chat') + '</a></span></li>';
    }).join('') + '</ul></section>';
  }
  function newResultCard() {
    var n = unseen().length;
    return n ? '<section class="card alert" id="newResult"><h2>' + t('newResultTitle') + '</h2><p>' + t('newResultText').replace('{n}', '<strong>' + n + '</strong>') + '</p><a class="btn" href="#assess">' + t('seeResult') + '</a></section>' : '';
  }
  function sortedAssess() { return S.assessments.slice().sort(function (a, b) { return a.date < b.date ? 1 : (a.date > b.date ? -1 : (a.id < b.id ? 1 : -1)); }); }
  function assessLine(a) {
    return '<span class="pill ' + (a.pass ? 'ok' : 'no') + '">' + (a.pass ? t('aPass') : t('aFail')) + '</span> ' +
      (a.score === null ? '' : frac(a.score, 100) + ' · ') + '<bdi>' + esc(a.date) + '</bdi>';
  }
  function lastAssessCard() {
    var a = sortedAssess()[0];
    if (!a) return '';
    return '<section class="card" id="lastAssess"><h2>' + t('lastAssess') + '</h2><p>' + assessLine(a) + '</p><p class="muted">' + t('supervisor') + ': ' + esc(a.supervisor) + '</p></section>';
  }
  function todayStr() { var d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); }

  function srvStatus() {
    var sv = S.server || {}, msg = !sv.key ? 'srvPending' : sv.status === 'Rejected' ? 'srvNo' : sv.status !== 'Approved' ? 'srvWait' : '';
    var at = sv.at ? '<bdi dir="ltr">' + esc(sv.at.slice(0, 10) + ' ' + sv.at.slice(11, 16)) + '</bdi>' : '';
    return '<div id="srvStatus">' + (srvErr ? '<p class="note" id="srvOff">' + t('srvOff') + '</p>' : '') +
      (msg ? '<p class="note" id="srvMsg">' + t(msg) + '</p>' : '') +
      '<p class="row start"><button class="btn ghost" data-act="srvRefresh"' + (srvBusy ? ' disabled' : '') + '>' + t('srvRefresh') + '</button>' +
      (at ? '<span class="muted" id="srvAt">' + t('srvAt').replace('{time}', at) + '</span>' : '') + '</p></div>';
  }
  function viewAssess() {
    if (SRV) {
      var ok = S.assessments.filter(function (a) { return a.pass; }).length;
      var items = sortedAssess().map(function (a) {
        var nw = freshIds.indexOf(a.id) >= 0;
        return '<li' + (nw ? ' class="fresh"' : '') + '><div><span>' + (nw ? '<span class="pill new">' + t('newPill') + '</span> ' : '') + assessLine(a) + '</span><span class="muted">' + t('supervisor') + ': ' + esc(a.supervisor) + '</span>' +
          (a.notes ? '<span class="note">' + esc(a.notes) + '</span>' : '') + '</div></li>';
      }).join('');
      return '<section class="card"><h2>' + t('assess') + '</h2><p class="muted">' + t('assessIntroSrv') + '</p>' + srvStatus() +
        '<p>' + t('aCount') + ': <strong id="assessCount">' + frac(ok, S.assessments.length) + '</strong></p>' +
        (items ? '<ul class="list" id="assessList">' + items + '</ul>' : '<p class="muted">' + t('noAssess') + '</p>') + '</section>';
    }
    var passed = S.assessments.filter(function (a) { return a.pass; }).length;
    var rows = sortedAssess().map(function (a) {
      return '<li><div><span>' + assessLine(a) + '</span><span class="muted">' + t('supervisor') + ': ' + esc(a.supervisor) + '</span>' +
        (a.notes ? '<span class="note">' + esc(a.notes) + '</span>' : '') + '</div>' +
        (supervisor ? '<button class="btn ghost" data-act="delAssess" data-id="' + esc(a.id) + '">' + t('del') + '</button>' : '') + '</li>';
    }).join('');
    var panel = supervisor
      ? '<div class="sup" id="supPanel"><p id="supLearner"><strong>' + t('learner') + ':</strong> ' + learnerLine() + (S.profile ? ' · <bdi dir="ltr">' + esc(S.profile.phone) + '</bdi>' : '') + '</p><p class="row"><span class="pill ok">' + t('supOn') + '</span><button class="btn ghost" data-act="supExit">' + t('supExit') + '</button></p>'
      : '<details class="sup" id="supLogin"><summary>' + t('supLogin') + '</summary><p class="muted">' + t('supHint') + '</p>' +
        '<form id="supForm" class="form"><label>' + t('supCode') + '<input id="supCode" type="password" name="code" autocomplete="off" maxlength="40" required></label>' +
        '<button class="btn" type="submit">' + t('supEnter') + '</button></form></details>';
    return '<section class="card"><h2>' + t('assess') + '</h2><p class="muted">' + t('assessIntro') + '</p>' +
      '<p>' + t('aCount') + ': <strong id="assessCount">' + frac(passed, S.assessments.length) + '</strong></p>' +
      (rows ? '<ul class="list" id="assessList">' + rows + '</ul>' : '<p class="muted">' + t('noAssess') + '</p>') + panel +
      (!supervisor ? '' : '<form id="assessForm" class="form" novalidate>' +
      '<label>' + t('date') + '<input id="aDate" type="date" name="date" value="' + todayStr() + '" required></label>' +
      '<label>' + t('supervisor') + '<input id="aSupervisor" type="text" name="supervisor" maxlength="60" required></label>' +
      '<label>' + t('aResult') + '<select id="aPass" name="pass"><option value="1">' + t('aPass') + '</option><option value="0">' + t('aFail') + '</option></select></label>' +
      '<label>' + t('aScore') + '<input id="aScore" type="number" name="score" min="0" max="100" inputmode="numeric"></label>' +
      '<label>' + t('notes') + '<textarea id="aNotes" name="notes" maxlength="300" rows="2"></textarea></label>' +
      '<button class="btn" type="submit">' + t('addAssess') + '</button></form></div>') + '</section>';
  }

  function fbText() { var f = S.feedback; return L(CFG.appName) + ' — ' + (S.profile ? S.profile.name + ' (' + t('regNoShort') + ' ' + S.profile.regNo + ', ' + S.profile.phone + ', ' + S.profile.email + ')\n' : '') + t('fbRate') + ': ' + (f.rating ? f.rating + ' / 5' : '-') + (f.text ? '\n' + f.text : ''); }
  // WhatsApp (with the feedback written in) when the school's number is set, otherwise the feedback link, if any.
  function fbHref() {
    var wa = String(CFG.feedbackWhatsApp || '').replace(/\D/g, '');
    if (wa) return 'https://wa.me/' + wa + '?text=' + encodeURIComponent(fbText());
    return CFG.feedbackUrl || '';
  }
  function viewFeedback() {
    var stars = [1, 2, 3, 4, 5].map(function (n) {
      return '<button type="button" class="star' + (n <= fbRating ? ' on' : '') + '" data-act="star" data-n="' + n + '" aria-pressed="' + (n === fbRating) + '" aria-label="' + t('fbStar').replace('{n}', n) + '">★</button>';
    }).join('');
    var saved = '';
    if (S.feedback) {
      saved = '<h3>' + t('fbMine') + '</h3><p id="fbSavedText" class="note">' + (S.feedback.rating ? frac(S.feedback.rating, 5) : '') +(S.feedback.text ? ' ' + esc(S.feedback.text) : '') + '</p>' +
        '<p class="muted">' + t('fbHow') + '</p><div class="row start"><button class="btn ghost" data-act="fbCopy">' + t('fbCopy') + '</button>' +
        (fbHref() ? '<a class="btn" id="fbLink" href="' + esc(fbHref()) + '" target="_blank" rel="noopener noreferrer">' + t('fbSend') + '</a>' : '') + '</div>';
    }
    return '<section class="card"><h2>' + t('feedback') + '</h2><p class="muted">' + t('fbIntro') + '</p>' +
      '<form id="fbForm" class="form" novalidate><div><span class="muted">' + t('fbRate') + '</span><div class="stars" dir="ltr">' + stars + '</div></div>' +
      '<label>' + t('fbText') + '<textarea id="fbComment" name="text" maxlength="500" rows="3"></textarea></label>' +
      '<button class="btn" type="submit">' + t('fbSave') + '</button></form>' + saved + '</section>';
  }

  function viewPractice() {
    var prem = unlocked();
    var rows = CATS.map(function (c) {
      var all = inCat(c.id).length, av = available(c.id).length;
      return '<li><div><strong>' + esc(L(c)) + '</strong><span class="muted">' + (prem ? all + ' ' + t('questions') : av + ' ' + t('free') + ' · ' + all + ' ' + t('questions')) + '</span></div>' +
        '<button class="btn" data-act="quiz" data-src="' + c.id + '">' + t('start') + '</button></li>';
    }).join('');
    var weak = weakIds().length;
    var weakRow = '<li><div><strong>' + t('weak') + '</strong><span class="muted">' + t('weakDesc') + (prem ? ' (' + weak + ')' : '') + '</span></div>' +
      (prem ? '<button class="btn" data-act="quiz" data-src="weak"' + (weak ? '' : ' disabled') + '>' + t('start') + '</button>'
            : '<a class="btn ghost" href="#premium">' + t('locked') + '</a>') + '</li>';
    return '<section class="card"><h2>' + t('practice') + '</h2><ul class="list">' + rows + weakRow + '</ul></section>';
  }

  function questionHtml(it, reveal) {
    var q = byId(it.id);
    var opts = it.order.map(function (orig, pos) {
      var cls = 'opt';
      if (reveal && it.picked !== null) {
        if (orig === 0) cls += ' right'; else if (pos === it.picked) cls += ' bad';
      } else if (it.picked === pos) cls += ' sel';
      return '<button class="' + cls + '" data-act="pick" data-pos="' + pos + '"' + (reveal && it.picked !== null ? ' disabled' : '') + '>' + esc(L(q.o)[orig]) + '</button>';
    }).join('');
    return (q.img ? '<div class="sign">' + SIGNS[q.img] + '</div>' : '') +
      '<h2 class="q" data-qid="' + q.id + '">' + esc(L(q.q)) + '</h2><div class="opts">' + opts + '</div>';
  }

  function viewQuiz() {
    var s = session, it = s.items[s.i], q = byId(it.id);
    if (s.done) {
      var sc = scoreOf(s);
      return '<section class="card center"><h2>' + t('result') + '</h2><p class="score" id="score">' + frac(sc, s.items.length) + '</p>' +
        '<button class="btn" data-act="quiz" data-src="' + s.source + '">' + t('again') + '</button> <a class="btn ghost" href="#home">' + t('backHome') + '</a></section>';
    }
    var answered = it.picked !== null, ok = answered && it.order[it.picked] === 0;
    var fb = '';
    if (answered) {
      fb = '<div class="fb ' + (ok ? 'ok' : 'no') + '" role="status"><strong>' + (ok ? t('correct') : t('wrong')) + '</strong>' +
        (ok ? '' : '<p>' + t('rightAnswer') + ': ' + esc(L(q.o)[0]) + '</p>') + (q.e ? '<p>' + esc(L(q.e)) + '</p>' : '') + '</div>' +
        '<button class="btn big" data-act="next">' + (s.i === s.items.length - 1 ? t('finish') : t('next')) + '</button>';
    }
    return '<section class="card"><p class="muted">' + t('question') + ' ' + frac(s.i + 1, s.items.length) + '</p>' + questionHtml(it, true) + fb + '</section>';
  }

  function viewExam() {
    if (!unlocked()) return lockBox();
    var s = session;
    if (!s || s.mode !== 'exam') {
      return '<section class="card"><h2>' + t('exam') + '</h2><p>' + t('examIntro').replace('{n}', CFG.examQuestions) + '</p>' +
        '<p>' + t('passNeed').replace('{score}', '<strong>' + frac(CFG.passMark, CFG.examQuestions) + '</strong>') + '</p>' + (CFG.examMinutes > 0 ? '<p id="examLimit">' + t('examTimeLimit').replace('{min}', '<strong>' + CFG.examMinutes + '</strong>') + '</p>' : '') + '<p class="muted">' + t('examNote') + '</p>' +
        '<button class="btn big" data-act="exam">' + t('startExam') + '</button></section>';
    }
    if (s.done) {
      var sc = scoreOf(s), pass = sc >= CFG.passMark;
      var wrong = s.items.filter(function (it) { return it.order[it.picked] !== 0; });
      var rev = wrong.length ? '<h3>' + t('review') + '</h3><ol class="review">' + wrong.map(function (it) {
        var q = byId(it.id);
        return '<li>' + (q.img ? '<div class="sign small">' + SIGNS[q.img] + '</div>' : '') + '<p><strong>' + esc(L(q.q)) + '</strong></p>' +
          '<p class="no-t">' + t('yourAnswer') + ': ' + (it.picked === null ? t('notAnswered') : esc(L(q.o)[it.order[it.picked]])) + '</p><p class="ok-t">' + t('rightAnswer') + ': ' + esc(L(q.o)[0]) + '</p>' + (q.e ? '<p class="why">' + esc(L(q.e)) + '</p>' : '') + '</li>';
      }).join('') + '</ol>' : '<p>' + t('allRight') + '</p>';
      return '<section class="card"><div class="center"><h2>' + t('result') + '</h2><p><span class="pill ' + (pass ? 'ok' : 'no') + '" id="examVerdict">' + (pass ? t('passed') : t('failed')) + '</span></p>' +
        (s.timeUp ? '<p class="msg no" id="timeUp">' + t('timeUp') + '</p>' : '') + '<p class="score" id="score">' + frac(sc, s.items.length) + '</p><p class="muted">' + t('time') + ' ' + fmtTime(s.secs) + '</p>' +
        (pass && S.profile ? '<p><button class="btn" data-act="cert" id="certBtn">⬇ ' + t('certBtn') + '</button></p><p class="ok-t" id="certMsg" hidden>' + t('certDone') + '</p>' : '') +
        '<button class="btn" data-act="exam">' + t('again') + '</button> <a class="btn ghost" href="#home">' + t('backHome') + '</a></div>' + rev + '</section>';
    }
    var it = s.items[s.i];
    return '<section class="card"><p class="muted row"><span>' + t('question') + ' ' + frac(s.i + 1, s.items.length) + '</span>' + (s.limit ? '<span>' + t('timeLeft') + ' <b id="clock"' + (s.limit - s.secs <= 300 ? ' class="low"' : '') + '>' + fmtTime(Math.max(0, s.limit - s.secs)) + '</b></span>' : '<span>' + t('time') + ' <b id="clock">' + fmtTime(s.secs) + '</b></span>') + '</p>' +
      questionHtml(it, false) +
      '<div class="row"><button class="btn ghost" data-act="quit">' + t('quit') + '</button>' +
      '<button class="btn big" data-act="next"' + (it.picked === null ? ' disabled' : '') + '>' + (s.i === s.items.length - 1 ? t('finish') : t('next')) + '</button></div></section>';
  }

  /* ---------- lesson booking (server mode) ---------- */
  function dayPlus(n) { var d = new Date(); d = new Date(d.getTime() - d.getTimezoneOffset() * 60000 + n * 864e5); return d.toISOString().slice(0, 10); }
  function weekday(date) { return new Date(date + 'T00:00:00Z').getUTCDay(); }
  function closedDay(date) { return (CFG.bookingClosedDays || []).indexOf(weekday(date)) >= 0; }
  function slotLabel(id) { var s = (CFG.bookingSlots || []).filter(function (x) { return x.id === id; })[0]; return s ? L(s.label) : id; }
  function bookDay(b) { return b.status === 'Confirmed' && b.confirmedDate ? b.confirmedDate : b.date; }
  function bookCard() {
    var sv = S.server || {};
    if (sv.status !== 'Approved') return '<section class="card" id="bookCard"><h2>' + t('book') + '</h2><p class="note" id="bookWait">' + t('bookWait') + '</p></section>';
    var first = 1; while (closedDay(dayPlus(first))) first++;
    var max = CFG.bookingMaxDays || 30;
    var items = (S.bookings || []).slice().sort(function (a, b) { return bookDay(a) < bookDay(b) ? 1 : -1; }).map(function (b) {
      var nw = bookFresh.indexOf(b.id) >= 0, canCancel = (b.status === 'Pending' || b.status === 'Confirmed') && bookDay(b) > todayStr();
      var cls = b.status === 'Confirmed' ? 'ok' : b.status === 'Declined' ? 'no' : '';
      return '<li data-bid="' + esc(b.id) + '"' + (nw ? ' class="fresh"' : '') + '><div><span>' + (nw ? '<span class="pill new">' + t('bUpdated') + '</span> ' : '') +
        '<strong><bdi dir="ltr">' + esc(b.date) + '</bdi> · ' + esc(slotLabel(b.slot)) + '</strong> <span class="pill ' + cls + '">' + t('b' + b.status) + '</span></span>' +
        (b.status === 'Confirmed' ? '<span class="bat">' + t('bAt').replace('{when}', '<bdi dir="ltr">' + esc(b.confirmedDate + ' ' + b.confirmedTime) + '</bdi>') + (b.supervisor ? ' · ' + t('bWith') + ': ' + esc(b.supervisor) : '') + '</span>' : '') +
        (b.note ? '<span class="muted">' + esc(b.note) + '</span>' : '') +
        (b.reply ? '<span class="note">' + t('bReply') + ': ' + esc(b.reply) + '</span>' : '') + '</div>' +
        (canCancel ? '<button class="btn ghost" data-act="bookCancel" data-id="' + esc(b.id) + '"' + (bookBusy ? ' disabled' : '') + '>' + t('bCancel') + '</button>' : '') + '</li>';
    }).join('');
    return '<section class="card" id="bookCard"><h2>' + t('book') + '</h2><p class="muted">' + t('bookIntro') + '</p>' +
      '<form id="bookForm" class="form" novalidate>' +
      '<label>' + t('bookDate') + '<input id="bDate" type="date" name="date" min="' + dayPlus(1) + '" max="' + dayPlus(max) + '" value="' + dayPlus(first) + '" required></label>' +
      '<label>' + t('bookSlot') + '<select id="bSlot" name="slot">' + (CFG.bookingSlots || []).map(function (x) { return '<option value="' + esc(x.id) + '">' + esc(L(x.label)) + '</option>'; }).join('') + '</select></label>' +
      '<label>' + t('bookNote') + '<input id="bNote" type="text" name="note" maxlength="200"></label>' +
      '<button class="btn" type="submit"' + (bookBusy ? ' disabled' : '') + '>' + t('bookSend') + '</button></form>' +
      '<h3>' + t('myBookings') + '</h3>' + (items ? '<ul class="list" id="bookList">' + items + '</ul>' : '<p class="muted" id="noBookings">' + t('noBookings') + '</p>') + '</section>';
  }
  var BOOK_ERR = { closed_day: 'bookClosed', too_many: 'bookTooMany', duplicate: 'bookDup', not_approved: 'bookWait', too_late: 'bTooLate' };
  function bookSend(body, okText) {
    if (bookBusy || !S.server || !S.server.key) return;
    bookBusy = true; render();
    body.key = S.server.key;
    srvCall(body).then(function (r) {
      if (r && r.ok && Array.isArray(r.bookings)) { setBookings(r.bookings); markBookSeen(); flash = { kind: 'ok', text: t(okText) }; return; }
      var e = r && r.error;
      if (e === 'not_approved' && S.server) S.server.status = 'New';
      flash = { kind: 'no', text: e === 'invalid' && r.fields && r.fields[0] === 'date' ? t('bookBadDate').replace('{n}', CFG.bookingMaxDays || 30) : t(BOOK_ERR[e] || 'bookFail') };
    }).catch(function () { flash = { kind: 'no', text: t('bookFail') }; }).then(function () { bookBusy = false; save(); if (route() === 'lessons') render(); });
  }
  function viewLessons() {
    var total = S.lessons.reduce(function (a, l) { return a + l.minutes; }, 0);
    var today = new Date(); today = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    var rows = S.lessons.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).map(function (l) {
      return '<li><div><strong>' + esc(l.date) + ' · ' + l.minutes + ' ' + t('min') + '</strong>' +
        (l.instructor ? '<span class="muted">' + esc(l.instructor) + '</span>' : '') + (l.notes ? '<span class="note">' + esc(l.notes) + '</span>' : '') + '</div>' +
        '<button class="btn ghost" data-act="del" data-id="' + esc(l.id) + '">' + t('del') + '</button></li>';
    }).join('');
    return '<section class="card"><h2>' + t('lessons') + '</h2><p class="muted">' + t('lessonsIntro') + '</p>' +
      '<p>' + t('totalHours') + ': <strong id="total">' + Math.floor(total / 60) + ' ' + t('hours') + ' ' + (total % 60) + ' ' + t('min') + '</strong></p>' +
      '<form id="lessonForm" class="form" novalidate>' +
      '<label>' + t('date') + '<input type="date" name="date" value="' + today + '" required></label>' +
      '<label>' + t('minutes') + '<input type="number" name="minutes" min="1" max="600" inputmode="numeric" value="60" required></label>' +
      '<label>' + t('instructor') + '<input type="text" name="instructor" maxlength="60"></label>' +
      '<label>' + t('notes') + '<textarea name="notes" maxlength="300" rows="2"></textarea></label>' +
      '<button class="btn" type="submit">' + t('add') + '</button></form>' +
      (rows ? '<ul class="list" id="lessonList">' + rows + '</ul>' : '<p class="muted">' + t('noLessons') + '</p>') + '</section>' + (SRV ? bookCard() : '');
  }

  function fmtLen(n) { return Math.floor(n / 60) + ':' + ('0' + (n % 60)).slice(-2); }
  function viewVideos() {
    var vs = CFG.videos || [], seen = S.watched || [];
    var done = vs.filter(function (v) { return seen.indexOf(v.id) >= 0; }).length;
    return '<section class="card"><h2>' + t('videos') + '</h2><p class="muted">' + t('videosIntro') + '</p>' +
      (navigator.onLine === false ? '<p class="pill no" id="vidOffline">' + t('vidOffline') + '</p>' : '') +
      '<p id="vidCount">' + t('vidCount').replace('{done}', '<strong>' + done + '</strong>').replace('{total}', vs.length) + '</p></section>' +
      [['school', 'vgSchool'], ['lessons', 'vgLessons'], ['rules', 'vgRules']].map(function (g) {
        var list = vs.filter(function (v) { return (v.group || 'school') === g[0]; });
        if (!list.length) return '';
        return '<h2 class="vgroup">' + t(g[1]) + '</h2><ol class="videos" data-group="' + g[0] + '">' + list.map(function (v, i) {
          var w = seen.indexOf(v.id) >= 0;
          // A video with an Arabic version (file <id>-ar.mp4) plays it when the app is in Arabic; a button switches.
          var ar = v.arabic && S.lang === 'ar', src = 'videos/' + v.id + (ar ? '-ar' : '') + '.mp4', alt = 'videos/' + v.id + (ar ? '' : '-ar') + '.mp4';
          return '<li class="card vid' + (w ? ' seen' : '') + '" data-vid="' + esc(v.id) + '"><h3><span class="num">' + (i + 1) + '</span><bdi>' + esc(L(v.title)) + '</bdi></h3>' +
            '<video controls playsinline preload="none" poster="videos/' + esc(v.id) + '.jpg" src="' + esc(src) + '"></video>' +
            '<p class="muted"><bdi>' + fmtLen(v.secs) + '</bdi>' + (w ? ' · <span class="pill ok">' + t('watched') + '</span>' : '') +
            (v.arabic ? ' · <button class="link" data-act="vidAlt" data-src="' + esc(alt) + '" data-other="' + esc(src) + '" lang="' + (ar ? 'en' : 'ar') + '">' + (ar ? 'Watch in English' : 'شاهد بالعربية') + '</button>' : '') + '</p></li>';
        }).join('') + '</ol>';
      }).join('');
  }

  function viewPremium() {
    if (unlocked()) return '<section class="card center"><h2>' + t('premium') + '</h2><p><span class="pill ok" id="premState">' + t('premiumOn') + '</span></p></section>';
    var price = L(CFG.price);
    return '<section class="card"><h2>' + t('premium') + '</h2><p class="muted" id="premState">' + t('premiumOff') + '</p><p>' + t('premiumGets') + '</p>' +
      '<ul class="ticks"><li>' + t('gAll').replace('{n}', QS.length) + '</li><li>' + t('gExam') + '</li><li>' + t('gWeak') + '</li></ul>' +
      (price ? '<p>' + t('price') + ': <strong>' + esc(price) + '</strong></p>' : '') +
      (CFG.buyUrl ? '<p><a class="btn" id="buyLink" href="' + esc(CFG.buyUrl) + '" target="_blank" rel="noopener noreferrer">' + t('buy') + '</a></p>' : '<p>' + t('askSeller') + '</p>') +
      '<form id="codeForm" class="form"><label>' + t('code') + '<input type="text" name="code" autocomplete="off" autocapitalize="characters" maxlength="40" required></label>' +
      '<button class="btn" type="submit">' + t('unlock') + '</button></form></section>';
  }

  /* ---------- render & routing ---------- */
  var ROUTES = { home: viewHome, practice: viewPractice, exam: viewExam, videos: viewVideos, lessons: viewLessons, assess: viewAssess, feedback: viewFeedback, profile: viewProfile, premium: viewPremium };
  function route() { var r = location.hash.replace('#', ''); if (r === 'premium' && !CFG.paywall) return 'home'; return ROUTES[r] || r === 'quiz' ? r : 'home'; }
  function render() {
    var r = route();
    document.documentElement.lang = S.lang;
    document.documentElement.dir = langInfo(S.lang).dir;
    document.title = L(CFG.appName) + ' · ' + t('tagline');
    var body;
    if (!S.profile) body = viewRegister();
    else if (r === 'quiz') { if (session && session.mode === 'quiz') body = viewQuiz(); else { location.hash = '#practice'; return; } }
    else body = ROUTES[r]();
    document.getElementById('app').innerHTML = header(r === 'quiz' ? 'practice' : r) + '<main>' + flashHtml() + body + '</main>' + footer();
  }
  function onRoute() {
    var r = route();
    // leaving a quiz or exam discards it
    if (session && ((session.mode === 'quiz' && r !== 'quiz') || (session.mode === 'exam' && r !== 'exam'))) { session = null; stopTimer(); }
    askReset = false;
    if (r !== 'assess') supervisor = false;
    freshIds = [];
    if (r === 'assess') markSeen();
    if (r === 'lessons') { bookFresh = bookChanged().map(function (b) { return b.id; }); markBookSeen(); } else bookFresh = [];
    render();
    if (r === 'assess' || r === 'lessons') syncServer(false);
    window.scrollTo(0, 0);
  }

  /* ---------- actions ---------- */
  function finishExam() {
    var s = session;
    stopTimer();
    s.secs = Math.round((Date.now() - s.t0) / 1000);
    if (s.limit) s.secs = Math.min(s.secs, s.limit);
    s.done = true;
    s.items.forEach(function (it) { record(it.id, it.order[it.picked] === 0); });
    var sc = scoreOf(s);
    S.exams.push({ date: new Date().toISOString().slice(0, 10), score: sc, total: s.items.length, pass: sc >= CFG.passMark });
    if (S.exams.length > 50) S.exams = S.exams.slice(-50);
    save();
  }

  /* Practice certificate: drawn on a canvas (so Arabic names are shaped by the browser) and saved as a one-page A4 PDF.
     Works offline: no libraries; the logo comes from the page's own stylesheet. */
  function certificate(sc, total, date, done) {
    var W = 2339, H = 1654, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d'), F = 'system-ui,-apple-system,"Segoe UI",Tahoma,"Noto Sans Arabic",Arial,sans-serif';
    var txt = function (s, x, y, size, color, weight, dir) { c.font = (weight || 400) + ' ' + size + 'px ' + F; c.fillStyle = color || '#1c1c1c'; c.textAlign = 'center'; c.direction = dir || 'inherit'; c.fillText(s, x, y); };
    var draw = function (logo) {
      c.fillStyle = '#ffffff'; c.fillRect(0, 0, W, H);
      c.fillStyle = '#1c1c1c'; c.fillRect(0, 0, W, 60); c.fillRect(0, H - 60, W, 60);
      c.fillStyle = '#faab44'; c.fillRect(0, 60, W, 14); c.fillRect(0, H - 74, W, 14);
      c.strokeStyle = '#faab44'; c.lineWidth = 6; c.strokeRect(90, 140, W - 180, H - 280);
      if (logo) c.drawImage(logo, W / 2 - 110, 190, 220, 220);
      txt(CFG.school.ar, W / 2, 480, 54, '#1c1c1c', 700, 'rtl');
      txt(CFG.school.en, W / 2, 545, 42, '#555', 600, 'ltr');
      txt('شهادة اجتياز الاختبار النظري التجريبي', W / 2, 670, 72, '#1c1c1c', 700, 'rtl');
      txt('Mock Theory Exam: Practice Certificate', W / 2, 745, 50, '#8a5a12', 600, 'ltr');
      txt(S.profile.name, W / 2, 900, 96, '#1c1c1c', 700);
      c.fillStyle = '#faab44'; c.fillRect(W / 2 - 500, 935, 1000, 6);
      [['رقم التسجيل بالمدرسة', 'School admission number', S.profile.regNo], ['الدرجة', 'Score', sc + ' / ' + total], ['التاريخ', 'Date', date]].forEach(function (b, i) {
        var x = W / 2 + (1 - i) * 620;   // right to left: admission number, score, date
        txt(b[0], x, 1015, 38, '#333', 600, 'rtl'); txt(b[1], x, 1062, 32, '#666', 400, 'ltr'); txt(b[2], x, 1140, 56, '#1c1c1c', 700, 'ltr');
      });
      txt('هذه شهادة تدريبية من تطبيق ' + CFG.appName.ar + ' لاختبار تجريبي، وليست رخصة قيادة ولا نتيجة امتحان رسمي.', W / 2, 1290, 36, '#555', 400, 'rtl');
      txt('This is a practice certificate from the ' + CFG.appName.en + ' app for a mock exam. It is not a driving licence or an official test result.', W / 2, 1345, 34, '#555', 400, 'ltr');
      var jpg = atob(cv.toDataURL('image/jpeg', 0.9).split(',')[1]), img = new Uint8Array(jpg.length);
      for (var i = 0; i < jpg.length; i++) img[i] = jpg.charCodeAt(i);
      done(pdfWithImage(img, W, H));
    };
    var m = /url\(["']?(data:image\/[^"')]+)["']?\)/.exec(getComputedStyle(document.querySelector('.logo') || document.body).backgroundImage || '');
    if (!m) return draw(null);
    var im = new Image(); im.onload = function () { draw(im); }; im.onerror = function () { draw(null); }; im.src = m[1];
  }
  function pdfWithImage(img, w, h) {
    var enc = function (s) { var b = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) b[i] = s.charCodeAt(i) & 255; return b; };
    var content = 'q 842 0 0 595 0 0 cm /Im0 Do Q';
    var objs = [
      enc('<< /Type /Catalog /Pages 2 0 R >>'),
      enc('<< /Type /Pages /Kids [3 0 R] /Count 1 >>'),
      enc('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>'),
      [enc('<< /Type /XObject /Subtype /Image /Width ' + w + ' /Height ' + h + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + img.length + ' >>\nstream\n'), img, enc('\nendstream')],
      enc('<< /Length ' + content.length + ' >>\nstream\n' + content + '\nendstream')];
    var parts = [enc('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n')], pos = parts[0].length, offs = [];
    objs.forEach(function (o, i) {
      offs.push(pos);
      var seg = [enc((i + 1) + ' 0 obj\n')].concat(o instanceof Uint8Array ? [o] : o, [enc('\nendobj\n')]);
      seg.forEach(function (b) { parts.push(b); pos += b.length; });
    });
    var xref = 'xref\n0 ' + (objs.length + 1) + '\n0000000000 65535 f \n' + offs.map(function (o) { return ('000000000' + o).slice(-10) + ' 00000 n \n'; }).join('') +
      'trailer\n<< /Size ' + (objs.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + pos + '\n%%EOF\n';
    parts.push(enc(xref));
    return new Blob(parts, { type: 'application/pdf' });
  }

  var actions = {
    cert: function (el) {
      var s = session; if (!s || !s.done || !S.profile) return;
      var sc = scoreOf(s), date = new Date().toISOString().slice(0, 10); el.disabled = true;
      certificate(sc, s.items.length, date, function (blob) {
        var url = URL.createObjectURL(blob), a = document.createElement('a');
        a.href = url; a.download = 'rukhsati-certificate-' + String(S.profile.regNo).replace(/[^\w-]+/g, '_') + '-' + date + '.pdf';
        document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
        el.disabled = false; var m = document.getElementById('certMsg'); if (m) m.hidden = false;
      });
    },
    vidAlt: function (el) {
      var v = el.closest('.vid').querySelector('video'), to = el.getAttribute('data-src'), from = el.getAttribute('data-other');
      v.pause(); v.src = to; v.play().catch(function () {});
      el.setAttribute('data-src', from); el.setAttribute('data-other', to);
      var toAr = /-ar\.mp4$/.test(to); el.textContent = toAr ? 'Watch in English' : 'شاهد بالعربية'; el.lang = toAr ? 'en' : 'ar';
    },
    reset: function () { askReset = true; render(); },
    resetNo: function () { askReset = false; render(); },
    resetYes: function () {
      var keep = { lang: S.lang, unlock: S.unlock, assessments: S.assessments, profile: S.profile, server: S.server };   // supervisor results are not the learner's to erase
      S = fresh(); S.lang = keep.lang; S.unlock = keep.unlock; S.assessments = keep.assessments; S.profile = keep.profile; S.server = keep.server;
      askReset = false; session = null; stopTimer(); save();
      if (location.hash !== '#home') location.hash = '#home';
      render();
    },
    quiz: function (el) {
      var src = el.getAttribute('data-src');
      if (src === 'weak' && !unlocked()) { location.hash = '#premium'; return; }
      startQuiz(src);
      if (!session) { flash = { kind: 'ok', text: t('noWeak') }; location.hash = '#practice'; render(); return; }
      if (location.hash !== '#quiz') location.hash = '#quiz';
      render();   // draw at once; the hashchange event that follows redraws the same screen
    },
    exam: function () {
      if (!unlocked()) return;
      stopTimer(); startExam(); render();
      timer = setInterval(function () {
        if (!session || session.mode !== 'exam' || session.done) { stopTimer(); return; }
        session.secs = Math.round((Date.now() - session.t0) / 1000);
        if (session.limit && session.secs >= session.limit) {   // time is up: mark the exam with the answers given
          session.timeUp = true; finishExam(); render(); window.scrollTo(0, 0); return;
        }
        var c = document.getElementById('clock');
        if (c && session.limit) { c.textContent = fmtTime(session.limit - session.secs); if (session.limit - session.secs <= 300) c.className = 'low'; }
        else if (c) c.textContent = fmtTime(session.secs);
      }, 1000);
    },
    quit: function () { session = null; stopTimer(); render(); },
    pick: function (el) {
      if (!session || session.done) return;
      var it = session.items[session.i], pos = Number(el.getAttribute('data-pos'));
      if (!(pos >= 0 && pos <= 3)) return;
      if (session.mode === 'quiz') {
        if (it.picked !== null) return;          // one attempt per question in practice
        it.picked = pos; record(it.id, it.order[pos] === 0); save();
      } else { it.picked = pos; }                // exam: answer can be changed until Next
      render();
    },
    next: function () {
      if (!session || session.done) return;
      if (session.items[session.i].picked === null) return;
      if (session.i < session.items.length - 1) { session.i++; }
      else if (session.mode === 'exam') { finishExam(); }
      else { session.done = true; }
      render(); window.scrollTo(0, 0);
    },
    supExit: function () { supervisor = false; render(); },
    srvRefresh: function () { syncServer(false); render(); },
    bookCancel: function (el) { bookSend({ action: 'cancelBooking', id: el.getAttribute('data-id') }, 'bCancelled2'); },
    delAssess: function (el) {
      if (!supervisor) return;
      var id = el.getAttribute('data-id');
      S.assessments = S.assessments.filter(function (a) { return a.id !== id; });
      save(); render();
    },
    star: function (el) {
      var n = Number(el.getAttribute('data-n'));
      if (!(n >= 1 && n <= 5)) return;
      var box = document.getElementById('fbComment'), typed = box ? box.value : '';
      fbRating = n === fbRating ? 0 : n;
      render();
      box = document.getElementById('fbComment'); if (box) box.value = typed;   // keep what was typed
    },
    fbCopy: function () {
      if (!S.feedback) return;
      var done = function () { flash = { kind: 'ok', text: t('fbCopied') }; render(); };
      var manual = function () {   // clipboard refused: select the text so the learner can copy it by hand
        var el = document.getElementById('fbSavedText');
        if (el && window.getSelection) { var r = document.createRange(); r.selectNodeContents(el); var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r); }
      };
      try { navigator.clipboard.writeText(fbText()).then(done, manual); } catch (e) { manual(); }
    },
    del: function (el) {
      var id = el.getAttribute('data-id');
      S.lessons = S.lessons.filter(function (l) { return l.id !== id; });
      save(); render();
    }
  };

  document.addEventListener('timeupdate', function (ev) {
    var v = ev.target, li = v.closest && v.closest('[data-vid]');
    if (!li || !v.duration || v.currentTime < v.duration * 0.9) return;
    var id = li.getAttribute('data-vid');
    if (!S.watched) S.watched = [];
    if (S.watched.indexOf(id) >= 0) return;
    S.watched.push(id); save();
    li.classList.add('seen');
    var c = document.getElementById('vidCount'), vs = CFG.videos || [];
    if (c) c.innerHTML = t('vidCount').replace('{done}', '<strong>' + vs.filter(function (x) { return S.watched.indexOf(x.id) >= 0; }).length + '</strong>').replace('{total}', vs.length);
    var m = li.querySelector('.muted'); if (m && !m.querySelector('.pill')) m.insertAdjacentHTML('beforeend', ' · <span class="pill ok">' + t('watched') + '</span>');
  }, true);
  document.addEventListener('play', function (ev) {
    // one video at a time
    document.querySelectorAll('video').forEach(function (o) { if (o !== ev.target) o.pause(); });
  }, true);

  document.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-act]') : null;
    if (!el || el.disabled) return;
    var fn = actions[el.getAttribute('data-act')];
    if (fn) fn(el);
  });
  document.addEventListener('submit', function (ev) {
    var f = ev.target;
    if (f.id === 'lessonForm') {
      ev.preventDefault();
      var date = f.date.value, minutes = Number(f.minutes.value);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isInteger(minutes) || minutes < 1 || minutes > 600) { flash = { kind: 'no', text: t('badLesson') }; render(); return; }
      S.lessons.push({ id: String(Date.now()) + Math.floor(Math.random() * 1000), date: date, minutes: minutes, instructor: f.instructor.value.trim().slice(0, 60), notes: f.notes.value.trim().slice(0, 300) });
      save(); render();
    } else if (f.id === 'bookForm') {
      ev.preventDefault();
      var bd = f.date.value, max = CFG.bookingMaxDays || 30;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(bd) || bd < dayPlus(1) || bd > dayPlus(max)) { flash = { kind: 'no', text: t('bookBadDate').replace('{n}', max) }; render(); return; }
      if (closedDay(bd)) { flash = { kind: 'no', text: t('bookClosed') }; render(); return; }
      bookSend({ action: 'book', date: bd, slot: f.slot.value, note: f.note.value.trim().slice(0, 200) }, 'bookSent');
    } else if (f.id === 'supForm') {
      ev.preventDefault();
      var sc = normCode(f.code.value);
      if (!sc || !window.crypto || !crypto.subtle) { flash = { kind: 'no', text: t('supBad') }; render(); return; }
      sha256(CFG.codeSalt + ':supervisor:' + sc).then(function (h) {
        if ((CFG.supervisorHashes || []).indexOf(h) !== -1) supervisor = true; else flash = { kind: 'no', text: t('supBad') };
        render();
      }).catch(function () { flash = { kind: 'no', text: t('supBad') }; render(); });
    } else if (f.id === 'assessForm') {
      ev.preventDefault();
      if (!supervisor) return;
      var aDate = f.date.value, sup = f.supervisor.value.trim().slice(0, 60), raw = f.score.value.trim();
      var score = raw === '' ? null : Number(raw);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(aDate) || !sup || (score !== null && (!Number.isInteger(score) || score < 0 || score > 100))) { flash = { kind: 'no', text: t('badAssess') }; render(); return; }
      S.assessments.push({ id: String(Date.now()) + Math.floor(Math.random() * 1000), date: aDate, supervisor: sup, pass: f.pass.value === '1', score: score, notes: f.notes.value.trim().slice(0, 300) });
      save(); render();
    } else if (f.id === 'profForm') {
      ev.preventDefault();
      var isNew = !S.profile;
      var nm = cleanName(f.name.value), ph = cleanPhone(f.phone.value), em = cleanEmail(f.email.value), rg = cleanRegNo(f.regNo.value);
      var err = !nm ? 'eName' : !ph ? 'ePhone' : !em ? 'eEmail' : !rg ? 'eRegNo' : (isNew && !f.consent.checked) ? 'eConsent' : null;
      if (err) {
        var typed = { name: f.name.value, phone: f.phone.value, email: f.email.value, regNo: f.regNo.value, consent: isNew && f.consent.checked };
        flash = { kind: 'no', text: t(err) }; render();
        var g = document.getElementById('profForm');   // keep what was typed
        if (g) { g.name.value = typed.name; g.phone.value = typed.phone; g.email.value = typed.email; g.regNo.value = typed.regNo; if (g.consent) g.consent.checked = typed.consent; }
        var bad = { eName: 'pName', ePhone: 'pPhone', eEmail: 'pEmail', eRegNo: 'pRegNo', eConsent: 'pConsent' }[err], el = document.getElementById(bad);
        if (el) { el.setAttribute('aria-invalid', 'true'); el.focus(); }
        return;
      }
      S.profile = { name: nm, phone: ph, email: em, regNo: rg };
      save(); flash = { kind: 'ok', text: t('profSaved') };
      if (location.hash !== '#home') location.hash = '#home';
      render();
      syncServer(true);
    } else if (f.id === 'fbForm') {
      ev.preventDefault();
      var txt = f.text.value.trim().slice(0, 500);
      if (!fbRating && !txt) { flash = { kind: 'no', text: t('fbBad') }; render(); return; }
      S.feedback = { rating: fbRating, text: txt };
      fbRating = 0; save(); flash = { kind: 'ok', text: t('fbSaved') }; render();
    } else if (f.id === 'codeForm') {
      ev.preventDefault();
      var code = normCode(f.code.value);
      if (!code || !window.crypto || !crypto.subtle) { flash = { kind: 'no', text: t('badCode') }; render(); return; }
      sha256(CFG.codeSalt + ':' + code).then(function (h) {
        if (CFG.codeHashes.indexOf(h) !== -1) { S.unlock = h; save(); flash = { kind: 'ok', text: t('okCode') }; }
        else flash = { kind: 'no', text: t('badCode') };
        render();
      }).catch(function () { flash = { kind: 'no', text: t('badCode') }; render(); });
    }
  });
  document.addEventListener('change', function (ev) {
    if (ev.target.id !== 'langSel') return;
    var code = ev.target.value;
    if (!langInfo(code) || !T[code]) return;
    S.lang = code; save(); render();
    var sel = document.getElementById('langSel'); if (sel) sel.focus();
  });
  window.addEventListener('hashchange', onRoute);
  // Coming back to the app checks for new results, at most every 5 minutes (not during an exam).
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && Date.now() - lastSync > 300000 && !(session && !session.done)) syncServer(false);
  });

  render();
  syncServer(false);
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(function () { /* offline support is optional */ });
  }
})();
