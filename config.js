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
  examQuestions: 40,
  passMark: 37,
  // Time limit for the mock exam, in minutes; the exam ends by itself when it runs out. 0: no limit.
  // The official limit is not published either; change it to match the real test at your school.
  examMinutes: 40,
  // Training videos, in the order learners should watch them. Each file is videos/<id>.mp4 with a picture videos/<id>.jpg.
  // Videos need the internet; they are not saved for offline use.
  videos: [
    { id: 'welcome', secs: 45, title: { en: 'Welcome to Al Khebra Driving Academy', ar: 'مرحباً بك في أكاديمية الخبرة لتعليم القيادة' } },
    { id: 'journey', secs: 204, title: { en: 'Your learning journey', ar: 'رحلتك التعليمية' } },
    { id: 'stages', secs: 256, title: { en: 'Training stages', ar: 'مراحل التدريب' } },
    { id: 'vehicle', secs: 117, title: { en: 'Getting to know the vehicle', ar: 'التعرّف على السيارة' } },
    { id: 'cockpit-drill', secs: 166, title: { en: 'Cockpit drill: before you drive', ar: 'تجهيزات ما قبل القيادة (Cockpit Drill)' } },
    { id: 'controls-upper', secs: 216, title: { en: 'Driver controls: upper part', ar: 'أدوات التحكم: الجزء العلوي' } },
    { id: 'controls-lower', secs: 147, title: { en: 'Driver controls: lower part', ar: 'أدوات التحكم: الجزء السفلي' } },
    { id: 'pedals-automatic', secs: 133, title: { en: 'Foot pedals and gear selector: automatic', ar: 'الدواسات وناقل الحركة: أوتوماتيك' } },
    { id: 'pedals-manual', secs: 212, title: { en: 'Foot pedals and gear selector: manual', ar: 'الدواسات وناقل الحركة: عادي (يدوي)' } },
    { id: 'traffic-lights', secs: 89, title: { en: 'Traffic lights', ar: 'الإشارات الضوئية' } },
    { id: 'roundabouts', secs: 196, title: { en: 'Approaching and negotiating roundabouts', ar: 'الاقتراب من الدوّارات والتعامل معها' } }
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
  feedbackWhatsApp: '97470396840',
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
  serverUrl: 'https://script.google.com/macros/s/AKfycbz0HaCB4W4KUMObYT_2LrIqtAR4zMManusooZJNVWTpdobnSUAQUCx5Nn2M1XxtNTbb/exec'
};
