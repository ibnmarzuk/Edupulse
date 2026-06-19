import { useState, FormEvent } from 'react';
import { Award, Star, Flame, Calendar, Bell, ShieldCheck, Edit3, ArrowUpRight, CheckCircle2, ChevronRight, Zap } from 'lucide-react';
import { Course, ExamAttempt, CounselingBooking } from '../types';

interface StudentDashboardProps {
  studentName: string;
  onUpdateName: (name: string) => void;
  enrolledCourses: Course[];
  examAttempts: ExamAttempt[];
  bookings: CounselingBooking[];
  unlockedITSkills: string[];
  activeTab: string;
  onChangeTab: (tab: string) => void;
}

export default function StudentDashboard({
  studentName,
  onUpdateName,
  enrolledCourses,
  examAttempts,
  bookings,
  unlockedITSkills,
  onChangeTab
}: StudentDashboardProps) {
  const [isEditingName, setIsEditingName] = useState(false);
  const [typedName, setTypedName] = useState(studentName);

  const handleSaveName = (e: FormEvent) => {
    e.preventDefault();
    if (!typedName.trim()) return;
    onUpdateName(typedName);
    setIsEditingName(false);
  };

  // Calculations for analytics
  const lastAttempt = examAttempts[examAttempts.length - 1];
  const totalLessons = enrolledCourses.reduce((acc, c) => acc + c.lessons.length, 0);
  const completedLessons = enrolledCourses.reduce(
    (acc, c) => acc + c.lessons.filter(l => l.isCompleted).length,
    0
  );
  const lessonsPercentage = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  return (
    <div id="student-cockpit" className="max-w-6xl mx-auto p-2 space-y-6 scroll-mt-20">
      
      {/* Top Profile Summary Strip */}
      <div className="bg-white/70 backdrop-blur-md rounded-2xl border border-slate-200/60 p-6 sm:p-8 shadow-xs bg-gradient-to-r from-slate-50/50 to-white/50 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left w-full sm:w-auto">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-primary to-blue-800 text-white flex items-center justify-center font-heading text-xl font-black shadow-md shrink-0 border-2 border-white">
            {studentName.charAt(0).toUpperCase()}
          </div>
          
          <div className="space-y-1.5 w-full min-w-0">
            {isEditingName ? (
              <form onSubmit={handleSaveName} className="flex gap-2 w-full max-w-sm">
                <input
                  id="dashboard-edit-name-input"
                  type="text"
                  value={typedName}
                  onChange={(e) => setTypedName(e.target.value)}
                  className="text-xs font-sans p-1.5 border rounded-lg focus:ring-1 focus:ring-primary outline-hidden bg-gray-50 flex-1"
                />
                <button
                  id="btn-save-display-name"
                  type="submit"
                  className="bg-primary text-white font-button font-bold text-xs px-3 py-1.5 rounded-lg"
                >
                  Save
                </button>
              </form>
            ) : (
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <h1 className="font-heading font-black text-xl text-slate-900 truncate">
                  Welcome back, {studentName}!
                </h1>
                <button
                  id="btn-trigger-edit-name"
                  type="button"
                  onClick={() => setIsEditingName(true)}
                  className="text-gray-400 hover:text-primary transition-all p-1"
                  title="Edit custom display name"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
            
            <p className="text-xs text-slate-500 font-sans leading-none">Registered Cohort: <strong>Science Academy Prep</strong></p>
          </div>
        </div>

        {/* Learning streak and cert counts */}
        <div className="flex gap-6 items-center bg-white/45 backdrop-blur-xs p-4 rounded-xl border border-slate-200/60 w-full md:w-auto justify-around shadow-2xs">
          <div className="text-center font-mono">
            <span className="text-slate-400 text-[10px] block uppercase font-black tracking-wider">STUDY STREAK</span>
            <div className="flex items-center justify-center gap-0.5 text-orange font-black mt-1">
              <Flame className="w-4 h-4 fill-orange shrink-0" />
              <span className="text-sm">5 Days</span>
            </div>
          </div>

          <div className="h-8 w-px bg-slate-200"></div>

          <div className="text-center font-mono">
            <span className="text-slate-400 text-[10px] block uppercase font-black tracking-wider">IT TRACKS</span>
            <span className="text-sm text-primary font-black block mt-1">
              🛡️ {unlockedITSkills.length} Unlocked
            </span>
          </div>
        </div>
      </div>

      {/* Grid Dashboard Modules */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        
        {/* Left column: Quick summaries & Stats (Column 7 of 12) */}
        <div className="md:col-span-7 space-y-6">
          
          {/* Quick Actions Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'CBT Exam', id: 'cbt', style: 'bg-blue-50 text-primary hover:bg-blue-100' },
              { label: 'Syllabus Hub', id: 'courses', style: 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100' },
              { label: 'Mentors', id: 'counseling', style: 'bg-purple-50 text-purple-800 hover:bg-purple-100' },
              { label: 'Madrasah', id: 'islamic', style: 'bg-teal-50 text-teal-800 hover:bg-teal-100' },
            ].map(act => (
              <button
                key={act.id}
                id={`dashboard-goto-${act.id}`}
                type="button"
                onClick={() => onChangeTab(act.id)}
                className={`p-3.5 rounded-xl text-xs font-bold font-button shadow-2xs transition-all text-center flex flex-col justify-center items-center ${act.style}`}
              >
                <span>{act.label}</span>
                <span className="text-[10px] font-mono opacity-65 flex items-center gap-0.5 mt-1">Open <ArrowUpRight className="w-3 h-3" /></span>
              </button>
            ))}
          </div>

          {/* Performance Board */}
          <div className="bg-white/70 backdrop-blur-md border rounded-2xl p-5 border-slate-200/60 shadow-xs space-y-5">
            <h2 className="text-xs font-heading font-extrabold text-slate-800 uppercase tracking-widest font-mono">
              Academic Progress & KPI Diagnostics
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* LMS Progress bar */}
              <div className="bg-slate-50/40 p-4 rounded-xl border border-slate-200/40 space-y-2">
                <span className="text-[10px] text-slate-400 font-mono block">LMS TOPIC SYLLABI COMPLETED</span>
                <div className="flex justify-between items-baseline">
                  <span className="text-xl font-black text-slate-900 font-mono">{completedLessons} / {totalLessons}</span>
                  <span className="text-xs font-semibold text-emerald-600 font-mono">({lessonsPercentage}%)</span>
                </div>
                {/* Progress bar */}
                <div className="w-full bg-slate-200/70 rounded-full h-2 overflow-hidden">
                  <div className="bg-success h-full transition-all duration-500" style={{ width: `${lessonsPercentage}%` }}></div>
                </div>
              </div>

              {/* Latest CBT Score audit */}
              <div className="bg-slate-50/40 p-4 rounded-xl border border-slate-200/40 space-y-2">
                <span className="text-[10px] text-slate-400 font-mono block">LATEST CBT MOCK ATTEMPT</span>
                {lastAttempt ? (
                  <div className="space-y-1">
                    <div className="flex justify-between items-baseline font-mono">
                      <span className="text-base font-black text-gray-800">{lastAttempt.subject}</span>
                      <span className="text-sm font-black text-primary">{lastAttempt.score} / {lastAttempt.totalQuestions}</span>
                    </div>
                    <span className="text-[10px] text-gray-400 font-mono block">Date Finished: {lastAttempt.date}</span>
                  </div>
                ) : (
                  <div className="text-[11px] text-gray-400 leading-normal font-sans py-1.5 px-0.5">
                    No mock sessions saved yet. Click 'CBT Exam' above to begin!
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Course list cards */}
          <div className="bg-white/70 backdrop-blur-md border rounded-2xl p-5 border-slate-200/60 shadow-xs space-y-4">
            <h2 className="text-xs font-heading font-extrabold text-slate-800 uppercase tracking-widest font-mono">Enrolled Classes ({enrolledCourses.length})</h2>
            
            {enrolledCourses.length === 0 ? (
              <div className="text-center py-6 text-slate-400 text-xs font-sans">
                You are not registered in any course syllabus currently. Click 'Syllabus Hub' to enroll!
              </div>
            ) : (
              <div className="space-y-2.5">
                {enrolledCourses.map((c) => {
                  const topicsLeft = c.lessons.filter(l => !l.isCompleted).length;
                  return (
                    <div key={c.id} className="bg-slate-50/40 backdrop-blur-xs p-3.5 rounded-xl border border-slate-200/45 flex justify-between items-center flex-wrap gap-2 shadow-2xs">
                      <div>
                        <h3 className="font-heading font-bold text-xs sm:text-sm text-gray-900 leading-tight">{c.title}</h3>
                        <p className="text-[10px] text-gray-400 font-mono mt-1">{c.tutorName} | {topicsLeft} remaining chapters</p>
                      </div>
                      <button
                        id={`dashboard-resume-${c.id}`}
                        type="button"
                        onClick={() => onChangeTab('courses')}
                        className="text-[10px] bg-slate-900 hover:bg-slate-800 text-white font-mono font-bold py-1.5 px-3 rounded-lg flex items-center gap-0.5 transition-all"
                      >
                        Resume Studies <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>

        {/* Right column: Calendar and Alerts/Notifications (Column 5 of 12) */}
        <div className="md:col-span-12 lg:col-span-5 space-y-6">
          
          {/* Calendar timeline alerts */}
          <div className="bg-white/70 backdrop-blur-md border rounded-2xl p-5 border-slate-200/60 shadow-xs space-y-4">
            <h2 className="text-xs font-heading font-extrabold text-slate-800 uppercase tracking-widest font-mono flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-primary" /> Matched Academic Calendar
            </h2>

            <div className="space-y-3.5 font-sans text-xs">
              <div className="border-l-2 border-primary pl-3.5 space-y-1 relative">
                <div className="absolute w-2 h-2 rounded-full bg-primary -left-[5px] top-1"></div>
                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>CLASSROOM ZOOM WEEKLY</span>
                  <span>June 25, 14:30</span>
                </div>
                <h4 className="font-bold text-slate-800">WAEC Physics Practical Prep: Electricity</h4>
                <p className="text-[11px] text-slate-500">Instructor: Prof. Adebayo Kunle. Practical board demonstrations.</p>
              </div>

              <div className="border-l-2 border-orange pl-3.5 space-y-1 relative">
                <div className="absolute w-2 h-2 rounded-full bg-orange -left-[5px] top-1"></div>
                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>EXAM PORTAL DEADLINE</span>
                  <span>June 29, 23:59</span>
                </div>
                <h4 className="font-bold text-slate-800">IT Skills Academy: Auto Layout Design Audit</h4>
                <p className="text-[11px] text-slate-500 font-sans">Submit final Figma UI Challenge for peer portfolio review.</p>
              </div>
            </div>
          </div>

          {/* Quick News Node */}
          <div className="bg-gradient-to-br from-blue-50/45 to-indigo-50/45 backdrop-blur-md border border-slate-200/60 rounded-2xl p-5 space-y-3">
            <h3 className="text-xs font-heading font-black text-slate-800 uppercase tracking-wider flex items-center gap-1">
              🔔 Platform System Alerts
            </h3>
            
            <div className="space-y-2.5 text-xs font-sans text-slate-700 leading-relaxed">
              <div className="bg-white/65 backdrop-blur-xs p-3 rounded-xl border border-slate-200/40 flex gap-2.5 items-start shadow-3xs">
                <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-900">Weekly CBT leaderboard updated</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">See high-aggregate candidates practicing WAEC/JAMB exam drills correctly.</p>
                </div>
              </div>

              <div className="bg-white/65 backdrop-blur-xs p-3 rounded-xl border border-slate-200/40 flex gap-2.5 items-start shadow-3xs">
                <Zap className="w-4 h-4 text-orange shrink-0 mt-0.5 animate-pulse" />
                <div>
                  <p className="font-semibold text-slate-900">Quran Tajweed programs starting</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">Register for Makharij articulation reviews by Mal. Abdullah.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
