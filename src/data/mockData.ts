import type {
  Student, Assignment, CodingActivity, Mentor, InterviewExperience,
  Notification, Badge, LeaderboardEntry, Faculty, Semester, ExamResult,
  XPHistory, MentoringSession, SystemConfig
} from '../types';

// ===== STUDENTS =====
export const students: Student[] = [
  {
    id: 's1', name: 'Lavanya Sharma', email: 'lavanya.sharma@college.edu',
    rollNumber: 'CS2021001', department: 'Computer Science', semester: 6, year: 3,
    initials: 'LS', phone: '+91 9876543210', githubUsername: 'lavanya-dev',
    codeforcesHandle: 'lavanya_cf', wakatimeUsername: 'lavanya',
    mentor: 'm1', enrolledDate: '2021-08-01',
    overallScore: 82, assignmentCompletion: 90, codingActivity: 74, streak: 12,
    xp: 4250, level: 8, leaderboardRank: 3, supportStatus: 'good', engagementScore: 85
  },
  {
    id: 's2', name: 'Rahul Verma', email: 'rahul.verma@college.edu',
    rollNumber: 'CS2021002', department: 'Computer Science', semester: 6, year: 3,
    initials: 'RV', phone: '+91 9876543211', githubUsername: 'rahul-codes',
    codeforcesHandle: 'rahul_v', mentor: 'm2', enrolledDate: '2021-08-01',
    overallScore: 68, assignmentCompletion: 55, codingActivity: 48, streak: 3,
    xp: 2100, level: 5, leaderboardRank: 12, supportStatus: 'monitor', engagementScore: 55
  },
  {
    id: 's3', name: 'Priya Nair', email: 'priya.nair@college.edu',
    rollNumber: 'CS2021003', department: 'Computer Science', semester: 6, year: 3,
    initials: 'PN', githubUsername: 'priya-dev', mentor: 'm1', enrolledDate: '2021-08-01',
    overallScore: 91, assignmentCompletion: 95, codingActivity: 88, streak: 21,
    xp: 6800, level: 12, leaderboardRank: 1, supportStatus: 'good', engagementScore: 95
  },
  {
    id: 's4', name: 'Arjun Mehta', email: 'arjun.mehta@college.edu',
    rollNumber: 'CS2021004', department: 'Computer Science', semester: 6, year: 3,
    initials: 'AM', mentor: 'm3', enrolledDate: '2021-08-01',
    overallScore: 52, assignmentCompletion: 40, codingActivity: 30, streak: 0,
    xp: 890, level: 2, leaderboardRank: 28, supportStatus: 'needs-support', engagementScore: 30
  },
  {
    id: 's5', name: 'Sneha Iyer', email: 'sneha.iyer@college.edu',
    rollNumber: 'IT2021001', department: 'Information Technology', semester: 6, year: 3,
    initials: 'SI', githubUsername: 'sneha-it', codeforcesHandle: 'sneha_cf',
    mentor: 'm2', enrolledDate: '2021-08-01',
    overallScore: 78, assignmentCompletion: 80, codingActivity: 65, streak: 8,
    xp: 3400, level: 7, leaderboardRank: 6, supportStatus: 'good', engagementScore: 75
  },
  {
    id: 's6', name: 'Kiran Patel', email: 'kiran.patel@college.edu',
    rollNumber: 'CS2021005', department: 'Computer Science', semester: 4, year: 2,
    initials: 'KP', mentor: 'm1', enrolledDate: '2022-08-01',
    overallScore: 74, assignmentCompletion: 70, codingActivity: 55, streak: 5,
    xp: 2750, level: 6, leaderboardRank: 9, supportStatus: 'monitor', engagementScore: 65
  },
  {
    id: 's7', name: 'Divya Krishnan', email: 'divya.k@college.edu',
    rollNumber: 'CS2021006', department: 'Computer Science', semester: 6, year: 3,
    initials: 'DK', githubUsername: 'divya-k', mentor: 'm3', enrolledDate: '2021-08-01',
    overallScore: 85, assignmentCompletion: 88, codingActivity: 79, streak: 14,
    xp: 5100, level: 10, leaderboardRank: 2, supportStatus: 'good', engagementScore: 88
  },
  {
    id: 's8', name: 'Rohan Das', email: 'rohan.das@college.edu',
    rollNumber: 'IT2021002', department: 'Information Technology', semester: 4, year: 2,
    initials: 'RD', mentor: 'm2', enrolledDate: '2022-08-01',
    overallScore: 61, assignmentCompletion: 58, codingActivity: 42, streak: 2,
    xp: 1450, level: 3, leaderboardRank: 19, supportStatus: 'monitor', engagementScore: 48
  },
];

// ===== SEMESTERS (for student s1 - Lavanya) =====
export const semesters: Semester[] = [
  {
    id: 'sem1', number: 1, year: 2021, percentage: 79, sgpa: 7.9,
    subjects: [
      { id: 'sub1', name: 'Engineering Mathematics I', code: 'MA101', credits: 4, marks: 78, maxMarks: 100, grade: 'B+', attendance: 85 },
      { id: 'sub2', name: 'Programming Fundamentals', code: 'CS101', credits: 4, marks: 88, maxMarks: 100, grade: 'A', attendance: 92 },
      { id: 'sub3', name: 'Digital Electronics', code: 'EC101', credits: 3, marks: 72, maxMarks: 100, grade: 'B', attendance: 88 },
      { id: 'sub4', name: 'Communication Skills', code: 'HS101', credits: 2, marks: 80, maxMarks: 100, grade: 'A', attendance: 95 },
    ]
  },
  {
    id: 'sem2', number: 2, year: 2022, percentage: 83, sgpa: 8.3,
    subjects: [
      { id: 'sub5', name: 'Engineering Mathematics II', code: 'MA102', credits: 4, marks: 82, maxMarks: 100, grade: 'A', attendance: 90 },
      { id: 'sub6', name: 'Data Structures', code: 'CS102', credits: 4, marks: 91, maxMarks: 100, grade: 'O', attendance: 94 },
      { id: 'sub7', name: 'Object Oriented Programming', code: 'CS103', credits: 4, marks: 85, maxMarks: 100, grade: 'A', attendance: 91 },
      { id: 'sub8', name: 'Computer Organization', code: 'CS104', credits: 3, marks: 75, maxMarks: 100, grade: 'B+', attendance: 87 },
    ]
  },
  {
    id: 'sem3', number: 3, year: 2022, percentage: 80, sgpa: 8.0,
    subjects: [
      { id: 'sub9', name: 'Algorithms', code: 'CS201', credits: 4, marks: 83, maxMarks: 100, grade: 'A', attendance: 88 },
      { id: 'sub10', name: 'Database Management Systems', code: 'CS202', credits: 4, marks: 78, maxMarks: 100, grade: 'B+', attendance: 92 },
      { id: 'sub11', name: 'Operating Systems', code: 'CS203', credits: 4, marks: 80, maxMarks: 100, grade: 'A', attendance: 85 },
      { id: 'sub12', name: 'Discrete Mathematics', code: 'MA201', credits: 3, marks: 76, maxMarks: 100, grade: 'B+', attendance: 90 },
    ]
  },
  {
    id: 'sem4', number: 4, year: 2023, percentage: 85, sgpa: 8.5,
    subjects: [
      { id: 'sub13', name: 'Computer Networks', code: 'CS301', credits: 4, marks: 87, maxMarks: 100, grade: 'A', attendance: 93 },
      { id: 'sub14', name: 'Software Engineering', code: 'CS302', credits: 4, marks: 84, maxMarks: 100, grade: 'A', attendance: 89 },
      { id: 'sub15', name: 'Theory of Computation', code: 'CS303', credits: 4, marks: 82, maxMarks: 100, grade: 'A', attendance: 91 },
      { id: 'sub16', name: 'Web Technologies', code: 'CS304', credits: 3, marks: 90, maxMarks: 100, grade: 'O', attendance: 95 },
    ]
  },
  {
    id: 'sem5', number: 5, year: 2023, percentage: 81, sgpa: 8.1,
    subjects: [
      { id: 'sub17', name: 'Machine Learning', code: 'CS401', credits: 4, marks: 83, maxMarks: 100, grade: 'A', attendance: 88 },
      { id: 'sub18', name: 'Cloud Computing', code: 'CS402', credits: 3, marks: 79, maxMarks: 100, grade: 'B+', attendance: 85 },
      { id: 'sub19', name: 'Information Security', code: 'CS403', credits: 4, marks: 80, maxMarks: 100, grade: 'A', attendance: 90 },
      { id: 'sub20', name: 'Mobile Application Dev', code: 'CS404', credits: 3, marks: 82, maxMarks: 100, grade: 'A', attendance: 92 },
    ]
  },
  {
    id: 'sem6', number: 6, year: 2024, percentage: 82, sgpa: 8.2,
    subjects: [
      { id: 'sub21', name: 'Compiler Design', code: 'CS501', credits: 4, marks: 80, maxMarks: 100, grade: 'A', attendance: 89 },
      { id: 'sub22', name: 'Distributed Systems', code: 'CS502', credits: 4, marks: 84, maxMarks: 100, grade: 'A', attendance: 91 },
      { id: 'sub23', name: 'Deep Learning', code: 'CS503', credits: 3, marks: 82, maxMarks: 100, grade: 'A', attendance: 88 },
      { id: 'sub24', name: 'Mega Project', code: 'CS504', credits: 6, marks: 85, maxMarks: 100, grade: 'A', attendance: 95 },
    ]
  }
];

export const examResults: ExamResult[] = [
  { id: 'e1', examName: 'Mid-Term I', semester: 6, date: '2024-02-15', percentage: 79 },
  { id: 'e2', examName: 'Mid-Term II', semester: 6, date: '2024-03-20', percentage: 84 },
  { id: 'e3', examName: 'End-Sem (Sem 5)', semester: 5, date: '2023-11-30', percentage: 81 },
  { id: 'e4', examName: 'End-Sem (Sem 4)', semester: 4, date: '2023-05-15', percentage: 85 },
  { id: 'e5', examName: 'End-Sem (Sem 3)', semester: 3, date: '2022-11-28', percentage: 80 },
  { id: 'e6', examName: 'End-Sem (Sem 2)', semester: 2, date: '2022-05-20', percentage: 83 },
];

// ===== ASSIGNMENTS =====
export const assignments: Assignment[] = [
  {
    id: 'a1', title: 'Implement a Binary Search Tree with AVL Rotations',
    subject: 'Algorithms', subjectCode: 'CS201', faculty: 'Dr. Ramesh Kumar', facultyId: 'f1',
    description: 'Implement a complete AVL Tree data structure with all balancing operations. Include insert, delete, search, and traversal methods. Provide time complexity analysis for each operation.',
    deadline: '2024-11-05T23:59:00', createdAt: '2024-10-20T10:00:00',
    maxMarks: 100, priority: 'high', status: 'pending'
  },
  {
    id: 'a2', title: 'REST API Design with FastAPI',
    subject: 'Web Technologies', subjectCode: 'CS304', faculty: 'Prof. Anita Singh', facultyId: 'f2',
    description: 'Design and implement a RESTful API for a library management system using FastAPI. Include CRUD operations, authentication, and proper error handling.',
    deadline: '2024-11-10T23:59:00', createdAt: '2024-10-22T09:00:00',
    maxMarks: 100, priority: 'medium', status: 'submitted',
    submittedAt: '2024-10-28T14:30:00', marks: undefined, feedback: undefined
  },
  {
    id: 'a3', title: 'Neural Network from Scratch',
    subject: 'Deep Learning', subjectCode: 'CS503', faculty: 'Dr. Priya Menon', facultyId: 'f3',
    description: 'Implement a feedforward neural network from scratch using NumPy. Train it on the MNIST dataset. Report accuracy and loss curves.',
    deadline: '2024-10-25T23:59:00', createdAt: '2024-10-10T10:00:00',
    maxMarks: 100, priority: 'high', status: 'reviewed',
    submittedAt: '2024-10-24T18:20:00', marks: 88, feedback: 'Excellent implementation! Great attention to backpropagation details. Could improve activation function variety.'
  },
  {
    id: 'a4', title: 'Compiler Lexical Analyser',
    subject: 'Compiler Design', subjectCode: 'CS501', faculty: 'Prof. Vijay Reddy', facultyId: 'f4',
    description: 'Build a lexical analyser (lexer) for a custom programming language. Handle identifiers, keywords, operators, and literals.',
    deadline: '2024-10-22T23:59:00', createdAt: '2024-10-08T10:00:00',
    maxMarks: 100, priority: 'high', status: 'overdue'
  },
  {
    id: 'a5', title: 'Distributed File System Design',
    subject: 'Distributed Systems', subjectCode: 'CS502', faculty: 'Dr. Suresh Nambiar', facultyId: 'f5',
    description: 'Design and document a distributed file system architecture. Include consistency models, replication strategy, and fault tolerance mechanisms.',
    deadline: '2024-11-15T23:59:00', createdAt: '2024-10-25T10:00:00',
    maxMarks: 100, priority: 'medium', status: 'pending'
  },
  {
    id: 'a6', title: 'CNN Image Classification',
    subject: 'Deep Learning', subjectCode: 'CS503', faculty: 'Dr. Priya Menon', facultyId: 'f3',
    description: 'Train a CNN model to classify images from the CIFAR-10 dataset. Experiment with different architectures and hyperparameters.',
    deadline: '2024-11-20T23:59:00', createdAt: '2024-10-26T10:00:00',
    maxMarks: 100, priority: 'low', status: 'pending'
  },
  {
    id: 'a7', title: 'Regex Engine Implementation',
    subject: 'Compiler Design', subjectCode: 'CS501', faculty: 'Prof. Vijay Reddy', facultyId: 'f4',
    description: 'Implement a basic regex engine that supports common patterns. Include NFA/DFA conversion.',
    deadline: '2024-11-08T23:59:00', createdAt: '2024-10-21T10:00:00',
    maxMarks: 50, priority: 'medium', status: 'submitted',
    submittedAt: '2024-10-27T20:15:00'
  },
];

// ===== CODING ACTIVITY =====
export const codingActivityData: CodingActivity = {
  studentId: 's1',
  github: {
    connected: true, username: 'lavanya-dev', lastSynced: '2024-10-28T10:00:00',
    repos: 18, commits: 342, pullRequests: 24, stars: 67,
    contributions: Array.from({ length: 7 }, () =>
      Array.from({ length: 52 }, () => Math.floor(Math.random() * 5))
    )
  },
  codeforces: {
    connected: true, handle: 'lavanya_cf', lastSynced: '2024-10-28T10:00:00',
    rating: 1487, maxRating: 1523, rank: 'Specialist', problemsSolved: 218, contestsParticipated: 14,
    recentProblems: [
      { name: '1850A - To My Critics', difficulty: '800', result: 'AC', date: '2024-10-27' },
      { name: '1845B - XOR Masking', difficulty: '1300', result: 'AC', date: '2024-10-26' },
      { name: '1849C - Binary Strings', difficulty: '1600', result: 'WA', date: '2024-10-25' },
      { name: '1848A - Vika and Her Students', difficulty: '1000', result: 'AC', date: '2024-10-24' },
    ]
  },
  wakatime: {
    connected: true, username: 'lavanya', lastSynced: '2024-10-28T10:00:00',
    totalHours: 412, weeklyHours: 18.5,
    languages: [
      { name: 'Python', percent: 38, hours: 156 },
      { name: 'TypeScript', percent: 25, hours: 103 },
      { name: 'Java', percent: 18, hours: 74 },
      { name: 'C++', percent: 12, hours: 49 },
      { name: 'Other', percent: 7, hours: 29 },
    ],
    dailyActivity: Array.from({ length: 14 }, (_, i) => ({
      date: new Date(Date.now() - (13 - i) * 86400000).toISOString().split('T')[0],
      seconds: Math.floor(Math.random() * 14400) + 3600
    }))
  },
  weeklyActivity: [
    { day: 'Mon', commits: 4, problems: 3, hours: 2.5 },
    { day: 'Tue', commits: 2, problems: 5, hours: 3.2 },
    { day: 'Wed', commits: 6, problems: 2, hours: 4.1 },
    { day: 'Thu', commits: 3, problems: 4, hours: 2.8 },
    { day: 'Fri', commits: 8, problems: 6, hours: 5.0 },
    { day: 'Sat', commits: 5, problems: 7, hours: 3.5 },
    { day: 'Sun', commits: 1, problems: 3, hours: 1.8 },
  ]
};

// ===== MENTORS =====
export const mentors: Mentor[] = [
  {
    id: 'm1', name: 'Dr. Kavitha Rajan', email: 'kavitha.rajan@college.edu',
    department: 'Computer Science', designation: 'Associate Professor',
    experience: 12, skills: ['Machine Learning', 'Python', 'Research', 'Data Science'],
    careerPaths: ['Research', 'Data Science', 'AI/ML'], availability: 'Tue, Thu 2-4 PM',
    bio: 'Specializes in machine learning and has guided 50+ students into data science careers.',
    initials: 'KR', rating: 4.8, studentsAssigned: 8,
    linkedIn: 'https://linkedin.com/in/kavitha-rajan'
  },
  {
    id: 'm2', name: 'Prof. Anil Sharma', email: 'anil.sharma@college.edu',
    department: 'Computer Science', designation: 'Professor',
    experience: 18, skills: ['System Design', 'Java', 'Backend Development', 'Distributed Systems'],
    careerPaths: ['Backend Engineering', 'System Architecture', 'Product Engineering'],
    availability: 'Mon, Wed, Fri 3-5 PM',
    bio: 'Industry expert with 8 years at top tech companies before joining academia.',
    initials: 'AS', rating: 4.9, studentsAssigned: 10,
  },
  {
    id: 'm3', name: 'Dr. Meena Krishnaswamy', email: 'meena.k@college.edu',
    department: 'Information Technology', designation: 'Assistant Professor',
    experience: 7, skills: ['Web Development', 'React', 'Node.js', 'DevOps'],
    careerPaths: ['Full Stack Development', 'DevOps', 'Product Development'],
    availability: 'Mon, Thu 4-6 PM',
    bio: 'Passionate about modern web technologies and building scalable products.',
    initials: 'MK', rating: 4.6, studentsAssigned: 6,
  },
  {
    id: 'm4', name: 'Prof. Rajesh Nair', email: 'rajesh.nair@college.edu',
    department: 'Computer Science', designation: 'Associate Professor',
    experience: 15, skills: ['Cybersecurity', 'Networking', 'Linux', 'Ethical Hacking'],
    careerPaths: ['Security Engineering', 'Network Engineering', 'Penetration Testing'],
    availability: 'Tue, Fri 11 AM-1 PM',
    bio: 'Expert in cybersecurity with certifications in CISSP and CEH.',
    initials: 'RN', rating: 4.7, studentsAssigned: 7,
  }
];

export const mentoringSessions: MentoringSession[] = [
  {
    id: 'ms1', mentorId: 'm1', mentorName: 'Dr. Kavitha Rajan', studentId: 's1',
    scheduledAt: '2024-11-02T14:00:00', duration: 45, status: 'scheduled',
    platform: 'Google Meet', notes: 'Discuss ML project progress and interview preparation'
  },
  {
    id: 'ms2', mentorId: 'm1', mentorName: 'Dr. Kavitha Rajan', studentId: 's1',
    scheduledAt: '2024-10-19T14:00:00', duration: 45, status: 'completed',
    platform: 'Google Meet', notes: 'Reviewed resume and discussed DSA preparation'
  },
];

// ===== BADGES =====
export const badges: Badge[] = [
  {
    id: 'b1', name: 'First Steps', description: 'Submitted your first assignment',
    icon: 'target', color: '#10b981', unlocked: true, unlockedAt: '2021-09-15',
    xpReward: 50, criteria: 'Submit 1 assignment'
  },
  {
    id: 'b2', name: '7 Day Streak', description: 'Maintained a 7-day learning streak',
    icon: 'flame', color: '#f59e0b', unlocked: true, unlockedAt: '2024-10-15',
    xpReward: 100, criteria: 'Maintain 7-day streak'
  },
  {
    id: 'b3', name: 'Assignment Master', description: 'Completed 10 assignments with full marks',
    icon: 'trophy', color: '#6366f1', unlocked: true, unlockedAt: '2024-09-20',
    xpReward: 200, criteria: 'Complete 10 assignments with 100%'
  },
  {
    id: 'b4', name: 'GitHub Contributor', description: 'Made 100+ GitHub commits',
    icon: 'code', color: '#64748b', unlocked: true, unlockedAt: '2024-08-10',
    xpReward: 150, criteria: '100 GitHub commits'
  },
  {
    id: 'b5', name: 'Coding Consistency', description: 'Solved problems for 21 consecutive days',
    icon: 'zap', color: '#8b5cf6', unlocked: true, unlockedAt: '2024-10-01',
    xpReward: 250, criteria: '21-day coding streak'
  },
  {
    id: 'b6', name: 'Scholar', description: 'Achieved above 90% in a semester',
    icon: 'graduation', color: '#0891b2', unlocked: false, xpReward: 300, criteria: 'Semester score > 90%'
  },
  {
    id: 'b7', name: 'Top 5', description: 'Reached top 5 in department leaderboard',
    icon: 'star', color: '#f59e0b', unlocked: false, xpReward: 400, criteria: 'Leaderboard rank ≤ 5'
  },
  {
    id: 'b8', name: 'Interview Ready', description: 'Completed 50 Codeforces problems',
    icon: 'rocket', color: '#dc2626', unlocked: false, xpReward: 200, criteria: '50 CF problems solved'
  },
];

// ===== LEADERBOARD =====
export const leaderboard: LeaderboardEntry[] = [
  { rank: 1, studentId: 's3', studentName: 'Priya Nair', semester: 6, department: 'CS', xp: 6800, streak: 21, badges: 7, level: 12, initials: 'PN' },
  { rank: 2, studentId: 's7', studentName: 'Divya Krishnan', semester: 6, department: 'CS', xp: 5100, streak: 14, badges: 6, level: 10, initials: 'DK' },
  { rank: 3, studentId: 's1', studentName: 'Lavanya Sharma', semester: 6, department: 'CS', xp: 4250, streak: 12, badges: 5, level: 8, initials: 'LS' },
  { rank: 4, studentId: 'sx4', studentName: 'Vikram Singh', semester: 5, department: 'CS', xp: 3900, streak: 9, badges: 5, level: 8, initials: 'VS' },
  { rank: 5, studentId: 'sx5', studentName: 'Ananya Rao', semester: 6, department: 'IT', xp: 3700, streak: 7, badges: 4, level: 7, initials: 'AR' },
  { rank: 6, studentId: 's5', studentName: 'Sneha Iyer', semester: 6, department: 'IT', xp: 3400, streak: 8, badges: 4, level: 7, initials: 'SI' },
  { rank: 7, studentId: 'sx7', studentName: 'Pranav Joshi', semester: 4, department: 'CS', xp: 3100, streak: 6, badges: 3, level: 6, initials: 'PJ' },
  { rank: 8, studentId: 'sx8', studentName: 'Aishwarya Pillai', semester: 5, department: 'CS', xp: 2950, streak: 10, badges: 4, level: 6, initials: 'AP' },
  { rank: 9, studentId: 's6', studentName: 'Kiran Patel', semester: 4, department: 'CS', xp: 2750, streak: 5, badges: 3, level: 6, initials: 'KP' },
  { rank: 10, studentId: 'sx10', studentName: 'Meghna Desai', semester: 6, department: 'IT', xp: 2600, streak: 4, badges: 3, level: 5, initials: 'MD' },
];

export const xpHistory: XPHistory[] = [
  { date: '2024-10-28', xp: 50, reason: 'Daily streak maintained', type: 'streak' },
  { date: '2024-10-27', xp: 100, reason: 'Assignment submitted on time', type: 'assignment' },
  { date: '2024-10-26', xp: 50, reason: 'Daily streak maintained', type: 'streak' },
  { date: '2024-10-25', xp: 75, reason: 'Codeforces problem solved', type: 'coding' },
  { date: '2024-10-24', xp: 50, reason: 'Daily streak maintained', type: 'streak' },
  { date: '2024-10-23', xp: 200, reason: 'Assignment reviewed - Full marks', type: 'assignment' },
  { date: '2024-10-22', xp: 50, reason: 'Daily streak maintained', type: 'streak' },
  { date: '2024-10-21', xp: 150, reason: 'Badge unlocked: Coding Consistency', type: 'badge' },
];

// ===== INTERVIEW EXPERIENCES =====
export const interviewExperiences: InterviewExperience[] = [
  {
    id: 'ie1', company: 'Google', role: 'Software Engineering Intern', year: 2024, semester: 6,
    difficulty: 'hard', type: 'internship',
    rounds: [
      { name: 'Online Assessment', description: '2 coding problems on LeetCode platform', type: 'coding', duration: 90 },
      { name: 'Technical Round 1', description: 'DSA - Trees, Graphs, DP questions', type: 'technical', duration: 60 },
      { name: 'Technical Round 2', description: 'System Design and problem solving', type: 'technical', duration: 60 },
      { name: 'HR Round', description: 'Behavioral questions and fit assessment', type: 'hr', duration: 30 },
    ],
    summary: 'The process was thorough but fair. The interviewers were supportive and gave hints when stuck. Focus heavily on graph algorithms and dynamic programming.',
    preparationTips: ['Practice LeetCode medium/hard daily for 3 months', 'Study system design basics', 'Review BFS/DFS thoroughly', 'Mock interviews are crucial'],
    outcome: 'selected', sharedBy: 'Priya Nair',
    tags: ['Google', 'DSA', 'System Design', 'Internship'],
    upvotes: 42
  },
  {
    id: 'ie2', company: 'Microsoft', role: 'SDE Intern', year: 2024, semester: 6,
    difficulty: 'medium', type: 'internship',
    rounds: [
      { name: 'Online Test', description: 'Aptitude + 1 coding problem', type: 'aptitude', duration: 60 },
      { name: 'Technical Interview', description: 'OOP concepts, DSA, project discussion', type: 'technical', duration: 60 },
      { name: 'HR Interview', description: 'Why Microsoft, career goals', type: 'hr', duration: 30 },
    ],
    summary: 'Microsoft focuses on problem-solving approach rather than just the answer. They care about your thought process. Know your projects well.',
    preparationTips: ['Know OOP principles deeply', 'Practice talking through your solution', 'Prepare good project explanations', 'Research Microsoft products'],
    outcome: 'selected', sharedBy: 'Divya Krishnan',
    tags: ['Microsoft', 'OOP', 'Projects', 'Internship'],
    upvotes: 35
  },
  {
    id: 'ie3', company: 'Infosys', role: 'Systems Engineer', year: 2023, semester: 7,
    difficulty: 'easy', type: 'placement',
    rounds: [
      { name: 'Aptitude Test', description: 'Quant, Logical, Verbal', type: 'aptitude', duration: 60 },
      { name: 'Technical Interview', description: 'Basic CS fundamentals, DBMS, OS', type: 'technical', duration: 45 },
      { name: 'HR Interview', description: 'Background verification questions', type: 'hr', duration: 20 },
    ],
    summary: 'Standard campus placement process. Focus on fundamentals of CS subjects like DBMS, OS, Networks. No advanced DSA required.',
    preparationTips: ['Strong fundamentals in DBMS', 'Basic SQL queries', 'OS concepts', 'Good communication skills'],
    outcome: 'selected', sharedBy: 'Sneha Iyer',
    tags: ['Infosys', 'Campus Placement', 'DBMS', 'Fundamentals'],
    upvotes: 28
  },
  {
    id: 'ie4', company: 'Amazon', role: 'SDE-1', year: 2024, semester: 8,
    difficulty: 'hard', type: 'off-campus',
    rounds: [
      { name: 'Online Assessment', description: '2 coding problems + work style survey', type: 'coding', duration: 120 },
      { name: 'Technical Loop 1', description: 'Arrays, Trees, LP principles', type: 'technical', duration: 60 },
      { name: 'Technical Loop 2', description: 'System design + LP deep dive', type: 'technical', duration: 60 },
      { name: 'Bar Raiser', description: 'Leadership principles assessment', type: 'hr', duration: 60 },
    ],
    summary: 'Amazon heavily weighs leadership principles (LP). Every technical question is followed by behavioral questions. STAR format answers are essential.',
    preparationTips: ['Learn all 16 Amazon LPs by heart', 'Prepare STAR format stories', 'Practice System Design', 'OA is time-pressured - practice speed'],
    outcome: 'selected', sharedBy: 'Anonymous',
    tags: ['Amazon', 'Leadership Principles', 'System Design', 'Off-campus'],
    upvotes: 56
  },
];

// ===== NOTIFICATIONS =====
export const notifications: Notification[] = [
  {
    id: 'n1', type: 'assignment-deadline', read: false,
    title: 'Assignment Due Tomorrow',
    message: 'BST Implementation in Algorithms is due on Nov 5th.',
    createdAt: '2024-10-28T09:00:00', actionUrl: '/student/assignments'
  },
  {
    id: 'n2', type: 'assignment-evaluated', read: false,
    title: 'Assignment Reviewed',
    message: 'Your Neural Network assignment has been reviewed. You scored 88/100.',
    createdAt: '2024-10-27T16:30:00', actionUrl: '/student/assignments'
  },
  {
    id: 'n3', type: 'achievement', read: false,
    title: 'Badge Unlocked',
    message: 'You unlocked the "Coding Consistency" badge for a 21-day streak.',
    createdAt: '2024-10-26T12:00:00', actionUrl: '/student/gamification'
  },
  {
    id: 'n4', type: 'mentor-response', read: true,
    title: 'Mentor Session Confirmed',
    message: 'Dr. Kavitha Rajan confirmed your mentoring session on Nov 2nd at 2 PM.',
    createdAt: '2024-10-25T14:00:00', actionUrl: '/student/mentorship'
  },
  {
    id: 'n5', type: 'announcement', read: true,
    title: 'Mid-Semester Results Published',
    message: 'Mid-Term II results have been uploaded to the academic portal.',
    createdAt: '2024-10-24T10:00:00', actionUrl: '/student/academics'
  },
  {
    id: 'n6', type: 'system', read: true,
    title: 'Profile Incomplete',
    message: 'Connect your WakaTime account to track coding hours.',
    createdAt: '2024-10-23T08:00:00', actionUrl: '/student/coding'
  },
];

// ===== FACULTY =====
export const faculty: Faculty[] = [
  {
    id: 'f1', name: 'Dr. Ramesh Kumar', email: 'ramesh.kumar@college.edu',
    department: 'Computer Science', designation: 'Professor',
    subjects: ['Algorithms', 'Data Structures'], experience: 20,
    initials: 'RK', studentsCount: 65, assignmentsPending: 12
  },
  {
    id: 'f2', name: 'Prof. Anita Singh', email: 'anita.singh@college.edu',
    department: 'Computer Science', designation: 'Associate Professor',
    subjects: ['Web Technologies', 'Full Stack Development'], experience: 11,
    initials: 'AS', studentsCount: 60, assignmentsPending: 8
  },
  {
    id: 'f3', name: 'Dr. Priya Menon', email: 'priya.menon@college.edu',
    department: 'Computer Science', designation: 'Associate Professor',
    subjects: ['Deep Learning', 'Machine Learning'], experience: 9,
    initials: 'PM', studentsCount: 58, assignmentsPending: 15
  },
  {
    id: 'f4', name: 'Prof. Vijay Reddy', email: 'vijay.reddy@college.edu',
    department: 'Computer Science', designation: 'Assistant Professor',
    subjects: ['Compiler Design', 'Theory of Computation'], experience: 7,
    initials: 'VR', studentsCount: 62, assignmentsPending: 10
  },
  {
    id: 'f5', name: 'Dr. Suresh Nambiar', email: 'suresh.nambiar@college.edu',
    department: 'Computer Science', designation: 'Professor',
    subjects: ['Distributed Systems', 'Cloud Computing'], experience: 16,
    initials: 'SN', studentsCount: 55, assignmentsPending: 7
  },
];

// ===== SYSTEM CONFIG =====
export const systemConfig: SystemConfig = {
  academicThresholds: { goodAbove: 75, monitorBelow: 65, criticalBelow: 50 },
  assignmentThresholds: { completionTarget: 80, overdueWarning: 60 },
  engagementThresholds: { activeAbove: 70, lowBelow: 40 },
  xpRules: {
    assignmentSubmit: 50, assignmentOnTime: 50, codingProblem: 25, streakDay: 50, mentorSession: 100
  },
  leaderboard: { updateFrequency: 'daily', topN: 20, filters: ['weekly', 'monthly', 'semester'] }
};

// ===== ADMIN STATS =====
export const adminStats = {
  totalStudents: 312, totalFaculty: 24, activeStudents: 294,
  averageAcademic: 74.2, assignmentCompletion: 72, codingActivity: 58,
  studentsNeedingSupport: 34,
  departmentPerformance: [
    { name: 'Computer Science', students: 180, avgScore: 76, completion: 75 },
    { name: 'Information Technology', students: 132, avgScore: 72, completion: 69 },
  ],
  semesterPerformance: [
    { semester: 'Sem 2', avgScore: 79 }, { semester: 'Sem 4', avgScore: 77 },
    { semester: 'Sem 6', avgScore: 74 }, { semester: 'Sem 8', avgScore: 71 },
  ],
  engagementTrend: [
    { month: 'Aug', engagement: 82 }, { month: 'Sep', engagement: 79 },
    { month: 'Oct', engagement: 75 }, { month: 'Nov', engagement: 77 },
  ],
};

// ===== WEEKLY ACTIVITY DATA =====
export const weeklyActivityData = [
  { week: 'Oct W1', academic: 83, coding: 68, assignments: 90, engagement: 85 },
  { week: 'Oct W2', academic: 81, coding: 72, assignments: 85, engagement: 80 },
  { week: 'Oct W3', academic: 82, coding: 74, assignments: 88, engagement: 83 },
  { week: 'Oct W4', academic: 82, coding: 74, assignments: 90, engagement: 85 },
];

export const semesterTrend = [
  { semester: 'Sem 1', percentage: 79 },
  { semester: 'Sem 2', percentage: 83 },
  { semester: 'Sem 3', percentage: 80 },
  { semester: 'Sem 4', percentage: 85 },
  { semester: 'Sem 5', percentage: 81 },
  { semester: 'Sem 6', percentage: 82 },
];
