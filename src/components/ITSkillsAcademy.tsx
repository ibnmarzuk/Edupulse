import { useState, FormEvent } from 'react';
import { Award, Code, Palette, Cpu, BarChart, ExternalLink, ShieldCheck, CheckCircle2, ChevronRight, Zap, RefreshCw, AlertCircle } from 'lucide-react';

interface ITSkillsAcademyProps {
  studentName: string;
  onUnlockSkill: (skillId: string) => void;
  unlockedSkills: string[];
}

interface ITTrack {
  id: string;
  title: string;
  icon: any;
  coursesCount: number;
  description: string;
  quizQuestions: {
    question: string;
    options: string[];
    correctIndex: number;
  }[];
}

export default function ITSkillsAcademy({ studentName, onUnlockSkill, unlockedSkills }: ITSkillsAcademyProps) {
  const [selectedTrack, setSelectedTrack] = useState<ITTrack | null>(null);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizSuccess, setQuizSuccess] = useState(false);
  const [typedName, setTypedName] = useState(studentName || 'Student Scholar');

  const tracks: ITTrack[] = [
    {
      id: 'webdev',
      title: 'Full-Stack Web Development',
      icon: Code,
      coursesCount: 5,
      description: 'Master HTML5, CSS3, modern ES6+ Javascript, React, Node.js, and relational database schemas.',
      quizQuestions: [
        {
          question: "Which CSS display property introduces a two-dimensional grid layout?",
          options: ["flex", "grid", "block", "inline-flex"],
          correctIndex: 1
        },
        {
          question: "What does DOM stand for in frontend programming?",
          options: ["Document Object Model", "Digital Orientation Module", "Data Object Manifest", "Display Operation Matrix"],
          correctIndex: 0
        },
        {
          question: "Which HTML5 tag is strictly self-closing?",
          options: ["<div>", "<img>", "<p>", "<span>"],
          correctIndex: 1
        }
      ]
    },
    {
      id: 'uiux',
      title: 'Modern UI/UX Design & Figma',
      icon: Palette,
      coursesCount: 4,
      description: 'Learn wireframing high-fidelity mockups, responsive autolayout grids, and design system alignment secrets.',
      quizQuestions: [
        {
          question: "Which Figma layout feature automatically stretches or snaps list items responsively?",
          options: ["Auto-Layout", "Constraints", "Grid Guides", "Vector Networks"],
          correctIndex: 0
        },
        {
          question: "In UI/UX, what does 'Contrast Ratio' rule primarily dictate?",
          options: ["Speed performance", "Visual accessibility & typography legibility", "File size export limits", "Coding frame transitions"],
          correctIndex: 1
        },
        {
          question: "What is a Wireframe mainly used to represent?",
          options: ["Final polished color layout", "Structural schematic and content architecture", "Interactive mock code", "Vector image compressions"],
          correctIndex: 1
        }
      ]
    },
    {
      id: 'aitools',
      title: 'AI Engineering & Prompt Design',
      icon: Cpu,
      coursesCount: 3,
      description: 'Leverage LLMs, structural system instructions, temperature limits, and GoogleGenAI library pipelines.',
      quizQuestions: [
        {
          question: "What parameter dictates the randomness and creativity rate of model outputs in LLMs?",
          options: ["temperature", "maxOutputTokens", "topK", "seed"],
          correctIndex: 0
        },
        {
          question: "Which prompt mechanism isolates background behavior and directives securely?",
          options: ["Few-shot prompts", "System Instructions", "Negative prompts", "Static strings"],
          correctIndex: 1
        },
        {
          question: "Why should API keys never be stored securely in Client-Side configurations?",
          options: ["Due to storage capacity checks", "To prevent key exposure and security theft inside browser inspector", "It slows down webpage render rates", "Vite build compiler rejects client secrets"],
          correctIndex: 1
        }
      ]
    },
    {
      id: 'dataanalysis',
      title: 'Data Science & Analytical Math',
      icon: BarChart,
      coursesCount: 4,
      description: 'Clean data frames with Python, write complex aggregations with SQL, and explore descriptive stats dashboards.',
      quizQuestions: [
        {
          question: "Which query syntax filters grouped aggregate values in PostgreSQL databases?",
          options: ["WHERE", "HAVING", "LIMIT", "GROUP BY"],
          correctIndex: 1
        },
        {
          question: "What python package is universally standard for manipulating data tables and arrays?",
          options: ["Matplotlib", "Pandas", "Scikit", "Django"],
          correctIndex: 1
        },
        {
          question: "In statistics, what represents the average value in a normal numerical distribution?",
          options: ["Median", "Mean", "Mode", "Variance"],
          correctIndex: 1
        }
      ]
    }
  ];

  const handleStartTrackQuiz = (track: ITTrack) => {
    setSelectedTrack(track);
    setUserAnswers({});
    setQuizSubmitted(false);
    setQuizSuccess(false);
  };

  const handleQuizSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedTrack) return;

    let allCorrect = true;
    selectedTrack.quizQuestions.forEach((q, idx) => {
      if (userAnswers[idx] !== q.correctIndex) {
        allCorrect = false;
      }
    });

    setQuizSubmitted(true);
    setQuizSuccess(allCorrect);

    if (allCorrect) {
      onUnlockSkill(selectedTrack.id);
    }
  };

  return (
    <div id="it-academy" className="max-w-5xl mx-auto p-2 space-y-8 scroll-mt-20">
      
      {/* Top Banner section */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950 p-6 rounded-2xl text-white shadow-lg md:flex justify-between items-center gap-4">
        <div>
          <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/20 px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider font-bold">
            FUTURE-PROOF IT SKILLS ACADEMY
          </span>
          <h1 className="font-heading text-xl sm:text-2xl font-bold tracking-tight mt-1">
            IT Skills Certification Hub 🚀
          </h1>
          <p className="text-gray-300 font-sans text-xs sm:text-sm mt-1 leading-normal max-w-xl">
            Acquire modern industry skills in Coding, Design, Data, and AI. Solve the challenge quizzes to unlock official shareable completion credentials instantly!
          </p>
        </div>
        <div className="mt-4 md:mt-0">
          <span className="bg-orange/10 text-orange font-bold font-mono text-xs px-3 py-1.5 rounded-xl border border-orange/10 block text-center">
            ACTIVE CREDENTIALS: {unlockedSkills.length} UNLOCKED
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: IT tracks listings (Column 7 of 12) */}
        <div className="md:col-span-7 space-y-4">
          <h2 className="text-sm font-heading font-extrabold text-gray-900 uppercase tracking-widest font-mono">
            Select Tech Academy Program
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {tracks.map((track) => {
              const TrackIcon = track.icon;
              const isCertified = unlockedSkills.includes(track.id);
              
              return (
                <div
                  key={track.id}
                  id={`track-card-${track.id}`}
                  className="bg-white/60 backdrop-blur-md border border-slate-200/50 rounded-xl p-5 shadow-2xs flex flex-col justify-between hover:shadow-md transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <div className="p-2.5 bg-indigo-50 text-primary rounded-lg border border-indigo-100">
                        <TrackIcon className="w-5 h-5 text-indigo-600" />
                      </div>
                      {isCertified && (
                        <span className="bg-emerald-50 text-success border border-emerald-200 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5">
                          🛡️ CERTIFIED
                        </span>
                      )}
                    </div>
                    
                    <h3 className="font-heading font-black text-sm text-gray-900 leading-tight">
                      {track.title}
                    </h3>
                    
                    <p className="text-[11px] text-gray-500 font-sans leading-relaxed line-clamp-3">
                      {track.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-100 mt-4 flex justify-between items-center">
                    <span className="text-[10px] text-gray-400 font-mono">{track.coursesCount} Courses included</span>
                    <button
                      id={`btn-certify-${track.id}`}
                      type="button"
                      onClick={() => handleStartTrackQuiz(track)}
                      className="text-xs bg-indigo-600 hover:bg-slate-900 text-white font-button font-bold py-1.5 px-3 rounded-lg flex items-center gap-0.5 transition-all shadow-3xs"
                    >
                      {isCertified ? 'View Certificate' : 'Quiz Challenge'} <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Quiz Workspace or Certificate Visual (Column 5 of 12) */}
        <div className="md:col-span-5">
          {selectedTrack ? (
            <div className="bg-white border rounded-2xl p-5 sm:p-6 shadow-xl space-y-6">
              
              {/* If already certified, display gorgeous printable-looking certificate */}
              {unlockedSkills.includes(selectedTrack.id) && !userAnswers[0] ? (
                <div className="space-y-6 text-center">
                  <div className="bg-slate-50 border-2 border-dashed border-indigo-200 p-6 rounded-xl relative overflow-hidden flex flex-col items-center justify-center space-y-4">
                    {/* Watermark badge representation */}
                    <div className="absolute top-1 right-1 opacity-10">
                      <Zap className="w-24 h-24 text-indigo-600" />
                    </div>

                    <ShieldCheck className="w-14 h-14 text-emerald-600 animate-bounce" />
                    
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono tracking-widest text-indigo-500 font-bold block">OFFICIAL CERTIFICATION NODE</span>
                      <h4 className="font-heading font-extrabold text-xs text-gray-950">EDUPULSE IT SKILLS ACADEMY</h4>
                    </div>

                    <div className="border-t border-b border-gray-200/60 py-2 w-full space-y-1">
                      <span className="text-[10px] text-gray-400 block uppercase font-sans tracking-wide">THIS IS AWARDED SECURELY TO</span>
                      <input
                        id="cert-name-input"
                        type="text"
                        className="text-center font-heading font-black text-sm text-gray-900 border-none bg-transparent hover:bg-gray-100 p-1 rounded focus:ring-0 w-full outline-hidden"
                        value={typedName}
                        onChange={(e) => setTypedName(e.target.value)}
                        placeholder="Double click to edit name"
                      />
                      <span className="text-[9px] text-gray-400 block italic">Customize name format above</span>
                    </div>

                    <div className="space-y-1.5 text-center">
                      <span className="text-[10px] text-gray-400 block font-mono">FOR PASSING THE SUMMATIVE EXAM IN</span>
                      <span className="text-xs font-bold font-button text-indigo-700 block uppercase tracking-wide">
                        {selectedTrack.title}
                      </span>
                    </div>

                    <div className="flex justify-between items-center w-full text-[9px] font-mono text-gray-400 pt-3 border-t border-gray-100">
                      <span>ID: EP-CERT-{selectedTrack.id.toUpperCase()}-0933</span>
                      <span className="text-success font-bold flex items-center gap-0.5">🟢 VERIFIED KEY</span>
                    </div>
                  </div>

                  {/* Share actions */}
                  <div className="space-y-2">
                    <button
                      id="btn-download-cert"
                      type="button"
                      onClick={() => alert(`Initiating print workflow for EP-CERT-${selectedTrack.id.toUpperCase()}`)}
                      className="w-full bg-slate-900 hover:bg-slate-800 text-white font-button font-bold text-xs py-2 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-all shadow"
                    >
                      Official PDF Certificate Download
                    </button>
                    <button
                      id="btn-retake-quiz"
                      type="button"
                      onClick={() => {
                        setUserAnswers({});
                        setQuizSubmitted(false);
                        setQuizSuccess(false);
                      }}
                      className="w-full bg-white hover:bg-gray-100 text-gray-500 border border-gray-200 font-mono text-[10px] font-bold py-1.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> Retake Audit Quiz
                    </button>
                  </div>
                </div>
              ) : (
                /* Dynamic Quiz form to certify user */
                <form onSubmit={handleQuizSubmit} className="space-y-5">
                  <div className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-indigo-600 animate-pulse" />
                    <div>
                      <h3 className="text-sm font-heading font-extrabold text-gray-900 leading-tight">Verification Challenge</h3>
                      <span className="text-[10px] text-gray-400 font-mono block">{selectedTrack.title} Exam</span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-600 font-sans leading-relaxed">
                    Score 100% on the theoretical questions below to instantly append the credential securely to your student profile board:
                  </p>

                  <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
                    {selectedTrack.quizQuestions.map((q, idx) => (
                      <div key={idx} className="space-y-2 text-xs font-sans">
                        <p className="font-semibold text-gray-800">
                          {idx + 1}. {q.question}
                        </p>
                        <div className="grid grid-cols-1 gap-1.5 pl-1">
                          {q.options.map((opt, oIdx) => {
                            const isChosen = userAnswers[idx] === oIdx;
                            return (
                              <button
                                key={opt}
                                id={`quiz-q-${idx}-opt-${oIdx}`}
                                type="button"
                                onClick={() => setUserAnswers(prev => ({ ...prev, [idx]: oIdx }))}
                                className={`text-left p-2.5 rounded-lg border text-xs leading-normal transition-all ${
                                  isChosen
                                    ? 'bg-indigo-50 border-indigo-400 font-medium text-indigo-900 shadow-3xs'
                                    : 'bg-white border-gray-200 hover:bg-gray-50 text-gray-600'
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Submit state check */}
                  {quizSubmitted && (
                    <div className="pt-2">
                      {quizSuccess ? (
                        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>Congratulations! You scored 3/3. Your certificate is unlocked above. Click "View Certificate" or scroll up!</span>
                        </div>
                      ) : (
                        <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-xl flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                          <span>Ah! Some answers were incorrect. Review key IT syllabus materials and try again!</span>
                        </div>
                      )}
                    </div>
                  )}

                  <button
                    id="btn-submit-track-quiz"
                    type="submit"
                    className="w-full bg-primary hover:bg-opacity-95 text-white font-button font-bold text-xs py-2.5 px-4 rounded-xl shadow-xs transition-all"
                  >
                    Assess Solution & Certify
                  </button>
                </form>
              )}

            </div>
          ) : (
            <div className="bg-gray-50 border border-dashed rounded-2xl p-8 text-center text-gray-400 text-xs font-sans">
              Click "Quiz Challenge" on any academy program to launch the theoretical summits.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
