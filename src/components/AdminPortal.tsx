import { useState, FormEvent } from 'react';
import { Settings, Plus, Users, BookOpen, AlertCircle, TrendingUp, CheckCircle, Trash2, ShieldCheck, Mail, Calendar, BarChart2 } from 'lucide-react';
import { CBTQuestion, ExamType } from '../types';
import { INITIAL_CBT_QUESTIONS } from '../data';

interface AdminPortalProps {
  customQuestions: CBTQuestion[];
  onAddCustomQuestion: (q: CBTQuestion) => void;
  onDeleteQuestion: (id: string) => void;
}

export default function AdminPortal({ customQuestions, onAddCustomQuestion, onDeleteQuestion }: AdminPortalProps) {
  const [activeSubTab, setActiveSubTab] = useState<'analytics' | 'cbt' | 'approvals' | 'reports'>('analytics');
  
  // New CBT Question Form Space
  const [examType, setExamType] = useState<ExamType>('JAMB');
  const [subject, setSubject] = useState('Mathematics');
  const [questionText, setQuestionText] = useState('');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [optD, setOptD] = useState('');
  const [correctOption, setCorrectOption] = useState<number>(0);
  const [difficulty, setDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [topic, setTopic] = useState('');
  const [explanation, setExplanation] = useState('');

  // Tutor submissions lists
  const [appliedTutors, setAppliedTutors] = useState([
    { id: 't_app1', name: 'Dr. Halimah Farouk', email: 'halimah@unilag.edu.ng', track: 'IT Skills & Data Sciences', status: 'Pending' },
    { id: 't_app2', name: 'Ustadh Alao Gombe', email: 'alaogombe90@gmail.com', track: 'Quran tajweed, Seerah', status: 'Pending' }
  ]);

  const handleCreateCBTQuestion = (e: FormEvent) => {
    e.preventDefault();
    if (!questionText || !optA || !optB || !optC || !optD || !topic) {
      alert("Please populate all parameters for the examination question!");
      return;
    }

    const created: CBTQuestion = {
      id: 'cust_q_' + Date.now(),
      examType,
      subject,
      question: questionText,
      options: [optA, optB, optC, optD],
      correctAnswerIndex: correctOption,
      explanation: explanation || "Refer to classic study syllabus guidelines.",
      difficulty,
      topic
    };

    onAddCustomQuestion(created);
    
    // Clear Form
    setQuestionText('');
    setOptA('');
    setOptB('');
    setOptC('');
    setOptD('');
    setTopic('');
    setExplanation('');
    alert("New exam node successfully added and programmed into CBT Question pool!");
  };

  const handleApproveTutor = (id: string) => {
    setAppliedTutors(prev =>
      prev.map(t => t.id === id ? { ...t, status: 'Approved' } : t)
    );
  };

  const allCbtQuestions = [...INITIAL_CBT_QUESTIONS, ...customQuestions];

  return (
    <div id="admin-portal" className="max-w-5xl mx-auto p-2 space-y-6 scroll-mt-20">
      
      {/* Upper Status strip */}
      <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 flex flex-col md:flex-row justify-between gap-4">
        <div>
          <span className="bg-orange/20 text-orange border border-orange/15 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider">
            ADMINISTRATIVE CONSOLE
          </span>
          <h1 className="font-heading text-xl sm:text-2xl font-bold tracking-tight mt-1.5 flex items-center gap-1.5">
            EduPulse Command Node <Settings className="w-5 h-5 text-indigo-400 rotate-45" />
          </h1>
          <p className="text-gray-300 font-sans text-xs mt-1.5 leading-normal max-w-xl">
            Control platform operations, append examination sheets, manage users logs audit, monitor revenue aggregates, and verify tutor qualifications.
          </p>
        </div>
        <div className="flex gap-2 shrink-0 overflow-x-auto select-none py-1">
          {[
            { id: 'analytics', label: '📊 Core Stats' },
            { id: 'cbt', label: '📝 CBT Questions' },
            { id: 'approvals', label: '🤝 Approvals' },
            { id: 'reports', label: '📈 Reports' },
          ].map(sb => (
            <button
              key={sb.id}
              id={`btn-admin-tab-${sb.id}`}
              type="button"
              onClick={() => setActiveSubTab(sb.id as any)}
              className={`py-2 px-3 rounded-lg text-xs font-bold font-button font-medium whitespace-nowrap transition-all ${
                activeSubTab === sb.id
                  ? 'bg-primary text-white shadow-xs'
                  : 'bg-white/10 hover:bg-white/20 text-gray-200 border border-white/5'
              }`}
            >
              {sb.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-5 sm:p-6 shadow-md min-h-[380px]">
        
        {/* Analytics tab */}
        {activeSubTab === 'analytics' && (
          <div className="space-y-6">
            <h2 className="text-base font-mono font-bold text-gray-400 uppercase tracking-widest border-b pb-1.5">Platform Performance Analytics</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gray-50 border p-4 rounded-xl space-y-1">
                <Users className="w-8 h-8 text-primary" strokeWidth={1.5} />
                <span className="text-[10px] text-gray-400 font-mono block">ENROLLED SCHOLARS</span>
                <span className="text-lg font-black text-gray-900 block">4,204</span>
                <span className="text-[9px] text-success font-semibold">🟢 +12% this week</span>
              </div>

              <div className="bg-gray-50 border p-4 rounded-xl space-y-1">
                <BookOpen className="w-8 h-8 text-emerald-600" strokeWidth={1.5} />
                <span className="text-[10px] text-gray-400 font-mono block">PROGRAMMED SYLLABI</span>
                <span className="text-lg font-black text-gray-900 block">7 Live Courses</span>
                <span className="text-[9px] text-gray-400 font-semibold">Ready to scale</span>
              </div>

              <div className="bg-gray-50 border p-4 rounded-xl space-y-1">
                <BarChart2 className="w-8 h-8 text-orange" strokeWidth={1.5} />
                <span className="text-[10px] text-gray-400 font-mono block">CBT QUESTIONS STORED</span>
                <span className="text-lg font-black text-gray-900 block">{allCbtQuestions.length} Questions</span>
                <span className="text-[9px] text-success font-bold font-mono">Instant delivery</span>
              </div>

              <div className="bg-gray-50 border p-4 rounded-xl space-y-1">
                <TrendingUp className="w-8 h-8 text-primary" strokeWidth={1.5} />
                <span className="text-[10px] text-gray-400 font-mono block">SIMULATED REVENUE</span>
                <span className="text-lg font-black text-gray-900 block">$14,840</span>
                <span className="text-[9px] text-indigo-500 font-bold font-mono">100% Platform reinvested</span>
              </div>
            </div>
          </div>
        )}

        {/* CBT Questions management */}
        {activeSubTab === 'cbt' && (
          <div className="space-y-6">
            <h2 className="text-base font-mono font-bold text-gray-400 uppercase tracking-widest border-b pb-1.5">Manage CBT Exam Database</h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Add form (7 of 12) */}
              <form onSubmit={handleCreateCBTQuestion} className="lg:col-span-7 bg-gray-50 border p-5 rounded-2xl border-gray-200 shadow-2xs space-y-4">
                <h3 className="font-heading font-black text-xs text-gray-900 flex items-center gap-1.5"><Plus className="w-4 h-4 text-primary" /> Upload New Question Node</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-sans">
                  <div>
                    <label className="block text-[10px] text-gray-500 font-mono font-bold mb-0.5">Exam Target</label>
                    <select
                      id="admin-exam-type"
                      value={examType}
                      onChange={(e) => setExamType(e.target.value as ExamType)}
                      className="w-full p-2.5 rounded-lg border bg-white border-gray-300"
                    >
                      <option value="JAMB">JAMB</option>
                      <option value="WAEC">WAEC</option>
                      <option value="NECO">NECO</option>
                      <option value="Post-UTME">Post-UTME</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] text-gray-500 font-mono font-bold mb-0.5">Subject Category</label>
                    <input
                      id="admin-subject"
                      type="text"
                      placeholder="e.g. Mathematics"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full p-2.5 rounded-lg border bg-white border-gray-300"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] text-gray-500 font-mono font-bold mb-0.5">Syllabus Topic</label>
                    <input
                      id="admin-topic"
                      type="text"
                      placeholder="e.g. Indices"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full p-2.5 rounded-lg border bg-white border-gray-300"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] text-gray-500 font-mono font-bold mb-0.5">Question Formulation</label>
                  <textarea
                    id="admin-question-text"
                    placeholder="Type the theoretical problem formulation here..."
                    value={questionText}
                    onChange={(e) => setQuestionText(e.target.value)}
                    className="w-full text-xs font-sans p-2.5 rounded-lg border bg-white border-gray-300 min-h-[60px]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div>
                    <label className="block text-[10px] text-gray-500 font-mono font-bold mb-0.5">Option A</label>
                    <input
                      id="admin-opt-a"
                      type="text"
                      value={optA}
                      onChange={(e) => setOptA(e.target.value)}
                      className="w-full p-2 rounded border bg-white"
                      placeholder="Answer A option text"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-gray-500 font-mono font-bold mb-0.5">Option B</label>
                    <input
                      id="admin-opt-b"
                      type="text"
                      value={optB}
                      onChange={(e) => setOptB(e.target.value)}
                      className="w-full p-2 rounded border bg-white"
                      placeholder="Answer B option text"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-gray-500 font-mono font-bold mb-0.5">Option C</label>
                    <input
                      id="admin-opt-c"
                      type="text"
                      value={optC}
                      onChange={(e) => setOptC(e.target.value)}
                      className="w-full p-2 rounded border bg-white"
                      placeholder="Answer C option text"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-gray-500 font-mono font-bold mb-0.5">Option D</label>
                    <input
                      id="admin-opt-d"
                      type="text"
                      value={optD}
                      onChange={(e) => setOptD(e.target.value)}
                      className="w-full p-2 rounded border bg-white"
                      placeholder="Answer D option text"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block text-[10px] text-gray-500 font-mono font-bold mb-0.5">Correct Option Index</label>
                    <select
                      id="admin-correct-option"
                      value={correctOption}
                      onChange={(e) => setCorrectOption(Number(e.target.value))}
                      className="w-full p-2 rounded-lg border bg-white border-gray-300"
                    >
                      <option value={0}>Option A</option>
                      <option value={1}>Option B</option>
                      <option value={2}>Option C</option>
                      <option value={3}>Option D</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] text-gray-500 font-mono font-bold mb-0.5">Difficulty level</label>
                    <select
                      id="admin-difficulty"
                      value={difficulty}
                      onChange={(e) => setDifficulty(e.target.value as any)}
                      className="w-full p-2 rounded-lg border bg-white border-gray-300"
                    >
                      <option value="Easy">Easy</option>
                      <option value="Medium">Medium</option>
                      <option value="Hard">Hard</option>
                    </select>
                  </div>
                </div>

                <button
                  id="btn-upload-question"
                  type="submit"
                  className="w-full bg-success hover:bg-emerald-600 text-white font-button font-bold text-xs py-2.5 rounded-xl shadow-xs transition-all"
                >
                  Confirm & Program Question
                </button>
              </form>

              {/* View current list (5 of 12) */}
              <div className="lg:col-span-5 space-y-4">
                <h3 className="font-heading font-black text-xs text-gray-800 uppercase tracking-wider font-mono">Programmed Question Stream</h3>
                <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
                  {customQuestions.length === 0 ? (
                    <div className="p-8 border border-dashed rounded-xl text-center text-gray-400 text-xs font-sans">
                      No custom questions created yet. Use the left dashboard form to program standard nodes!
                    </div>
                  ) : (
                    customQuestions.map((q) => (
                      <div key={q.id} className="bg-gray-50 rounded-lg p-3 border border-gray-200 flex justify-between items-start text-xs font-sans gap-2">
                        <div className="min-w-0 flex-grow">
                          <div className="flex gap-1 flex-wrap">
                            <span className="bg-primary/20 text-primary px-1 py-0.2 rounded font-mono text-[9px] font-bold">{q.examType}</span>
                            <span className="text-[9px] text-gray-400 font-mono">{q.subject}</span>
                          </div>
                          <p className="font-medium text-gray-900 mt-1 lines-clamp-2 truncate">{q.question}</p>
                        </div>
                        <button
                          id={`btn-del-question-${q.id}`}
                          type="button"
                          onClick={() => onDeleteQuestion(q.id)}
                          className="hover:bg-rose-100 p-1.5 rounded-md text-rose-600 transition-all"
                          title="Delete question node"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Approvals tab */}
        {activeSubTab === 'approvals' && (
          <div className="space-y-6">
            <h2 className="text-base font-mono font-bold text-gray-400 uppercase tracking-widest border-b pb-1.5">Pending Registrations Gate</h2>
            
            <p className="text-xs text-gray-600 font-sans leading-relaxed">
              Accept credentials submissions from independent West African tutor profiles applying to launch courses.
            </p>

            <div className="space-y-2.5 max-w-2xl">
              {appliedTutors.map((ap) => (
                <div key={ap.id} className="bg-gray-50 rounded-xl p-4 border border-gray-200 flex flex-wrap gap-4 items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/10 p-2 text-primary rounded-lg">
                      <Mail className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold font-heading text-gray-900">{ap.name}</h3>
                      <p className="text-[10px] text-gray-400 font-mono">{ap.email} | Specialty: {ap.track}</p>
                    </div>
                  </div>

                  {ap.status === 'Approved' ? (
                    <span className="bg-emerald-50 text-success border border-emerald-200 font-mono text-[10px] font-bold px-2 py-1 rounded inline-flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> AUTHORIZED
                    </span>
                  ) : (
                    <button
                      id={`btn-approve-tutor-${ap.id}`}
                      type="button"
                      onClick={() => handleApproveTutor(ap.id)}
                      className="bg-primary hover:bg-opacity-95 text-white font-button text-xs font-bold py-1.5 px-3 rounded-lg transition-all"
                    >
                      Approve & Onboard
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Student performance metrics reports table */}
        {activeSubTab === 'reports' && (
          <div className="space-y-6">
            <h2 className="text-base font-mono font-bold text-gray-400 uppercase tracking-widest border-b pb-1.5">Syllabus Completion & Attendance Reports</h2>
            
            <p className="text-xs text-gray-600 font-sans leading-relaxed">
              Student audit reports detailing cohorts tracking logs, mock completions, and average speed ratios.
            </p>

            <div className="bg-white rounded-xl border border-gray-200 overflow-x-auto">
              <table className="w-full text-left text-xs font-sans min-w-[500px]">
                <thead>
                  <tr className="bg-gray-50 border-b text-gray-500 font-mono text-[10px] uppercase font-bold">
                    <th className="py-3 px-4">Student Profile</th>
                    <th className="py-3 px-4">Enrolled Course</th>
                    <th className="py-3 px-4 text-center">Lessons Finished</th>
                    <th className="py-3 px-4 text-center">Average CBT score</th>
                    <th className="py-3 px-4 text-right">Last login log</th>
                  </tr>
                </thead>
                <tbody className="divide-y text-gray-700">
                  <tr className="hover:bg-gray-50">
                    <td className="py-3 px-4 font-bold text-gray-900">Adebayo Kunle</td>
                    <td className="py-3 px-4">Comprehensive Physics Core</td>
                    <td className="py-3 px-4 text-center">4 / 5 modules</td>
                    <td className="py-3 px-4 text-center text-success font-semibold">82%</td>
                    <td className="py-3 px-4 text-right text-gray-400 font-mono">Today, 11:15</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3 px-4 font-bold text-gray-900">Mustapha Gombe</td>
                    <td className="py-3 px-4">Tajweed Mastery & Melodic Quran</td>
                    <td className="py-3 px-4 text-center">2 / 4 modules</td>
                    <td className="py-3 px-4 text-center text-amber-700 font-semibold">65%</td>
                    <td className="py-3 px-4 text-right text-gray-400 font-mono">Yesterday, 14:30</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3 px-4 font-bold text-gray-900">Fatima Yar'Adua</td>
                    <td className="py-3 px-4">Modern UI/UX Design Models</td>
                    <td className="py-3 px-4 text-center">3 / 3 modules</td>
                    <td className="py-3 px-4 text-center text-success font-semibold">95%</td>
                    <td className="py-3 px-4 text-right text-gray-400 font-mono">June 18, 16:12</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
