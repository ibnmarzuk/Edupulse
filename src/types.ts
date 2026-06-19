/**
 * EduPulse System TypeScript Definitions
 */

export type UserRole = 'student' | 'tutor' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  profileImage?: string;
  bio?: string;
  enrolledCourses?: string[]; // Course IDs
  skillsCompleted?: string[]; // IT Skill certifications
  currentStreak?: number; // Learning days streak
}

export type CourseCategory = 'Science' | 'Arts' | 'Commercial' | 'IT Skills' | 'Islamic Studies';

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  isCompleted: boolean;
  videoUrl?: string; // Simulated video
  pdfUrl?: string; // Simulated pdf
  assignmentContent?: string;
}

export interface Course {
  id: string;
  title: string;
  category: CourseCategory;
  tutorName: string;
  description: string;
  longDescription?: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  enrolledCount: number;
  rating: number;
  duration: string;
  lessons: Lesson[];
  thumbnailUrl?: string;
}

export type ExamType = 'WAEC' | 'JAMB' | 'NECO' | 'Post-UTME';

export interface CBTQuestion {
  id: string;
  examType: ExamType;
  subject: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  topic: string;
}

export interface ExamAttempt {
  id: string;
  examType: ExamType;
  subject: string;
  score: number;
  totalQuestions: number;
  date: string;
  weakAreas: string[];
  improvements: string[];
}

export type ConsultationMode = 'chat' | 'voice' | 'video';
export type CounselingType = 'Academic' | 'Career' | 'Admission' | 'Islamic';

export interface CounselingBooking {
  id: string;
  studentId: string;
  studentName: string;
  counselorName: string;
  type: CounselingType;
  date: string;
  time: string;
  mode: ConsultationMode;
  status: 'Pending' | 'Approved' | 'Completed';
}

export interface Mentor {
  id: string;
  name: string;
  title: string;
  category: string;
  imageUrl: string;
  rating: number;
  bio: string;
  studentsCount: number;
  availableDays: string[];
}

export interface LiveSession {
  id: string;
  title: string;
  tutorName: string;
  subject: string;
  dateTime: string;
  platform: 'Zoom' | 'Google Meet' | 'Microsoft Teams';
  joinUrl: string;
  duration: string;
  attendanceLogged?: boolean;
}

export interface ForumPost {
  id: string;
  title: string;
  content: string;
  authorName: string;
  authorRole: string;
  category: 'Academics' | 'JAMB' | 'Scholarships' | 'University Life' | 'Islamic Discussions' | 'IT & Design';
  likes: number;
  repliesCount: number;
  date: string;
  replies: ForumReply[];
}

export interface ForumReply {
  id: string;
  content: string;
  authorName: string;
  authorRole: string;
  date: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  type: 'E-book' | 'Note' | 'Past Question' | 'Template' | 'Research';
  subject: string;
  examType?: ExamType;
  fileSize: string;
  downloads: number;
}

export interface FormApplication {
  id: string;
  formType: 'Admission' | 'Scholarship' | 'Tutor' | 'Volunteer' | 'Event';
  applicantName: string;
  email: string;
  details: Record<string, string>;
  submittedDate: string;
  status: 'Submitted' | 'Under Review' | 'Approved' | 'Declined';
}
