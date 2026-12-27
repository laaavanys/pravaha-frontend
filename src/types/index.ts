// User Types
export type UserRole = 'student' | 'faculty' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  avatar?: string;
  initials: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Student Types
export interface Student {
  id: string;
  name: string;
  email: string;
  rollNumber: string;
  department: string;
  semester: number;
  year: number;
  avatar?: string;
  initials: string;
  phone?: string;
  githubUsername?: string;
  codeforcesHandle?: string;
  wakatimeUsername?: string;
  mentor?: string;
  enrolledDate: string;
  overallScore: number;
  assignmentCompletion: number;
  codingActivity: number;
  streak: number;
  xp: number;
  level: number;
  leaderboardRank: number;
  supportStatus: 'good' | 'monitor' | 'needs-support';
  engagementScore: number;
}

// Academic Types
export interface Subject {
  id: string;
  name: string;
  code: string;
  credits: number;
  marks?: number;
  maxMarks: number;
  grade?: string;
  attendance?: number;
}

export interface Semester {
  id: string;
  number: number;
  year: number;
  gpa?: number;
  sgpa?: number;
  subjects: Subject[];
  percentage: number;
  rank?: number;
}

export interface ExamResult {
  id: string;
  examName: string;
  semester: number;
  date: string;
  percentage: number;
  rank?: number;
}

// Assignment Types
export type AssignmentStatus = 'pending' | 'submitted' | 'reviewed' | 'overdue';
export type AssignmentPriority = 'low' | 'medium' | 'high';

export interface Assignment {
  id: string;
  title: string;
  subject: string;
  subjectCode?: string;
  faculty: string;
  facultyId: string;
  description: string;
  deadline: string;
  createdAt: string;
  maxMarks: number;
  priority: AssignmentPriority;
  attachments?: string[];
  status: AssignmentStatus;
  submittedAt?: string;
  marks?: number;
  feedback?: string;
  submissionNote?: string;
  submissionFile?: string;
}

export interface Submission {
  id: string;
  assignmentId: string;
  studentId: string;
  studentName: string;
  submittedAt: string;
  status: AssignmentStatus;
  marks?: number;
  feedback?: string;
  file?: string;
  notes?: string;
}

// Coding Activity Types
export interface GitHubActivity {
  connected: boolean;
  username?: string;
  lastSynced?: string;
  repos: number;
  commits: number;
  pullRequests: number;
  stars: number;
  contributions: number[][];
}

export interface CodeforcesActivity {
  connected: boolean;
  handle?: string;
  lastSynced?: string;
  rating: number;
  maxRating: number;
  rank: string;
  problemsSolved: number;
  contestsParticipated: number;
  recentProblems: { name: string; difficulty: string; result: string; date: string }[];
}

export interface WakaTimeActivity {
  connected: boolean;
  username?: string;
  lastSynced?: string;
  totalHours: number;
  weeklyHours: number;
  languages: { name: string; percent: number; hours: number }[];
  dailyActivity: { date: string; seconds: number }[];
}

export interface CodingActivity {
  studentId: string;
  github: GitHubActivity;
  codeforces: CodeforcesActivity;
  wakatime: WakaTimeActivity;
  weeklyActivity: { day: string; commits: number; problems: number; hours: number }[];
}

// Gamification Types
export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: import('../components/AppIcon').IconName;
  color: string;
  unlockedAt?: string;
  unlocked: boolean;
  xpReward: number;
  criteria: string;
}

export interface LeaderboardEntry {
  rank: number;
  studentId: string;
  studentName: string;
  semester: number;
  department: string;
  xp: number;
  streak: number;
  badges: number;
  level: number;
  initials: string;
}

export interface XPHistory {
  date: string;
  xp: number;
  reason: string;
  type: 'assignment' | 'streak' | 'coding' | 'academic' | 'badge';
}

// Mentorship Types
export interface Mentor {
  id: string;
  name: string;
  email: string;
  department: string;
  designation: string;
  experience: number;
  skills: string[];
  careerPaths: string[];
  availability: string;
  bio: string;
  initials: string;
  rating: number;
  studentsAssigned: number;
  linkedIn?: string;
}

export interface MentoringSession {
  id: string;
  mentorId: string;
  mentorName: string;
  studentId: string;
  scheduledAt: string;
  duration: number;
  status: 'scheduled' | 'completed' | 'cancelled';
  notes?: string;
  platform: string;
}

// Interview Experience Types
export interface InterviewExperience {
  id: string;
  company: string;
  role: string;
  year: number;
  semester: number;
  difficulty: 'easy' | 'medium' | 'hard';
  type: 'internship' | 'placement' | 'off-campus';
  rounds: InterviewRound[];
  summary: string;
  preparationTips: string[];
  outcome: 'selected' | 'rejected' | 'waitlisted';
  sharedBy: string;
  tags: string[];
  upvotes: number;
}

export interface InterviewRound {
  name: string;
  description: string;
  duration?: number;
  type: 'technical' | 'hr' | 'aptitude' | 'coding' | 'case-study';
}

// Notification Types
export type NotificationType = 
  | 'assignment-deadline' 
  | 'assignment-evaluated' 
  | 'mentor-request' 
  | 'mentor-response' 
  | 'achievement' 
  | 'announcement' 
  | 'system';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
  actionUrl?: string;
  metadata?: Record<string, unknown>;
}

// Faculty Types
export interface Faculty {
  id: string;
  name: string;
  email: string;
  department: string;
  designation: string;
  subjects: string[];
  experience: number;
  initials: string;
  studentsCount: number;
  assignmentsPending: number;
}

// Insight Types
export interface StudentInsight {
  studentId: string;
  indicators: SupportIndicator[];
  aiGuidance: string;
  generatedAt: string;
}

export interface SupportIndicator {
  type: 'assignment' | 'academic' | 'engagement' | 'coding' | 'attendance';
  label: string;
  severity: 'low' | 'medium' | 'high';
  reason: string;
  value: number;
  threshold: number;
  recommendation: string;
}

// Admin Types
export interface SystemConfig {
  academicThresholds: {
    goodAbove: number;
    monitorBelow: number;
    criticalBelow: number;
  };
  assignmentThresholds: {
    completionTarget: number;
    overdueWarning: number;
  };
  engagementThresholds: {
    activeAbove: number;
    lowBelow: number;
  };
  xpRules: {
    assignmentSubmit: number;
    assignmentOnTime: number;
    codingProblem: number;
    streakDay: number;
    mentorSession: number;
  };
  leaderboard: {
    updateFrequency: string;
    topN: number;
    filters: string[];
  };
}

// Chart Data Types
export interface ChartDataPoint {
  name: string;
  value: number;
  [key: string]: string | number;
}

// AI Chat Types
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  isLoading?: boolean;
}
