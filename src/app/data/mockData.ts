// Mock data for the Teams/LMS application

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatar: string;
}

export interface Channel {
  id: string;
  name: string;
  description: string;
  isPrivate: boolean;
  teamId: string;
  memberCount: number;
}

export interface Team {
  id: string;
  name: string;
  description: string;
  channels: Channel[];
}

export interface Message {
  id: string;
  content: string;
  authorId: string;
  channelId: string;
  parentMessageId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface TeamMember {
  userId: string;
  teamId: string;
  role: 'Owner' | 'Admin' | 'Member';
  joinedDate: string;
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  maxPoints: number;
  teamId: string;
  channelId: string;
  status: 'Upcoming' | 'Overdue' | 'Completed' | 'Completed_Late';
}

export interface Submission {
  id: string;
  assignmentId: string;
  studentId: string;
  submittedAt: string;
  status: 'Submitted' | 'Late' | 'Graded';
  pointsAwarded?: number;
}

// Current logged-in user
export const currentUser: User = {
  id: '1',
  firstName: 'Sarah',
  lastName: 'Johnson',
  email: 'sarah.johnson@company.com',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
};

// All users in the system
export const users: User[] = [
  currentUser,
  {
    id: '2',
    firstName: 'Michael',
    lastName: 'Chen',
    email: 'michael.chen@company.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
  },
  {
    id: '3',
    firstName: 'Emily',
    lastName: 'Rodriguez',
    email: 'emily.rodriguez@company.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
  },
  {
    id: '4',
    firstName: 'James',
    lastName: 'Williams',
    email: 'james.williams@company.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
  },
  {
    id: '5',
    firstName: 'Priya',
    lastName: 'Patel',
    email: 'priya.patel@company.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
  },
  {
    id: '6',
    firstName: 'David',
    lastName: 'Kim',
    email: 'david.kim@company.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
  },
];

// Teams with channels
export const teams: Team[] = [
  {
    id: 'team-1',
    name: 'Product Development',
    description: 'Product development and design discussions',
    channels: [
      {
        id: 'channel-1',
        name: 'general',
        description: 'General team discussions and announcements',
        isPrivate: false,
        teamId: 'team-1',
        memberCount: 12,
      },
      {
        id: 'channel-2',
        name: 'design-reviews',
        description: 'Weekly design review sessions',
        isPrivate: false,
        teamId: 'team-1',
        memberCount: 8,
      },
      {
        id: 'channel-3',
        name: 'sprint-planning',
        description: 'Sprint planning and retrospectives',
        isPrivate: true,
        teamId: 'team-1',
        memberCount: 6,
      },
    ],
  },
  {
    id: 'team-2',
    name: 'Engineering',
    description: 'Engineering and technical discussions',
    channels: [
      {
        id: 'channel-4',
        name: 'general',
        description: 'General engineering discussions',
        isPrivate: false,
        teamId: 'team-2',
        memberCount: 24,
      },
      {
        id: 'channel-5',
        name: 'backend-dev',
        description: 'Backend development and API discussions',
        isPrivate: false,
        teamId: 'team-2',
        memberCount: 12,
      },
      {
        id: 'channel-6',
        name: 'frontend-dev',
        description: 'Frontend development and UI discussions',
        isPrivate: false,
        teamId: 'team-2',
        memberCount: 10,
      },
      {
        id: 'channel-7',
        name: 'security',
        description: 'Security discussions and incident response',
        isPrivate: true,
        teamId: 'team-2',
        memberCount: 5,
      },
    ],
  },
  {
    id: 'team-3',
    name: 'CS101 - Introduction to Programming',
    description: 'Fall 2026 - Computer Science Fundamentals',
    channels: [
      {
        id: 'channel-8',
        name: 'announcements',
        description: 'Course announcements and updates',
        isPrivate: false,
        teamId: 'team-3',
        memberCount: 45,
      },
      {
        id: 'channel-9',
        name: 'assignments',
        description: 'Assignment submissions and discussions',
        isPrivate: false,
        teamId: 'team-3',
        memberCount: 45,
      },
      {
        id: 'channel-10',
        name: 'office-hours',
        description: 'Virtual office hours and Q&A',
        isPrivate: false,
        teamId: 'team-3',
        memberCount: 45,
      },
    ],
  },
];

// Messages for channels
export const messages: Message[] = [
  {
    id: 'msg-1',
    content: 'Good morning team! Ready for today\'s sprint planning session?',
    authorId: '2',
    channelId: 'channel-1',
    createdAt: '2026-03-06T08:30:00Z',
    updatedAt: '2026-03-06T08:30:00Z',
  },
  {
    id: 'msg-2',
    content: 'Absolutely! I\'ve prepared the backlog items we need to discuss.',
    authorId: '1',
    channelId: 'channel-1',
    createdAt: '2026-03-06T08:32:00Z',
    updatedAt: '2026-03-06T08:32:00Z',
  },
  {
    id: 'msg-3',
    content: 'Great! Let\'s start with the high-priority features from last week.',
    authorId: '3',
    channelId: 'channel-1',
    createdAt: '2026-03-06T08:35:00Z',
    updatedAt: '2026-03-06T08:35:00Z',
  },
  {
    id: 'msg-4',
    content: 'I have some concerns about the timeline. Can we discuss?',
    authorId: '4',
    channelId: 'channel-1',
    parentMessageId: 'msg-3',
    createdAt: '2026-03-06T08:37:00Z',
    updatedAt: '2026-03-06T08:37:00Z',
  },
  {
    id: 'msg-5',
    content: 'Of course! Let\'s open that discussion in our planning meeting.',
    authorId: '3',
    channelId: 'channel-1',
    parentMessageId: 'msg-3',
    createdAt: '2026-03-06T08:40:00Z',
    updatedAt: '2026-03-06T08:40:00Z',
  },
  {
    id: 'msg-6',
    content: 'Hey team, the new design system is ready for review! Check out the Figma link in the description.',
    authorId: '5',
    channelId: 'channel-2',
    createdAt: '2026-03-06T09:15:00Z',
    updatedAt: '2026-03-06T09:15:00Z',
  },
  {
    id: 'msg-7',
    content: 'Looking good! Love the new color palette.',
    authorId: '1',
    channelId: 'channel-2',
    createdAt: '2026-03-06T09:20:00Z',
    updatedAt: '2026-03-06T09:20:00Z',
  },
  {
    id: 'msg-8',
    content: 'Quick reminder: Assignment 3 is due tonight at 11:59 PM. Make sure to submit your work!',
    authorId: '6',
    channelId: 'channel-9',
    createdAt: '2026-03-06T10:00:00Z',
    updatedAt: '2026-03-06T10:00:00Z',
  },
  {
    id: 'msg-9',
    content: 'Professor, can I get an extension? I\'ve been dealing with some personal issues.',
    authorId: '4',
    channelId: 'channel-9',
    parentMessageId: 'msg-8',
    createdAt: '2026-03-06T10:05:00Z',
    updatedAt: '2026-03-06T10:05:00Z',
  },
  {
    id: 'msg-10',
    content: 'Please email me directly to discuss. We can work something out.',
    authorId: '6',
    channelId: 'channel-9',
    parentMessageId: 'msg-8',
    createdAt: '2026-03-06T10:10:00Z',
    updatedAt: '2026-03-06T10:10:00Z',
  },
];

// Team members
export const teamMembers: TeamMember[] = [
  { userId: '1', teamId: 'team-1', role: 'Admin', joinedDate: '2025-09-01' },
  { userId: '2', teamId: 'team-1', role: 'Owner', joinedDate: '2025-09-01' },
  { userId: '3', teamId: 'team-1', role: 'Admin', joinedDate: '2025-09-15' },
  { userId: '4', teamId: 'team-1', role: 'Member', joinedDate: '2025-10-01' },
  { userId: '5', teamId: 'team-1', role: 'Member', joinedDate: '2025-10-15' },
  
  { userId: '1', teamId: 'team-2', role: 'Member', joinedDate: '2025-09-01' },
  { userId: '2', teamId: 'team-2', role: 'Admin', joinedDate: '2025-09-01' },
  { userId: '6', teamId: 'team-2', role: 'Owner', joinedDate: '2025-09-01' },
  
  { userId: '1', teamId: 'team-3', role: 'Member', joinedDate: '2026-01-15' },
  { userId: '4', teamId: 'team-3', role: 'Member', joinedDate: '2026-01-15' },
  { userId: '5', teamId: 'team-3', role: 'Member', joinedDate: '2026-01-15' },
  { userId: '6', teamId: 'team-3', role: 'Owner', joinedDate: '2026-01-10' },
];

// Assignments
export const assignments: Assignment[] = [
  {
    id: 'assign-1',
    title: 'Python Fundamentals - Variables and Data Types',
    description: 'Complete the exercises on variables, data types, and basic operations in Python. Submit a Jupyter notebook with your solutions.',
    dueDate: '2026-03-08T23:59:00Z',
    maxPoints: 100,
    teamId: 'team-3',
    channelId: 'channel-9',
    status: 'Upcoming',
  },
  {
    id: 'assign-2',
    title: 'Control Flow and Loops',
    description: 'Write programs using if-else statements, for loops, and while loops. Solve 5 coding challenges.',
    dueDate: '2026-03-15T23:59:00Z',
    maxPoints: 100,
    teamId: 'team-3',
    channelId: 'channel-9',
    status: 'Upcoming',
  },
  {
    id: 'assign-3',
    title: 'Functions and Modules',
    description: 'Create reusable functions and organize code into modules. Build a small calculator program.',
    dueDate: '2026-03-06T23:59:00Z',
    maxPoints: 150,
    teamId: 'team-3',
    channelId: 'channel-9',
    status: 'Overdue',
  },
  {
    id: 'assign-4',
    title: 'Object-Oriented Programming Basics',
    description: 'Learn about classes, objects, inheritance, and polymorphism. Create a simple class hierarchy.',
    dueDate: '2026-02-28T23:59:00Z',
    maxPoints: 120,
    teamId: 'team-3',
    channelId: 'channel-9',
    status: 'Completed',
  },
  {
    id: 'assign-5',
    title: 'Data Structures - Lists and Dictionaries',
    description: 'Work with Python lists and dictionaries. Implement search and sorting algorithms.',
    dueDate: '2026-02-20T23:59:00Z',
    maxPoints: 100,
    teamId: 'team-3',
    channelId: 'channel-9',
    status: 'Completed_Late',
  },
];

// Submissions
export const submissions: Submission[] = [
  {
    id: 'sub-1',
    assignmentId: 'assign-4',
    studentId: '1',
    submittedAt: '2026-02-27T18:30:00Z',
    status: 'Graded',
    pointsAwarded: 115,
  },
  {
    id: 'sub-2',
    assignmentId: 'assign-4',
    studentId: '4',
    submittedAt: '2026-02-28T22:45:00Z',
    status: 'Graded',
    pointsAwarded: 108,
  },
  {
    id: 'sub-3',
    assignmentId: 'assign-4',
    studentId: '5',
    submittedAt: '2026-02-28T20:15:00Z',
    status: 'Graded',
    pointsAwarded: 112,
  },
  {
    id: 'sub-4',
    assignmentId: 'assign-5',
    studentId: '1',
    submittedAt: '2026-02-21T10:30:00Z',
    status: 'Graded',
    pointsAwarded: 88,
  },
  {
    id: 'sub-5',
    assignmentId: 'assign-5',
    studentId: '4',
    submittedAt: '2026-02-20T23:55:00Z',
    status: 'Graded',
    pointsAwarded: 95,
  },
];

// Helper function to get user by ID
export function getUserById(id: string): User | undefined {
  return users.find(user => user.id === id);
}

// Helper function to get messages for a channel
export function getMessagesByChannelId(channelId: string): Message[] {
  return messages.filter(msg => msg.channelId === channelId && !msg.parentMessageId);
}

// Helper function to get replies to a message
export function getRepliesByParentId(parentId: string): Message[] {
  return messages.filter(msg => msg.parentMessageId === parentId);
}

// Helper function to get team members
export function getTeamMembers(teamId: string): (TeamMember & { user: User })[] {
  return teamMembers
    .filter(member => member.teamId === teamId)
    .map(member => ({
      ...member,
      user: getUserById(member.userId)!,
    }));
}
