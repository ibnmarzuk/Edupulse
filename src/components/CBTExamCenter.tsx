import { useState, useEffect } from 'react';
import { BookOpen, Clock, AlertCircle, CheckCircle, HelpCircle, ArrowRight, RotateCcw, BrainCircuit, Sparkles, Plus, Award } from 'lucide-react';
import { CBTQuestion, ExamType, ExamAttempt } from '../types';
import { INITIAL_CBT_QUESTIONS } from '../data';

interface CBTExamCenterProps {
  studentAttempts: ExamAttempt[];
  onAddAttempt: (attempt: ExamAttempt) => void;
}

export default function CBTExamCenter({ studentAttempts, onAddAttempt }: CBTExamCenterProps) {
  const [selectedExamType, setSelectedExamType] = useState<ExamType>('JAMB');
  const [selectedSubject, setSelectedSubject] = useState<string>('Mathematics');
  const [isExamActive, setIsExamActive] = useState(false);
  
  // Test states
  const [testQuestions, setTestQuestions] = useState<CBTQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<string, boolean>>({});
  const [timeLeft, setTimeLeft] = useState(0); // in seconds
  
  // Results states
  const [showResults, setShowResults] = useState<ExamAttempt | null>(null);
  const [aiCoachFeedback, setAiCoachFeedback] = useState<string>('');
  const [loadingAiFeedback, setLoadingAiFeedback] = useState(false);

  // Filter subjects based on available questions for the exam type
  const subjects = Array.from(
    new Set(INITIAL_CBT_QUESTIONS.filter(q => q.examType === selectedExamType).map(q => q.subject))
  );

  useEffect(() => {
    if (subjects.length > 0 && !subjects.includes(selectedSubject)) {
      setSelectedSubject(subjects[0]);
    }
  }, [selectedExamType, subjects, selectedSubject]);

  // Handle Exam Initiation
  const handleStartExam = () => {
    const questions = INITIAL_CBT_QUESTIONS.filter(
      q => q.examType === selectedExamType && q.subject === selectedSubject
    );
    
    if (questions.length === 0) {
      alert("No questions programmed for this configuration yet! Contact administration.");
      return;
    }

    // Shuffle questions up to 10 max
    const shuffled = [...questions].sort(() => 0.5 - Math.random()).slice(0, 10);
    setTestQuestions(shuffled);
    setCurrentIndex(0);
    setSelectedAnswers({});
    setFlaggedQuestions({});
    setTimeLeft(shuffled.length * 60); // 1 minute per question
    setIsExamActive(true);
    setShowResults(null);
    setAiCoachFeedback('');
  };

  // Timer Effect
  useEffect(() => {
    if (!isExamActive || timeLeft <= 0) {
      if (isExamActive && timeLeft === 0) {
        handleFinishExam();
      }
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isExamActive, timeLeft]);

  // Format Timer Readable
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Handle Answer Selection
  const handleSelectOption = (optionIndex: number) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [testQuestions[currentIndex].id]: optionIndex
    }));
  };

  // Toggle flag status
  const toggleFlagQuestion = () => {
    const qId = testQuestions[currentIndex].id;
    setFlaggedQuestions(prev => ({
      ...prev,
      [qId]: !prev[qId]
    }));
  };

  // Submit and Grade
  const handleFinishExam = () => {
    setIsExamActive(false);
    
    let score = 0;
    const weakTopicsMap: Record<string, number> = {};
    const correctTopicsMap: Record<string, number> = {};
    
    testQuestions.forEach(q => {
      const userAnswer = selectedAnswers[q.id];
      const isCorrect = userAnswer === q.correctAnswerIndex;
      
      if (isCorrect) {
        score++;
        correctTopicsMap[q.topic] = (correctTopicsMap[q.topic] || 0) + 1;
      } else {
        weakTopicsMap[q.topic] = (weakTopicsMap[q.topic] || 0) + 1;
      }
    });

    const weakAreas = Object.keys(weakTopicsMap);
    
    // Generate tailored improvement bullet points
    const improvements = weakAreas.map(topic => {
      if (topic.includes("Calculus")) {
        return "Complete differential power rule lessons in 'LMS Science Panel' and practice derivative worksheets.";
      }
      if (topic.includes("Indices")) {
        return "Review base-shifting indices hacks on 'Past Questions' section.";
      }
      if (topic.includes("Pre-colonial")) {
        return "Study pre-colonial Oyo administrative roles of 'Oyo Mesi' inside Resources Center.";
      }
      return `Schedule a mentoring advisory room specifically on ${topic}.`;
    });

    if (improvements.length === 0) {
      improvements.push("Excellent result! Continue practicing high-difficulty modules to consolidate speed.");
    }

    const newAttempt: ExamAttempt = {
      id: 'att_' + Date.now(),
      examType: selectedExamType,
      subject: selectedSubject,
      score,
      totalQuestions: testQuestions.length,
      date: new Date().toLocaleDateString(),
      weakAreas,
      improvements
    };

    onAddAttempt(newAttempt);
    setShowResults(newAttempt);
  };

  // Request AI Coach Diagnostic feedback based on results
  const handleGetAiFeedback = async () => {
    if (!showResults) return;
    setLoadingAiFeedback(true);
    try {
      const prompt = `I completed a ${showResults.examType} Mock Exam in ${showResults.subject}. 
      Score: ${showResults.score}/${showResults.totalQuestions}. 
      Incorrect Topics/Weak Areas identified: ${showResults.weakAreas.join(", ") || "None"}.
      Please provide 3 very specific study strategies, formulas or tips, and mention which EduPulse platform section I can use. Keep it within 180 words, professional and highly encouraging!`;

      const response = await fetch('/api/ai/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, systemInstruction: "You are the EduPulse High-Yield CBT Examiner AI Coach. Speak directly to African students." })
      });
      const data = await response.json();
      setAiCoachFeedback(data.text);
    } catch (e) {
      setAiCoachFeedback("Unable to reach the live AI Coach at this moment. Review the platform suggestions on the left panel!");
    } finally {
      setLoadingAiFeedback(false);
    }
  };

  return (
    <div id="cbt-exam-center" className="max-w-4xl mx-auto p-2 scroll-mt-20">
      <div className="bg-white/75 backdrop-blur-lg rounded-2xl shadow-xl border border-slate-200/60 overflow-hidden">
        {/* Banner */}
        <div className="bg-gradient-to-r from-primary to-blue-800 p-6 text-white text-center md:text-left md:flex justify-between items-center">
          <div>
            <h1 className="font-heading text-2xl font-bold tracking-tight">Interactive CBT Examination Node</h1>
            <p className="text-blue-100 font-sans text-sm mt-1">Simulate real-time WAEC, JAMB, NECO, and Post-UTME systems. Instant auto-grading.</p>
          </div>
          <div className="mt-4 md:mt-0 flex gap-2 justify-center">
            <span className="bg-white/15 px-3 py-1.5 rounded-full text-xs font-mono border border-white/10">● SYSTEM: HIGH SPEED</span>
          </div>
        </div>

        {/* Dynamic State Controllers */}
        {!isExamActive && !showResults && (
          <div className="p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Exam Config Card */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-heading font-semibold text-gray-900 border-b pb-2 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-primary" /> Select Exam Configuration
                  </h2>
                </div>

                {/* Exam Types Selector */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 font-mono">Exam Category</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(['JAMB', 'WAEC', 'NECO', 'Post-UTME'] as ExamType[]).map((type) => (
                      <button
                        key={type}
                        id={`btn-exam-type-${type}`}
                        type="button"
                        onClick={() => setSelectedExamType(type)}
                        className={`py-3 px-2 rounded-xl text-xs font-bold font-button border transition-all ${
                          selectedExamType === type
                            ? 'bg-primary text-white border-primary shadow-md'
                            : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border-gray-200'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Subject Selector */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 font-mono">Available Learning Subject</label>
                  {subjects.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {subjects.map((sub) => (
                        <button
                          key={sub}
                          id={`btn-subject-${sub.replace(/\s+/g, '-')}`}
                          type="button"
                          onClick={() => setSelectedSubject(sub)}
                          className={`py-2.5 px-3 rounded-lg text-left text-xs font-medium border font-sans transition-all ${
                            selectedSubject === sub
                              ? 'bg-blue-50 text-primary border-primary font-semibold'
                              : 'bg-white hover:bg-gray-50 text-gray-700 border-gray-200'
                          }`}
                        >
                          📚 {sub}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="p-3 bg-amber-50 rounded-lg text-xs text-amber-700 border border-amber-200">
                      We are currently populating more custom questions into {selectedExamType} core questions engine. Select another exam or subject!
                    </div>
                  )}
                </div>

                {/* Start Button */}
                <button
                  id="btn-start-exam-trigger"
                  type="button"
                  onClick={handleStartExam}
                  disabled={subjects.length === 0}
                  className="w-full bg-success hover:bg-emerald-600 font-button font-bold text-white py-3 px-6 rounded-xl flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 transition-all hover:-translate-y-0.5"
                >
                  Start Practice Session <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* History and Stats Summary Column */}
              <div className="bg-gray-50 rounded-xl p-5 border border-gray-200 space-y-4">
                <h3 className="text-sm font-heading font-semibold text-gray-900 uppercase tracking-wide font-mono">Your Saved CBT Attempts</h3>
                
                {studentAttempts.length === 0 ? (
                  <div className="text-center py-10 text-gray-400 font-sans text-xs space-y-2">
                    <HelpCircle className="w-8 h-8 mx-auto stroke-1" />
                    <p>No logged exam completions recorded.</p>
                    <p className="text-[11px] text-gray-400">Complete a mock test to track weak areas and unlock AI strategy insights!</p>
                  </div>
                ) : (
                  <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
                    {studentAttempts.map((att) => (
                      <div key={att.id} className="bg-white p-3.5 rounded-lg border border-gray-200 shadow-xs flex justify-between items-center">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="bg-primary/10 text-primary font-mono font-bold text-[10px] px-1.5 py-0.5 rounded">
                              {att.examType}
                            </span>
                            <span className="font-semibold text-xs text-gray-800">{att.subject}</span>
                          </div>
                          <span className="text-[10px] text-gray-400 font-mono block mt-1">{att.date}</span>
                          {att.weakAreas.length > 0 && (
                            <span className="text-[10px] text-amber-700 font-sans block mt-0.5">⚠️ Weak: {att.weakAreas.slice(0, 2).join(', ')}</span>
                          )}
                        </div>
                        <div className="text-right">
                          <span className={`font-mono font-bold text-sm ${
                            (att.score / att.totalQuestions) >= 0.7 ? 'text-success' : 'text-orange'
                          }`}>
                            {att.score}/{att.totalQuestions}
                          </span>
                          <span className="text-[9px] text-gray-400 block font-mono">
                            ({Math.round((att.score / att.totalQuestions) * 100)}%)
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Active CBT Test Layout */}
        {isExamActive && testQuestions.length > 0 && (
          <div className="p-6">
            {/* HUD Status Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4 mb-6">
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <span className="bg-primary hover:bg-opacity-95 text-white font-mono font-bold text-xs px-2 py-1 rounded">
                  {selectedExamType}
                </span>
                <span className="font-bold text-gray-900">{selectedSubject}</span>
                <span className="text-xs text-gray-500">({currentIndex + 1} of {testQuestions.length} standard questions)</span>
              </div>
              <div className="flex items-center gap-3">
                {/* Flag Question */}
                <button
                  id="btn-flag-question"
                  type="button"
                  onClick={toggleFlagQuestion}
                  className={`text-xs px-3 py-1.5 rounded-lg border font-medium flex items-center gap-1.5 transition-all ${
                    flaggedQuestions[testQuestions[currentIndex].id]
                      ? 'bg-amber-100 text-amber-800 border-amber-300'
                      : 'bg-white hover:bg-gray-50 text-gray-600 border-gray-200'
                  }`}
                >
                  <AlertCircle className="w-3.5 h-3.5" /> 
                  {flaggedQuestions[testQuestions[currentIndex].id] ? 'Flagged/Review Later' : 'Flag for Review'}
                </button>

                {/* Clock Grid */}
                <div className="flex items-center gap-1.5 bg-red-50 text-red-700 px-3 py-1.5 rounded-xl border border-red-100 font-mono text-sm font-bold animate-pulse">
                  <Clock className="w-4 h-4" />
                  {formatTime(timeLeft)}
                </div>
              </div>
            </div>

            {/* Pagination Bullet Bar */}
            <div className="flex flex-wrap gap-1.5 mb-6">
              {testQuestions.map((q, idx) => {
                const answerSelected = selectedAnswers[q.id] !== undefined;
                const isFlagged = flaggedQuestions[q.id];
                let btnStyle = 'bg-gray-100 text-gray-600 border border-gray-200 hover:bg-gray-200';
                if (idx === currentIndex) {
                  btnStyle = 'ring-2 ring-primary bg-primary text-white font-bold border-transparent';
                } else if (isFlagged) {
                  btnStyle = 'bg-amber-500 text-white border-transparent hover:bg-amber-600';
                } else if (answerSelected) {
                  btnStyle = 'bg-blue-600 text-white border-transparent hover:bg-blue-700';
                }
                return (
                  <button
                    key={q.id}
                    id={`pager-dot-${idx}`}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-7 h-7 rounded-lg text-xs font-mono font-medium transition-all ${btnStyle}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Question Text Box */}
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-200 mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[10px] text-gray-500 tracking-wider">TOPIC: {testQuestions[currentIndex].topic.toUpperCase()}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold ${
                  testQuestions[currentIndex].difficulty === 'Easy' ? 'bg-emerald-100 text-emerald-800' :
                  testQuestions[currentIndex].difficulty === 'Medium' ? 'bg-amber-100 text-amber-800' :
                  'bg-rose-100 text-rose-800'
                }`}>
                  {testQuestions[currentIndex].difficulty}
                </span>
              </div>
              <p className="text-gray-900 font-heading font-medium text-sm sm:text-base leading-relaxed">
                {testQuestions[currentIndex].question}
              </p>
            </div>

            {/* Options List */}
            <div className="space-y-2 mb-8">
              {testQuestions[currentIndex].options.map((opt, oIdx) => {
                const isSelected = selectedAnswers[testQuestions[currentIndex].id] === oIdx;
                const optionLetters = ['A', 'B', 'C', 'D'];
                return (
                  <button
                    key={opt}
                    id={`option-${optionLetters[oIdx]}`}
                    type="button"
                    onClick={() => handleSelectOption(oIdx)}
                    className={`w-full text-left p-4 rounded-xl border font-sans text-xs sm:text-sm flex items-center justify-between transition-all ${
                      isSelected
                        ? 'bg-blue-50 border-primary text-primary font-bold shadow-xs'
                        : 'bg-white border-gray-200 hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-6 h-6 rounded-md font-mono text-xs flex items-center justify-center font-bold border ${
                        isSelected ? 'bg-primary text-white border-primary' : 'bg-gray-100 text-gray-500 border-gray-200'
                      }`}>
                        {optionLetters[oIdx]}
                      </span>
                      <span>{opt}</span>
                    </div>
                    {isSelected && <CheckCircle className="w-4 h-4 text-primary" />}
                  </button>
                );
              })}
            </div>

            {/* Control Actions Row */}
            <div className="flex justify-between items-center gap-4 border-t pt-5">
              <button
                id="btn-prev-question"
                type="button"
                onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
                disabled={currentIndex === 0}
                className="px-4 py-2.5 rounded-lg border border-gray-300 hover:bg-gray-100 text-xs text-gray-700 font-button font-bold disabled:opacity-40 transition-all"
              >
                Previous Question
              </button>

              {currentIndex < testQuestions.length - 1 ? (
                <button
                  id="btn-next-question"
                  type="button"
                  onClick={() => setCurrentIndex(prev => Math.min(testQuestions.length - 1, prev + 1))}
                  className="px-5 py-2.5 bg-primary text-white rounded-lg hover:bg-opacity-95 text-xs font-button font-bold transition-all"
                >
                  Next Question
                </button>
              ) : (
                <button
                  id="btn-submit-exam"
                  type="button"
                  onClick={handleFinishExam}
                  className="px-6 py-2.5 bg-success text-white rounded-lg hover:bg-emerald-600 font-button font-bold text-xs flex items-center gap-1.5 transition-all shadow"
                >
                  <CheckCircle className="w-4 h-4" /> Submit Answers
                </button>
              )}
            </div>
          </div>
        )}

        {/* Results view */}
        {showResults && (
          <div className="p-6 md:p-8 space-y-8">
            {/* Top Score Summary Banner */}
            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200 text-center space-y-4">
              <Award className="w-12 h-12 text-orange mx-auto" />
              <div>
                <span className="font-mono text-xs text-gray-500 uppercase tracking-widest font-bold">MOCK SCORE CARD GENERATED</span>
                <h2 className="text-xl font-heading font-black text-gray-900 mt-1">Excellent Effort! Diagnostic Grade Completed</h2>
              </div>
              
              <div className="inline-block bg-white border px-6 py-3.5 rounded-2xl shadow-xs">
                <span className="font-mono text-3xl font-black text-primary block">
                  {showResults.score} / {showResults.totalQuestions}
                </span>
                <span className="text-xs text-gray-400 font-mono font-bold block mt-0.5">
                  ({Math.round((showResults.score / showResults.totalQuestions) * 100)}% Match accuracy score)
                </span>
              </div>

              <div className="max-w-md mx-auto pt-2 grid grid-cols-2 gap-4">
                <div className="bg-white p-2.5 rounded-xl border border-gray-100">
                  <span className="text-[10px] text-gray-400 font-mono block">EXAM ENGINE</span>
                  <span className="text-xs font-bold font-button text-gray-800">{showResults.examType}</span>
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-gray-100">
                  <span className="text-[10px] text-gray-400 font-mono block">SUBJECT EXAMINED</span>
                  <span className="text-xs font-bold font-button text-gray-800">{showResults.subject}</span>
                </div>
              </div>
            </div>

            {/* Score Grid Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Target Area Weaknesses */}
              <div className="space-y-3">
                <h3 className="text-sm font-heading font-semibold text-gray-950 uppercase tracking-wider font-mono border-b pb-1.5 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-orange" /> Weak syllabus areas detected
                </h3>
                {showResults.weakAreas.length === 0 ? (
                  <p className="text-xs text-emerald-600 bg-emerald-50 p-3 rounded-lg border border-emerald-100 font-sans">
                    🎯 Solid results! No weak areas traced. Keep practicing under timed stress.
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    {showResults.weakAreas.map((w, index) => (
                      <span key={w} className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-800 border border-amber-200 text-xs px-2.5 py-1.5 rounded-lg w-full font-medium">
                        ⚠️ Topic: <strong>{w}</strong> (Needs attention)
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-2">
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 font-mono">Suggested syllabus recovery checklist</h4>
                  <ul className="space-y-1.5 list-disc list-inside text-xs text-gray-600 pl-1 font-sans">
                    {showResults.improvements.map((im, index) => (
                      <li key={index}>{im}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Server-Side AI Coach diagnostic tool */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-5 border border-blue-100 space-y-4">
                <div className="flex items-center gap-2">
                  <div className="bg-primary/10 p-1.5 rounded-lg">
                    <BrainCircuit className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-sm font-heading font-black text-gray-900 leading-tight">Interactive AI Exam Coach</h3>
                    <span className="text-[10px] text-gray-400 font-mono block">POWERED BY GEMINI 3.5 FLASH</span>
                  </div>
                </div>

                <p className="text-xs text-gray-600 font-sans leading-relaxed">
                  Unlock high-performance advice, custom worksheets, or difficult formulas to boost speed in your weak topics:
                </p>

                {aiCoachFeedback ? (
                  <div className="bg-white p-4 rounded-xl border border-blue-200 shadow-sm text-xs text-gray-700 leading-relaxed font-sans whitespace-pre-wrap">
                    <div className="flex items-center gap-1 text-primary font-bold font-heading mb-2">
                      <Sparkles className="w-3.5 h-3.5" /> AI Coach Study Recommendations:
                    </div>
                    {aiCoachFeedback}
                  </div>
                ) : (
                  <button
                    id="btn-get-ai-cbt-feedback"
                    type="button"
                    onClick={handleGetAiFeedback}
                    disabled={loadingAiFeedback}
                    className="w-full bg-primary hover:bg-opacity-95 text-white font-button font-bold text-xs py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 shadow"
                  >
                    {loadingAiFeedback ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Formulating high-yield study sheet...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5 text-orange" /> Request Custom Study Program
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* Footer triggers */}
            <div className="border-t pt-5 flex justify-center">
              <button
                id="btn-retry-test"
                type="button"
                onClick={() => {
                  setShowResults(null);
                  setIsExamActive(false);
                }}
                className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 font-button font-bold text-xs py-2.5 px-5 rounded-lg flex items-center gap-1.5 shadow-xs transition-all"
              >
                <RotateCcw className="w-4 h-4" /> Take Another Mock Exam
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
