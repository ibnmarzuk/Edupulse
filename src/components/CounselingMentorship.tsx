import { useState, FormEvent } from 'react';
import { ShieldCheck, MessageSquare, Star, Video, Phone, Users, Calendar, Clock, Heart, HelpCircle, ArrowRight, BookOpen, AlertCircle } from 'lucide-react';
import { CounselingBooking, Mentor, LiveSession, ConsultationMode, CounselingType } from '../types';
import { INITIAL_MENTORS, INITIAL_LIVE_SESSIONS } from '../data';

interface CounselingMentorshipProps {
  bookings: CounselingBooking[];
  onAddBooking: (booking: CounselingBooking) => void;
}

export default function CounselingMentorship({ bookings, onAddBooking }: CounselingMentorshipProps) {
  const [activeTab, setActiveTab] = useState<'mentors' | 'counseling' | 'special_classes'>('mentors');
  
  // Counseling form state
  const [selectedType, setSelectedType] = useState<CounselingType>('Academic');
  const [selectedMode, setSelectedMode] = useState<ConsultationMode>('chat');
  const [bookingDate, setBookingDate] = useState('2026-06-25');
  const [bookingTime, setBookingTime] = useState('14:00');
  const [selectedCounselor, setSelectedCounselor] = useState('Dr. Yusuf Musa (Dean)');
  const [successBooking, setSuccessBooking] = useState(false);

  // Group chat spaces simulation
  const [selectedGroupMentor, setSelectedGroupMentor] = useState<Mentor | null>(null);
  const [groupMessages, setGroupMessages] = useState<Record<string, { sender: string; text: string; role: string }[]>>({
    'm1': [
      { sender: 'Engr. Tunde Agbaje', text: 'Welcome team! For this week, please build a small layout practicing flexbox layouts.', role: 'Mentor' },
      { sender: 'Adebayo Kunle', text: 'Thank you sir. Should we host the code on GitHub or share raw links?', role: 'Student' },
      { sender: 'Engr. Tunde Agbaje', text: 'Preferably GitHub so we can perform PR code structures checks.', role: 'Mentor' }
    ],
    'm2': [
      { sender: 'Dr. Amina Umar-Jebba', text: 'Good morning ladies. Remember to review child health notes (Chapter 14) for our session tomorrow.', role: 'Mentor' }
    ]
  });
  const [newGroupMessage, setNewGroupMessage] = useState('');

  // Special Class Registration
  const [enrolledBootcamps, setEnrolledBootcamps] = useState<string[]>([]);

  // Booking Form Submission
  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!bookingDate || !bookingTime) {
      alert("Please select a date and time!");
      return;
    }

    const newBooking: CounselingBooking = {
      id: 'bk_' + Date.now(),
      studentId: 'st_1',
      studentName: 'Adebayo Kunle',
      counselorName: selectedCounselor,
      type: selectedType,
      date: bookingDate,
      time: bookingTime,
      mode: selectedMode,
      status: 'Pending'
    };

    onAddBooking(newBooking);
    setSuccessBooking(true);
  };

  // Group message send
  const handleSendGroupMsg = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedGroupMentor || !newGroupMessage) return;

    const mId = selectedGroupMentor.id;
    const currentMsgs = groupMessages[mId] || [];

    setGroupMessages(prev => ({
      ...prev,
      [mId]: [
        ...currentMsgs,
        { sender: 'Adebayo Kunle', text: newGroupMessage, role: 'Student' }
      ]
    }));
    setNewGroupMessage('');

    // Simulate mentor typing reply in 1.5 seconds
    setTimeout(() => {
      setGroupMessages(prev => {
        const ms = prev[mId] || [];
        return {
          ...prev,
          [mId]: [
            ...ms,
            { sender: selectedGroupMentor.name, text: "Excellent point. Let's research more on this in tomorrow class session!", role: 'Mentor' }
          ]
        };
      });
    }, 1200);
  };

  const handleRegisterBootcamp = (id: string, name: string) => {
    setEnrolledBootcamps(prev => [...prev, id]);
    alert(`Successfully registered for bootcamp: ${name}! Check join coordinates in your calendar room.`);
  };

  return (
    <div id="counseling-mentorship" className="max-w-5xl mx-auto p-2 space-y-6 scroll-mt-20">
      
      {/* Dynamic Sub-Navigation Header tab */}
      <div className="flex border-b overflow-x-auto gap-2 scrollbar-none">
        <button
          id="btn-tab-mentors"
          type="button"
          onClick={() => setActiveTab('mentors')}
          className={`py-3 px-4 border-b-2 text-xs font-bold font-button transition-all ${
            activeTab === 'mentors'
              ? 'border-primary text-primary font-black'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          🎓 Mentor Discovery & Groups
        </button>
        <button
          id="btn-tab-counseling"
          type="button"
          onClick={() => setActiveTab('counseling')}
          className={`py-3 px-4 border-b-2 text-xs font-bold font-button transition-all ${
            activeTab === 'counseling'
              ? 'border-primary text-primary font-black'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          🤝 Counseling Scheduling
        </button>
        <button
          id="btn-tab-classes"
          type="button"
          onClick={() => setActiveTab('special_classes')}
          className={`py-3 px-4 border-b-2 text-xs font-bold font-button transition-all ${
            activeTab === 'special_classes'
              ? 'border-primary text-primary font-black'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          ⏰ Special Bootcamp Classes
        </button>
      </div>

      <div className="bg-white/70 backdrop-blur-lg rounded-2xl border border-slate-200/60 p-5 sm:p-6 shadow-md min-h-[400px]">
        
        {/* Tab 1: Mentors and active group chambers */}
        {activeTab === 'mentors' && (
          <div className="space-y-8">
            <div className="space-y-1">
              <h2 className="text-base font-heading font-extrabold text-slate-800 uppercase tracking-widest font-mono flex items-center gap-1.5">
                <Users className="w-5 h-5 text-primary" /> Discover Professional African Mentors
              </h2>
              <p className="text-xs text-gray-500 font-sans">
                Browse certified practitioners across Engineering, Healthcare, Commerce, and Theology. Complete match requests and join cooperative group chats!
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Mentors Catalog list (5 of 12) */}
              <div className="lg:col-span-5 space-y-4">
                {INITIAL_MENTORS.map((men) => (
                  <div
                    key={men.id}
                    id={`mentor-card-${men.id}`}
                    onClick={() => setSelectedGroupMentor(men)}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      selectedGroupMentor?.id === men.id
                        ? 'bg-blue-50/70 backdrop-blur-md border-primary shadow-xs'
                        : 'bg-white/60 backdrop-blur-md hover:bg-white/80 border-slate-200/50'
                    }`}
                  >
                    <div className="flex gap-3">
                      <img
                        src={men.imageUrl}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-full object-cover border flex-shrink-0"
                      />
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <h3 className="font-heading font-extrabold text-xs text-gray-900 leading-tight">
                            {men.name}
                          </h3>
                          <div className="flex items-center text-amber-500 text-[10px] gap-0.5 leading-none">
                            <Star className="fill-amber-500 w-3 h-3" /> {men.rating}
                          </div>
                        </div>
                        <p className="text-[10px] text-primary font-semibold font-sans">{men.title}</p>
                        <span className="inline-block bg-gray-100 text-[9px] text-gray-500 font-mono px-1.5 py-0.5 rounded">
                          {men.category}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Mentors Group Chat Chamber (7 of 12) */}
              <div className="lg:col-span-7">
                {selectedGroupMentor ? (
                  <div className="bg-gray-50 rounded-2xl border border-gray-200 shadow-inner overflow-hidden flex flex-col min-h-[400px]">
                    
                    {/* Header */}
                    <div className="bg-white border-b px-4 py-3.5 flex justify-between items-center">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={selectedGroupMentor.imageUrl}
                          alt=""
                          referrerPolicy="no-referrer"
                          className="w-9 h-9 rounded-full object-cover border"
                        />
                        <div>
                          <h4 className="font-heading font-black text-xs text-gray-900 leading-tight">{selectedGroupMentor.name} Hub</h4>
                          <span className="text-[9px] text-success font-mono font-bold">🟢 ACTIVE STUDY CIRCLE</span>
                        </div>
                      </div>
                      <span className="text-[10px] text-gray-400 font-mono">Available: {selectedGroupMentor.availableDays.slice(0, 1).join(', ')}</span>
                    </div>

                    {/* Messages screen */}
                    <div className="p-4 flex-1 overflow-y-auto space-y-3 font-sans h-[220px]">
                      {(groupMessages[selectedGroupMentor.id] || []).map((msg, index) => {
                        const isStudent = msg.sender === 'Adebayo Kunle';
                        return (
                          <div
                            key={index}
                            className={`max-w-[80%] p-3 rounded-xl border text-xs leading-normal ${
                              isStudent
                                ? 'bg-primary text-white ml-auto border-primary'
                                : 'bg-white text-gray-700 border-gray-200'
                            }`}
                          >
                            <div className="flex items-center gap-1.5 mb-1 text-[9px] opacity-75 font-mono">
                              <strong>{msg.sender}</strong>
                              <span>({msg.role})</span>
                            </div>
                            <p>{msg.text}</p>
                          </div>
                        );
                      })}
                    </div>

                    {/* Input box */}
                    <form onSubmit={handleSendGroupMsg} className="p-3 bg-white border-t flex gap-2">
                      <input
                        id="mentorship-group-input"
                        type="text"
                        placeholder={`Send message to ${selectedGroupMentor.name}'s circle...`}
                        value={newGroupMessage}
                        onChange={(e) => setNewGroupMessage(e.target.value)}
                        className="flex-1 text-xs font-sans p-2 rounded-lg border border-gray-300 focus:ring-1 focus:ring-primary outline-hidden bg-gray-50"
                      />
                      <button
                        id="btn-send-mentorship-msg"
                        type="submit"
                        className="bg-primary hover:bg-opacity-95 text-white font-button text-xs font-bold px-4 py-2 rounded-lg transition-all"
                      >
                        Send
                      </button>
                    </form>

                  </div>
                ) : (
                  <div className="bg-gray-50 border border-dashed rounded-2xl p-10 text-center text-gray-400 text-xs font-sans min-h-[350px] flex flex-col items-center justify-center">
                    <MessageSquare className="w-10 h-10 text-gray-300 mb-2 stroke-1" />
                    Click on any certified mentor on the left column to launch their interactive mentoring group room!
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* Tab 2: Counseling Center Scheduling */}
        {activeTab === 'counseling' && (
          <div className="space-y-8">
            <div className="space-y-1">
              <h2 className="text-base font-heading font-extrabold text-gray-900 uppercase tracking-widest font-mono flex items-center gap-1.5">
                <Users className="w-5 h-5 text-primary" /> Book Consultation & Counsel
              </h2>
              <p className="text-xs text-gray-500 font-sans">
                Schedule a private review with certified African counselors. Book slots for Academic guidance, admission advice or career planning.
              </p>
            </div>

            {successBooking ? (
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center max-w-md mx-auto space-y-4">
                <ShieldCheck className="w-12 h-12 text-success mx-auto" />
                <div className="space-y-1">
                  <h3 className="font-heading font-black text-gray-900 leading-tight">Appointment Lodged!</h3>
                  <p className="text-xs text-gray-500 font-sans leading-relaxed">
                    Our coordination officer will review the booking slot shortly and contact you at your registered email inbox.
                  </p>
                </div>

                <div className="bg-white p-3.5 rounded-xl border inline-block text-left text-xs text-gray-700 w-full space-y-1">
                  <div>Counselor: <strong>{selectedCounselor}</strong></div>
                  <div>Guidance Track: <strong>{selectedType}</strong></div>
                  <div>Date: <strong>{bookingDate} at {bookingTime} ({selectedMode.toUpperCase()} room)</strong></div>
                </div>

                <button
                  id="btn-close-booking-success"
                  type="button"
                  onClick={() => setSuccessBooking(false)}
                  className="bg-primary hover:bg-opacity-95 text-white font-button font-bold text-xs py-2 px-5 rounded-lg shadow-2xs transition-all"
                >
                  Schedule Another Review
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                
                {/* Booking form (7 of 12) */}
                <form onSubmit={handleFormSubmit} className="md:col-span-7 bg-gray-50 p-5 rounded-2xl border border-gray-200 shadow-3xs space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 font-mono">Specialized Counselor</label>
                      <select
                        id="counselor-select"
                        value={selectedCounselor}
                        onChange={(e) => setSelectedCounselor(e.target.value)}
                        className="w-full text-xs font-sans p-2.5 rounded-lg border bg-white border-gray-300 focus:ring-1 focus:ring-primary"
                      >
                        <option>Dr. Yusuf Musa (Dean)</option>
                        <option>Mrs. Bolanle Alao, M.Ed</option>
                        <option>Sheikh Abdullah Yusuf (Islamic Adviser)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 font-mono">Guidance Sector</label>
                      <select
                        id="counseling-type-select"
                        value={selectedType}
                        onChange={(e) => setSelectedType(e.target.value as CounselingType)}
                        className="w-full text-xs font-sans p-2.5 rounded-lg border bg-white border-gray-300 focus:ring-1 focus:ring-primary"
                      >
                        <option value="Academic">Academic Counseling</option>
                        <option value="Career">Career Counseling</option>
                        <option value="Admission">Admission Guidance</option>
                        <option value="Islamic">Islamic Counseling</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 font-mono">Appointment Date</label>
                      <input
                        id="counseling-date"
                        type="date"
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="w-full text-xs font-sans p-2.5 rounded-lg border bg-white border-gray-300 focus:ring-1 focus:ring-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 font-mono">Convenient Time</label>
                      <input
                        id="counseling-time"
                        type="time"
                        value={bookingTime}
                        onChange={(e) => setBookingTime(e.target.value)}
                        className="w-full text-xs font-sans p-2.5 rounded-lg border bg-white border-gray-300 focus:ring-1 focus:ring-primary"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 font-mono">Consultation Mode</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { mode: 'chat', label: '💬 Text Chat', icon: MessageSquare },
                        { mode: 'voice', label: '📞 Audio Call', icon: Phone },
                        { mode: 'video', label: '🎥 Video Meet', icon: Video },
                      ].map((m) => {
                        const MIcon = m.icon;
                        return (
                          <button
                            key={m.mode}
                            id={`btn-mode-${m.mode}`}
                            type="button"
                            onClick={() => setSelectedMode(m.mode as ConsultationMode)}
                            className={`py-3 px-2 rounded-xl text-xs font-bold border font-button transition-all flex flex-col items-center justify-center gap-1 ${
                              selectedMode === m.mode
                                ? 'bg-primary text-white border-primary shadow-xs'
                                : 'bg-white hover:bg-gray-100 text-gray-700 border-gray-200'
                            }`}
                          >
                            <MIcon className="w-4 h-4" />
                            <span>{m.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    id="btn-submit-booking-action"
                    type="submit"
                    className="w-full bg-success hover:bg-emerald-600 font-button font-bold text-white py-3 rounded-xl shadow transition-all"
                  >
                    Confirm Booking Slot
                  </button>
                </form>

                {/* Live ledger listing (5 of 12) */}
                <div className="md:col-span-5 bg-gray-50 border rounded-2xl p-5 border-gray-200 space-y-4">
                  <h3 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">Scheduled consultation sessions</h3>
                  
                  {bookings.length === 0 ? (
                    <div className="py-8 text-center text-gray-400 text-[11px] font-sans">
                      No sessions booked. Use the left form to schedule a private advisory space!
                    </div>
                  ) : (
                    <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                      {bookings.map((bk) => (
                        <div key={bk.id} className="bg-white p-3 rounded-lg border border-gray-200 shadow-2xs flex justify-between items-center text-xs">
                          <div>
                            <span className="bg-primary/10 text-primary font-mono text-[9px] font-bold px-1 rounded uppercase mr-1">
                              {bk.type}
                            </span>
                            <span className="font-bold text-gray-800">{bk.counselorName}</span>
                            <div className="text-[10px] text-gray-400 font-mono mt-0.5">{bk.date} @ {bk.time} ({bk.mode.toUpperCase()})</div>
                          </div>
                          <span className="bg-amber-50 text-amber-800 font-bold font-mono text-[9px] px-1.5 py-0.5 rounded border border-amber-200">
                            {bk.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            )}
          </div>
        )}

        {/* Tab 3: Special classes & bootcamps */}
        {activeTab === 'special_classes' && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h2 className="text-base font-heading font-extrabold text-gray-900 uppercase tracking-widest font-mono flex items-center gap-1.5">
                <Clock className="w-5 h-5 text-primary" /> Intensive Secondary & Tech Bootcamps
              </h2>
              <p className="text-xs text-gray-500 font-sans">
                Join our premium live revision networks. Small groups sessions (5 to 15 students) with dedicated syllabus questions drills.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { id: 'bc_math', name: 'Post-UTME Calculus Intensive Bootcamp', size: '5-15 Students class limit', price: 'Free', dur: 'Daily classes starting June 28' },
                { id: 'bc_figma', name: 'UI/UX Figma Design Challenge Bootcamp', size: 'Small group coaching class', price: 'Free', dur: 'Mondays and Saturdays' },
                { id: 'bc_quran', name: 'Al-Hasanat Tajweed Practical Recitals', size: 'Quran study group circles', price: 'Free', dur: 'Wednesdays and Fridays' },
              ].map((bc) => {
                const isReg = enrolledBootcamps.includes(bc.id);
                return (
                  <div key={bc.id} className="bg-gray-50 rounded-xl border border-gray-200 p-5 flex flex-col justify-between hover:shadow-md transition-all">
                    <div className="space-y-2">
                      <span className="bg-amber-100 text-amber-700 font-mono text-[9px] font-bold px-1.5 py-0.5 rounded">
                        EXAM BOOTCAMP
                      </span>
                      <h3 className="font-heading font-extrabold text-xs text-gray-900 leading-normal">{bc.name}</h3>
                      <p className="text-[10px] text-gray-400 font-mono">{bc.size} | {bc.dur}</p>
                    </div>
                    <div className="pt-4 border-t border-gray-100 mt-4 flex items-center justify-between">
                      <span className="font-bold text-success text-xs font-mono">{bc.price}</span>
                      <button
                        id={`btn-reg-${bc.id}`}
                        type="button"
                        onClick={() => handleRegisterBootcamp(bc.id, bc.name)}
                        disabled={isReg}
                        className={`text-xs font-button font-bold py-1.5 px-3 rounded-lg transition-all ${
                          isReg ? 'bg-gray-200 text-gray-400 border-none' : 'bg-primary hover:bg-opacity-95 text-white shadow-3xs'
                        }`}
                      >
                        {isReg ? 'Registered' : 'Register Now'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
