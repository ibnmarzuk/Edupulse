import { useState, FormEvent } from 'react';
import { BookOpen, Star, Sparkles, CheckCircle, HelpCircle, Heart, Calendar, PhoneCall, Award, Music, Book } from 'lucide-react';

export default function IslamicCenter() {
  const [activeTab, setActiveTab] = useState<'tajweed' | 'memorization' | 'fiqh' | 'counseling' | 'events'>('tajweed');
  
  // Memorization checklist state
  const [memorizedSurahs, setMemorizedSurahs] = useState<Record<string, boolean>>({
    'An-Nas': true,
    'Al-Falaq': true,
    'Al-Ikhlas': true,
    'Al-Masad': false,
    'An-Nasr': false,
    'Al-Kafirun': false,
  });

  // Counseling request state
  const [submittedCounseling, setSubmittedCounseling] = useState(false);
  const [counselingChoice, setCounselingChoice] = useState('Youth Development');
  const [counselingNotes, setCounselingNotes] = useState('');

  // Audio Playback simulation
  const [playingAudio, setPlayingAudio] = useState<string | null>(null);

  const toggleSurahMemon = (surah: string) => {
    setMemorizedSurahs(prev => ({
      ...prev,
      [surah]: !prev[surah]
    }));
  };

  const handleBookCounseling = (e: FormEvent) => {
    e.preventDefault();
    if (!counselingNotes) {
      alert("Please outline your advice requests shortly!");
      return;
    }
    setSubmittedCounseling(true);
  };

  return (
    <div id="islamic-center" className="max-w-4xl mx-auto p-2 space-y-6 scroll-mt-20">
      
      {/* Serene Cover Banner */}
      <div className="bg-gradient-to-r from-emerald-800 to-teal-700 p-6 rounded-2xl text-white shadow-xl flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <span className="bg-emerald-500/30 text-emerald-200 border border-emerald-500/20 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase">
            SADQA-E-JARIYAH PORTAL
          </span>
          <h1 className="font-heading text-xl sm:text-2xl font-bold tracking-tight mt-1.5 flex items-center gap-2">
            Islamic Learning Center & Youth Madrasah 🕌
          </h1>
          <p className="text-emerald-100 font-sans text-xs sm:text-sm mt-1 leading-normal max-w-xl">
            Structured Qur’an reading, Tajweed phonetics, Jurisprudence (Fiqh), and moral counsel aligned with academic life.
          </p>
        </div>
        <div className="text-center font-mono bg-white/10 border border-white/10 px-4 py-2.5 rounded-2xl min-w-[140px] flex-shrink-0">
          <span className="text-emerald-200 text-[10px] block font-bold">CURRENT RAMADAN PREP</span>
          <span className="text-white text-xs font-black block mt-0.5">Alumni Session Live</span>
        </div>
      </div>

      {/* Internal Navigation tabs */}
      <div className="flex border-b overflow-x-auto gap-2 scrollbar-none">
        {[
          { id: 'tajweed', label: '📖 Tajweed Phonetics', testId: 'tab-tajweed' },
          { id: 'memorization', label: '📜 Memorization Checklist', testId: 'tab-hifz' },
          { id: 'fiqh', label: '⚖️ Hadith & Fiqh', testId: 'tab-fiqh' },
          { id: 'counseling', label: '🤝 Moral & Youth Counseling', testId: 'tab-counseling' },
          { id: 'events', label: '🗓️ Spiritual Events', testId: 'tab-events' },
        ].map((t) => (
          <button
            key={t.id}
            id={t.testId}
            type="button"
            onClick={() => setActiveTab(t.id as any)}
            className={`py-3 px-4 border-b-2 text-xs font-bold font-button font-medium whitespace-nowrap transition-all ${
              activeTab === t.id
                ? 'border-emerald-600 text-emerald-700'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="bg-white/70 backdrop-blur-lg rounded-2xl border border-slate-200/60 shadow-lg p-5 sm:p-6 min-h-[350px]">
        
        {/* Tajweed Panel */}
        {activeTab === 'tajweed' && (
          <div className="space-y-6">
            <h2 className="text-base font-heading font-extrabold text-gray-900 border-b pb-2 flex items-center gap-2">
              Quranic Pronunciation & Articulation (Makharij)
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <p className="text-xs text-gray-600 font-sans leading-relaxed">
                  Tajweed provides the rules of pronouncing Arabic words with excellence. Articulation focuses on Throat (Halq), Tongue (Lisan), Lips (Shafatain) and the Nasal cavity (Khaishum).
                </p>

                {/* Sub-lessons */}
                <div className="space-y-3">
                  <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100 space-y-2">
                    <h3 className="text-xs font-bold font-heading text-gray-800 flex items-center gap-2">
                      <span className="bg-emerald-100 text-emerald-800 w-5 h-5 rounded-md flex items-center justify-center font-mono text-[10px]">1</span>
                      Primary Throat Articulation (Halqi Letters)
                    </h3>
                    <p className="text-[11px] text-gray-500 font-sans pl-7 leading-normal">
                      The letters <strong>(ء , هـ , ع , ح , غ , خ)</strong> originate from three different sectors of the throat (deepest, middle, and upper throat). Practice vocal constriction slowly.
                    </p>
                  </div>

                  <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100 space-y-2">
                    <h3 className="text-xs font-bold font-heading text-gray-800 flex items-center gap-2">
                      <span className="bg-emerald-100 text-emerald-800 w-5 h-5 rounded-md flex items-center justify-center font-mono text-[10px]">2</span>
                      Rules of Nun Sakinah and Tanween
                    </h3>
                    <p className="text-[11px] text-gray-500 font-sans pl-7 leading-normal">
                      Master the four major transformations: <strong>Izhar</strong> (clear sound), <strong>Idgham</strong> (merging), <strong>Iqlab</strong> (changing Nun to Mim sound), and <strong>Ikhfa</strong> (hiding/nasalized).
                    </p>
                  </div>
                </div>
              </div>

              {/* Sample audio simulation */}
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-5 border border-emerald-100/50 space-y-4">
                <h3 className="text-xs font-bold font-heading text-emerald-950 uppercase tracking-wider font-mono flex items-center gap-2">
                  <Music className="w-4 h-4 text-emerald-600" /> Listen & Correct Transcription
                </h3>
                
                <p className="text-xs text-emerald-800 font-sans leading-relaxed">
                  Click below to listen to a guided pronunciation explaining Nun Sakinah rules correctly:
                </p>

                <div className="bg-white rounded-lg p-3 border border-emerald-200/60 shadow-2xs flex justify-between items-center">
                  <div>
                    <span className="text-xs font-semibold text-gray-800 font-sans block">Al-Makhraj & Lesson Chapter 3</span>
                    <span className="text-[10px] text-gray-400 font-mono block">Reciter: Sheikh Mahmud Khalil</span>
                  </div>
                  <button
                    id="btn-play-tajweed-audio"
                    type="button"
                    onClick={() => {
                      if (playingAudio === 'taj_ch3') {
                        setPlayingAudio(null);
                      } else {
                        setPlayingAudio('taj_ch3');
                        alert("Starting guided audio simulation: Let's focus on nasalization Ghunnah loops.");
                      }
                    }}
                    className="p-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md font-button text-xs font-bold transition-all shadow-xs"
                  >
                    {playingAudio === 'taj_ch3' ? '⏸️ Mute Audio' : '▶️ Play Audio'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Memorization Checklist Panel */}
        {activeTab === 'memorization' && (
          <div className="space-y-6">
            <h2 className="text-base font-heading font-extrabold text-gray-900 border-b pb-2 flex items-center gap-2">
              Quranic Hifz & Revision Tracker
            </h2>
            
            <p className="text-xs text-gray-600 font-sans leading-relaxed">
              Maintain a close habit of recording Surahs memorized or revised. This interactive checklist helps monitor Surahs of <strong>Juz Amma (Chapter 30)</strong>. Click items to toggle status.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {Object.entries(memorizedSurahs).map(([surah, isMem]) => (
                <button
                  key={surah}
                  id={`btn-toggle-hifz-${surah}`}
                  type="button"
                  onClick={() => toggleSurahMemon(surah)}
                  className={`p-3.5 rounded-xl border text-left transition-all flex items-center justify-between ${
                    isMem
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-semibold'
                      : 'bg-white hover:bg-gray-50 text-gray-600 border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Book className={`w-4 h-4 ${isMem ? 'text-emerald-600' : 'text-gray-400'}`} />
                    <span className="text-xs font-medium font-sans">Surah {surah}</span>
                  </div>
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center font-mono text-[9px] font-black border ${
                    isMem ? 'bg-emerald-600 text-white border-transparent' : 'bg-gray-100 text-gray-400 border-gray-200'
                  }`}>
                    {isMem ? '✓' : '●'}
                  </span>
                </button>
              ))}
            </div>

            {/* Stats count */}
            <div className="bg-gray-50 border border-gray-200 p-4 rounded-xl flex flex-wrap gap-4 items-center justify-between">
              <div className="text-xs text-gray-600 font-sans">
                Progress: <strong>{Object.values(memorizedSurahs).filter(Boolean).length} surahs</strong> memorized out of <strong>{Object.keys(memorizedSurahs).length} listed</strong>.
              </div>
              <button
                id="btn-reset-hifz"
                type="button"
                onClick={() => {
                  setMemorizedSurahs({
                    'An-Nas': false,
                    'Al-Falaq': false,
                    'Al-Ikhlas': false,
                    'Al-Masad': false,
                    'An-Nasr': false,
                    'Al-Kafirun': false,
                  });
                }}
                className="text-[10px] text-gray-500 font-mono font-bold hover:text-emerald-700"
              >
                Reset All Progress
              </button>
            </div>
          </div>
        )}

        {/* Hadith & Fiqh panel */}
        {activeTab === 'fiqh' && (
          <div className="space-y-6">
            <h2 className="text-base font-heading font-extrabold text-gray-900 border-b pb-2 flex items-center gap-2">
              Aqeedah and Madrasah Jurisprudence Core
            </h2>
            
            <div className="space-y-4">
              <p className="text-xs text-gray-600 font-sans leading-relaxed">
                In-depth study sheets focusing on pure monotheism, classical Fiqh frameworks regarding purification (Taharah) and prayers according to consensus.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-200/60 space-y-2">
                  <span className="bg-indigo-100 text-indigo-800 font-mono text-[9px] font-bold px-1.5 py-0.5 rounded uppercase">FIQH OF WORSHIP</span>
                  <h3 className="text-xs font-bold text-gray-900 font-sans mt-0.5">Understanding Ablution & Obligatory Wash</h3>
                  <p className="text-[11px] text-gray-500 leading-normal font-sans">
                    Detailed procedures of Wudu, Ghusl, and Tayammum (dry ablution when water is unavailable). Studying nullification parameters such as sleep and physical emission.
                  </p>
                </div>

                <div className="p-4 bg-gray-50 rounded-xl border border-gray-200/60 space-y-2">
                  <span className="bg-amber-100 text-amber-800 font-mono text-[9px] font-bold px-1.5 py-0.5 rounded uppercase">MORAL HADITH SERIES</span>
                  <h3 className="text-xs font-bold text-gray-900 font-sans mt-0.5">Hadith: Actions are Judged by Intentions</h3>
                  <p className="text-[11px] text-gray-500 leading-normal font-sans">
                    Exploring Hadith 1 of Al-Nawawi. Understanding how focus, sincerity, and aligning goals strictly with service and value impacts study success and moral character.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Counseling requests */}
        {activeTab === 'counseling' && (
          <div className="space-y-6">
            <h2 className="text-base font-heading font-extrabold text-gray-900 border-b pb-2 flex items-center gap-2">
              Confidential Spiritual & Youth Counsel
            </h2>

            {submittedCounseling ? (
              <div className="p-5 bg-emerald-50 border border-emerald-200 text-emerald-950 rounded-xl text-center space-y-3">
                <Heart className="w-10 h-10 text-emerald-600 mx-auto" />
                <h3 className="font-heading font-extrabold text-sm">Advice Support Requested</h3>
                <p className="text-xs text-gray-600 font-sans max-w-md mx-auto">
                  Sheikh Abdullah and the volunteer peer team have received your request. An invite confirmation has been dispatched.
                </p>
                <div className="bg-white p-3 rounded-lg border border-emerald-100 inline-block text-left text-xs text-gray-700 min-w-[200px]">
                  <strong>Consultation:</strong> {counselingChoice}<br />
                  <strong>Time Status:</strong> Pending schedule approval
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                <div className="md:col-span-5 space-y-4 text-xs text-gray-600 font-sans leading-relaxed">
                  <p>
                    Youth face balancing academic stress with digital high-tech careers, ethical design dilemmas, and religious practices.
                  </p>
                  <p>
                    Our counselors offer supportive, confidential chat, voice, and video-sharing spaces to align your milestones safely.
                  </p>
                  <div className="flex items-center gap-2 text-rose-600 font-semibold bg-rose-50 p-2.5 rounded-lg border border-rose-100 text-[11px]">
                    <PhoneCall className="w-4 h-4" />
                    <span>Free service. Confidentiality strictly prioritized.</span>
                  </div>
                </div>

                <form onSubmit={handleBookCounseling} className="md:col-span-7 bg-gray-50 p-5 rounded-xl border border-gray-200 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 font-mono">Counseling Topic</label>
                    <select
                      id="counsel-topic-select"
                      value={counselingChoice}
                      onChange={(e) => setCounselingChoice(e.target.value)}
                      className="w-full text-xs font-sans p-2.5 rounded-lg border bg-white border-gray-300 focus:ring-1 focus:ring-emerald-500"
                    >
                      <option>Youth Development & Character</option>
                      <option>Ethical IT Design & Career</option>
                      <option>Family Guidance</option>
                      <option>Overcoming Exam Stress & Anxiety</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 font-mono">Advice Request Outline</label>
                    <textarea
                      id="counseling-notes-text"
                      placeholder="Share what worries you shortly or outline convenient days/times..."
                      value={counselingNotes}
                      onChange={(e) => setCounselingNotes(e.target.value)}
                      className="w-full text-xs font-sans p-2.5 rounded-lg border bg-white border-gray-300 focus:ring-1 focus:ring-emerald-500 min-h-[90px] outline-hidden"
                    />
                  </div>

                  <button
                    id="btn-submit-counseling"
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 font-bold text-white py-2.5 px-4 rounded-lg text-xs font-button transition-all shadow-xs"
                  >
                    Request Callback Session
                  </button>
                </form>
              </div>
            )}
          </div>
        )}

        {/* Spiritual Events */}
        {activeTab === 'events' && (
          <div className="space-y-6">
            <h2 className="text-base font-heading font-extrabold text-gray-900 border-b pb-2 flex items-center gap-2">
              Madrasah Events and Structured Seminars
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-gray-50 border p-4 rounded-xl flex gap-3.5 items-start">
                <Calendar className="w-8 h-8 text-emerald-600 shrink-0" />
                <div className="space-y-1">
                  <span className="font-mono text-[9px] text-emerald-600 font-bold">MONTHLY LECTURE</span>
                  <h3 className="text-xs font-bold text-gray-900">Quranic Ethics in Modern Artificial Intelligence</h3>
                  <p className="text-[11px] text-gray-500 leading-relaxed font-sans">
                    Instructor: Dr. Sheikh Ibrahim Danjuma. Exploring data integrity, machine ethics parameters, and Islamic values in software engineering.
                  </p>
                  <span className="text-[10px] text-gray-400 font-mono block mt-2">Date: June 30, 2026</span>
                </div>
              </div>

              <div className="bg-gray-50 border p-4 rounded-xl flex gap-3.5 items-start">
                <Award className="w-8 h-8 text-emerald-600 shrink-0" />
                <div className="space-y-1">
                  <span className="font-mono text-[9px] text-emerald-600 font-bold">ANNUAL PRIZE</span>
                  <h3 className="text-xs font-bold text-gray-900">EduPulse Hifz (Memorization) Contest</h3>
                  <p className="text-[11px] text-gray-500 leading-relaxed font-sans">
                    Open registration for secondary and tertiary students across West Africa. Substantial scholarships award pools.
                  </p>
                  <span className="text-[10px] text-gray-400 font-mono block mt-2">Registration Deadline: July 15, 2026</span>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
