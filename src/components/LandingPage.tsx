import { useState, FormEvent } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  BookOpen, 
  Award, 
  Users, 
  Heart, 
  Zap, 
  CheckCircle2, 
  ChevronRight, 
  Code, 
  FileText, 
  ShieldCheck, 
  BookMarked,
  Activity,
  Compass,
  LayoutDashboard,
  Lock,
  Mail,
  UserPlus,
  LogIn,
  Users2
} from 'lucide-react';

interface LandingPageProps {
  studentName: string;
  setStudentName: (name: string) => void;
  onEnterDashboard: (tab: string) => void;
  enrolledCourseCount: number;
  completedAttemptsCount: number;
  counselingSessionsCount: number;
  unlockedITSkillsCount: number;
  isLoggedIn: boolean;
  setIsLoggedIn: (login: boolean) => void;
}

export default function LandingPage({
  studentName,
  setStudentName,
  onEnterDashboard,
  enrolledCourseCount,
  completedAttemptsCount,
  counselingSessionsCount,
  unlockedITSkillsCount,
  isLoggedIn,
  setIsLoggedIn
}: LandingPageProps) {
  const [typedName, setTypedName] = useState(studentName);
  const [showNameForm, setShowNameForm] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Authentication State Variables
  const [authTab, setAuthTab] = useState<'signup' | 'signin'>('signup');
  const [authName, setAuthName] = useState(studentName || '');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');

  const handleAuthSubmit = (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (authTab === 'signup') {
      if (!authName.trim()) {
        setAuthError('Candidate Name is required for registration.');
        return;
      }
      if (!authEmail.includes('@')) {
        setAuthError('Please enter a valid email address.');
        return;
      }
      if (authPassword.length < 5) {
        setAuthError('Password must be at least 5 characters.');
        return;
      }

      // Success
      setStudentName(authName.trim());
      setAuthSuccess(`Registration successful! Welcome back, ${authName.trim()}! Role assigned: STUDENT`);
      setTimeout(() => {
        onEnterDashboard('dashboard');
      }, 1500);

    } else {
      // Sign In simulation
      if (!authEmail) {
        setAuthError('Email address is required.');
        return;
      }
      if (!authPassword) {
        setAuthError('Password is required.');
        return;
      }

      // If user typed in studentName previously or has registered
      const nameToUse = authName.trim() || studentName || 'EduPulse Learner';
      setStudentName(nameToUse);
      setAuthSuccess(`Signed in successfully as ${nameToUse}! Welcome back.`);
      setTimeout(() => {
        onEnterDashboard('dashboard');
      }, 1500);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmitName = (e: FormEvent) => {
    e.preventDefault();
    if (typedName.trim()) {
      setStudentName(typedName.trim());
      setAuthName(typedName.trim());
      setShowNameForm(false);
    }
  };

  const keyStats = [
    { label: 'Active Learners', value: '14,250+', badge: 'Verified', color: 'text-primary' },
    { label: 'Mocks Simulated', value: '89,400+', badge: 'WAEC/JAMB', color: 'text-success' },
    { label: 'ICT Paths Unlocked', value: '4,820+', badge: 'Web/Design', color: 'text-orange' },
    { label: 'Syllabus Coverage', value: '98.6%', badge: 'Approved', color: 'text-indigo-600' }
  ];

  const features = [
    {
      id: 'courses',
      badge: 'LMS ACADEMY',
      title: 'Digital Syllabi & Lectures',
      description: 'Fully mapped subjects across Science, Arts, and Commercial tracks. Complete with digital notes, exam-focused lecture highlights, and instant syllabus trackers to measure progress.',
      icon: <BookOpen className="w-5 h-5 text-primary" />,
      color: 'border-primary/20 hover:border-primary/40 bg-primary/5',
      actionText: 'Browse Syllabi Hub',
      features: ['95% Syllabus Fidelity', 'Offline Note Reading', 'Tutor Verified Assessments']
    },
    {
      id: 'cbt',
      badge: 'EXAM DRILLS',
      title: 'Adaptive CBT Mock Engine',
      description: 'Practice real West African standards (WAEC/JAMB) with custom timers, precise scoring metrics, and sub-second diagnostic reviews to identify academic blind spots automatically.',
      icon: <Award className="w-5 h-5 text-orange" />,
      color: 'border-orange/20 hover:border-orange/40 bg-orange/5',
      actionText: 'Launch CBT Center',
      features: ['Time-Strict UTME Simulations', 'Weak Area Diagnostics', 'Historical Score Audit']
    },
    {
      id: 'it_academy',
      badge: 'ICT CAREER TRACK',
      title: 'Professional Tech Studio',
      description: 'Equip yourself for modern web developer challenges and aesthetic design tracks. Master Responsive HTML/CSS, UI/UX layouts, and earn digital graduation certificates.',
      icon: <Code className="w-5 h-5 text-emerald-600" />,
      color: 'border-emerald-200 hover:border-emerald-400 bg-emerald-500/5',
      actionText: 'Explore Tech Studio',
      features: ['Figma Layout Standards', 'Clean Code Guidelines', 'Shareable Smart Badges']
    },
    {
      id: 'counseling',
      badge: 'MORAL PATH',
      title: 'Anxious-Free Youth Portal',
      description: 'Book confidential sessions with trusted mentors. Includes specialized Islamic guidance tracks, general study anxiety therapies, and moral value guidelines.',
      icon: <Heart className="w-5 h-5 text-[#E11D48]" />,
      color: 'border-rose-250 hover:border-rose-400 bg-rose-500/5',
      actionText: 'Schedule Mentorship',
      features: ['Strictly Private Sessions', 'Eminent Moral Counselors', 'Empathetic Peer Chats']
    }
  ];

  const faqs = [
    {
      q: 'How does EduPulse combine regular courses with professional IT skills?',
      a: 'We believe modern students need both regular pre-varsity certifications (WAEC/JAMB) and coding skills. Our system hosts complete curriculum courses alongside a tailored Web Development and UI/UX studio to set you ahead productively.'
    },
    {
      q: 'Are custom mock examinations fully aligned with current Nigerian standards?',
      a: 'Absolutely. Our CBT Mock Center features verified past questions, rigorous timing settings, and realistic weight markings mimicking the authentic West African UTME and Senior Secondary board setups.'
    },
    {
      q: 'Can I change my candidate name and keep track of my progress?',
      a: 'Yes, your progress is bound dynamically to your profile state right in the browser! You can change your name at any time using our personalization input card and see all active enrollments instantly adapt.'
    }
  ];

  return (
    <div className="space-y-16 py-4 animate-fadeIn scroll-smooth">
      
      {/* 1. POLISHED HERO SECTION WITH HIGH-QUALITY VISUAL HIERARCHY */}
      <div className="relative rounded-3xl overflow-hidden border border-white/20 bg-white/40 backdrop-blur-lg p-6 sm:p-10 md:p-14 shadow-xl">
        
        {/* Abstract glowing visual background modifiers */}
        <div className="absolute -top-24 -right-12 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-12 w-96 h-96 rounded-full bg-success/10 blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 left-1/3 w-72 h-72 rounded-full bg-orange/5 blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Hero Content Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Live Status Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/70 backdrop-blur-md border border-indigo-100 rounded-full shadow-2xs">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
              </span>
              <span className="text-[10px] font-mono font-extrabold text-indigo-900 tracking-wider uppercase flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-orange animate-spin" /> Unified Pre-Varsity Portal Active
              </span>
            </div>

            {/* Typography paired Title */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4.5xl lg:text-5.5xl font-heading font-black text-slate-900 tracking-tight leading-none">
                Perfecting Academics. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-indigo-600 to-orange">
                  Shaping Tech Careers.
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl font-sans">
                Nigeria's premier unified learning management and CBT exam practice center. Excel in secondary syllabi, acquire industry-ready programming skills, and seek confidential professional mentoring—all encapsulated in a glass-polished student cockpit.
              </p>
            </div>

            {/* Quick-Customize Student Name Glass Card Widget - Only show if student is logged in */}
            {isLoggedIn && (
              <div className="bg-white/60 backdrop-blur-md border border-slate-200/50 rounded-2xl p-4 max-w-md shadow-2xs">
                {showNameForm ? (
                  <form onSubmit={handleSubmitName} className="space-y-2">
                    <label className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider block">Change Student Candidate Name</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={typedName}
                        onChange={(e) => setTypedName(e.target.value)}
                        placeholder="Candidate full name..."
                        className="flex-grow bg-white/90 border border-slate-300 rounded-xl px-3.5 py-1.5 text-xs focus:ring-2 focus:ring-primary focus:outline-none font-bold"
                        maxLength={32}
                        required
                      />
                      <button 
                        type="submit" 
                        className="bg-primary text-white px-4 py-1.5 rounded-xl text-xs font-bold font-button hover:bg-primary/95 transition-all text-center cursor-pointer shadow-xs"
                      >
                        Apply
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center font-heading text-primary font-black border border-indigo-200 shadow-3xs">
                        {studentName ? studentName.charAt(0).toUpperCase() : 'S'}
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 font-mono font-bold uppercase tracking-wider block">PRE-REGISTRATION CARD</span>
                        <span className="text-slate-800 text-sm font-black font-heading leading-tight">{studentName}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowNameForm(true)}
                      className="text-xs text-primary font-heading font-extrabold hover:underline transition-all flex items-center gap-0.5"
                    >
                      ✏️ Update Profile
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Premium Button Action Arrays */}
            <div className="flex flex-wrap gap-3.5 pt-2">
              {!isLoggedIn && (
                <button
                  type="button"
                  onClick={() => scrollToSection('auth-gateway')}
                  className="px-6 py-3 bg-primary text-white rounded-xl font-bold text-xs uppercase tracking-wider font-heading hover:bg-primary/95 shadow-md shadow-primary/20 hover:-translate-y-0.5 transition-all flex items-center gap-2 cursor-pointer border border-primary/20"
                >
                  Sign In / Sign Up
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
              {isLoggedIn && (
                <button
                  type="button"
                  onClick={() => onEnterDashboard('dashboard')}
                  className="px-6 py-3 bg-primary text-white rounded-xl font-bold text-xs uppercase tracking-wider font-heading hover:bg-primary/95 shadow-md shadow-primary/20 hover:-translate-y-0.5 transition-all flex items-center gap-2 cursor-pointer border border-primary/20"
                >
                  Go to Student Workspace
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => scrollToSection('features-grid')}
                className="px-6 py-3 border border-slate-200 bg-white/80 backdrop-blur-md text-slate-700 hover:text-slate-900 hover:bg-white rounded-xl font-bold text-xs uppercase tracking-wider font-heading shadow-2xs hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                View Core Modules
              </button>
            </div>
          </div>

          {/* Right Column: Visual Interactive Cockpit Widget Mock with Glassmorphism */}
          <div className="lg:col-span-4 lg:col-start-9 relative mt-4 lg:mt-0">
            
            <div className="bg-white/70 backdrop-blur-xl border border-white/60 rounded-3xl p-6 shadow-2xl space-y-5 relative z-10 text-left">
              
              {/* Cockpit Card Header */}
              <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-success animate-pulse shrink-0" />
                  <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">
                    {isLoggedIn ? 'YOUR COCKPIT STATS' : 'PLATFORM SUMMARY'}
                  </span>
                </div>
                <div className="px-2 py-0.5 bg-orange/10 text-orange rounded font-mono text-[9px] font-bold tracking-wider">
                  UTME/WAEC DRILL
                </div>
              </div>

              {/* Grid Content */}
              <div className="space-y-2.5 text-left">
                
                {/* Stat block 1 */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/50 border border-slate-200/50 hover:bg-white/80 transition-colors">
                  <div className="flex items-center gap-2.5">
                    <span className="text-base bg-blue-50 w-7 h-7 rounded-lg flex items-center justify-center">📚</span>
                    <span className="text-xs font-bold text-slate-800">Syllabi Classes Enrolled</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-primary bg-primary/10 px-2 py-1 rounded-md">
                    {isLoggedIn ? `${enrolledCourseCount} Registered` : '32 Subject Classes'}
                  </span>
                </div>

                {/* Stat block 2 */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/50 border border-slate-200/50 hover:bg-white/80 transition-colors">
                  <div className="flex items-center gap-2.5">
                    <span className="text-base bg-emerald-50 w-7 h-7 rounded-lg flex items-center justify-center">📝</span>
                    <span className="text-xs font-bold text-slate-800">CBT Mock Exams Taken</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-success bg-success/10 px-2 py-1 rounded-md">
                    {isLoggedIn ? `${completedAttemptsCount} Completed` : '12,500+ Simulated'}
                  </span>
                </div>

                {/* Stat block 3 */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/50 border border-slate-200/50 hover:bg-white/80 transition-colors">
                  <div className="flex items-center gap-2.5">
                    <span className="text-base bg-rose-50 w-7 h-7 rounded-lg flex items-center justify-center">🤝</span>
                    <span className="text-xs font-bold text-slate-800">Active Booked Counseling</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-orange bg-orange/10 px-2 py-1 rounded-md">
                    {isLoggedIn ? `${counselingSessionsCount} Sessions` : 'Eminent Guidance Mentors'}
                  </span>
                </div>

                {/* Stat block 4 */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/50 border border-slate-200/50 hover:bg-white/80 transition-colors">
                  <div className="flex items-center gap-2.5">
                    <span className="text-base bg-indigo-50 w-7 h-7 rounded-lg flex items-center justify-center">💻</span>
                    <span className="text-xs font-bold text-slate-800">ICT Badges Conferred</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-indigo-700 bg-indigo-50 px-2 py-1 rounded-md">
                    {isLoggedIn ? `${unlockedITSkillsCount} Tracks` : 'HTML/CSS & UI/UX'}
                  </span>
                </div>
              </div>

              {/* Progress Indicator Component */}
              <div className="border border-indigo-100 bg-indigo-50/50 rounded-2xl p-4 text-left">
                <div className="flex justify-between items-center text-[10px] font-mono font-bold text-indigo-900 mb-1.5">
                  <span>PREPARATION PRE-FLIGHT LEVEL</span>
                  <span>{isLoggedIn ? '78% READY' : '100% EXAM-READY TARGET'}</span>
                </div>
                <div className="w-full bg-slate-200/80 h-2 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-success to-emerald-600 h-full rounded-full transition-all" style={{ width: isLoggedIn ? '78%' : '100%' }}></div>
                </div>
              </div>
            </div>

            {/* Glass decoration orbs wrapper */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-indigo-100/50 rounded-[3rem] blur-2xl -z-10" />
          </div>
        </div>
      </div>

      {/* Stats row with glassmorphism panels */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {keyStats.map((st, idx) => (
          <div key={idx} className="bg-white/60 backdrop-blur-md border border-slate-200/55 rounded-2xl p-4 text-center shadow-xs">
            <span className="text-[9px] uppercase font-mono font-extrabold text-slate-400 tracking-wider block">{st.label}</span>
            <span className={`text-2xl font-black font-heading mt-1 block ${st.color}`}>{st.value}</span>
            <span className="inline-block mt-1 px-2 py-0.5 bg-slate-100 rounded text-[9px] font-mono font-bold text-slate-500">{st.badge}</span>
          </div>
        ))}
      </div>

      {/* 2. THE CHOSEN FEATURES GRID - SHOWCASING ALL CORE CHANNELS */}
      <div id="features-grid" className="space-y-8 scroll-mt-20">
        
        {/* Category Header */}
        <div className="text-center max-w-xl mx-auto space-y-2">
          <div className="inline-flex px-2 py-1 bg-indigo-50 border border-indigo-100 rounded text-[9px] font-mono font-bold text-primary uppercase tracking-widest">ECOSYSTEM MATRIX</div>
          <h2 className="text-2xl sm:text-3xl font-heading font-black text-slate-900">Your Complete Career Pathways</h2>
          <p className="text-xs text-slate-500 font-sans leading-relaxed">
            Choose from study guides, board standard exams, responsive code training platforms, or secure private mental health guidelines—all under one unified interface.
          </p>
        </div>

        {/* Feature Cards Grid (4 modules) with Glassmorphic styles and custom highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feat) => (
            <div
              key={feat.id}
              className={`group bg-white/70 backdrop-blur-md border rounded-2xl p-6 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between text-left border-slate-200/50 hover:border-indigo-300`}
            >
              <div className="space-y-4">
                
                {/* Header Tag + Action Item indicator */}
                <div className="flex justify-between items-center">
                  <span className="text-[9px] font-mono font-black border border-slate-200 px-2 py-1 bg-white rounded text-slate-500 tracking-wider">
                    {feat.badge}
                  </span>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${feat.id === 'courses' ? 'bg-primary/10' : feat.id === 'cbt' ? 'bg-orange/10' : feat.id === 'it_academy' ? 'bg-emerald-50' : 'bg-rose-50'}`}>
                    {feat.icon}
                  </div>
                </div>

                {/* Information Alignment */}
                <div className="space-y-2">
                  <h3 className="font-heading font-black text-slate-900 text-lg group-hover:text-primary transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans">
                    {feat.description}
                  </p>
                </div>

                {/* Sub Features Bullet Checklist */}
                <div className="pt-2 border-t border-slate-100 space-y-1.5">
                  {feat.features.map((sub, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-1.5 text-[11px] text-slate-600 font-sans">
                      <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" />
                      <span>{sub}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Navigate Button */}
              <div className="pt-5 mt-4">
                <button
                  type="button"
                  onClick={() => onEnterDashboard(feat.id)}
                  className="w-full py-2.5 px-4 bg-slate-900 text-white rounded-xl text-xs font-bold font-heading hover:bg-primary tracking-wide transition-all uppercase flex items-center justify-center gap-1 cursor-pointer group-hover:bg-primary shadow-xs"
                >
                  <span>{feat.actionText}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Extra Value proposition layout details: Moral Growth Center details */}
      <div className="bg-gradient-to-r from-emerald-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl relative overflow-hidden text-left">
        <div className="absolute -right-16 -bottom-16 w-64 h-64 rounded-full bg-success/20 blur-2xl pointer-events-none" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex px-2.5 py-0.5 bg-emerald-500/20 rounded text-[9px] font-mono font-black uppercase tracking-widest text-emerald-400 border border-emerald-500/20">
              EXCLUSIVE MORAL MODULE
            </div>
            <h3 className="font-heading font-black text-2xl lg:text-3xl leading-tight">
              Integrating Islamic Studies & Morals with Modern Tech Careers
            </h3>
            <p className="text-xs text-slate-350 leading-relaxed font-sans max-w-2xl">
              We understand that intelligence without character fails. Our unique Islamic Morality Hub empowers students with comprehensive Tajweed lessons, authentic Islamic custom trackers, and moral consultation systems to cultivate upright discipline.
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
              <span className="flex items-center gap-1 text-xs text-emerald-300 font-bold">
                📖 Verified Tajweed Guides
              </span>
              <span className="flex items-center gap-1 text-xs text-orange font-bold">
                🕋 Islamic Custom Mentors
              </span>
              <span className="flex items-center gap-1 text-xs text-indigo-300 font-bold">
                🛡️ Fully Confidential & Anonymous
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 text-left lg:text-right shrink-0">
            <button
              type="button"
              onClick={() => onEnterDashboard('islamic')}
              className="px-6 py-3.5 bg-orange hover:bg-orange/95 text-white cursor-pointer rounded-xl font-heading font-black text-xs uppercase tracking-widest transition-all shadow-lg shadow-black/30"
            >
              Enter Virtues Track 🕋
            </button>
          </div>
        </div>
      </div>

      {/* NEW POLISHED INTERACTIVE SIGN IN / SIGN UP SECURE COCKPIT REGISTRATION */}
      <div id="auth-gateway" className="max-w-xl mx-auto scroll-mt-20">
        <div className="bg-white/70 backdrop-blur-lg border border-slate-200/60 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6 text-left relative overflow-hidden">
          
          {/* Subtle graphic accent */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-xl -z-10" />
          
          <div className="text-center space-y-2">
            <div className="inline-flex px-2.5 py-0.5 bg-primary/10 rounded-full text-[9px] font-mono font-black text-primary uppercase tracking-widest">
              🔒 GATEWAY PORTAL
            </div>
            <h3 className="font-heading font-black text-xl sm:text-2xl text-slate-900">
              Access Learner Space
            </h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Ready to begin? Join as a candidate to monitor syllabus targets, practice CBT exam metrics, and book mentoring.
            </p>
          </div>

          {/* Tab buttons */}
          <div className="grid grid-cols-2 bg-slate-100/85 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => { setAuthTab('signup'); setAuthError(''); setAuthSuccess(''); }}
              className={`py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${authTab === 'signup' ? 'bg-white text-primary shadow-xs font-extrabold' : 'text-slate-500 hover:text-slate-800'}`}
            >
              <UserPlus className="w-3.5 h-3.5" />
              Sign Up (Register)
            </button>
            <button
              type="button"
              onClick={() => { setAuthTab('signin'); setAuthError(''); setAuthSuccess(''); }}
              className={`py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${authTab === 'signin' ? 'bg-white text-primary shadow-xs font-extrabold' : 'text-slate-500 hover:text-slate-800'}`}
            >
              <LogIn className="w-3.5 h-3.5" />
              Sign In
            </button>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            
            {/* Display message if any */}
            {authError && (
              <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl text-xs text-slate-800 font-sans leading-relaxed">
                ⚠️ <span className="font-bold text-slate-900">{authError}</span>
              </div>
            )}

            {authSuccess && (
              <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl text-xs text-slate-800 font-sans leading-relaxed">
                🚀 <span className="font-black text-emerald-950">{authSuccess}</span>
              </div>
            )}

            {authTab === 'signup' && (
              <div className="space-y-1.5 text-left">
                <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">Candidate Full Name</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <Users2 className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    required
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    placeholder="e.g. Ibrahim Marzuk"
                    className="w-full bg-white/95 border border-slate-300 rounded-xl pl-9 pr-4 py-2 text-xs focus:ring-2 focus:ring-primary focus:outline-none font-bold"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5 text-left">
              <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">Email Address</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-white/95 border border-slate-300 rounded-xl pl-9 pr-4 py-2 text-xs focus:ring-2 focus:ring-primary focus:outline-none font-bold"
                />
              </div>
            </div>

            <div className="space-y-1.5 text-left">
              <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">Secure Password</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="password"
                  required
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white/95 border border-slate-300 rounded-xl pl-9 pr-4 py-2 text-xs focus:ring-2 focus:ring-primary focus:outline-none"
                />
              </div>
            </div>

            {/* Note stating student default role */}
            <div className="p-3 bg-blue-50/70 backdrop-blur-xs border border-blue-100 rounded-xl text-[10px] text-slate-600 font-sans leading-relaxed">
              💡 <span className="font-bold text-slate-800">Default Access Privilege:</span> As per system configuration rules, any account created from this landing gateway defaults to <span className="font-bold text-primary uppercase">STUDENT</span> role, authorizing full custom access to the dashboard suite immediately.
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 bg-primary hover:bg-primary/95 text-white rounded-xl text-xs font-bold font-heading uppercase tracking-wider transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              {authTab === 'signup' ? 'Create Candidate Account & Enter' : 'Secure Sign In & Enter'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

        </div>
      </div>

      {/* Frequently Asked Questions Glass Accordian layout */}
      <div className="space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 font-heading">Ecosystem FAQ & Helper Hub</h2>
          <p className="text-xs text-slate-500 font-sans">
            Have questions? Read simple parameters about our unified student platform below.
          </p>
        </div>

        <div className="max-w-2xl mx-auto space-y-3">
          {faqs.map((f, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div key={idx} className="bg-white/50 backdrop-blur-sm border border-slate-200/50 rounded-2xl overflow-hidden shadow-2xs">
                <button
                  type="button"
                  onClick={() => setActiveFaq(isOpen ? null : idx)}
                  className="w-full p-4 flex justify-between items-center text-left font-bold text-slate-800 text-xs sm:text-sm hover:bg-white/80 transition-colors"
                >
                  <span className="pr-4">{f.q}</span>
                  <ChevronRight className={`w-4 h-4 text-slate-400 font-bold transition-all shrink-0 ${isOpen ? 'rotate-90' : ''}`} />
                </button>
                {isOpen && (
                  <div className="p-4 border-t border-slate-200 bg-slate-50/50 text-xs text-slate-600 font-sans leading-relaxed">
                    {f.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. CALL TO ACTION SECTION DESIGNED WITH A PROFESSIONAL LAYOUT AND MODERN TYPOGRAPHY */}
      <div className="relative rounded-3xl overflow-hidden border border-slate-200/40 bg-gradient-to-br from-slate-50 to-indigo-50/40 p-8 sm:p-12 shadow-md">
        <div className="absolute -top-16 -left-16 w-48 h-48 rounded-full bg-primary/5 blur-2xl pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-success/5 blur-2xl pointer-events-none" />

        <div className="relative z-10 text-center max-w-2xl mx-auto space-y-6">
          <div className="inline-flex px-3 py-1 bg-white border border-slate-200 rounded-full text-[10px] font-mono font-extrabold text-slate-550 uppercase tracking-widest shadow-3xs">
            ✨ ADMISSION FREE PASS
          </div>

          <h2 className="text-2xl sm:text-4xl font-heading font-black text-slate-900 tracking-tight leading-none">
            Empower Your Academic Journey <br />
            With Modern Tools Today.
          </h2>

          <p className="text-xs sm:text-sm text-slate-500 font-sans leading-relaxed max-w-lg mx-auto">
            Take CBT trials under pressurized timing parameters, follow high-tier secondary syllabus structures, design professional UI/UX, or get counseling in absolute privacy.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-3.5 pt-3">
            <button
              type="button"
              onClick={() => scrollToSection('auth-gateway')}
              className="w-full sm:w-auto px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-heading font-black text-xs uppercase tracking-widest text-center cursor-pointer shadow-md shadow-indigo-500/15"
            >
              Sign Up Now
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('features-grid')}
              className="w-full sm:w-auto px-8 py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-heading font-black text-xs uppercase tracking-widest text-center cursor-pointer shadow-md"
            >
              Explore Features first
            </button>
          </div>

          <div className="pt-6 flex justify-center items-center gap-6 text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider">
            <span className="flex items-center gap-1">🛡️ No Fees Required</span>
            <span className="flex items-center gap-1">⚡ Instant Dashboards</span>
            <span className="flex items-center gap-1">🎓 Certificate Enabled</span>
          </div>
        </div>
      </div>

    </div>
  );
}
