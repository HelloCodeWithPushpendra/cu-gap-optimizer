import { ActivitySuggestion, CampusLocation } from '../types';

export const CU_LOCATIONS: CampusLocation[] = [
  { id: '1', name: 'Central Library', type: 'library', block: 'B1', amenities: ['WiFi', 'Quiet Zone', 'AC'] },
  { id: '2', name: 'Student Centre Cafe', type: 'cafe', block: 'C3', amenities: ['Food', 'Charging Points'] },
  { id: '3', name: 'Innovation Lab', type: 'lab', block: 'E2', amenities: ['Computers', 'Project Space'] },
  { id: '4', name: 'Green Park', type: 'park', block: 'D-Block Front', amenities: ['Outdoor', 'Fresh Air'] },
  { id: '5', name: 'Academic Block 1 Lounge', type: 'cafe', block: 'A1', amenities: ['WiFi', 'Seating'] },
];

export const ACTIVITY_SUGGESTIONS: ActivitySuggestion[] = [
  { 
    id: 's1', 
    title: 'Quick Revision', 
    description: 'Review the notes from your last lecture while they are fresh.', 
    minDuration: 15, 
    category: 'study',
    details: [
      'Summarize 3 key concepts from the last class',
      'Check the syllabus for the next topic',
      'Organize your digital folders'
    ]
  },
  { 
    id: 's2', 
    title: 'Library Deep Work', 
    description: 'Head to the Central Library for a focused study session.', 
    minDuration: 45, 
    category: 'study', 
    location: 'Central Library',
    details: [
      'Complete one pending assignment',
      'Read 10 pages of the prescribed textbook',
      'Solve 2 previous year question papers'
    ]
  },
  { 
    id: 's3', 
    title: 'Networking Coffee', 
    description: 'Grab a coffee at the Student Centre and meet new people.', 
    minDuration: 20, 
    category: 'social', 
    location: 'Student Centre Cafe',
    details: [
      'Discuss project ideas with classmates',
      'Check out the notice board for club events',
      'Relax and recharge for the next lecture'
    ]
  },
  { 
    id: 's4', 
    title: 'Power Nap', 
    description: 'Find a quiet corner in the lounge for a quick 20-minute recharge.', 
    minDuration: 20, 
    category: 'rest',
    details: [
      'Set an alarm for exactly 20 minutes',
      'Use noise-canceling headphones',
      'Practice 5 minutes of mindful breathing'
    ]
  },
  { 
    id: 's5', 
    title: 'Clear Emails & Admin', 
    description: 'Use this time to clear your inbox and organize your academic calendar.', 
    minDuration: 10, 
    category: 'admin',
    details: [
      'Reply to faculty emails',
      'Update your CUIMS attendance tracker',
      'Check for any new LMS notifications'
    ]
  },
  { 
    id: 's6', 
    title: 'Project Collaboration', 
    description: 'Meet your team at the Innovation Lab to discuss the upcoming project.', 
    minDuration: 60, 
    category: 'study', 
    location: 'Innovation Lab',
    details: [
      'Brainstorm the project architecture',
      'Assign tasks to team members',
      'Set a deadline for the first prototype'
    ]
  },
  {
    id: 's7',
    title: 'Skill Development',
    description: 'Spend time learning a new skill or working on a personal project.',
    minDuration: 30,
    category: 'study',
    details: [
      'Watch a 15-minute coding tutorial',
      'Practice a new language on Duolingo',
      'Work on your GitHub portfolio'
    ]
  },
  {
    id: 'f1',
    title: 'Lecture Preparation',
    description: 'Review slides and set up demonstrations for your next session.',
    minDuration: 30,
    category: 'prep',
    role: 'faculty',
    details: [
      'Update lecture slides with recent examples',
      'Check lab equipment functionality',
      'Prepare quiz questions'
    ]
  },
  {
    id: 'f2',
    title: 'Grading & Feedback',
    description: 'Utilize this gap to grade assignments or provide feedback on LMS.',
    minDuration: 45,
    category: 'grading',
    role: 'faculty',
    details: [
      'Grade at least 5 student submissions',
      'Post solutions to the last assignment',
      'Respond to student queries on discussion forums'
    ]
  },
  {
    id: 'f3',
    title: 'Research Work',
    description: 'Focus on your research paper or literature review.',
    minDuration: 60,
    category: 'research',
    role: 'faculty',
    location: 'Faculty Research Wing',
    details: [
      'Read two peer-reviewed journals',
      'Update methodology section',
      'Coordinate with research assistants'
    ]
  },
  {
    id: 'f4',
    title: 'Student Mentorship',
    description: 'Open your doors for career guidance or project discussions.',
    minDuration: 20,
    category: 'mentorship',
    role: 'faculty',
    location: 'Cabin / Office',
    details: [
      'Review student project progress',
      'Discuss internship opportunities',
      'Provide feedback on soft skills'
    ]
  },
  {
    id: 'f5',
    title: 'Departmental Admin',
    description: 'Clear pending emails, update attendance, or handle paperwork.',
    minDuration: 15,
    category: 'admin',
    role: 'faculty',
    details: [
      'Update attendance on CU-IMS',
      'Respond to HOD emails',
      'Review departmental circulars'
    ]
  },
  {
    id: 'f6',
    title: 'Curriculum Design',
    description: 'Refine course outcomes or design new lab experiments.',
    minDuration: 90,
    category: 'design',
    role: 'faculty',
    details: [
      'Align syllabus with industry trends',
      'Design a new hands-on workshop',
      'Update course material on LMS'
    ]
  }
];
