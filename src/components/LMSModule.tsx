import { useState, DragEvent, ChangeEvent, FormEvent } from 'react';
import { BookOpen, Video, FileText, CheckCircle, Play, ChevronRight, Bookmark, ArrowRight, Star, HelpCircle, FileDown, UploadCloud } from 'lucide-react';
import { Course, CourseCategory, Lesson } from '../types';
import { INITIAL_COURSES } from '../data';

interface LMSModuleProps {
  enrolledCourseIds: string[];
  onEnrollInCourse: (courseId: string) => void;
  onCompleteLesson: (courseId: string, lessonId: string) => void;
}

export default function LMSModule({ enrolledCourseIds, onEnrollInCourse, onCompleteLesson }: LMSModuleProps) {
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory | 'All'>('All');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(INITIAL_COURSES[0]);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(INITIAL_COURSES[0]?.lessons[0] || null);
  
  // Assignment form states
  const [assignmentText, setAssignmentText] = useState('');
  const [submittedAssignment, setSubmittedAssignment] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [attachedFile, setAttachedFile] = useState<string | null>(null);

  // Filter courses in catalog
  const filteredCourses = selectedCategory === 'All'
    ? INITIAL_COURSES
    : INITIAL_COURSES.filter(c => c.category === selectedCategory);

  const handleCourseSelect = (course: Course) => {
    setSelectedCourse(course);
    setActiveLesson(course.lessons[0] || null);
    setSubmittedAssignment(false);
    setAssignmentText('');
    setAttachedFile(null);
  };

  const handleLessonSelect = (lesson: Lesson) => {
    setActiveLesson(lesson);
    setSubmittedAssignment(false);
    setAssignmentText('');
    setAttachedFile(null);
  };

  // Drag and Drop simulation
  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setAttachedFile(e.dataTransfer.files[0].name);
    }
  };

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAttachedFile(e.target.files[0].name);
    }
  };

  const handleSubmitAssignment = (e: FormEvent) => {
    e.preventDefault();
    if (!assignmentText && !attachedFile) {
      alert("Please compose some draft text or upload a solution file!");
      return;
    }
    setSubmittedAssignment(true);
  };

  return (
    <div id="lms-courses-hub" className="max-w-6xl mx-auto p-2 space-y-8 scroll-mt-20">
      
      {/* Category Selection Filter Bar */}
      <div className="flex flex-wrap gap-2 justify-center bg-slate-50/50 backdrop-blur-md p-2.5 rounded-xl border border-slate-200/50">
        {(['All', 'Science', 'Arts', 'Commercial', 'IT Skills', 'Islamic Studies'] as const).map((cat) => (
          <button
            key={cat}
            id={`filter-cat-${cat.replace(/\s+/g, '-')}`}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`py-2 px-4 rounded-lg text-xs font-bold font-button transition-all ${
              selectedCategory === cat
                ? 'bg-primary text-white shadow-xs'
                : 'bg-white hover:bg-gray-100 text-gray-705 border border-gray-200'
            }`}
          >
            {cat === 'All' ? '🌐 All Syllabi' : cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Catalog List / Course grid Column (4 of 12) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-heading font-extrabold text-slate-800 uppercase tracking-wider font-mono">
              Available Courses ({filteredCourses.length})
            </h2>
          </div>

          <div className="space-y-3 max-h-[550px] overflow-y-auto pr-1">
            {filteredCourses.map((course) => {
              const isSelected = selectedCourse?.id === course.id;
              const isEnrolled = enrolledCourseIds.includes(course.id);
              
              return (
                <div
                  key={course.id}
                  id={`course-card-${course.id}`}
                  onClick={() => handleCourseSelect(course)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-blue-50/70 backdrop-blur-md border-primary shadow-sm'
                      : 'bg-white/60 backdrop-blur-md hover:bg-white/80 border-slate-200/50 shadow-2xs'
                  }`}
                >
                  <div className="flex gap-3">
                    {course.thumbnailUrl && (
                      <img
                        src={course.thumbnailUrl}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-14 h-14 rounded-lg object-cover bg-gray-100 border flex-shrink-0"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="bg-primary/10 text-primary font-mono text-[9px] font-bold px-1.5 py-0.5 rounded">
                          {course.category}
                        </span>
                        <span className="text-[10px] text-gray-400 font-mono">
                          {course.level}
                        </span>
                        {isEnrolled && (
                          <span className="bg-emerald-50 text-emerald-800 font-sans text-[10px] px-1.5 py-0.3 rounded border border-emerald-200 font-medium">
                            Enrolled
                          </span>
                        )}
                      </div>
                      
                      <h3 className="font-heading font-bold text-xs sm:text-sm text-gray-950 mt-1 lines-clamp-1 truncate">
                        {course.title}
                      </h3>
                      
                      <p className="text-[11px] text-gray-500 mt-0.5 font-sans line-clamp-1 truncate">
                        Tutor: {course.tutorName}
                      </p>
                      
                      <div className="flex items-center gap-3 mt-2 text-[10px] font-mono text-gray-400">
                        <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" /> {course.lessons.length} topics</span>
                        <span className="flex items-center gap-0.5 text-amber-500"><Star className="fill-amber-500 w-3 h-3" /> {course.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Course Work Room (7 of 12) */}
        <div className="lg:col-span-7">
          {selectedCourse ? (
            <div className="bg-white/75 backdrop-blur-lg rounded-2xl border border-slate-200/60 shadow-md overflow-hidden">
              
              {/* Course Title Board */}
              <div className="bg-gradient-to-r from-gray-900 to-primary p-6 text-white">
                <span className="bg-success text-white font-mono text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider">
                  {selectedCourse.category} SYLLABUS
                </span>
                <h1 className="font-heading text-lg sm:text-xl font-bold mt-2 leading-tight">
                  {selectedCourse.title}
                </h1>
                <p className="text-gray-300 font-sans text-xs mt-1.5 leading-relaxed">
                  {selectedCourse.description}
                </p>
                <div className="flex flex-wrap items-center gap-4 mt-4 font-mono text-xs border-t border-white/10 pt-3">
                  <span className="text-blue-200">Tutor: <strong className="text-white font-sans">{selectedCourse.tutorName}</strong></span>
                  <span className="text-blue-200">Length: <strong className="text-white font-sans">{selectedCourse.duration}</strong></span>
                </div>
              </div>

              {/* Enrollment Wall */}
              {!enrolledCourseIds.includes(selectedCourse.id) ? (
                <div className="p-8 text-center space-y-4">
                  <Bookmark className="w-10 h-10 text-primary mx-auto" strokeWidth={1.5} />
                  <div className="space-y-1">
                    <h2 className="font-heading font-black text-gray-900 text-sm sm:text-base">Enrollment Required</h2>
                    <p className="text-xs text-gray-500 max-w-sm mx-auto font-sans">
                      Gain unlimited access to study files, practice video modules, assignments checklists, and direct mentor groups.
                    </p>
                  </div>
                  <button
                    id={`btn-enroll-${selectedCourse.id}`}
                    type="button"
                    onClick={() => onEnrollInCourse(selectedCourse.id)}
                    className="bg-primary hover:bg-opacity-95 text-white font-button font-bold text-xs py-2.5 px-6 rounded-xl shadow transition-all hover:-translate-y-0.5 inline-flex items-center gap-1"
                  >
                    Enroll in Course Now <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
                  
                  {/* Topic Layout Navigation list */}
                  <div className="md:col-span-5 space-y-3">
                    <h3 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider mb-2">Syllabus Outline</h3>
                    <div className="space-y-1.5 max-h-[350px] overflow-y-auto">
                      {selectedCourse.lessons.map((les, lIndex) => {
                        const isActive = activeLesson?.id === les.id;
                        const isDone = les.isCompleted;
                        return (
                          <button
                            key={les.id}
                            id={`btn-lesson-${les.id}`}
                            type="button"
                            onClick={() => handleLessonSelect(les)}
                            className={`w-full text-left p-2.5 rounded-lg border text-xs flex items-center justify-between transition-all ${
                              isActive
                                ? 'bg-primary text-white border-primary shadow-xs'
                                : 'bg-white hover:bg-gray-50 text-gray-700 border-gray-100'
                            }`}
                          >
                            <span className="truncate pr-1">
                              {lIndex + 1}. {les.title}
                            </span>
                            {isDone ? (
                              <CheckCircle className="w-3.5 h-3.5 text-success flex-shrink-0" />
                            ) : (
                              <ChevronRight className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-gray-400'} flex-shrink-0`} />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Active Lesson Sandbox Panel */}
                  <div className="md:col-span-7 space-y-4">
                    {activeLesson ? (
                      <div className="space-y-4">
                        <div className="flex justify-between items-center bg-gray-50 p-2.5 rounded-lg border border-gray-200">
                          <span className="font-mono text-[10px] text-gray-500 font-bold uppercase">Topic Classroom</span>
                          <span className="text-[10px] font-mono text-gray-500">{activeLesson.duration}</span>
                        </div>
                        
                        <h4 className="font-heading font-extrabold text-sm text-gray-900">{activeLesson.title}</h4>

                        {/* Interactive Lecture Sandbox */}
                        {activeLesson.videoUrl ? (
                          <div className="space-y-2">
                            <span className="text-[10px] font-mono font-bold text-gray-400 block uppercase tracking-wider">Video Lecture Module</span>
                            <div className="bg-black rounded-lg overflow-hidden border border-gray-800 relative group aspect-video">
                              {/* Actual playable HTML video */}
                              <video
                                key={activeLesson.id}
                                src={activeLesson.videoUrl}
                                controls
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <span className="text-[10px] text-gray-400 block italic">Requires HTML5 playback support. Play, pause, or adjust speed controls.</span>
                          </div>
                        ) : (
                          <div className="p-6 bg-blue-50/50 rounded-xl border border-blue-100 flex flex-col items-center justify-center text-center space-y-2">
                            <Video className="w-8 h-8 text-primary stroke-1" />
                            <p className="text-xs font-medium text-gray-700">Audio/Slide Presentation format</p>
                            <p className="text-[11px] text-gray-400 leading-normal max-w-xs font-sans">Toggle down resources, notes, or join upcoming scheduled live coaching classes.</p>
                          </div>
                        )}

                        {/* Interactive PDFs/Notes downloads */}
                        {activeLesson.pdfUrl ? (
                          <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <FileText className="w-4 h-4 text-rose-500" />
                              <div>
                                <span className="font-mono text-[9px] text-gray-400 block font-bold">RESOURCE FILE</span>
                                <span className="text-xs font-medium text-gray-800 font-sans">{activeLesson.pdfUrl}</span>
                              </div>
                            </div>
                            <a
                              href="#"
                              onClick={(e) => { e.preventDefault(); alert(`Downloading study file: ${activeLesson.pdfUrl}`); }}
                              className="bg-white border border-gray-200 text-gray-600 hover:bg-gray-100 p-2 rounded-md font-mono text-[10px] flex items-center gap-1 shadow-2xs font-bold transition-all"
                            >
                              <FileDown className="w-3.5 h-3.5 text-primary" /> Download PDF
                            </a>
                          </div>
                        ) : (
                          <div className="text-[11px] text-gray-400 italic">No direct reference sheet uploaded. Complete lecture and review core textbook items in Resources center.</div>
                        )}

                        {/* Completed Status Trigger */}
                        <div className="pt-3 border-t flex flex-wrap gap-2 items-center justify-between">
                          <button
                            id="btn-toggle-completed"
                            type="button"
                            onClick={() => onCompleteLesson(selectedCourse.id, activeLesson.id)}
                            className={`px-4 py-2 text-xs rounded-lg font-button font-bold flex items-center gap-1.5 shadow-2xs transition-all ${
                              activeLesson.isCompleted
                                ? 'bg-success text-white'
                                : 'bg-gray-900 text-white hover:bg-gray-800'
                            }`}
                          >
                            <CheckCircle className="w-4 h-4" />
                            {activeLesson.isCompleted ? 'Marked Completed' : 'Mark Topic Completed'}
                          </button>
                        </div>

                        {/* Interactive Assignment Submit section */}
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-3 mt-4">
                          <div className="flex justify-between items-center">
                            <span className="font-mono text-[10px] text-gray-500 font-bold uppercase">Workplace Challenge Task</span>
                            <span className="bg-amber-100 text-amber-700 font-mono text-[9px] font-bold px-1.5 py-0.5 rounded">REQUIRED</span>
                          </div>
                          
                          <p className="text-xs text-gray-600 font-sans leading-relaxed">
                            <strong>Task Description:</strong> Write out custom notes solving core review questions, or upload a code repository file.
                          </p>

                          {submittedAssignment ? (
                            <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-lg flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-emerald-600" />
                              <span>Your solution files have been uploaded for tutor audit review.</span>
                            </div>
                          ) : (
                            <form onSubmit={handleSubmitAssignment} className="space-y-3">
                              <textarea
                                id="assignment-notes"
                                placeholder="Type your answers here or drag and drop homework sheets below..."
                                value={assignmentText}
                                onChange={(e) => setAssignmentText(e.target.value)}
                                className="w-full text-xs font-sans p-2.5 rounded-lg border bg-white border-gray-300 focus:ring-1 focus:ring-primary min-h-[70px] outline-hidden"
                              />

                              {/* Drag and Drop File Upload Area */}
                              <div
                                id="drag-drop-area"
                                onDragOver={handleDragOver}
                                onDragLeave={handleDragLeave}
                                onDrop={handleDrop}
                                onClick={() => document.getElementById('assignment-file-input')?.click()}
                                className={`text-center p-4 rounded-lg border-2 border-dashed cursor-pointer transition-all ${
                                  isDragging
                                    ? 'border-primary bg-blue-50 text-primary'
                                    : attachedFile
                                    ? 'border-success bg-emerald-50/50 text-emerald-800'
                                    : 'border-gray-300 hover:bg-gray-100 text-gray-500'
                                }`}
                              >
                                <input
                                  id="assignment-file-input"
                                  type="file"
                                  className="hidden"
                                  onChange={handleFileSelect}
                                />
                                <UploadCloud className={`w-6 h-6 mx-auto mb-1 ${attachedFile ? 'text-success' : 'text-gray-400'}`} />
                                <p className="text-[11px] font-medium font-sans">
                                  {attachedFile ? `Attached: ${attachedFile}` : 'Drag & drop solution file (PDF, TXT, PNG) or click to browse'}
                                </p>
                              </div>

                              <button
                                id="btn-submit-assignment"
                                type="submit"
                                className="w-full bg-primary hover:bg-opacity-95 text-white font-button font-bold text-xs py-2 rounded-lg shadow-2xs transition-all"
                              >
                                Upload & Grade Solution
                              </button>
                            </form>
                          )}
                        </div>

                      </div>
                    ) : (
                      <div className="text-center py-10 text-gray-400 text-xs font-sans">
                        <HelpCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                        <p>No studies activated. Click an outline topic to begin learning!</p>
                      </div>
                    )}
                  </div>

                </div>
              )}

            </div>
          ) : (
            <div className="bg-gray-50 border border-dashed rounded-2xl p-12 text-center text-gray-400 text-xs font-sans">
              Click any syllabus course from the left catalog panel to populate studies.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
