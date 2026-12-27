/* Owner settings. Edit this file, then redeploy. */
window.APP_CONFIG = {
  appName: { en: 'Rukhsati', ar: 'رخصتي' },
  // The school shown under the app name and on the home screen.
  school: { en: 'Al Khebra Driving Academy', ar: 'أكاديمية الخبرة لتعليم قيادة السيارات' },
  // false: everything is free and the Full access tab is hidden (no selling for now).
  // true: free learners get freePerCategory questions per topic; the rest needs an access code.
  paywall: false,
  // Mock exam. Qatar does not officially publish the test format; 40 questions is widely
  // reported, and reported pass marks are 36 or 37. The stricter one is used.
  // 35 questions, 31 correct answers to pass, as confirmed by the school for the real theory test.
  examQuestions: 35,
  passMark: 31,
  // Time limit for the mock exam, in minutes; the exam ends by itself when it runs out. 0: no limit.
  // 30 minutes, as confirmed by the school for the real theory test.
  examMinutes: 30,
  // Training videos, in the order learners should watch them, in three groups: school (the school), lessons (driving lessons) and rules (the 11 priority rules). Each file is videos/<id>.mp4 with a picture videos/<id>.jpg.
  // Videos need the internet; they are not saved for offline use.
  videos: [
    { id: 'welcome', group: 'school', secs: 45, title: { en: 'Welcome to Al Khebra Driving Academy', ar: 'مرحباً بك في أكاديمية الخبرة لتعليم القيادة' } },
    { id: 'journey', group: 'school', secs: 204, title: { en: 'Your learning journey', ar: 'رحلتك التعليمية' } },
    { id: 'stages', group: 'school', secs: 256, title: { en: 'Training stages', ar: 'مراحل التدريب' } },
    { id: 'orientation-room', group: 'school', secs: 120, title: { en: 'The orientation room', ar: 'قاعة التوجيه' } },
    { id: 'safety-hall', group: 'school', secs: 120, title: { en: 'The safety hall', ar: 'قاعة السلامة' } },
    { id: 'motorcycle', group: 'school', secs: 135, title: { en: 'Motorcycle training', ar: 'التدريب على الدراجة النارية' } },
    { id: 'vehicle', group: 'lessons', secs: 117, title: { en: 'Vehicle safety basics', ar: 'أساسيات سلامة السيارة' } },
    { id: 'cockpit-drill', group: 'lessons', secs: 166, title: { en: 'Cockpit drill: before you drive', ar: 'تجهيزات ما قبل القيادة (Cockpit Drill)' } },
    { id: 'controls-upper', group: 'lessons', secs: 216, title: { en: 'Driver controls: upper part', ar: 'أدوات التحكم: الجزء العلوي' } },
    { id: 'controls-lower', group: 'lessons', secs: 147, title: { en: 'Driver controls: lower part', ar: 'أدوات التحكم: الجزء السفلي' } },
    { id: 'pedals-automatic', group: 'lessons', secs: 133, title: { en: 'Foot pedals and gear selector: automatic', ar: 'الدواسات وناقل الحركة: أوتوماتيك' } },
    { id: 'pedals-manual', group: 'lessons', secs: 212, title: { en: 'Foot pedals and gear selector: manual', ar: 'الدواسات وناقل الحركة: عادي (يدوي)' } },
    { id: 'vehicle-control', group: 'lessons', secs: 113, title: { en: 'The system of vehicle control', ar: 'نظام التحكم في السيارة' } },
    { id: 'uphill-manual', group: 'lessons', secs: 86, title: { en: 'Moving off uphill: manual', ar: 'الانطلاق على منحدر صاعد: عادي (يدوي)' } },
    { id: 'major-to-minor', group: 'lessons', secs: 98, title: { en: 'Turning from a major road into a minor road', ar: 'الانعطاف من طريق رئيسي إلى طريق فرعي' } },
    { id: 'minor-to-major', group: 'lessons', secs: 97, title: { en: 'Turning from a minor road into a major road', ar: 'الانعطاف من طريق فرعي إلى طريق رئيسي' } },
    { id: 'emergency-stop', group: 'lessons', secs: 74, title: { en: 'The emergency stop', ar: 'التوقف الاضطراري' } },
    { id: 'crossroads', group: 'lessons', secs: 111, title: { en: 'Crossroads', ar: 'التقاطعات' } },
    { id: 'staggered-crossroads', group: 'lessons', secs: 79, title: { en: 'Staggered crossroads', ar: 'التقاطعات المتعرجة' } },
    { id: 'roundabouts', group: 'lessons', secs: 196, title: { en: 'Approaching and negotiating roundabouts', ar: 'الاقتراب من الدوّارات والتعامل معها' } },
    { id: 'traffic-lights', group: 'lessons', secs: 89, title: { en: 'Traffic lights', ar: 'الإشارات الضوئية' } },
    { id: 'signs-markings', group: 'lessons', secs: 201, title: { en: 'Road signs and markings', ar: 'الإشارات والعلامات الأرضية' } },
    { id: 'dual-carriageways', group: 'lessons', secs: 242, title: { en: 'Dual carriageways', ar: 'الطرق المزدوجة' } },
    { id: 'reverse-parking', group: 'lessons', secs: 257, title: { en: 'Reverse parking', ar: 'الاصطفاف بالرجوع للخلف' } },
    { id: 'three-second-rule', group: 'lessons', secs: 50, title: { en: 'The 3-second rule: keeping a safe distance', ar: 'قاعدة الثواني الثلاث: مسافة الأمان' } },
    { id: 'rule-01', group: 'rules', secs: 25, title: { en: 'Rule 1: priority to the vehicle coming from the left', ar: 'القاعدة 1: الأولوية للمركبة القادمة من اليسار' } },
    { id: 'rule-02', group: 'rules', secs: 22, title: { en: 'Rule 2: priority to the paved road', ar: 'القاعدة 2: الأولوية للطريق المعبّد' } },
    { id: 'rule-03', group: 'rules', secs: 32, title: { en: 'Rule 3: give way to the main road', ar: 'القاعدة 3: الأولوية للطريق الرئيسي' } },
    { id: 'rule-04a', group: 'rules', secs: 20, title: { en: 'Rule 4 (part 1): roundabouts, the vehicle on the left', ar: 'القاعدة 4 (الجزء 1): الدوّارات، المركبة القادمة من اليسار' } },
    { id: 'rule-04b', group: 'rules', secs: 21, title: { en: 'Rule 4 (part 2): roundabouts, the first to arrive', ar: 'القاعدة 4 (الجزء 2): الدوّارات، الأسبق في الوصول' } },
    { id: 'rule-04c', group: 'rules', secs: 29, title: { en: 'Rule 4 (part 3): roundabouts, the vehicle going straight', ar: 'القاعدة 4 (الجزء 3): الدوّارات، المركبة المتجهة للأمام' } },
    { id: 'rule-05', group: 'rules', secs: 20, title: { en: 'Rule 5: entering the service lane from the main road', ar: 'القاعدة 5: الدخول من الطريق الرئيسي إلى الطريق الخدمي' } },
    { id: 'rule-06', group: 'rules', secs: 20, title: { en: 'Rule 6: U-turns', ar: 'القاعدة 6: الدوران للخلف (U-turn)' } },
    { id: 'rule-07', group: 'rules', secs: 22, title: { en: 'Rule 7: pedestrian crossings', ar: 'القاعدة 7: ممرات المشاة' } },
    { id: 'rule-08', group: 'rules', secs: 47, title: { en: 'Rule 8: police, emergency and military vehicles', ar: 'القاعدة 8: مركبات الشرطة والطوارئ والمركبات العسكرية' } },
    { id: 'rule-09', group: 'rules', secs: 25, title: { en: 'Rule 9: T-junctions', ar: 'القاعدة 9: التقاطع على شكل حرف T' } },
    { id: 'rule-10', group: 'rules', secs: 25, title: { en: 'Rule 10: two vehicles crossing at a junction', ar: 'القاعدة 10: مركبتان متقاطعتان عند التقاطع' } },
    { id: 'rule-11', group: 'rules', secs: 62, title: { en: 'Rule 11: vehicles joining the road, from buildings, parking or reversing', ar: 'القاعدة 11: المركبات الخارجة إلى الطريق من المباني أو المواقف أو بالرجوع للخلف' } }
  ],
  // How many questions per category are free.
  freePerCategory: 4,
  // Where a learner buys an access code (a payment link, a WhatsApp link, your site).
  // Leave empty to show "ask your driving school / seller for a code".
  buyUrl: '',
  // Where learners send feedback (a form link or a WhatsApp link). Leave empty and the
  // feedback screen offers "copy" only: this app has no server, so nothing reaches you by itself.
  feedbackUrl: '',
  // The school's WhatsApp number, with the country code and no "+" or spaces. When set, the
  // feedback screen opens WhatsApp with the learner's feedback already written in.
  feedbackWhatsApp: '97471019152',   // Birkat branch
  // School branches shown on the home screen, each with call and WhatsApp buttons.
  branches: [
    { name: { en: 'Birkat Al Awamer branch', ar: 'فرع بركة العوامر' }, phone: '97471019152' },
    { name: { en: 'Ain Khaled branch', ar: 'فرع عين خالد' }, phone: '97430395188' }
  ],
  // Price text shown on the upgrade screen, e.g. { en: 'QAR 25 one-time', ar: '25 ريال مرة واحدة' }.
  price: { en: '', ar: '' },
  // Access codes: SHA-256 hashes made by `node tools/make-codes.mjs`. Never put plain codes here.
  codeSalt: 'rukhsati-v1',
  codeHashes: [],
  // Supervisor codes: hashes made by `node tools/make-codes.mjs 5 supervisor`. A supervisor types
  // their code on the learner's phone to add or delete an assessment result.
  supervisorHashes: [],
  // The learner API web app address (…/exec) from server/README.md. When set, learners' details go to
  // your school's Google Sheet, supervisors enter results in the supervisor portal, and the results show
  // in the app. Leave empty for the offline version (supervisor codes on the learner's phone).
  serverUrl: 'https://script.google.com/macros/s/AKfycbz0HaCB4W4KUMObYT_2LrIqtAR4zMManusooZJNVWTpdobnSUAQUCx5Nn2M1XxtNTbb/exec',
  // Lesson booking (only with serverUrl). Learners ask for a day and a time of day; staff confirm the
  // exact time in the supervisor portal. Keep bookingClosedDays the same as BOOKING.closedDays in server/Shared.gs.
  bookingClosedDays: [5],   // 0 Sunday … 5 Friday, 6 Saturday: days the school takes no lessons
  bookingMaxDays: 30,       // how far ahead a learner may ask
  bookingSlots: [
    { id: 'morning', label: { en: 'Morning (7–11)', ar: 'صباحاً (7–11)', ur: 'صبح (7–11)', hi: 'सुबह (7–11)', ml: 'രാവിലെ (7–11)', ta: 'காலை (7–11)' } },
    { id: 'afternoon', label: { en: 'Afternoon (12–4)', ar: 'ظهراً (12–4)', ur: 'دوپہر (12–4)', hi: 'दोपहर (12–4)', ml: 'ഉച്ച (12–4)', ta: 'மதியம் (12–4)' } },
    { id: 'evening', label: { en: 'Evening (4–9)', ar: 'مساءً (4–9)', ur: 'شام (4–9)', hi: 'शाम (4–9)', ml: 'വൈകുന്നേരം (4–9)', ta: 'மாலை (4–9)' } }
  ]
};
