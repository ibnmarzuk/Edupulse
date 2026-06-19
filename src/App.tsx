import { useState, useEffect } from 'react';
import { BookOpen, Award, Users, Heart, BookMarked, Home, MessageSquare, Settings, Sparkles, User, LogOut, CheckCircle, Smartphone, LogIn, ChevronDown, ListFilter, HelpCircle } from 'lucide-react';
import { UserRole, Course, ExamAttempt, CounselingBooking, ForumPost, ForumReply, CBTQuestion } from './types';
import { INITIAL_COURSES, INITIAL_FORUM_POSTS, INITIAL_CBT_QUESTIONS } from './data';

// Component Imports
import LandingPage from './components/LandingPage';
import StudentDashboard from './components/StudentDashboard';
import LMSModule from './components/LMSModule';
import CBTExamCenter from './components/CBTExamCenter';
import CounselingMentorship from './components/CounselingMentorship';
import ITSkillsAcademy from './components/ITSkillsAcademy';
import IslamicCenter from './components/IslamicCenter';
import ResourcesCenter from './components/ResourcesCenter';
import CommunityHub from './components/CommunityHub';
import AdminPortal from './components/AdminPortal';

export default function App() {
  // Global States
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [userRole, setUserRole] = useState<UserRole>('student');
  const [studentName, setStudentName] = useState<string>('');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setStudentName('');
    setActiveTab('landing');
    showNotification("Logged out successfully! Secure session closed.");
  };
  
  // LMS Enrollments
  const [enrolledCourseIds, setEnrolledCourseIds] = useState<string[]>(['c1', 'c4']);
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);

  // CBT Exam Scores
  const [studentAttempts, setStudentAttempts] = useState<ExamAttempt[]>([
    {
      id: 'att_init',
      examType: 'JAMB',
      subject: 'Mathematics',
      score: 8,
      totalQuestions: 10,
      date: '18/06/2026',
      weakAreas: ['Indices and Logarithms'],
      improvements: ["Review base-shifting indices hacks on 'Past Questions' section."]
    }
  ]);
  const [customQuestions, setCustomQuestions] = useState<CBTQuestion[]>([]);

  // Counseling Bookings
  const [bookings, setBookings] = useState<CounselingBooking[]>([
    {
      id: 'bk_init',
      studentId: 'st_1',
      studentName: 'Adebayo Kunle',
      counselorName: 'Mrs. Bolanle Alao, M.Ed',
      type: 'Academic',
      date: '2026-06-25',
      time: '14:30',
      mode: 'video',
      status: 'Approved'
    }
  ]);

  // IT Skills Certifications UNlocked list
  const [unlockedITSkills, setUnlockedITSkills] = useState<string[]>(['webdev']);

  // Forum threads state
  const [forumPosts, setForumPosts] = useState<ForumPost[]>(INITIAL_FORUM_POSTS);

  // UI state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [successBanner, setSuccessBanner] = useState<string | null>(null);

  // Set page scroll-to-top on tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setMobileMenuOpen(false);
  }, [activeTab]);

  // Global state setters
  const handleEnrollInCourse = (courseId: string) => {
    if (enrolledCourseIds.includes(courseId)) return;
    setEnrolledCourseIds(prev => [...prev, courseId]);
    showNotification("Successfully enrolled! Course active on your Student Dashboard.");
  };

  const handleCompleteLesson = (courseId: string, lessonId: string) => {
    setCourses(prev =>
      prev.map(c => {
        if (c.id === courseId) {
          const updatedLessons = c.lessons.map(l =>
            l.id === lessonId ? { ...l, isCompleted: !l.isCompleted } : l
          );
          return { ...c, lessons: updatedLessons };
        }
        return c;
      })
    );
    showNotification("Topic progress updated! Your dashboard metrics recalculated.");
  };

  const handleAddAttempt = (attempt: ExamAttempt) => {
    setStudentAttempts(prev => [...prev, attempt]);
  };

  const handleAddBooking = (booking: CounselingBooking) => {
    setBookings(prev => [booking, ...prev]);
  };

  const handleUnlockSkill = (skillId: string) => {
    if (unlockedITSkills.includes(skillId)) return;
    setUnlockedITSkills(prev => [...prev, skillId]);
    showNotification("Skill completed! Dynamic Shareable Certificate unlocked.");
  };

  const handleAddPost = (post: ForumPost) => {
    setForumPosts(prev => [post, ...prev]);
    showNotification("New thread published successfully!");
  };

  const handleAddReply = (postId: string, reply: ForumReply) => {
    setForumPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          return {
            ...p,
            repliesCount: p.repliesCount + 1,
            replies: [...p.replies, reply]
          };
        }
        return p;
      })
    );
  };

  const handleAddCustomQuestion = (q: CBTQuestion) => {
    setCustomQuestions(prev => [q, ...prev]);
  };

  const handleDeleteQuestion = (id: string) => {
    setCustomQuestions(prev => prev.filter(q => q.id !== id));
  };

  const showNotification = (msg: string) => {
    setSuccessBanner(msg);
    setTimeout(() => {
      setSuccessBanner(null);
    }, 4500);
  };

  // Filter actual enrolled courses details for dashboard
  const enrolledCoursesDetails = courses.filter(c => enrolledCourseIds.includes(c.id));

  return (
    <div className="min-h-screen bg-slate-50 text-gray-800 font-sans flex flex-col antialiased selection:bg-primary selection:text-white">
      
      {/* Dynamic Push Toast Alert notification */}
      {successBanner && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm bg-slate-900 border border-slate-800 text-white rounded-xl py-3 px-4 shadow-2xl flex items-center gap-2.5 animate-bounce">
          <CheckCircle className="text-success w-5 h-5 shrink-0" />
          <p className="text-xs font-semibold font-sans">{successBanner}</p>
        </div>
      )}

      {/* Header Area */}
      <header className="bg-primary/85 backdrop-blur-md sticky top-0 z-40 shadow-sm h-16 flex items-center text-white border-b border-white/10">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center h-full">
          
          {/* Brand Logo and descriptor */}
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-lg bg-orange flex items-center justify-center font-heading text-xl font-bold tracking-tight text-white shadow-lg shadow-orange/20 cursor-pointer" onClick={() => setActiveTab('landing')}>
              EP
            </div>
            <div className="cursor-pointer" onClick={() => setActiveTab('landing')}>
              <span className="font-heading font-black text-lg text-white tracking-tight block">EduPulse</span>
              <span className="text-[10px] text-white/60 font-mono font-bold block leading-none">Student Success Portal</span>
            </div>
          </div>

          {/* Core Navigation Controls */}
          <div className="flex items-center gap-4">

            {isLoggedIn ? (
              <div className="hidden sm:flex items-center gap-3 border-l border-white/10 pl-4 h-8 text-xs font-sans">
                <div className="text-right">
                  <span className="font-semibold text-white block">{studentName}</span>
                  <span className="text-[10px] text-white/50 font-mono block font-bold">{userRole.toUpperCase()} COHORT</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-success border border-white/25 flex items-center justify-center text-white font-bold text-xs cursor-pointer" onClick={() => setActiveTab('dashboard')}>
                  {studentName ? studentName.substring(0, 2).replace(/\s+/g, '').toUpperCase() : 'ST'}
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="ml-2 px-2.5 py-1 rounded-lg hover:bg-white/10 text-white transition-all flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider font-bold border border-white/10 cursor-pointer"
                  title="Logout Session"
                >
                  <LogOut className="w-3.5 h-3.5 text-orange shrink-0" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('auth-gateway');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-orange hover:bg-orange/90 text-white rounded-xl text-xs font-heading font-extrabold tracking-wider uppercase transition-all shadow-xs cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Get Started</span>
              </button>
            )}

            {/* Mobile Hamburger menu */}
            {isLoggedIn && (
              <button
                id="btn-hamburger"
                type="button"
                onClick={() => setMobileMenuOpen(prev => !prev)}
                className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-all border border-white/10 shrink-0 text-white"
                aria-label="Toggle menu"
              >
                <Smartphone className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>
      </header>

      {/* Main Structural Board layout (Sidebar + Body Sandbox) */}
      <div className="flex-1 w-full max-w-7xl mx-auto flex flex-col lg:flex-row h-full">
        
        {/* Sidebar Nav (Large screen) / Collapsible menu Drawer (Mobile) */}
        {isLoggedIn && (
          <aside className={`bg-white/75 backdrop-blur-md border-b lg:border-b-0 lg:border-r border-slate-200/65 lg:w-60 flex-shrink-0 z-30 transition-all ${
            mobileMenuOpen ? 'block' : 'hidden lg:block'
          }`}>
            <div className="lg:sticky lg:top-16 p-4 space-y-5">
              <h3 className="hidden lg:block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest px-2.5">Academic Hub</h3>
              
              <nav className="space-y-1.5">
                {[
                  { id: 'dashboard', label: '🏠 Dashboard Space', testId: 'sidebar-dashboard', roles: ['student'] },
                  { id: 'courses', label: '📚 LMS Syllabi Hub', testId: 'sidebar-courses', roles: ['student'] },
                  { id: 'cbt', label: '📝 CBT Exam Center', testId: 'sidebar-cbt', roles: ['student'] },
                  { id: 'counseling', label: '🤝 Counsel & Mentors', testId: 'sidebar-mentors', roles: ['student'] },
                  { id: 'it_academy', label: '🚀 IT Skills Academy', testId: 'sidebar-skills', roles: ['student'] },
                  { id: 'islamic', label: '🕌 Islamic Center', testId: 'sidebar-madrasah', roles: ['student'] },
                  { id: 'resources', label: '📑 Notes & Resources', testId: 'sidebar-library', roles: ['student'] },
                  { id: 'community', label: '💬 Community Hub', testId: 'sidebar-groups', roles: ['student'] },
                  { id: 'admin', label: '⚙️ Workspace Control', testId: 'sidebar-admin', roles: ['admin', 'tutor'] },
                ].map(item => {
                  // Determine whether to display the tab based on current role preview scope
                  const fitsRole = item.roles.includes('student') || item.roles.includes(userRole);
                  if (!fitsRole) return null;

                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      id={item.testId}
                      type="button"
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full text-left py-2 md:py-2.5 px-3 rounded-lg text-xs font-bold font-button tracking-tight transition-all flex items-center justify-between ${
                        isActive
                          ? 'bg-blue-50/70 backdrop-blur-xs text-primary border-l-4 border-primary rounded-r-lg font-extrabold shadow-2xs'
                          : 'hover:bg-slate-50 text-slate-600 hover:text-slate-900 font-medium'
                      }`}
                    >
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>

              {/* Quick credentials details inside sidebar block */}
              <div className="pt-4 border-t border-gray-100 italic font-sans text-[10.5px] text-gray-500 leading-normal px-2.5">
                EduPulse v1.4 preview. You are currently viewing simulated data for Nigerian secondary and university cohorts.
              </div>
            </div>
          </aside>
        )}

        {/* Sandbox Content Main Viewport */}
        <main className={`flex-grow p-4 sm:p-6 lg:p-8 min-w-0 min-h-[500px] ${!isLoggedIn ? 'max-w-6xl mx-auto w-full' : ''}`}>
          
          {/* Active tab rendered container */}
          {activeTab === 'landing' && (
            <LandingPage
              studentName={studentName}
              setStudentName={setStudentName}
              onEnterDashboard={(tab) => {
                setIsLoggedIn(true); // Mark logged in when entering dashboard
                setActiveTab(tab);
                showNotification(`Redirected to: ${tab.toUpperCase()} Space`);
              }}
              enrolledCourseCount={enrolledCourseIds.length}
              completedAttemptsCount={studentAttempts.length}
              counselingSessionsCount={bookings.length}
              unlockedITSkillsCount={unlockedITSkills.length}
              isLoggedIn={isLoggedIn}
              setIsLoggedIn={setIsLoggedIn}
            />
          )}

          {activeTab === 'dashboard' && (
            <StudentDashboard
              studentName={studentName}
              onUpdateName={(name) => {
                setStudentName(name);
                showNotification("Display name updated successfully.");
              }}
              enrolledCourses={enrolledCoursesDetails}
              examAttempts={studentAttempts}
              bookings={bookings}
              unlockedITSkills={unlockedITSkills}
              activeTab={activeTab}
              onChangeTab={(tab) => setActiveTab(tab)}
            />
          )}

          {activeTab === 'courses' && (
            <LMSModule
              enrolledCourseIds={enrolledCourseIds}
              onEnrollInCourse={handleEnrollInCourse}
              onCompleteLesson={handleCompleteLesson}
            />
          )}

          {activeTab === 'cbt' && (
            <CBTExamCenter
              studentAttempts={studentAttempts}
              onAddAttempt={handleAddAttempt}
            />
          )}

          {activeTab === 'counseling' && (
            <CounselingMentorship
              bookings={bookings}
              onAddBooking={handleAddBooking}
            />
          )}

          {activeTab === 'it_academy' && (
            <ITSkillsAcademy
              studentName={studentName}
              onUnlockSkill={handleUnlockSkill}
              unlockedSkills={unlockedITSkills}
            />
          )}

          {activeTab === 'islamic' && (
            <IslamicCenter />
          )}

          {activeTab === 'resources' && (
            <ResourcesCenter />
          )}

          {activeTab === 'community' && (
            <CommunityHub
              posts={forumPosts}
              onAddPost={handleAddPost}
              onAddReply={handleAddReply}
            />
          )}

          {activeTab === 'admin' && (
            <AdminPortal
              customQuestions={customQuestions}
              onAddCustomQuestion={handleAddCustomQuestion}
              onDeleteQuestion={handleDeleteQuestion}
            />
          )}

        </main>

      </div>

      {/* Footer Area */}
      <footer className="bg-slate-900 text-white border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-xs font-sans text-gray-400">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white">
              <div className="w-7 h-7 rounded bg-primary flex items-center justify-center font-heading text-xs font-bold leading-none">EP</div>
              <span className="font-heading font-extrabold text-sm tracking-tight">EduPulse Educational Ecosystem</span>
            </div>
            <p className="leading-relaxed font-sans max-w-xs">
              Nigeria & West African digital study platform. Accelerating academic scores, career mentors, and moral counseling on a unified mobile-first network.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-heading font-black text-white text-xs tracking-wider uppercase">Syllabi Target Programs</h4>
            <div className="grid grid-cols-2 gap-2 font-sans font-medium text-[11px]">
              <span>🎓 UTME / JAMB</span>
              <span>🎓 WAEC Exams</span>
              <span>🎓 NECO National</span>
              <span>🎓 Post-UTME</span>
              <span>🖥️ IT Skills Courses</span>
              <span>🕌 Quranic Programs</span>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-heading font-black text-white text-xs tracking-wider uppercase">Support & Code Nodes</h4>
            <p className="leading-normal font-sans">
              Need assistance? Email support@edupulse.com or click 'Moral & Youth Counseling' for confidential advising slot registrations.
            </p>
            <div className="pt-2 font-mono text-[9px] text-gray-500">
              © 2026 EduPulse Edu-Trust. Secure Cloud Run Workspace node active.
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
