import React, { useState, useEffect, useMemo, useRef } from 'react';
import './App.css';

// --- CUSTOM SVG CALLIGRAPHY AND ICONS ---
const BookIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

const CalendarIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const CheckIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

// eslint-disable-next-line no-unused-vars
const ClockIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const AcademicCapIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0v6" />
  </svg>
);

const SparklesIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
);

const PencilIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
  </svg>
);

const TrophyIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg className="w-4 h-4 inline ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
);

const FileIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

const VideoIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const CURRICULUM = [
  {
    id: "stage-1",
    title: "Stage 1 — Foundation (0 → Basic Reading)",
    arabicTitle: "المرحلة الأولى: التأسيس والقراءة",
    duration: "3–6 months",
    color: "cyan",
    bgClass: "from-cyan-500/15 to-blue-500/5",
    borderClass: "border-cyan-400/40",
    textClass: "text-cyan-600 dark:text-cyan-300",
    goals: [
      "Master basic syntax & grammatical markers",
      "Gain simple sentence understanding",
      "Build initial Quranic vocabulary & recognition"
    ],
    sections: [
      {
        id: "s1-core",
        title: "📘 Core Grammar Foundation",
        desc: "Every lesson: Read carefully, understand rule breakdowns, rewrite text patterns, and memorize terminology.",
        books: [
          { 
            id: "madinah-1", 
            title: "Madinah Arabic Book 1", 
            arabic: "دروس اللغة العربية 1", 
            desc: "Basic pronouns, noun status, basic particles", 
            files: [
              { name: "📖 Main Book", url: "https://dn721207.ca.archive.org/0/items/ArabicLanguageCourseBooks/Madina_Book1_Arabic_Text.pdf" },
              { name: "🔑 Key Concepts", url: "https://understand-arabic.com/wp-content/uploads/2016/03/madina-arabic-book-1-english-key.pdf" },
              { name: "📚 Vocabulary", url: "https://understand-arabic.com/wp-content/uploads/2016/04/madina-book-1-vocabulary.pdf" }
            ],
            videos: [
              { name: "🎥 Video Lectur", url: "https://www.youtube.com/playlist?list=PL-9Rf2H3hcfuSUrhYFfd37RN8ErqPj8BB" },
              // { name: "🎥 Lecture 2: Basic Grammar", url: "https://youtu.be/dQw4w9WgXcQ" }
            ]
          },
          { 
            id: "madinah-2", 
            title: "Madinah Arabic Book 2", 
            arabic: "دروس اللغة العربية 2", 
            desc: "In-depth verb matrices, weak verbs, sister particles",
            files: [
              { name: "📖 Main Book", url: "https://dn721207.ca.archive.org/0/items/ArabicLanguageCourseBooks/Madina_Book2_Arabic_Text.pdf" },
              { name: "🔑 Verb Matrices", url: "https://dn790007.ca.archive.org/0/items/MadinaBook3EnglishKey/Madina_Book_2_-_English_Key.pdf" },
              { name: "📚 Vocabulary", url: "https://understand-arabic.com/wp-content/uploads/2016/04/madina-arabic-book-2-vocabulary1.pdf" }
            ],
            videos: [
              // { name: "🎥 Lecture 1: Verb Matrices", url: "https://youtu.be/dQw4w9WgXcQ" },
              // { name: "🎥 Lecture 2: Advanced Patterns", url: "https://youtu.be/dQw4w9WgXcQ" }
            ]
          },
          { 
            id: "madinah-3", 
            title: "Madinah Arabic Book 3", 
            arabic: "دروس اللغة العربية 3", 
            desc: "Advanced noun derivatives, conditional clauses",
            files: [
              { name: "📖 Main Book", url: "https://dn721207.ca.archive.org/0/items/ArabicLanguageCourseBooks/Madina_Book3_Arabic_Text.pdf" },
              { name: "🔑 Advanced Grammar", url: "https://ia800507.us.archive.org/10/items/MadinaArabicBooks/Madina%20Book%203%20-%20English%20Key.pdf" },
              { name: "📚 Vocabulary", url: "https://understand-arabic.com/wp-content/uploads/2016/04/madina-arabic-book-3-vocabulary.pdf" }
            ],
            videos: [
              // { name: "🎥 Lecture 1: Advanced Derivatives", url: "https://youtu.be/dQw4w9WgXcQ" },
              // { name: "🎥 Lecture 2: Conditional Clauses", url: "https://youtu.be/dQw4w9WgXcQ" }
            ]
          }
        ]
      },
      {
        id: "s1-practice",
        title: "📘 Essential Fluency Practice",
        desc: "Start midway through Madinah Book 2. Your target is speed & absolute comprehension of contextual forms.",
        books: [
          { 
            id: "qisas-nabiyyin", 
            title: "Qisas an-Nabiyyin", 
            arabic: "قصص النبيين للندوي", 
            desc: "Simple prophet stories written with repetitive, classical sentence structures", 
            files: [
              { name: "📖 Main Text", url: "hhttps://abulhasanalinadwi.org/books/qasasun%20nabiyyeen-abulhasan-arabic.pdf" },
              // { name: "🔑 Summary & Notes", url: "https://archive.org/details/QisasAnNabiyyin_summary" }
            ],
            videos: [
              // { name: "🎥 Lecture: Prophet Stories Narration", url: "https://youtu.be/dQw4w9WgXcQ" }
            ]
          },
          { 
            id: "qiraah-rashidah", 
            title: "Qira'ah Rashidah", 
            arabic: "القراءة الراشدة", 
            desc: "Beautiful classical short stories targeting graded reading skills",
            files: [
              { name: "📖 Main Text", url: "https://dn721906.ca.archive.org/0/items/AlQiratur.Rashida12/Al-Qir%60atur.Rashida%20%281-2%29.pdf" },
              // { name: "🔑 Reading Companion", url: "https://archive.org/details/QiraahRashidah_guide" }
            ]
          },
          { 
            id: "al-kitab-asasi", 
            title: "Al-Kitab al-Asasi", 
            arabic: "الكتاب الأساسي", 
            desc: "Standard Arabic series prioritizing structural Arabic language drills",
            files: [
              { name: "📖 Main Text", url: "https://dn720708.ca.archive.org/0/items/AlkitabAlasasi1/alkitab-alasasi1.pdf" },
              // { name: "🔑 Exercises", url: "https://archive.org/details/AlKitabAlAsasi_exercises" }
            ]
          },
          { 
            id: "al-kitab", 
            title: "Al-Kitab", 
            arabic: "الكتاب في تعلم العربية", 
            desc: "Immersion-focused classical & modern academic framework",
            files: [
              { name: "📖 Main Text", url: "https://archive.org/details/alkitbftaallumal0000brus" },
              // { name: "🔑 Academic Framework", url: "https://archive.org/details/AlKitab_framework" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "stage-2",
    title: "Stage 2 — Grammar Building (Intermediate Base)",
    arabicTitle: "المرحلة الثانية: البناء النحوي والصرفي",
    duration: "6–12 months",
    color: "purple",
    bgClass: "from-purple-500/15 to-indigo-500/5",
    borderClass: "border-purple-400/40",
    textClass: "text-purple-600 dark:text-purple-300",
    goals: [
      "Deconstruct Arabic sentence structural layouts (Nahw)",
      "Master classical declensions (I'rab parsing)",
      "Map roots into the 10 structural morphological forms (Sarf)"
    ],
    sections: [
      {
        id: "s2-nahw",
        title: "📘 Nahw (Grammar Core Structure)",
        desc: "Dive into classical rules governing case endings and sentence components.",
        books: [
          { id: "ajrumiyyah", title: "Al-Ajrumiyyah", arabic: "المتن الآجرومية", desc: "The legendary base text for syntactic indicators", resource: "https://www.youtube.com/watch?v=CIryjxle7vs" },
          { id: "qatr-nada-1", title: "Qatr an-Nada (Introduction)", arabic: "قطر الندى وبل الصدى", desc: "Expansive classical commentary by Ibn Hisham on key Nahw matrices" }
        ]
      },
      {
        id: "s2-sarf",
        title: "📘 Sarf (Morphology & Root Mastery)",
        desc: "Study word architecture, root mutation patterns, and semantic alterations.",
        books: [
          { id: "bina-afal", title: "Bina' al-Af'al", arabic: "بناء الأفعال", desc: "The foundational mapping of 35 standard Arabic verb shapes", resource: "https://archive.org/details/bina-al-afal" },
          { id: "lamiya-afal", title: "Lamiya al-Af'al (Optional)", arabic: "لامية الأفعال لابن مالك", desc: "The classic poetic manual detailing advanced morphological intricacies" }
        ]
      }
    ]
  },
  {
    id: "stage-3",
    title: "Stage 3 — Intermediate Classical Arabic",
    arabicTitle: "المرحلة الثالثة: تمكين اللغة والبيان",
    duration: "1–2 years",
    color: "blue",
    bgClass: "from-blue-500/15 to-cyan-500/5",
    borderClass: "border-blue-400/40",
    textClass: "text-blue-600 dark:text-blue-300",
    goals: [
      "Advance through parsing highly complex script paragraphs",
      "Read classical references directly without vocalization marks (harakat)",
      "Acclimate vocabulary to specialized Tafsir & Hadith terminology"
    ],
    sections: [
      {
        id: "s3-grammar-mastery",
        title: "📘 Strong Grammar Mastery",
        desc: "Transition from text-book rules into practical syntax extraction & live parsing.",
        books: [
          { id: "qatr-nada-full", title: "Qatr an-Nada (Deep Analysis)", arabic: "قطر الندى (تمكين)", desc: "Line by line parsing of ancient poetry and Quranic syntax formulations" }
        ]
      },
      {
        id: "s3-reading",
        title: "📘 Intermediate Text Reading",
        desc: "Acquire high-register phrasing from authentic early works.",
        books: [
          { id: "riyad-salihin", title: "Riyad as-Salihin", arabic: "رياض الصالحين", desc: "Perfect entry into prophetic prose with clear structural patterns" },
          { id: "hadith-collections", title: "Simple Hadith Collections", arabic: "الأربعون النووية", desc: "Memorize forty prophetic traditions, observing structural variance" },
          { id: "tafsir-passages", title: "Basic Tafsir Passages", arabic: "تفسير الجلالين", desc: "Concise commentary reading focusing on brief lexical definitions" },
          { id: "tafsir-kathir-sec", title: "Tafsir Ibn Kathir (Selected)", arabic: "تفسير ابن كثير (مقتطفات)", desc: "Analyze simple narrative segments of Quranic exegesis" }
        ]
      }
    ]
  },
  {
    id: "stage-4",
    title: "Stage 4 — Advanced Classical Level",
    arabicTitle: "المرحلة الرابعة: البلاغة والنحو المتقدم",
    duration: "2–4 years",
    color: "orange",
    bgClass: "from-orange-500/15 to-purple-500/5",
    borderClass: "border-orange-400/40",
    textClass: "text-orange-600 dark:text-orange-300",
    goals: [
      "Deconstruct rhetorical dimensions (Balaghah) in scriptural contexts",
      "Understand why word sequencing conveys theological and artistic emphasis",
      "Learn high-level classical grammar rules via traditional metered poetry"
    ],
    sections: [
      {
        id: "s4-balaghah",
        title: "📘 Balaghah (Rhetoric & Style Dynamics)",
        desc: "Learn the secrets of classical rhetoric: Al-Ma'ani, Al-Bayan, and Al-Badi.",
        books: [
          { id: "durus-balagha", title: "Durus al-Balagha", arabic: "دروس البلاغة", desc: "Standard entry manual designed to train rhetorical assessment" },
          { id: "balagha-wadihah", title: "Al-Balagha al-Wadihah", arabic: "البلاغة الواضحة", desc: "Structured guide applying literary critiques to classical models" }
        ]
      },
      {
        id: "s4-adv-grammar",
        title: "📘 Advanced Syntax",
        desc: "The pinnacle of classical linguistic education.",
        books: [
          { id: "alfiyyah", title: "Alfiyyah Ibn Malik", arabic: "ألفية ابن مالك", desc: "The legendary 1,000-line poem outlining the entirety of classical grammar" }
        ]
      }
    ]
  },
  {
    id: "stage-final",
    title: "Final Stage — Real Scholar Texts",
    arabicTitle: "مرحلة الأستاذية: قراءة كتب العلماء",
    duration: "Lifelong Journey",
    color: "pink",
    bgClass: "from-pink-500/15 to-rose-500/5",
    borderClass: "border-pink-400/40",
    textClass: "text-pink-600 dark:text-pink-300",
    goals: [
      "Interact directly with complex early-Islamic scholarly treatises",
      "Interpret diverse opinions of early grammarians on syntactic meanings",
      "Engage in academic research directly utilizing unvocalized Arabic print"
    ],
    sections: [
      {
        id: "sf-scholarly",
        title: "📘 Primary Scholar Manuscripts",
        desc: "Read un-abridged historical treatises in Hadith, Fiqh, and Exegesis.",
        books: [
          { id: "bukhari", title: "Sahih al-Bukhari", arabic: "صحيح البخاري", desc: "Rigorous analytical reading of pristine Prophetic narrations" },
          { id: "muslim", title: "Sahih Muslim", arabic: "صحيح مسلم", desc: "Deep diving into complex chain of transmitters and phrasing style" },
          { id: "tafsir-kathir-full", title: "Tafsir Ibn Kathir (Full)", arabic: "تفسير ابن كثير (كامل)", desc: "Exhaustive exploration of historical context, grammar interpretations, and reports" },
          { id: "al-mughni", title: "Al-Mughni by Ibn Qudamah", arabic: "المغني لابن قدامة", desc: "Complex legal dialectics featuring expansive comparative vocabulary" },
          { id: "taymiyyah", title: "Treatises of Ibn Taymiyyah", arabic: "مؤلفات شيخ الإسلام", desc: "Philosophically and syntactically intricate theological writings" },
          { id: "qayyim", title: "Works of Ibn al-Qayyim", arabic: "كتب ابن القيم الجوزية", desc: "Breathtakingly beautiful, highly spiritual and linguistically rich volumes" }
        ]
      }
    ]
  }
];

const QUIZ_QUESTIONS = [
  {
    id: "q1",
    text: "Can you accurately read and write the basic Arabic alphabet script?",
    options: [
      { text: "No, I am still learning letters or phonetic structures.", stage: "stage-1" },
      { text: "Yes, I can read script smoothly, but I understand very few/no words.", stage: "stage-1" },
      { text: "Yes, and I recognize some basic vocabulary.", stage: "next" }
    ]
  },
  {
    id: "q2",
    text: "How would you rate your comfort level with Madinah Arabic Book 1 & 2 concepts?",
    options: [
      { text: "I have not studied them, or I do not know basic pronouns and verb categories.", stage: "stage-1" },
      { text: "I know basic words, but cannot parse noun/verb changes (Sarf) or identify sisters of Inna.", stage: "stage-1" },
      { text: "I understand them thoroughly and can parse basic verbs & sentence markers.", stage: "next" }
    ]
  },
  {
    id: "q3",
    text: "Do you understand the difference between Al-Ajrumiyyah (Nahw) and Bina' al-Af'al (Sarf)?",
    options: [
      { text: "No, these terms sound foreign to me.", stage: "stage-2" },
      { text: "Yes, but I have not systematically studied a traditional text in them yet.", stage: "stage-2" },
      { text: "Yes, I can analyze word-stems and decline common grammar endings comfortably.", stage: "next" }
    ]
  },
  {
    id: "q4",
    text: "When you open an un-vocalized classical book like Riyad as-Salihin, how does it feel?",
    options: [
      { text: "I cannot read without short-vowels (harakat) at all.", stage: "stage-2" },
      { text: "I can read slowly, but struggle to comprehend sentences or parse parsing structures.", stage: "stage-3" },
      { text: "I can read and understand most general meanings but need dictionary and struggle with complex prose.", stage: "stage-4" },
      { text: "I can parse complex literary poetry, analyze rhetorical eloquence (Balaghah), and seek to read raw manuscript volumes.", stage: "stage-final" }
    ]
  }
];

export default function App() {
  // Theme & App State
  const [theme, setTheme] = useState(() => localStorage.getItem('arabic_theme') || 'manuscript');
  const [completedBooks, setCompletedBooks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('completed_books')) || {};
    } catch {
      return {};
    }
  });
  
  // App views
  const [activeTab, setActiveTab] = useState('roadmap');
  const [selectedBook, setSelectedBook] = useState(null);
  const [stageProgressExpanded, setStageProgressExpanded] = useState({
    "stage-1": true,
    "stage-2": false,
    "stage-3": false,
    "stage-4": false,
    "stage-final": false
  });

  // Quiz State
  const [quizActive, setQuizActive] = useState(false);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [quizResult, setQuizResult] = useState(null);

  // Focus Timer State
  const [timerDuration, setTimerDuration] = useState(25 * 60);
  const [timerSecondsLeft, setTimerSecondsLeft] = useState(25 * 60);
  const [timerActive, setTimerActive] = useState(false);
  const timerIntervalRef = useRef(null);

  // Daily Tasks State
  const [dailyTasks, setDailyTasks] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('daily_tasks'));
      if (saved && saved.date === new Date().toDateString()) {
        return saved.tasks;
      }
    } catch (e) {}
    return [
      { id: 'dt-lesson', text: 'Read/analyze 1 lesson of your Core grammar book', done: false },
      { id: 'dt-sentences', text: 'Write 5 simple/complex Arabic sentences manually', done: false },
      { id: 'dt-vocab', text: 'Review & memorize 10 classical Arabic words', done: false },
      { id: 'dt-reading', text: 'Spend 15 minutes of uninterrupted vocal reading practice', done: false }
    ];
  });

  // Notes Journal State
  const [selectedNoteBookId, setSelectedNoteBookId] = useState('general');
  const [journalNotes, setJournalNotes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('journal_notes')) || {
        'general': `# My Study Objectives\nI begin in the name of God.\nMy objective is to understand classical Arabic script so that I may read, ponder, and connect directly with classical works.\n\n*Key Tip:* Repetition (Takrar) is the golden rule of memorizing classical structures.`,
        'madinah-1': `## Madinah Book 1 Notes\n\n- Key Lesson 1: (هَذَا) represents 'This' (for masculine nouns near us).\n- Key Lesson 2: (مَا هَذَا؟) 'What is this?'\n- Nouns generally end in dammah (u/un) unless preceded by active factors.`
      };
    } catch {
      return { 'general': '# General Notes\nWrite down your reflections here.' };
    }
  });

  // PDF Viewer State
  const [availablePdfs, setAvailablePdfs] = useState([]);
  const [selectedPdf, setSelectedPdf] = useState(null);
  // eslint-disable-next-line no-unused-vars
  const [pdfLoading, setPdfLoading] = useState(false);

  // Fetch available PDFs
  useEffect(() => {
    fetchAvailablePdfs();
  }, []);

  const fetchAvailablePdfs = async () => {
    try {
      const response = await fetch('/api/pdfs/list');
      const data = await response.json();
      setAvailablePdfs(data.pdfs || []);
    } catch (error) {
      console.error('Failed to fetch PDF list:', error);
    }
  };

  // Effect - Persistent saves
  useEffect(() => {
    localStorage.setItem('arabic_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('completed_books', JSON.stringify(completedBooks));
  }, [completedBooks]);

  useEffect(() => {
    localStorage.setItem('journal_notes', JSON.stringify(journalNotes));
  }, [journalNotes]);

  useEffect(() => {
    localStorage.setItem('daily_tasks', JSON.stringify({
      date: new Date().toDateString(),
      tasks: dailyTasks
    }));
  }, [dailyTasks]);

  // Audio Synthesis for Timer
  const playChime = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      
      const playTone = (freq, startTime, duration, vol) => {
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        osc.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, startTime);
        
        gainNode.gain.setValueAtTime(0, startTime);
        gainNode.gain.linearRampToValueAtTime(vol, startTime + 0.05);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
        
        osc.start(startTime);
        osc.stop(startTime + duration + 0.5);
      };

      const now = ctx.currentTime;
      playTone(523.25, now, 1.8, 0.4);
      playTone(659.25, now + 0.25, 1.5, 0.35);
      playTone(783.99, now + 0.5, 1.5, 0.3);
      playTone(1046.50, now + 0.75, 2.0, 0.25);
    } catch (error) {
      console.warn("Audio context failed or blocked by user gesture:", error);
    }
  };

  // Focus Timer Logic
  useEffect(() => {
    if (timerActive) {
      timerIntervalRef.current = setInterval(() => {
        setTimerSecondsLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerIntervalRef.current);
            setTimerActive(false);
            playChime();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    }
    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [timerActive]);

  const toggleTimer = () => setTimerActive(!timerActive);
  const resetTimer = (duration = 25 * 60) => {
    setTimerActive(false);
    setTimerDuration(duration);
    setTimerSecondsLeft(duration);
  };

  const formattedTime = useMemo(() => {
    const mins = Math.floor(timerSecondsLeft / 60);
    const secs = timerSecondsLeft % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }, [timerSecondsLeft]);

  // Overall Statistics Calculation
  const totalBooks = useMemo(() => {
    return CURRICULUM.flatMap(s => s.sections.flatMap(sec => sec.books)).length;
  }, []);

  const totalCompletedCount = useMemo(() => {
    return Object.values(completedBooks).filter(v => v === 'completed').length;
  }, [completedBooks]);

  const totalInProgressCount = useMemo(() => {
    return Object.values(completedBooks).filter(v => v === 'in_progress').length;
  }, [completedBooks]);

  const overallProgressPercentage = useMemo(() => {
    if (totalBooks === 0) return 0;
    return Math.round((totalCompletedCount / totalBooks) * 100);
  }, [totalBooks, totalCompletedCount]);

  // Handle book state toggle
  const toggleBookStatus = (bookId) => {
    setCompletedBooks(prev => {
      const current = prev[bookId];
      let updated;
      if (!current) updated = 'in_progress';
      else if (current === 'in_progress') updated = 'completed';
      else updated = null;
      return { ...prev, [bookId]: updated };
    });
  };

  // Quiz Handler
  const startQuiz = () => {
    setQuizActive(true);
    setCurrentQuizIndex(0);
    setQuizResult(null);
  };

  const handleQuizAnswer = (option) => {
    if (option.stage !== "next") {
      const matchedStageObj = CURRICULUM.find(s => s.id === option.stage);
      setQuizResult(matchedStageObj);
      setQuizActive(false);
    } else {
      if (currentQuizIndex < QUIZ_QUESTIONS.length - 1) {
        setCurrentQuizIndex(prev => prev + 1);
      } else {
        setQuizResult(CURRICULUM[CURRICULUM.length - 1]);
        setQuizActive(false);
      }
    }
  };

  const applyQuizRecommendation = () => {
    if (quizResult) {
      setStageProgressExpanded(prev => {
        const reset = Object.keys(prev).reduce((acc, k) => {
          acc[k] = k === quizResult.id;
          return acc;
        }, {});
        return reset;
      });
      setQuizResult(null);
      setTimeout(() => {
        document.getElementById(quizResult.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      theme === 'manuscript' 
        ? 'bg-[#fcf8f2] text-stone-900 selection:bg-purple-200' 
        : 'bg-[#091a13] text-indigo-50 selection:bg-indigo-800'
    }`}>
      
      {/* HEADER SECTION */}
      <header className={`border-b ${
        theme === 'manuscript' ? 'border-purple-200/50 bg-[#fbf5eb]' : 'border-indigo-900 bg-[#06120d]'
      }`}>
        <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <div className="flex items-center gap-3">
                <span className={`px-2 py-1 text-xs font-serif uppercase tracking-wider rounded border ${
                  theme === 'manuscript' ? 'bg-purple-100 border-purple-300 text-purple-900' : 'bg-indigo-950 border-indigo-800 text-purple-400'
                }`}>
                  Fusha Classical Language Path
                </span>
                <span className="text-xl font-semibold opacity-80 font-serif">منهج دراسة الفصحى</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-serif font-black tracking-tight mt-2 flex items-center gap-2">
                <AcademicCapIcon />
                <span>The Classical Arabic Scholar Roadmap</span>
              </h1>
              <p className="text-sm opacity-75 mt-2 max-w-2xl font-sans">
                A highly optimized curriculum engineered from zero reading capacity to navigating deep traditional, theological & rhetorical manuscripts of the Islamic sciences.
              </p>
            </div>

            {/* THEME SELECTOR & GLOBAL CONTROLS */}
            <div className="flex flex-wrap items-center gap-3">
              <button 
                onClick={() => setTheme(theme === 'manuscript' ? 'emerald' : 'manuscript')}
                className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 border transition duration-150 shadow-sm ${
                  theme === 'manuscript' 
                    ? 'bg-purple-100 hover:bg-purple-200 border-purple-300 text-purple-950' 
                    : 'bg-indigo-900 hover:bg-indigo-800 border-indigo-700 text-purple-300'
                }`}
              >
                <SparklesIcon />
                <span>Theme: {theme === 'manuscript' ? '📜 Manuscript Cream' : '🌴 Midnight Emerald'}</span>
              </button>
              
              <button 
                onClick={startQuiz}
                className="px-4 py-2 rounded-lg text-sm font-bold bg-purple-600 hover:bg-purple-700 text-white shadow transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                ⚖ Self-Placement Check
              </button>
            </div>
          </div>

          {/* DYNAMIC PROGRESS STATS */}
          <div className={`mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 p-4 rounded-xl border ${
            theme === 'manuscript' ? 'bg-purple-50/50 border-purple-200' : 'bg-indigo-950/40 border-indigo-900'
          }`}>
            <div>
              <span className="text-xs uppercase font-semibold opacity-60 block">Overall Curriculum Completed</span>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-full bg-stone-300 dark:bg-stone-700 h-2.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-purple-600 dark:bg-purple-500 h-full transition-all duration-500" 
                    style={{ width: `${overallProgressPercentage}%` }} 
                  />
                </div>
                <span className="text-sm font-bold font-serif">{overallProgressPercentage}%</span>
              </div>
            </div>

            <div className="border-l pl-4 border-stone-300/40">
              <span className="text-xs uppercase font-semibold opacity-60 block">Active Reading / Study</span>
              <span className="text-2xl font-serif font-black text-purple-600 dark:text-purple-400">
                {totalInProgressCount} <span className="text-xs font-sans font-normal opacity-70">Books active</span>
              </span>
            </div>

            <div className="border-l pl-4 border-stone-300/40">
              <span className="text-xs uppercase font-semibold opacity-60 block">Mastered Works</span>
              <span className="text-2xl font-serif font-black text-indigo-600 dark:text-indigo-400">
                {totalCompletedCount} <span className="text-xs font-sans font-normal opacity-70">/ {totalBooks} books</span>
              </span>
            </div>

            <div className="border-l pl-4 border-stone-300/40 col-span-2 lg:col-span-1">
              <span className="text-xs uppercase font-semibold opacity-60 block">Daily Checklist</span>
              <div className="flex items-center gap-1.5 mt-1.5">
                {dailyTasks.map((t, idx) => (
                  <div 
                    key={t.id} 
                    className={`w-3.5 h-3.5 rounded-full border ${
                      t.done 
                        ? 'bg-indigo-500 border-indigo-600' 
                        : 'bg-transparent border-stone-400'
                    }`}
                    title={t.text}
                  />
                ))}
                <span className="text-xs ml-2 font-medium opacity-80">
                  {dailyTasks.filter(t => t.done).length}/{dailyTasks.length} Checked
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* STAGE PLACEMENT ASSESSMENT MODAL */}
      {quizActive && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-fade-in">
          <div className={`w-full max-w-xl p-6 rounded-2xl shadow-2xl border transition-all ${
            theme === 'manuscript' ? 'bg-purple-50 border-purple-300 text-stone-900' : 'bg-indigo-950 border-indigo-800 text-indigo-50'
          }`}>
            <div className="flex justify-between items-center pb-4 border-b border-stone-300/30">
              <h3 className="text-xl font-serif font-black flex items-center gap-2">
                <span>Assess Your Arabic Level</span>
              </h3>
              <button 
                onClick={() => setQuizActive(false)}
                className="text-stone-500 hover:text-stone-800 dark:hover:text-stone-200"
              >
                ✕
              </button>
            </div>
            
            <div className="py-6">
              <span className="text-xs uppercase tracking-widest text-purple-600 dark:text-purple-400 font-bold">
                Question {currentQuizIndex + 1} of {QUIZ_QUESTIONS.length}
              </span>
              <p className="text-lg font-serif font-semibold mt-2">
                {QUIZ_QUESTIONS[currentQuizIndex].text}
              </p>
              
              <div className="mt-4 flex flex-col gap-2">
                {QUIZ_QUESTIONS[currentQuizIndex].options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleQuizAnswer(opt)}
                    className={`p-3 text-left text-sm rounded-xl border transition-all ${
                      theme === 'manuscript' 
                        ? 'bg-white hover:bg-purple-100/50 border-purple-200 text-stone-800' 
                        : 'bg-indigo-900/40 hover:bg-indigo-800/60 border-indigo-800 text-indigo-100'
                    }`}
                  >
                    {opt.text}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DISPLAY PLACEMENT MATCH MODAL */}
      {quizResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className={`w-full max-w-md p-6 rounded-2xl shadow-2xl border transition-all text-center ${
            theme === 'manuscript' ? 'bg-[#fcf8f2] border-purple-300' : 'bg-indigo-950 border-indigo-800'
          }`}>
            <div className="mx-auto w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-4">
              <TrophyIcon />
            </div>
            <h3 className="text-xl font-serif font-black">Your Ideal Entry Point Detected</h3>
            <p className="text-sm opacity-85 mt-2">Based on your input, we recommend commencing your study with:</p>
            
            <div className={`my-4 p-4 rounded-xl border ${quizResult.bgClass} ${quizResult.borderClass}`}>
              <span className="text-xs uppercase font-bold tracking-wider block opacity-70">Recommended Starting Stage</span>
              <span className="font-serif font-black block text-lg mt-1">{quizResult.title}</span>
              <span className="text-sm italic block opacity-80 mt-1">Expected Commitment: {quizResult.duration}</span>
            </div>

            <p className="text-xs opacity-65 mb-6">You can immediately begin marking books under this stage in your roadmap checklist.</p>

            <div className="flex gap-2">
              <button
                onClick={() => setQuizResult(null)}
                className="flex-1 py-2 px-4 rounded-lg bg-stone-300 dark:bg-stone-800 text-xs font-bold hover:opacity-90"
              >
                Cancel
              </button>
              <button
                onClick={applyQuizRecommendation}
                className="flex-1 py-2 px-4 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold"
              >
                Configure Roadmap to Stage
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MAIN VIEW NAVIGATION */}
      <div className={`border-b ${theme === 'manuscript' ? 'bg-[#faf3e6] border-purple-200/40' : 'bg-indigo-950/20 border-indigo-900/60'}`}>
        <div className="max-w-7xl mx-auto px-4 flex gap-2">
          <button 
            onClick={() => setActiveTab('roadmap')}
            className={`px-4 py-3 text-sm font-bold flex items-center gap-2 border-b-2 transition duration-150 ${
              activeTab === 'roadmap' 
                ? 'border-purple-600 text-purple-700 dark:text-purple-400' 
                : 'border-transparent opacity-60 hover:opacity-100'
            }`}
          >
            <BookIcon />
            <span>Curriculum Map</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('planner')}
            className={`px-4 py-3 text-sm font-bold flex items-center gap-2 border-b-2 transition duration-150 ${
              activeTab === 'planner' 
                ? 'border-purple-600 text-purple-700 dark:text-purple-400' 
                : 'border-transparent opacity-60 hover:opacity-100'
            }`}
          >
            <CalendarIcon />
            <span>Focus &amp; Study Habits</span>
          </button>

          <button 
            onClick={() => setActiveTab('journal')}
            className={`px-4 py-3 text-sm font-bold flex items-center gap-2 border-b-2 transition duration-150 ${
              activeTab === 'journal' 
                ? 'border-purple-600 text-purple-700 dark:text-purple-400' 
                : 'border-transparent opacity-60 hover:opacity-100'
            }`}
          >
            <PencilIcon />
            <span>Digital Study Notes</span>
          </button>

          <button 
            onClick={() => setActiveTab('pdf')}
            className={`px-4 py-3 text-sm font-bold flex items-center gap-2 border-b-2 transition duration-150 ${
              activeTab === 'pdf' 
                ? 'border-purple-600 text-purple-700 dark:text-purple-400' 
                : 'border-transparent opacity-60 hover:opacity-100'
            }`}
          >
            <FileIcon />
            <span>PDF Library</span>
          </button>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'roadmap' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* ROADMAP PATH (2/3 width) */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Introduction Card */}
              <div className={`p-6 rounded-2xl border ${
                theme === 'manuscript' ? 'bg-purple-50/40 border-purple-200' : 'bg-indigo-950/20 border-indigo-900/60'
              }`}>
                <h2 className="text-xl font-serif font-bold mb-2">How to Use the Path:</h2>
                <ul className="list-disc pl-5 space-y-1.5 text-sm opacity-85">
                  <li>Start sequentially from <strong>Stage 1 (Foundation)</strong> if you are an absolute beginner.</li>
                  <li>Do not skip to Stage 2 (Nahw &amp; Sarf) until you complete at least <strong>Madinah Book 1 &amp; 2</strong> to ensure robust syntactic structures.</li>
                  <li>Click on any book name to read detailed study notes, advice, and load external resources or write personal definitions.</li>
                  <li>Toggle book status to <span className="text-purple-600 dark:text-purple-400 font-bold">In Progress ⏱</span> or <span className="text-indigo-600 dark:text-indigo-400 font-bold">Completed ✓</span> using the inline state checkboxes.</li>
                </ul>
              </div>

              {/* STAGES LIST TIMELINE */}
              <div className="relative border-l-2 border-stone-300 dark:border-indigo-800 ml-4 pl-6 md:pl-8 space-y-10">
                {CURRICULUM.map((stage) => {
                  const isExpanded = stageProgressExpanded[stage.id];
                  const stageBooks = stage.sections.flatMap(s => s.books);
                  const stageBooksCompleted = stageBooks.filter(b => completedBooks[b.id] === 'completed').length;
                  const stageProgressPct = stageBooks.length ? Math.round((stageBooksCompleted / stageBooks.length) * 100) : 0;

                  return (
                    <div key={stage.id} id={stage.id} className="relative group">
                      <span className={`absolute -left-[35px] md:-left-[43px] top-1.5 flex h-6 w-6 items-center justify-center rounded-full border-2 transition-colors duration-200 ${
                        stageBooksCompleted === stageBooks.length && stageBooks.length > 0
                          ? 'bg-indigo-500 border-indigo-600 text-white'
                          : stageBooksCompleted > 0
                            ? 'bg-purple-500 border-purple-600 text-white'
                            : 'bg-stone-200 border-stone-300 dark:bg-stone-800 dark:border-indigo-900'
                      }`}>
                        {stageBooksCompleted === stageBooks.length && stageBooks.length > 0 ? (
                          <CheckIcon />
                        ) : (
                          <span className="text-xs font-bold">{stage.id.split('-')[1]}</span>
                        )}
                      </span>

                      <div className={`p-4 md:p-6 rounded-2xl border transition-all duration-300 ${
                        isExpanded 
                          ? `bg-gradient-to-br ${stage.bgClass} ${stage.borderClass} shadow-md` 
                          : `${theme === 'manuscript' ? 'bg-purple-50/20 border-purple-200/40 hover:bg-purple-50/50' : 'bg-indigo-950/10 border-indigo-900/30 hover:bg-indigo-950/20'}`
                      }`}>
                        
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="cursor-pointer flex-1" onClick={() => setStageProgressExpanded(prev => ({...prev, [stage.id]: !prev[stage.id]}))}>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-serif opacity-75">{stage.duration}</span>
                              <span className="text-xs">•</span>
                              <span className={`text-xs font-bold ${stage.textClass}`}>{stageProgressPct}% Completed</span>
                            </div>
                            <h3 className="text-xl font-serif font-black mt-1 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                              {stage.title}
                            </h3>
                            <p className="text-sm font-serif opacity-75 italic mt-0.5">{stage.arabicTitle}</p>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setStageProgressExpanded(prev => ({...prev, [stage.id]: !prev[stage.id]}))}
                              className={`p-2 rounded-lg text-xs font-bold transition duration-150 ${
                                theme === 'manuscript' ? 'bg-purple-100 hover:bg-purple-200 text-purple-950' : 'bg-indigo-900 hover:bg-indigo-800 text-indigo-100'
                              }`}
                            >
                              {isExpanded ? 'Collapse Stage ✕' : 'Expand Details ▾'}
                            </button>
                          </div>
                        </div>

                        {isExpanded && (
                          <div className="mt-6 pt-6 border-t border-stone-300/30 space-y-6">
                            
                            <div>
                              <h4 className="text-xs uppercase tracking-wider font-bold opacity-60 mb-2">Learning Outcomes Target</h4>
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                                {stage.goals.map((g, idx) => (
                                  <div key={idx} className={`p-2.5 rounded-xl text-xs border ${
                                    theme === 'manuscript' ? 'bg-white/60 border-purple-200/50 text-stone-800' : 'bg-indigo-900/20 border-indigo-900/50 text-indigo-100'
                                  }`}>
                                    ✓ {g}
                                  </div>
                                ))}
                              </div>
                            </div>

                            {stage.sections.map((section) => (
                              <div key={section.id} className="space-y-3">
                                <div className="border-l-2 border-purple-500 pl-3">
                                  <h4 className="text-sm font-bold font-serif">{section.title}</h4>
                                  <p className="text-xs opacity-75 mt-0.5">{section.desc}</p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                  {section.books.map((book) => {
                                    const status = completedBooks[book.id];
                                    
                                    return (
                                      <div 
                                        key={book.id} 
                                        className={`p-4 rounded-xl border flex flex-col justify-between transition-all duration-200 hover:shadow ${
                                          status === 'completed' 
                                            ? 'bg-indigo-500/5 border-indigo-500/40' 
                                            : status === 'in_progress'
                                              ? 'bg-purple-500/5 border-purple-500/40'
                                              : theme === 'manuscript' ? 'bg-white border-stone-200' : 'bg-indigo-950/30 border-indigo-900'
                                        }`}
                                      >
                                        <div>
                                          <div className="flex justify-between items-start gap-2">
                                            <span 
                                              onClick={() => setSelectedBook(book)}
                                              className="text-sm font-bold font-serif hover:underline hover:text-purple-600 dark:hover:text-purple-400 cursor-pointer block"
                                            >
                                              {book.title}
                                            </span>
                                            
                                            <button 
                                              onClick={() => toggleBookStatus(book.id)}
                                              className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider transition duration-150 ${
                                                status === 'completed' 
                                                  ? 'bg-indigo-500/20 text-indigo-700 dark:text-indigo-400' 
                                                  : status === 'in_progress'
                                                    ? 'bg-purple-500/20 text-purple-700 dark:text-purple-400 animate-pulse'
                                                    : 'bg-stone-200 dark:bg-stone-800 text-stone-600 dark:text-stone-400 hover:bg-stone-300'
                                              }`}
                                            >
                                              {status === 'completed' ? '✓ Mastered' : status === 'in_progress' ? '⏱ Studying' : '○ Not Started'}
                                            </button>
                                          </div>
                                          
                                          <p className="text-xs font-serif text-right text-stone-600 dark:text-indigo-300 font-semibold mt-1">
                                            {book.arabic}
                                          </p>
                                          
                                          <p className="text-xs opacity-75 mt-2 line-clamp-2">
                                            {book.desc}
                                          </p>
                                        </div>

                                        <div className="mt-4 pt-3 border-t border-stone-200/40 dark:border-indigo-900/40 flex items-center justify-between text-xs">
                                          <button
                                            onClick={() => {
                                              setSelectedNoteBookId(book.id);
                                              setActiveTab('journal');
                                            }}
                                            className="text-stone-500 hover:text-purple-600 dark:hover:text-purple-400 font-medium flex items-center gap-1"
                                          >
                                            <PencilIcon />
                                            <span>Take Notes</span>
                                          </button>

                                          {book.files && book.files.length > 0 ? (
                                            <div className="flex gap-1 flex-wrap justify-end">
                                              {book.files.map((file) => (
                                                <a
                                                  key={file.name}
                                                  href={file.url}
                                                  target="_blank"
                                                  rel="noopener noreferrer"
                                                  className="text-purple-600 dark:text-purple-400 hover:underline font-bold text-[10px] px-2 py-1 bg-purple-500/10 rounded hover:bg-purple-500/20 transition"
                                                  title={file.name}
                                                >
                                                  {file.name}
                                                </a>
                                              ))}
                                              {book.videos && book.videos.length > 0 && (
                                                <>
                                                  {book.videos.map((video) => (
                                                    <a
                                                      key={video.name}
                                                      href={video.url}
                                                      target="_blank"
                                                      rel="noopener noreferrer"
                                                      className="text-red-600 dark:text-red-400 hover:underline font-bold text-[10px] px-2 py-1 bg-red-500/10 rounded hover:bg-red-500/20 transition flex items-center gap-1"
                                                      title={video.name}
                                                    >
                                                      <VideoIcon />
                                                      {video.name}
                                                    </a>
                                                  ))}
                                                </>
                                              )}
                                            </div>
                                          ) : book.resource ? (
                                            <a 
                                              href={book.resource} 
                                              target="_blank" 
                                              rel="noopener noreferrer"
                                              className="text-purple-600 dark:text-purple-400 hover:underline font-bold flex items-center gap-1"
                                            >
                                              <span>Study Resource</span>
                                              <ArrowRightIcon />
                                            </a>
                                          ) : (
                                            <span className="text-[10px] italic opacity-50">Traditional Study</span>
                                          )}
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            ))}

                          </div>
                        )}

                      </div>

                    </div>
                  );
                })}
              </div>

            </div>

            {/* CURRICULUM SYNOPSIS SIDE PANEL (1/3 width) */}
            <div className="space-y-6">
              
              <div className={`p-6 rounded-2xl border ${
                theme === 'manuscript' ? 'bg-purple-50/50 border-purple-200' : 'bg-indigo-950/30 border-indigo-900'
              }`}>
                <h3 className="text-lg font-serif font-black mb-4 flex items-center gap-2">
                  <SparklesIcon />
                  <span>Interactive Book Explorer</span>
                </h3>

                {selectedBook ? (
                  <div className="space-y-4">
                    <div className="pb-3 border-b border-stone-300/30">
                      <h4 className="font-serif font-black text-xl text-purple-700 dark:text-purple-400">{selectedBook.title}</h4>
                      <p className="text-sm font-serif italic mt-1">{selectedBook.arabic}</p>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider block opacity-60">Curriculum Scope</span>
                        <p className="text-sm opacity-90 mt-1">{selectedBook.desc}</p>
                      </div>

                      {selectedBook.resource && (
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider block opacity-60">Suggested Video Lecture Course</span>
                          <a 
                            href={selectedBook.resource} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="mt-1 inline-flex items-center gap-2 text-xs font-bold text-white bg-purple-600 hover:bg-purple-700 px-3 py-1.5 rounded-lg transition"
                          >
                            <span>Open Free Online Course</span>
                            <ArrowRightIcon />
                          </a>
                        </div>
                      )}

                      <div className="pt-4 border-t border-stone-300/30 flex items-center gap-3">
                        <button 
                          onClick={() => toggleBookStatus(selectedBook.id)}
                          className="flex-1 py-2 px-3 rounded-lg text-xs font-bold bg-stone-200 dark:bg-stone-800 hover:opacity-80"
                        >
                          Toggle Study Status
                        </button>
                        
                        <button 
                          onClick={() => {
                            setSelectedNoteBookId(selectedBook.id);
                            setActiveTab('journal');
                          }}
                          className="flex-1 py-2 px-3 rounded-lg text-xs font-bold bg-purple-600 hover:bg-purple-700 text-white text-center"
                        >
                          Open Notebook
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 opacity-70">
                    <p className="text-sm font-serif italic">Select any book from the curriculum map to display specialized tips, audio/pdf resources, and take persistent notes.</p>
                  </div>
                )}
              </div>

              {/* SIMPLIFIED MAP OVERVIEW */}
              <div className={`p-6 rounded-2xl border ${
                theme === 'manuscript' ? 'bg-[#faf3e6] border-purple-200' : 'bg-indigo-950/20 border-indigo-900/60'
              }`}>
                <h3 className="text-base font-serif font-black mb-3">Traditional Summary Map</h3>
                <div className="space-y-3 text-xs font-sans">
                  <div className="p-2 bg-indigo-500/10 rounded-lg flex items-center justify-between">
                    <span className="font-bold">🟢 Beginner:</span>
                    <span>Madinah Books &amp; Prophet Stories</span>
                  </div>
                  <div className="p-2 bg-purple-500/10 rounded-lg flex items-center justify-between">
                    <span className="font-bold">🟡 Intermediate Syntax:</span>
                    <span>Ajrumiyyah &amp; Sarf Matrices</span>
                  </div>
                  <div className="p-2 bg-blue-500/10 rounded-lg flex items-center justify-between">
                    <span className="font-bold">🔵 Intermediate Texts:</span>
                    <span>Riyad as-Salihin, Tafsir Excerpts</span>
                  </div>
                  <div className="p-2 bg-rose-500/10 rounded-lg flex items-center justify-between">
                    <span className="font-bold">🔴 Advanced Classical:</span>
                    <span>Balaghah Rhetoric &amp; Ibn Malik</span>
                  </div>
                  <div className="p-2 bg-violet-500/10 rounded-lg flex items-center justify-between">
                    <span className="font-bold">🟣 Scholar Texts:</span>
                    <span>Full Hadith Compilations &amp; Legal Fiqh</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

        {activeTab === 'planner' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* DAILY HABIT TRACKER */}
            <div className="lg:col-span-2 space-y-6">
              <div className={`p-6 rounded-2xl border ${
                theme === 'manuscript' ? 'bg-white border-purple-200' : 'bg-indigo-950/30 border-indigo-900'
              }`}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-stone-300/30">
                  <div>
                    <h2 className="text-2xl font-serif font-black">Daily Scholar Checklist</h2>
                    <p className="text-xs opacity-75 mt-0.5">Maintain consistent daily interactions. Repetition is the root of traditional mastery.</p>
                  </div>
                  <button
                    onClick={() => {
                      setDailyTasks(prev => prev.map(t => ({ ...t, done: false })));
                    }}
                    className="text-xs font-bold text-purple-600 dark:text-purple-400 hover:underline"
                  >
                    Reset Checkboxes
                  </button>
                </div>

                <div className="mt-6 space-y-3">
                  {dailyTasks.map((task) => (
                    <div 
                      key={task.id}
                      onClick={() => {
                        setDailyTasks(prev => prev.map(t => t.id === task.id ? { ...t, done: !t.done } : t));
                      }}
                      className={`p-4 rounded-xl border flex items-center gap-4 cursor-pointer transition duration-150 ${
                        task.done
                          ? 'bg-indigo-500/5 border-indigo-500/30 opacity-80'
                          : theme === 'manuscript' ? 'bg-stone-50 hover:bg-stone-100 border-stone-200' : 'bg-indigo-950/10 hover:bg-indigo-950/20 border-indigo-900/60'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded border flex items-center justify-center transition ${
                        task.done 
                          ? 'bg-indigo-500 border-indigo-600 text-white' 
                          : 'bg-white dark:bg-stone-800 border-stone-300'
                      }`}>
                        {task.done && <CheckIcon />}
                      </div>
                      <span className={`text-sm ${task.done ? 'line-through opacity-60 font-serif' : 'font-medium font-serif'}`}>
                        {task.text}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className={`p-4 rounded-xl text-xs space-y-2 border ${
                    theme === 'manuscript' ? 'bg-purple-50/50 border-purple-200/50' : 'bg-indigo-950/20 border-indigo-900/50'
                  }`}>
                    <h4 className="font-bold text-purple-600 dark:text-purple-400 font-serif uppercase tracking-wider">The Concept of Takrar (Repetition)</h4>
                    <p className="leading-relaxed opacity-85">
                      Traditional seminary students review new lessons 10 times, parse sentences manually daily, and recite previous lessons from memory to form strong syntax matrices.
                    </p>
                  </div>
                  <div className={`p-4 rounded-xl text-xs space-y-2 border ${
                    theme === 'manuscript' ? 'bg-purple-50/50 border-purple-200/50' : 'bg-indigo-950/20 border-indigo-900/50'
                  }`}>
                    <h4 className="font-bold text-purple-600 dark:text-purple-400 font-serif uppercase tracking-wider">Dynamic Progression Rule</h4>
                    <p className="leading-relaxed opacity-85">
                      Do not memorize grammar rule texts mechanically. Focus on finding live examples in the Quran (Tafsir passage) and matching word mutations back to Sarf root stems.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* FOCUS TIMER */}
            <div className="space-y-6">
              <div className={`p-6 rounded-2xl border text-center ${
                theme === 'manuscript' ? 'bg-[#faf3e6] border-purple-200' : 'bg-indigo-950/40 border-indigo-900'
              }`}>
                <h3 className="text-lg font-serif font-black mb-1">Scholar Focus Hour</h3>
                <p className="text-xs opacity-70 mb-6">Traditional learning session timer. When complete, a classical bell chime plays.</p>
                
                <div className="my-8">
                  <span className="text-5xl font-mono font-black tracking-widest block text-purple-600 dark:text-purple-400">
                    {formattedTime}
                  </span>
                  <span className="text-xs uppercase font-bold tracking-widest opacity-60 block mt-2">
                    {timerActive ? "⏱ deep session in progress" : "⏱ focus paused"}
                  </span>
                </div>

                <div className="flex justify-center gap-2 mb-6">
                  <button
                    onClick={toggleTimer}
                    className="px-6 py-2 rounded-xl text-xs font-bold text-white bg-purple-600 hover:bg-purple-700 transition"
                  >
                    {timerActive ? "Pause Session" : "Start Session"}
                  </button>
                  <button
                    onClick={() => resetTimer(timerDuration)}
                    className="px-4 py-2 rounded-xl text-xs font-bold border border-stone-300 hover:opacity-80 transition"
                  >
                    Reset
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-1 pt-4 border-t border-stone-300/30">
                  <button 
                    onClick={() => resetTimer(15 * 60)} 
                    className="p-1 text-[10px] font-bold rounded hover:bg-purple-100 dark:hover:bg-indigo-900/40"
                  >
                    15 Min Quick Read
                  </button>
                  <button 
                    onClick={() => resetTimer(25 * 60)} 
                    className="p-1 text-[10px] font-bold rounded hover:bg-purple-100 dark:hover:bg-indigo-900/40"
                  >
                    25 Min Standard
                  </button>
                  <button 
                    onClick={() => resetTimer(50 * 60)} 
                    className="p-1 text-[10px] font-bold rounded hover:bg-purple-100 dark:hover:bg-indigo-900/40"
                  >
                    50 Min Deep Study
                  </button>
                </div>
              </div>
            </div>

          </div>
        )}

        {activeTab === 'journal' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* BOOK SELECTOR SIDEBAR */}
            <div className={`p-4 rounded-2xl border h-fit space-y-4 ${
              theme === 'manuscript' ? 'bg-[#faf3e6] border-purple-200' : 'bg-indigo-950/30 border-indigo-900'
            }`}>
              <h3 className="text-sm font-serif font-black border-b border-stone-300/30 pb-2">Active Note Books</h3>
              <div className="space-y-1 max-h-[400px] overflow-y-auto pr-1">
                
                <button
                  onClick={() => setSelectedNoteBookId('general')}
                  className={`w-full p-2 rounded-lg text-left text-xs font-bold transition ${
                    selectedNoteBookId === 'general'
                      ? 'bg-purple-600 text-white'
                      : 'hover:bg-purple-100 dark:hover:bg-indigo-900/40'
                  }`}
                >
                  📖 General Study Rules
                </button>

                {CURRICULUM.flatMap(s => s.sections.flatMap(sec => sec.books)).map((book) => (
                  <button
                    key={book.id}
                    onClick={() => setSelectedNoteBookId(book.id)}
                    className={`w-full p-2 rounded-lg text-left text-xs transition flex flex-col ${
                      selectedNoteBookId === book.id
                        ? 'bg-purple-600 text-white'
                        : 'hover:bg-purple-100 dark:hover:bg-indigo-900/40'
                    }`}
                  >
                    <span className="font-bold line-clamp-1">{book.title}</span>
                    <span className="text-[9px] opacity-75 italic mt-0.5">{book.arabic}</span>
                  </button>
                ))}

              </div>
            </div>

            {/* LIVE DIGITAL JOURNAL EDITOR */}
            <div className="lg:col-span-3 space-y-6">
              <div className={`p-6 rounded-2xl border ${
                theme === 'manuscript' ? 'bg-white border-purple-200' : 'bg-[#06120d] border-indigo-900'
              }`}>
                <div className="flex justify-between items-center pb-4 border-b border-stone-300/30">
                  <div>
                    <h3 className="text-xl font-serif font-black text-purple-700 dark:text-purple-400">
                      Reflections: {selectedNoteBookId === 'general' ? 'General Objectives' : selectedNoteBookId}
                    </h3>
                    <p className="text-xs opacity-70 mt-0.5">Write syntax annotations, definitions of I'rab markers, and keep list of newly met vocabulary words.</p>
                  </div>
                  <span className="text-[10px] font-mono opacity-50 bg-stone-100 dark:bg-indigo-950 px-2 py-1 rounded">
                    ✓ Saves Automatically to LocalStorage
                  </span>
                </div>

                <div className="mt-6">
                  <textarea
                    rows={15}
                    className={`w-full p-4 rounded-xl border font-mono text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                      theme === 'manuscript' 
                        ? 'bg-purple-50/20 text-stone-900 border-purple-200' 
                        : 'bg-[#030906] text-indigo-100 border-indigo-900'
                    }`}
                    value={journalNotes[selectedNoteBookId] || ''}
                    onChange={(e) => {
                      const text = e.target.value;
                      setJournalNotes(prev => ({
                        ...prev,
                        [selectedNoteBookId]: text
                      }));
                    }}
                    placeholder={`Write your structured notes for ${selectedNoteBookId} here...\n\nExample definitions:\n- Raf' (الرفع): Marked by Dammah (indicates subject)\n- Nasb (النصب): Marked by Fathah (indicates direct object)\n- Jarr (الجر): Marked by Kasrah (indicates possessive/preposition)`}
                  />
                </div>

                <div className={`mt-4 p-4 rounded-xl border text-xs leading-relaxed space-y-1.5 ${
                  theme === 'manuscript' ? 'bg-purple-50/50 border-purple-200' : 'bg-indigo-950/20 border-indigo-900/60'
                }`}>
                  <span className="font-bold block uppercase tracking-wider text-[10px] text-purple-600 dark:text-purple-400">Study Note-taking Advice:</span>
                  <p>
                    Always translate complex classical grammar terms (like <em>mubtada</em>, <em>khabar</em>, <em>fi'l</em>, <em>fa'il</em>) back into their native definitions rather than mapping them purely to English constructs. This builds intuitive processing inside classical texts.
                  </p>
                </div>
              </div>
            </div>

          </div>
        )}

        {activeTab === 'pdf' && (
          <div className={`p-6 rounded-2xl border ${
            theme === 'manuscript' ? 'bg-white border-purple-200' : 'bg-indigo-950/30 border-indigo-900'
          }`}>
            <h2 className="text-2xl font-serif font-black mb-2 flex items-center gap-2">
              <FileIcon />
              <span>Classical Arabic PDF Library</span>
            </h2>
            <p className="text-sm opacity-75 mb-6">
              Access PDF files related to your Classical Arabic study materials. Select a document to view it in the integrated viewer.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* PDF List */}
              <div className="lg:col-span-1">
                <h3 className="text-sm font-bold mb-3 uppercase tracking-wider opacity-70">Available Documents</h3>
                <div className={`p-4 rounded-xl border space-y-2 max-h-96 overflow-y-auto ${
                  theme === 'manuscript' ? 'bg-purple-50/30 border-purple-200' : 'bg-indigo-950/20 border-indigo-900'
                }`}>
                  {availablePdfs.length === 0 ? (
                    <p className="text-xs opacity-60 italic">No PDF files found in the /pdfs folder.</p>
                  ) : (
                    availablePdfs.map((pdf) => (
                      <button
                        key={pdf.filename}
                        onClick={() => setSelectedPdf(pdf)}
                        className={`w-full p-2 text-left rounded text-xs transition ${
                          selectedPdf?.filename === pdf.filename
                            ? 'bg-purple-600 text-white'
                            : 'hover:bg-purple-100 dark:hover:bg-indigo-900/40'
                        }`}
                      >
                        <div className="font-bold truncate">{pdf.filename}</div>
                        <div className="text-[10px] opacity-75 mt-0.5">{pdf.size}</div>
                      </button>
                    ))
                  )}
                </div>
              </div>

              {/* PDF Viewer */}
              <div className="lg:col-span-3">
                {selectedPdf ? (
                  <div className={`p-4 rounded-xl border ${
                    theme === 'manuscript' ? 'bg-stone-50 border-stone-200' : 'bg-indigo-950/20 border-indigo-900'
                  }`}>
                    <div className="flex justify-between items-center mb-4 pb-4 border-b border-stone-300/30">
                      <div>
                        <h3 className="font-bold text-lg">{selectedPdf.filename}</h3>
                        <p className="text-xs opacity-60">{selectedPdf.size}</p>
                      </div>
                      <a 
                        href={`/api/pdfs/download/${selectedPdf.filename}`}
                        download={selectedPdf.filename}
                        className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-lg transition"
                      >
                        Download
                      </a>
                    </div>

                    <div className={`rounded-lg border overflow-hidden aspect-video flex items-center justify-center ${
                      theme === 'manuscript' ? 'border-stone-200 bg-stone-100' : 'border-indigo-900 bg-indigo-950'
                    }`}>
                      <iframe
                        src={`/api/pdfs/view/${selectedPdf.filename}`}
                        className="w-full h-full"
                        title={selectedPdf.filename}
                      />
                    </div>

                    <p className="text-xs opacity-60 mt-4">
                      📖 Tip: You can view this PDF inline above. Use the download button to save a copy to your device.
                    </p>
                  </div>
                ) : (
                  <div className={`p-8 rounded-xl border text-center ${
                    theme === 'manuscript' ? 'bg-purple-50/30 border-purple-200' : 'bg-indigo-950/20 border-indigo-900'
                  }`}>
                    <FileIcon className="w-12 h-12 mx-auto mb-2 opacity-40" />
                    <p className="text-sm opacity-60 font-serif">Select a PDF from the list to view it here.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className={`border-t py-12 text-center text-xs opacity-60 ${
        theme === 'manuscript' ? 'border-purple-200/50 bg-[#faf3e6]' : 'border-indigo-900 bg-[#040c08]'
      }`}>
        <div className="max-w-7xl mx-auto px-4 space-y-3">
          <p className="font-serif italic text-sm">"العِلْمُ صَيْدٌ وَالكِتَابَةُ قَيْدُهُ ... قَيِّدْ صُيُودَكَ بِالحِبَالِ الوَاثِقَةْ"</p>
          <p className="font-sans">"Knowledge is a wild capture, and writing is its binding tether. Bind your captures securely with unbreakable ropes."</p>
          <p className="pt-4 border-t border-stone-300/20">Classical Arabic Study Matrix &amp; Interactive Companion. Crafted for excellence.</p>
        </div>
      </footer>

    </div>
  );
}
