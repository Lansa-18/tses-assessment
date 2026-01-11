export interface Lesson {
  id: string;
  title: string;
  completed: boolean;
  sectionId: string;
}

export interface LessonSection {
  id: string;
  title: string;
  lessons: Lesson[];
  expanded: boolean;
}

export const lessonSections: LessonSection[] = [
  {
    id: 'intro',
    title: 'Introduction',
    expanded: true,
    lessons: [
      { id: 'intro-1', title: 'Welcome Message', completed: true, sectionId: 'intro' },
      { id: 'intro-2', title: 'A Note on Style', completed: false, sectionId: 'intro' },
      { id: 'intro-3', title: "What You'll Learn", completed: false, sectionId: 'intro' },
      { id: 'intro-4', title: 'Meet Your Instructor', completed: false, sectionId: 'intro' },
    ],
  },
  {
    id: 'setup',
    title: 'Setting Up Your Workspace',
    expanded: false,
    lessons: [],
  },
  {
    id: 'navigate',
    title: 'Navigating the Course',
    expanded: false,
    lessons: [],
  },
  {
    id: 'resources',
    title: 'Course Resources',
    expanded: false,
    lessons: [],
  },
  {
    id: 'assessment',
    title: 'Assessment',
    expanded: false,
    lessons: [
      { id: 'assess-1', title: 'Quiz', completed: false, sectionId: 'assessment' },
    ],
  },
];

export const courseContent = {
  title: 'Lesson 1 - Welcome Message',
  content: `Welcome to 'Communicate with Confidence'! In an era where the pace of work is ever-increasing and the demands on our time are relentless, the ability to communicate effectively has never been more crucial. This comprehensive course is meticulously crafted to equip you with the essential skills that will not only enhance your communication abilities but also empower you to thrive in any professional environment you find yourself in.

Why Communication Matters

Effective communication is the cornerstone of success in the workplace. It is the bridge that connects individuals, teams, and organizations, facilitating collaboration and understanding. In today's diverse and dynamic work settings, the ability to convey your thoughts clearly and listen actively is paramount. This course aims to illuminate the significance of communication and provide you with the tools necessary to master it.

What You'll Learn

Throughout this course, you will delve into various aspects of communication, each designed to build upon the last, creating a robust foundation for your skills:

1. Clear Articulation: You will learn techniques to express your ideas with clarity and precision, ensuring that your message is understood as intended. This includes understanding your audience and tailoring your message accordingly.

2. Active Listening: Developing the ability to listen actively is crucial. You will practice techniques that enhance your listening skills, enabling you to fully engage with others and respond thoughtfully.

3. Confident Conversations: Navigating challenging discussions can be daunting. This course will provide you with strategies to approach these conversations with poise and assurance, transforming potential conflicts into constructive dialogues.

4. Non-Verbal Communication: Communication is not just about words. You will explore the nuances of non-verbal cues, such as body language and facial expressions, and learn how to utilize them to reinforce your message.

5. Persuasive Language: Crafting compelling arguments is an art. You will learn how to influence others positively through the use of persuasive language, enabling you to advocate for your ideas effectively.

Building a Collaborative Environment

Mastering these skills will not only enhance your personal communication but will also contribute to building stronger interpersonal relationships within your team. A collaborative work environment is vital for team success, and effective communication is the key to fostering this atmosphere. You will learn how to create an inclusive environment where ideas can flourish, and everyone feels valued.

Course Outcomes

By the end of this transformative course, you will be equipped to:

- Communicate effectively in any situation, whether in meetings, presentations, or casual conversations.
- Navigate complex challenges with confidence, turning potential obstacles into opportunities for growth.
- Contribute significantly to your organization's success through improved communication practices, fostering a culture of openness and collaboration.

Join us on this journey to transform your communication skills and unlock new heights in your career! Together, we will explore the depths of effective communication, ensuring that you emerge not just as a better communicator, but as a leader in your field.`,
};