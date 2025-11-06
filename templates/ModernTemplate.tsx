
import React from 'react';
import type { ResumeData } from '../types';

interface TemplateProps {
  data: ResumeData;
}

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="mb-4">
    <h3 className="text-primary text-sm font-bold uppercase tracking-wider border-b-2 border-primary pb-1 mb-2">
      {title}
    </h3>
    {children}
  </section>
);


const ModernTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personal, summary, experience, education, skills } = data;

  return (
    <div className="flex h-full bg-white text-gray-800 font-sans text-[9pt] leading-normal">
      {/* Sidebar */}
      <aside className="w-1/3 bg-gray-100 p-6 text-gray-700">
        <header className="text-center mb-6">
          <h1 className="text-2xl font-bold text-primary">{personal.fullName}</h1>
          <h2 className="text-md font-medium text-gray-600">{personal.jobTitle}</h2>
        </header>

        <section className="mb-4">
           <h3 className="text-primary text-sm font-bold uppercase tracking-wider border-b-2 border-primary pb-1 mb-2">
            Contact
          </h3>
          <ul className="space-y-1 text-xs">
            {personal.email && <li className="flex items-center gap-2"><i className="fas fa-envelope w-3 text-center"></i><span>{personal.email}</span></li>}
            {personal.phone && <li className="flex items-center gap-2"><i className="fas fa-phone w-3 text-center"></i><span>{personal.phone}</span></li>}
            {personal.address && <li className="flex items-center gap-2"><i className="fas fa-map-marker-alt w-3 text-center"></i><span>{personal.address}</span></li>}
            {personal.linkedin && <li className="flex items-center gap-2"><i className="fab fa-linkedin w-3 text-center"></i><span>{personal.linkedin}</span></li>}
            {personal.github && <li className="flex items-center gap-2"><i className="fab fa-github w-3 text-center"></i><span>{personal.github}</span></li>}
          </ul>
        </section>

        <Section title="Skills">
          <ul className="space-y-1 text-xs list-disc list-inside">
            {skills.map(skill => <li key={skill.id}>{skill.name}</li>)}
          </ul>
        </Section>
        
        <Section title="Education">
          {education.map(edu => (
            <div key={edu.id} className="mb-3 text-xs">
              <h4 className="font-bold">{edu.degree}</h4>
              <h5 className="font-medium text-gray-600">{edu.institution}</h5>
              <p className="text-gray-500">{edu.startDate} - {edu.endDate}</p>
            </div>
          ))}
        </Section>

      </aside>

      {/* Main Content */}
      <main className="w-2/3 p-6">
        <Section title="Summary">
          <p className="text-xs">{summary}</p>
        </Section>

        <Section title="Experience">
          {experience.map(exp => (
            <div key={exp.id} className="mb-4 text-xs">
              <div className="flex justify-between items-baseline">
                 <h4 className="text-sm font-bold">{exp.position}</h4>
                 <p className="text-gray-500 font-medium">{exp.startDate} - {exp.endDate}</p>
              </div>
              <h5 className="font-semibold text-gray-600 mb-1">{exp.company}</h5>
              <p className="text-gray-700">{exp.description}</p>
            </div>
          ))}
        </Section>
      </main>
    </div>
  );
};

export default ModernTemplate;
