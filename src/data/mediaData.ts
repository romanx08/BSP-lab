/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MediaArticle {
  id: string;
  title: string;
  titleHebrew?: string;
  outlet: string;
  language: 'Hebrew' | 'English';
  url: string;
  date?: string;
  summary: string;
  summaryHebrew?: string;
  badge: string;
  keyTopics: string[];
}

export interface MediaSection {
  id: 'hebrew' | 'english';
  title: string;
  titleHebrew?: string;
  subtitle: string;
  image: string;
  imageFallback: string;
  imageCaption: string;
  articles: MediaArticle[];
}

export interface RadioInterview {
  id: string;
  title: string;
  titleHebrew: string;
  station: string;
  stationHebrew: string;
  guest: string;
  guestHebrew: string;
  year: string;
  youtubeId: string;
  youtubeEmbedUrl: string;
  youtubeWatchUrl: string;
  description: string;
  descriptionHebrew: string;
  topics: string[];
}

export const HEBREW_MEDIA_ARTICLES: MediaArticle[] = [
  {
    id: 'nrg-sleep-2015',
    title: 'Sound-Based System Developed for Sleep Disorder Screening',
    titleHebrew: 'NRG: פותחה מערכת מבוססת על קול לבדיקת הפרעות שינה',
    outlet: 'NRG (מעריב)',
    language: 'Hebrew',
    url: 'http://www.nrg.co.il/online/13/ART2/683/919.html',
    date: 'March 2015',
    badge: 'National Press',
    summary:
      'Coverage of the breakthrough acoustic diagnostic system developed at BGU by Dr. Yaniv Zigel and Prof. Ariel Tarasiuk, demonstrating how contactless ambient audio recordings can detect obstructive sleep apnea and monitor pediatric and adult sleep architecture without complex wired polysomnography.',
    summaryHebrew:
      'דיווח על פיתוח מערכת אקוסטית בלתי פולשנית באוניברסיטת בן-גוריון בנגב בהובלת ד"ר יניב ציגל ופרופ\' אריאל טרסיוק, המאפשרת אבחון דום נשימה בשינה באמצעות ניתוח קולות נשימה בלבד ללא צורך בריבוי חיישנים מכבידים.',
    keyTopics: ['Acoustic Analysis', 'Sleep Apnea (OSA)', 'Non-contact Screening', 'Soroka Medical Center'],
  },
  {
    id: 'timeout-galileo-2015',
    title: 'Innovative Contact-Free Sleep Quality Assessment via Overnight Breathing Sounds',
    titleHebrew: 'חוקרים פיתחו מערכת חדשנית שאינה מצריכה שימוש בחיישני מגע להערכת איכות השינה באמצעות הקלטת קולות הנשימה במשך שנת לילה TIMEOUT',
    outlet: 'TIMEOUT / גלילאו (Galileo Science)',
    language: 'Hebrew',
    url: 'http://timeout.co.il/%D7%92%D7%9C%D7%99%D7%9C%D7%99%D7%90%D7%95/%D7%9E%D7%93%D7%A2%D7%99%D7%9D-%D7%9E%D7%93%D7%95%D7%99%D7%A7%D7%99%D7%9D/%D7%9C%D7%99%D7%A9%D7%95%D7%9F-%D7%98%D7%95%D7%91',
    date: '2015',
    badge: 'Science Feature',
    summary:
      'Feature article exploring how the BSPLab team applies advanced digital signal processing and machine learning to analyze nighttime breathing and snore acoustics, estimating sleep efficiency and sleep stages without electrodes or nasal cannulas.',
    summaryHebrew:
      'כתבת עומק במדור מדעים מדויקים על האלגוריתמים שפותחו במעבדה לעיבוד אותות ביורפואיים, המנתחים את דפוסי הנשימה והנחירות במהלך הלילה ומעריכים את איכות ושלבי השינה בדיוק גבוה.',
    keyTopics: ['Breathing Sound Processing', 'Touch-free Evaluation', 'Sleep Architecture', 'Machine Learning'],
  },
  {
    id: 'israel-hayom-2013',
    title: 'New: Testing at the Speed of Sound',
    titleHebrew: 'ישראל היום: חדש: בדיקה במהירות הקול',
    outlet: 'ישראל היום (Israel Hayom)',
    language: 'Hebrew',
    url: 'http://www.israelhayom.co.il/article/98083',
    date: 'May 2013',
    badge: 'National Daily',
    summary:
      'Israel Hayom reports on BSPLab’s pioneering diagnostic method replacing overnight hospital sleep laboratory stays with rapid, acoustic-based computational screening that analyzes the acoustic properties of upper airway obstruction.',
    summaryHebrew:
      'סיקור בעיתון ישראל היום על הפיתוח של חוקרי אוניברסיטת בן-גוריון המאפשר אבחון מהיר, נוח וחסכוני של בעיות נשימה בשינה באמצעות מיקרופונים רגישים ועיבוד אותות קוליים מתקדם.',
    keyTopics: ['Speed of Sound Screening', 'Airway Obstruction', 'Biomedical Acoustics', 'Home Care'],
  },
];

export const ENGLISH_MEDIA_ARTICLES: MediaArticle[] = [
  {
    id: 'sciencedaily-sleep-2015',
    title: 'Groundbreaking approach to evaluate sleep disorders developed',
    outlet: 'ScienceDaily / American Associates Ben-Gurion University of the Negev',
    language: 'English',
    url: 'http://www.sciencedaily.com/releases/2015/03/150316122506.htm',
    date: 'March 16, 2015',
    badge: 'International Science Press',
    summary:
      'ScienceDaily covers the landmark study from BGU and Soroka University Medical Center. Dr. Yaniv Zigel and Prof. Ariel Tarasiuk introduced an innovative, non-contact audio analysis methodology that accurately evaluates Obstructive Sleep Apnea (OSA) and sleep wake activity using sound signatures alone, substantially reducing the need for costly overnight polysomnography.',
    keyTopics: ['Obstructive Sleep Apnea', 'Non-invasive Biomarkers', 'Acoustic Classification', 'Clinical Validation'],
  },
  {
    id: 'livescience-snores-2015',
    title: 'This Device Records Your Snores to Track Your Sleep',
    outlet: 'Live Science',
    language: 'English',
    url: 'http://www.livescience.com/50287-breath-recording-sleep-tracker.html',
    date: 'March 31, 2015',
    badge: 'Tech & Science Feature',
    summary:
      'Live Science delves into the technological architecture of BSPLab’s breathing sound and snore detection apparatus. By mapping acoustic spectra and respiratory cycle intervals, the algorithm distinguishes between benign snoring and life-threatening airway collapse episodes with clinical-grade accuracy.',
    keyTopics: ['Snore Spectrum Analysis', 'Respiratory Interruptions', 'Sleep Tracking Technology', 'Biomedical Engineering'],
  },
];

export const RADIO_INTERVIEWS: RadioInterview[] = [
  {
    id: 'radio-darom-zigel-2016',
    title: 'Radio Darom: Dr. Yaniv Zigel on Sound-Based Sleep Medicine Innovation',
    titleHebrew: 'רדיו דרום - ד"ר יניב ציגל 2016',
    station: 'Radio Darom (101.5 FM / 97 FM)',
    stationHebrew: 'רדיו דרום',
    guest: 'Dr. Yaniv Zigel',
    guestHebrew: 'ד"ר יניב ציגל',
    year: '2016',
    youtubeId: 'Zq_J4E63TwA',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/Zq_J4E63TwA',
    youtubeWatchUrl: 'https://www.youtube.com/watch?v=Zq_J4E63TwA',
    description:
      'Broadcast interview on Radio Darom featuring Dr. Yaniv Zigel, Head of the Biomedical Signal Processing Research Lab at Ben-Gurion University of the Negev. Dr. Zigel explains how non-invasive sound recording and bioacoustic algorithms can replace uncomfortable overnight hospital sleep sensors, enabling effortless diagnostic screening directly in the patient’s bedroom.',
    descriptionHebrew:
      'ראיון מיוחד בתחנת רדיו דרום עם ד"ר יניב ציגל, ראש המעבדה לעיבוד אותות ביורפואיים באוניברסיטת בן-גוריון בנגב. ד"ר ציגל מספר על פריצת הדרך הטכנולוגית בניתוח קולות נשימה ודפוסי נחירה, ומסביר כיצד עיבוד אותות מתקדם מחליף את בדיקות המעבדה המסורבלות.',
    topics: ['Radio Broadcast', 'Biomedical Acoustics', 'Sleep Disorder Diagnostics', 'Ben-Gurion University'],
  },
];

export const MEDIA_SECTIONS: MediaSection[] = [
  {
    id: 'hebrew',
    title: 'Hebrew Media Coverage',
    titleHebrew: 'כתבות מהתקשורת הישראלית',
    subtitle: 'National press coverage, science magazines, and medical innovation features in Israel.',
    image: '/images/media/sleep_system_hebrew.png',
    imageFallback: 'https://bsplab.weebly.com/uploads/5/4/8/6/54864235/1435237632.png',
    imageCaption: 'Acoustic sleep analysis experimental setup developed at the BSPLab (Building 64, BGU)',
    articles: HEBREW_MEDIA_ARTICLES,
  },
  {
    id: 'english',
    title: 'International English Media Coverage',
    titleHebrew: 'סיקור תקשורתי בינלאומי',
    subtitle: 'Global medical technology reporting and scientific news releases covering BSPLab discoveries.',
    image: '/images/media/sleep_research_english.jpg',
    imageFallback: 'https://bsplab.weebly.com/uploads/5/4/8/6/54864235/590124_orig.jpg',
    imageCaption: 'Clinical sleep study validation performed in collaboration with Soroka University Medical Center',
    articles: ENGLISH_MEDIA_ARTICLES,
  },
];
