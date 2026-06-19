import { Course, CBTQuestion, Mentor, LiveSession, ForumPost, ResourceItem } from './types';

export const INITIAL_COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Comprehensive Physics for JAMB & WAEC',
    category: 'Science',
    tutorName: 'Prof. Adebayo Kunle',
    description: 'Master Mechanics, Wave motion, Electricity, and Modern Physics with expert tutorials and past questions.',
    longDescription: 'This course is tailored specifically to the syllabus guidelines of WAEC and JAMB examinations. From Newton\'s laws of motion to electromagnetic induction and atomic structure, we tackle theoretical explanations alongside practical problem-solving methods.',
    level: 'Intermediate',
    enrolledCount: 1420,
    rating: 4.8,
    duration: '15 hours',
    thumbnailUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80',
    lessons: [
      { id: 'l1_1', title: 'Introduction to Mechanics & Measurement Units', duration: '45 mins', isCompleted: false, videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', pdfUrl: 'Mechanics_Introduction_CheatSheet.pdf' },
      { id: 'l1_2', title: 'Equilibrium of Forces & Moments', duration: '50 mins', isCompleted: false, pdfUrl: 'Forces_and_Torque_Notes.pdf' },
      { id: 'l1_3', title: 'Linear and Angular Projectile Motion', duration: '60 mins', isCompleted: false, videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
      { id: 'l1_4', title: 'Heat Capacity and Thermodynamics Rules', duration: '55 mins', isCompleted: false },
      { id: 'l1_5', title: 'Oscillatory Waves and Sound Frequencies', duration: '70 mins', isCompleted: false }
    ]
  },
  {
    id: 'c2',
    title: 'West African Government & Civic Structure',
    category: 'Arts',
    tutorName: 'Dr. Chidi Egwu',
    description: 'Understand pre-colonial political systems, constitutional developments, and local governance.',
    longDescription: 'Prepare for WAEC & NECO Government papers. Study the development of constitutional governance in West Africa including pre-colonial systems of the Oyo, Sokoto Caliphate, and Ashanti empires.',
    level: 'Beginner',
    enrolledCount: 840,
    rating: 4.7,
    duration: '10 hours',
    thumbnailUrl: 'https://images.unsplash.com/photo-1541829019-259276a7f013?auto=format&fit=crop&w=600&q=80',
    lessons: [
      { id: 'l2_1', title: 'Pre-Colonial Administration in Nigeria & West Africa', duration: '50 mins', isCompleted: false, pdfUrl: 'Precolonial_Systems_West_Africa.pdf' },
      { id: 'l2_2', title: 'Colonial Rule, Indirect Policy & Amalgamation', duration: '45 mins', isCompleted: false },
      { id: 'l2_3', title: 'The Clifford & Richards Constitutions of Nigeria', duration: '60 mins', isCompleted: false, videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
      { id: 'l2_4', title: 'Federalism and Separation of Power in Modern Africa', duration: '55 mins', isCompleted: false }
    ]
  },
  {
    id: 'c3',
    title: 'Financial Accounting: Subsidiary Books to Final Accounts',
    category: 'Commercial',
    tutorName: 'Audu Bello, ACA',
    description: 'Learn Ledger entries, Double-entry system, Bank reconciliation, and Balance Sheets from scratch.',
    longDescription: 'An essential course for secondary commercial students and intermediate accounting scholars. Gain deep insight into ledger books, preparing cash books, journal entry adjustments, and final financial reports matching WAEC standards.',
    level: 'Intermediate',
    enrolledCount: 950,
    rating: 4.9,
    duration: '18 hours',
    thumbnailUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80',
    lessons: [
      { id: 'l3_1', title: 'Introduction to Bookkeeping & Double Entry Rules', duration: '40 mins', isCompleted: false, pdfUrl: 'Double_Entry_Principles.pdf' },
      { id: 'l3_2', title: 'Preparing Two-Column & Three-Column Cash Books', duration: '65 mins', isCompleted: false, videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
      { id: 'l3_3', title: 'Bank Reconciliation Statements Explained', duration: '75 mins', isCompleted: false, pdfUrl: 'Bank_Recon_StepByStep.pdf' },
      { id: 'l3_4', title: 'Preparing Trial Balances and Capital Adjustments', duration: '60 mins', isCompleted: false }
    ]
  },
  {
    id: 'c4',
    title: 'Full-Stack Web Development: HTML, CSS & JS Core',
    category: 'IT Skills',
    tutorName: 'Ngozi Obi, Senior Web Engineer',
    description: 'Build complete high-performance websites. Learn the core building blocks of frontend software engineering.',
    longDescription: 'Step into the tech workspace! This program begins with clean markup in HTML5, styles layouts with CSS Flexbox & Grid, and guides you in building interactive interactive modules using modern ES6+ Javascript.',
    level: 'Beginner',
    enrolledCount: 2240,
    rating: 4.9,
    duration: '22 hours',
    thumbnailUrl: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=600&q=80',
    lessons: [
      { id: 'l4_1', title: 'Internet Protocols & HTML Semantics', duration: '45 mins', isCompleted: false, videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
      { id: 'l4_2', title: 'Modern CSS Layouts: Flexbox, Grid, and Variables', duration: '60 mins', isCompleted: false, pdfUrl: 'CSS_Cheatsheet_Flex_Grid.pdf' },
      { id: 'l4_3', title: 'JS Operations: Variables, Operators, and Functions', duration: '70 mins', isCompleted: false },
      { id: 'l4_4', title: 'Interactive DOM Event Manipulation', duration: '75 mins', isCompleted: false, videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
      { id: 'l4_5', title: 'Asynchronous API Requests & Fetching JSON', duration: '90 mins', isCompleted: false, pdfUrl: 'JS_Async_Await_Guide.pdf' }
    ]
  },
  {
    id: 'c5',
    title: 'Tajweed Mastery & Quranic Phonetics',
    category: 'Islamic Studies',
    tutorName: 'Sheikh Malam Abdullah Yusuf',
    description: 'Learn the proper rules of recitation, articulation points (Makharij), and melodic chanting guidelines.',
    longDescription: 'Immerse yourself in authentic Quranic recitation under experienced guidance. This course covers correct vowel articulation, nasalization rules (Ghunnah), types of stops, and stretching mechanisms (Madd) to elevate your recitation.',
    level: 'Beginner',
    enrolledCount: 1850,
    rating: 4.9,
    duration: '14 hours',
    thumbnailUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80',
    lessons: [
      { id: 'l5_1', title: 'Introduction to Makhraj: Pronunciation Checkpoints', duration: '50 mins', isCompleted: false, videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
      { id: 'l5_2', title: 'Rules of Nun Sakinah (Idgham, Izhar, Iqlab, Ikhfa)', duration: '60 mins', isCompleted: false, pdfUrl: 'Tajweed_Nun_Sakinah_CheatSheet.pdf' },
      { id: 'l5_3', title: 'Rules of Mim Sakinah Pronunciation', duration: '45 mins', isCompleted: false },
      { id: 'l5_4', title: 'Understanding Madd (Stretching Types & Duration)', duration: '55 mins', isCompleted: false, videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' }
    ]
  },
  {
    id: 'c6',
    title: 'Modern UI/UX Interface Design Foundations',
    category: 'IT Skills',
    tutorName: 'Farooq Alao, Product Designer',
    description: 'Learn Figma workspace setups, typography configurations, user research methodologies, and wireframing.',
    longDescription: 'Design beautiful app interfaces. This course introduces you to wireframing, high-fidelity prototypes, components, auto-layouts, variants, and modern dark/light system styling schemas.',
    level: 'Beginner',
    enrolledCount: 1100,
    rating: 4.6,
    duration: '12 hours',
    thumbnailUrl: 'https://images.unsplash.com/photo-1561070791-26c113006238?auto=format&fit=crop&w=600&q=80',
    lessons: [
      { id: 'l6_1', title: 'Introduction to Figma toolsets & Vector basics', duration: '40 mins', isCompleted: false, videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
      { id: 'l6_2', title: 'Typography hierarchies & standard spacing formulas', duration: '50 mins', isCompleted: false, pdfUrl: 'UI_Typography_Spacing_Fundamentals.pdf' },
      { id: 'l6_3', title: 'Wireframing to High-Fidelity App UI Screens', duration: '75 mins', isCompleted: false }
    ]
  },
  {
    id: 'c7',
    title: 'Islamic Aqeedah (Creed) and Fiqh (Jurisprudence)',
    category: 'Islamic Studies',
    tutorName: 'Ustadh Ibrahim Danjuma',
    description: 'Structured sessions outlining the pillars of faith, purification rites (Wudu), and daily prayer operations.',
    longDescription: 'Build a solid spiritual foundation. Explore the tenets of Islamic monotheism (Tawheed), the rules of purification, acts of worship (Salah), and transactional foundations according to classical juristic consensus.',
    level: 'Beginner',
    enrolledCount: 1640,
    rating: 4.8,
    duration: '11 hours',
    thumbnailUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80',
    lessons: [
      { id: 'l7_1', title: 'Pillars of Iman (Faith) & Theological Foundations', duration: '50 mins', isCompleted: false, pdfUrl: 'Islamic_Aqeedah_Summary.pdf' },
      { id: 'l7_2', title: 'Fiqh of Taharah: Ablution, Tayammum, Bathing Rites', duration: '60 mins', isCompleted: false },
      { id: 'l7_3', title: 'Fiqh of Salah: Pillars, Sunnahs, and Rectifications', duration: '75 mins', isCompleted: false, videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' }
    ]
  }
];

export const INITIAL_CBT_QUESTIONS: CBTQuestion[] = [
  // Mathematics Questions
  {
    id: 'q1',
    examType: 'JAMB',
    subject: 'Mathematics',
    question: 'Solve for x if 3^(2x - 1) = 27.',
    options: ['x = 1', 'x = 2', 'x = 3', 'x = 4'],
    correctAnswerIndex: 1,
    explanation: '27 can be written as 3^3. So 3^(2x - 1) = 3^3. Equating powers: 2x - 1 = 3 -> 2x = 4 -> x = 2.',
    difficulty: 'Easy',
    topic: 'Indices and Logarithms'
  },
  {
    id: 'q2',
    examType: 'JAMB',
    subject: 'Mathematics',
    question: 'Find the derivative of y = 3x^3 - 5x + 7 with respect to x.',
    options: ['dy/dx = 9x^2 - 5', 'dy/dx = 9x^2 + 7', 'dy/dx = 3x^2 - 5', 'dy/dx = 9x^3 - 5'],
    correctAnswerIndex: 0,
    explanation: 'Using power rule: d(x^n)/dx = nx^(n-1). Derivative of 3x^3 is 9x^2, of -5x is -5, of 7 is 0. So dy/dx = 9x^2 - 5.',
    difficulty: 'Medium',
    topic: 'Differential Calculus'
  },
  {
    id: 'q3',
    examType: 'WAEC',
    subject: 'Mathematics',
    question: 'A bag contains 5 red balls and 3 green balls. If a ball is picked at random, what is the probability that it is green?',
    options: ['3/5', '5/8', '3/8', '1/3'],
    correctAnswerIndex: 2,
    explanation: 'Total balls = 5 + 3 = 8. Number of green balls = 3. Probability of green = 3/8.',
    difficulty: 'Easy',
    topic: 'Probability'
  },
  // Physics Questions
  {
    id: 'q4',
    examType: 'JAMB',
    subject: 'Physics',
    question: 'A car traveling at 20 m/s accelerates uniformly to 40 m/s in 5 seconds. Find its acceleration.',
    options: ['2 m/s^2', '4 m/s^2', '6 m/s^2', '8 m/s^2'],
    correctAnswerIndex: 1,
    explanation: 'Acceleration (a) = (v - u) / t = (40 - 20) / 5 = 20 / 5 = 4 m/s^2.',
    difficulty: 'Easy',
    topic: 'Linear Motion'
  },
  {
    id: 'q5',
    examType: 'WAEC',
    subject: 'Physics',
    question: 'Which of the following electromagnetic waves has the shortest wavelength?',
    options: ['Radio waves', 'Infrared rays', 'Ultraviolet rays', 'Gamma rays'],
    correctAnswerIndex: 3,
    explanation: 'Gamma rays are at the extremum end of the electro-magnetic spectrum and possess the highest energy, highest frequency, and shortest wavelength.',
    difficulty: 'Medium',
    topic: 'Waves and Electromagnetic Spectrum'
  },
  // Government Questions
  {
    id: 'q6',
    examType: 'WAEC',
    subject: 'Government',
    question: 'In a pre-colonial Yoruba administration, the Alafin of Oyo was checked effectively by the Council of State known as the:',
    options: ['Ogboni Society', 'Oyo Mesi', 'Esure assembly', 'Bashorun clan'],
    correctAnswerIndex: 1,
    explanation: 'The Oyo Mesi was a aristocratic council of seven kingmakers led by the Bashorun, who acted as a check on the powers of the Alafin.',
    difficulty: 'Medium',
    topic: 'Pre-colonial Systems'
  },
  {
    id: 'q7',
    examType: 'JAMB',
    subject: 'Government',
    question: 'The amalgamation of the Northern and Southern protectorates of Nigeria took place in what year?',
    options: ['1900', '1906', '1914', '1960'],
    correctAnswerIndex: 2,
    explanation: 'The amalgamation was orchestrated under Lord Frederick Lugard in January 1914.',
    difficulty: 'Easy',
    topic: 'Constitutional History'
  },
  // Islamic Studies Questions
  {
    id: 'q8',
    examType: 'WAEC',
    subject: 'Islamic Studies',
    question: 'The term "Tajweed" literally translates to mean:',
    options: ['Memorization', 'Beautification or betterment', 'Translation', 'Jurisprudence regulations'],
    correctAnswerIndex: 1,
    explanation: 'Tajweed means "to make better" or "beautification". Technically, it means reciting every letter sound perfectly.',
    difficulty: 'Easy',
    topic: 'Recitation Rules'
  },
  {
    id: 'q9',
    examType: 'JAMB',
    subject: 'Islamic Studies',
    question: 'In Islamic Fiqh, "Wudu" is invalidated by which of the following actions?',
    options: ['Eating dates', 'Sleeping deeply', 'Drinking water', 'Laughter during casual conversations'],
    correctAnswerIndex: 1,
    explanation: 'A deep sleep where cognitive control is absent invalidates the state of ritual purity (Wudu) according to classical schools.',
    difficulty: 'Easy',
    topic: 'Taharah (Purification)'
  },
  // IT Skills Questions
  {
    id: 'q10',
    examType: 'Post-UTME',
    subject: 'IT & General Studies',
    question: 'Which HTML element is used to represent the main content of a document?',
    options: ['<section>', '<article>', '<main>', '<div>'],
    correctAnswerIndex: 2,
    explanation: 'The <main> tag outlines the unique primary dominant content of the document body.',
    difficulty: 'Easy',
    topic: 'HTML Semantics'
  },
  {
    id: 'q11',
    examType: 'Post-UTME',
    subject: 'IT & General Studies',
    question: 'In JavaScript CSS, what is the output of `typeof null`?',
    options: ['"null"', '"undefined"', '"object"', '"boolean"'],
    correctAnswerIndex: 2,
    explanation: 'This is a historic bug in JavaScript where null is evaluated as an "object" type.',
    difficulty: 'Medium',
    topic: 'JS Data Types'
  }
];

export const INITIAL_MENTORS: Mentor[] = [
  {
    id: 'm1',
    name: 'Engr. Tunde Agbaje',
    title: 'Senior Software Architect & Mentor',
    category: 'IT & Developer Careers',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    rating: 4.9,
    bio: 'Ex-Google Cloud architect passionate about helping West African engineering students structure coding milestones and prepare for elite tech interviews.',
    studentsCount: 154,
    availableDays: ['Mondays', 'Wednesdays', 'Saturdays']
  },
  {
    id: 'm2',
    name: 'Dr. Amina Umar-Jebba',
    title: 'Consultant Clinical Pediatrician',
    category: 'Medicine & Health Sciences',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    rating: 5.0,
    bio: 'Guiding university level medical candidates and clinical biochemistry scholars on pathways for licensing exams and specialty practices in Africa.',
    studentsCount: 92,
    availableDays: ['Tuesdays', 'Thursdays']
  },
  {
    id: 'm3',
    name: 'Mal. Luqman Ibrahim, ACCA',
    title: 'Principal Audit Associate & Islamic Finance Advisor',
    category: 'Commercial & Islamic Banking',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    rating: 4.8,
    bio: 'Supporting commercial students preparing for accounting degrees, ICAN exams, and analyzing ethics in Islamic corporate finance.',
    studentsCount: 110,
    availableDays: ['Fridays', 'Saturdays']
  }
];

export const INITIAL_LIVE_SESSIONS: LiveSession[] = [
  {
    id: 'ls1',
    title: 'WAEC Physics Live Practical Prep: Electricity',
    tutorName: 'Prof. Adebayo Kunle',
    subject: 'Physics',
    dateTime: '2026-06-25T14:30:00',
    platform: 'Zoom',
    joinUrl: 'https://zoom.us/mock-link-edupulse-electricity',
    duration: '90 mins'
  },
  {
    id: 'ls2',
    title: 'Solving JAMB Mathematics Calculus Hacks',
    tutorName: 'Ustadh Ibrahim Danjuma',
    subject: 'Mathematics',
    dateTime: '2026-06-27T10:00:00',
    platform: 'Google Meet',
    joinUrl: 'https://meet.google.com/gp-mock-meet-math',
    duration: '60 mins'
  },
  {
    id: 'ls3',
    title: 'IT Skills Live Interactive Review: Figma Portfolio Tips',
    tutorName: 'Farooq Alao',
    subject: 'UI/UX Design',
    dateTime: '2026-06-29T16:00:00',
    platform: 'Microsoft Teams',
    joinUrl: 'https://teams.microsoft.com/mock-teams-uiux',
    duration: '75 mins'
  }
];

export const INITIAL_FORUM_POSTS: ForumPost[] = [
  {
    id: 'fp1',
    title: 'Best Strategies for JAMB Physics scoring (300+ Aggregate tips)?',
    content: 'Let\s pool our research here guys! I find electricity and mechanics to hold almost 45% of test weights. Do you guys focus on speed practicing or mastering core theory books like Nelkon?',
    authorName: 'Fatima Yar\'Adua',
    authorRole: 'Student',
    category: 'JAMB',
    likes: 42,
    repliesCount: 3,
    date: '2026-06-18',
    replies: [
      { id: 'fr1', content: 'In my experience, speed drills are vital. Formula sheet memorization saves about 20 seconds per question!', authorName: 'Mustapha Gombe', authorRole: 'Student', date: '2026-06-18' },
      { id: 'fr2', content: 'Excellent advice. I also suggest practicing with our CBT practice tool below. I gained 15% better speed in math!', authorName: 'Ibrahim Alabi', authorRole: 'Student', date: '2026-06-19' }
    ]
  },
  {
    id: 'fp2',
    title: 'Studying Tajweed: What is the biggest hurdle in Makhraj (Articulation)?',
    content: 'Reciting letters like "Dad" and "Ghayn" sound very similar when I speed up. Any exercises to practice muscle positions of the throat?',
    authorName: 'Abdullahi Suleiman',
    authorRole: 'Student',
    category: 'Islamic Discussions',
    likes: 28,
    repliesCount: 1,
    date: '2026-06-17',
    replies: [
      { id: 'fr3', content: 'Sheikh Abdullah is hosting a specialized Quran Tajweed practical session next Thursday! I highly recommend enrolling in his group.', authorName: 'Admin Team', authorRole: 'Moderator', date: '2026-06-18' }
    ]
  },
  {
    id: 'fp3',
    title: 'Figma Auto-Layout: Stacking buttons in card design effectively',
    content: 'Whenever I resize the responsive frame, my study app button slips down below the margins. Should I hug contents or use fill container?',
    authorName: 'Damilola Shonukan',
    authorRole: 'Student',
    category: 'IT & Design',
    likes: 19,
    repliesCount: 0,
    date: '2026-06-19',
    replies: []
  }
];

export const INITIAL_RESOURCES: ResourceItem[] = [
  { id: 'r1', title: 'WAEC Physics Past Questions Pack (2018-2025)', type: 'Past Question', subject: 'Physics', examType: 'WAEC', fileSize: '4.8 MB', downloads: 840 },
  { id: 'r2', title: 'Calculus Simplified: High School Advanced Notes', type: 'Note', subject: 'Mathematics', fileSize: '2.1 MB', downloads: 512 },
  { id: 'r3', title: 'Comprehensive Islamic Creed (Aqeedah) Handbook', type: 'E-book', subject: 'Islamic Studies', fileSize: '8.4 MB', downloads: 1240 },
  { id: 'r4', title: 'HTML5 & Responsive CSS Cheatsheet Manual', type: 'Template', subject: 'IT Skills', fileSize: '1.2 MB', downloads: 915 },
  { id: 'r5', title: 'JAMB English Comprehension Practice Manual', type: 'Past Question', subject: 'English', examType: 'JAMB', fileSize: '3.5 MB', downloads: 680 }
];

export const INITIAL_NEWS_BLOGS = [
  {
    id: 'b1',
    title: 'JAMB Announces Updated Registration Schemas for Next Cohort',
    excerpt: 'Find out the critical dates for profile code registrations, NIN linkage steps, and approved examination nodes.',
    category: 'Academic Updates',
    date: '2026-06-15',
    likes: 104,
    readTime: '4 mins read',
    content: 'JAMB has officially released notifications regarding portal alignments. This document specifies registration node approvals, biometric verification constraints, and NIN linking requirements for error-free submissions.'
  },
  {
    id: 'b2',
    title: '7 Key Lessons on Time-Blocking for Exam Success',
    excerpt: 'Boost mental focus, structure review checklists, and beat test anxiety using standard Pomodoro intervals.',
    category: 'Productivity Tips',
    date: '2026-06-17',
    likes: 85,
    readTime: '6 mins read',
    content: 'Reviewing long topics like Organic Chemistry or pre-colonial West African histories can be intimidating. Here we introduce time blocking: organizing daily schedules into dedicated topics followed by short cognitive offsets.'
  },
  {
    id: 'b3',
    title: 'Developing Moral Uprightness in High Tech Careers',
    excerpt: 'Balancing digital designs, coding, data security ethics, and Islamic value guidelines in modern workspaces.',
    category: 'Islamic Development',
    date: '2026-06-19',
    likes: 93,
    readTime: '5 mins read',
    content: 'In the modern IT Skills revolution, moral integrity is essential. We examine the intersection of programming ethics, reliable user interface designs, and Hadith guidelines on reliability and truthful trade.'
  }
];
