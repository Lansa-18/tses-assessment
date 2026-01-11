export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  totalEnrollments: number;
  avgCompletion: number;
}

export const courses: Course[] = [
  {
    id: '1',
    title: 'Effective Workplace Communication',
    description: 'Upon completion of this module, participants will: Implement practical communication techniques, adjust communication for diverse teams, leverage digital tools, cultivate understanding, and lead successful team discussions.',
    category: 'Soft Skill',
    image: '/assets/courses/workplace-communication.png',
    totalEnrollments: 123,
    avgCompletion: 99,
  },
  {
    id: '2',
    title: 'Mastering Interpersonal Skills',
    description: 'Upon completion of this module, participants will: Implement practical communication techniques, adjust communication for diverse teams, leverage digital tools, cultivate understanding, and lead successful team discussions.',
    category: 'Compliance & Policy',
    image: '/assets/courses/interpersonal-skills.jpg',
    totalEnrollments: 98,
    avgCompletion: 87,
  },
  {
    id: '3',
    title: 'Strengthening Team Cohesion',
    description: 'Upon completion of this module, participants will: Implement practical communication techniques, adjust communication for diverse teams, leverage digital tools, cultivate understanding, and lead successful team discussions.',
    category: 'Soft Skill',
    image: '/assets/courses/team-cohesion.jpg',
    totalEnrollments: 156,
    avgCompletion: 92,
  },
  {
    id: '4',
    title: 'Enhancing Team Dialogue',
    description: 'Upon completion of this module, participants will: Implement practical communication techniques, adjust communication for diverse teams, leverage digital tools, cultivate understanding, and lead successful team discussions.',
    category: 'Digital Skills',
    image: '/assets/courses/team-dialogue.jpg',
    totalEnrollments: 87,
    avgCompletion: 78,
  },
  {
    id: '5',
    title: 'Optimizing Group Dynamics',
    description: 'Upon completion of this module, participants will: Implement practical communication techniques, adjust communication for diverse teams, leverage digital tools, cultivate understanding, and lead successful team discussions.',
    category: 'Business & Strategy',
    image: '/assets/courses/group-dynamics.jpg',
    totalEnrollments: 112,
    avgCompletion: 85,
  },
  {
    id: '6',
    title: 'Cultivating Open Communication',
    description: 'Upon completion of this module, participants will: Implement practical communication techniques, adjust communication for diverse teams, leverage digital tools, cultivate understanding, and lead successful team discussions.',
    category: 'Onboarding',
    image: '/assets/courses/open-communication.jpg',
    totalEnrollments: 145,
    avgCompletion: 91,
  },
];

// Generate more courses for pagination (24 total)
for (let i = 7; i <= 24; i++) {
  const categories = ['Soft Skill', 'Digital Skills', 'Business & Strategy', 'Compliance & Policy', 'Onboarding'];
  const images = [
    '/assets/courses/workplace-communication.png',
    '/assets/courses/interpersonal-skills.jpg',
    '/assets/courses/team-cohesion.jpg',
    '/assets/courses/team-dialogue.jpg',
    '/assets/courses/group-dynamics.jpg',
    '/assets/courses/open-communication.jpg',
  ];
  
  courses.push({
    id: i.toString(),
    title: `Course ${i}: Advanced Communication Skills`,
    description: 'Upon completion of this module, participants will: Implement practical communication techniques, adjust communication for diverse teams, leverage digital tools, cultivate understanding, and lead successful team discussions.',
    category: categories[Math.floor(Math.random() * categories.length)],
    image: images[Math.floor(Math.random() * images.length)],
    totalEnrollments: Math.floor(Math.random() * 200) + 50,
    avgCompletion: Math.floor(Math.random() * 30) + 70,
  });
}