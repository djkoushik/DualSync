
import type { ResumeData } from './types';

export const initialResumeData: ResumeData = {
  personal: {
    fullName: 'Jane Doe',
    jobTitle: 'Senior Frontend Developer',
    email: 'jane.doe@example.com',
    phone: '123-456-7890',
    address: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/janedoe',
    github: 'github.com/janedoe',
  },
  summary: 'A passionate and experienced senior frontend developer with over 10 years of experience in creating beautiful, responsive, and user-friendly web applications. Proficient in React, TypeScript, and modern web technologies. Seeking to leverage my skills to build innovative solutions.',
  experience: [
    {
      id: 'exp1',
      company: 'Tech Solutions Inc.',
      position: 'Senior Frontend Developer',
      startDate: '2018',
      endDate: 'Present',
      description: 'Led the development of a new customer-facing dashboard using React and TypeScript, resulting in a 20% increase in user engagement. Mentored junior developers and conducted code reviews to ensure high-quality code.',
    },
    {
      id: 'exp2',
      company: 'Web Innovators',
      position: 'Frontend Developer',
      startDate: '2015',
      endDate: '2018',
      description: 'Developed and maintained responsive websites for various clients using HTML, CSS, and JavaScript. Collaborated with designers to translate wireframes into functional web pages.',
    },
  ],
  education: [
    {
      id: 'edu1',
      institution: 'University of Technology',
      degree: 'B.S. in Computer Science',
      startDate: '2011',
      endDate: '2015',
      description: 'Graduated with honors. Active member of the coding club.'
    },
  ],
  skills: [
    { id: 'skill1', name: 'React' },
    { id: 'skill2', name: 'TypeScript' },
    { id: 'skill3', name: 'JavaScript (ES6+)' },
    { id: 'skill4', name: 'HTML5 & CSS3' },
    { id: 'skill5', name: 'Tailwind CSS' },
    { id: 'skill6', name: 'Git & GitHub' },
  ],
};
