
import React from 'react';
import type { ResumeData } from '../types';

interface TemplateProps {
  data: ResumeData;
}

const ClassicTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personal, summary, experience, education, skills } = data;

  return (
    <div className="p-8 bg-white text-gray-800 font-[Roboto Slab] text-[10pt] leading-snug">
      <header className="text-center mb-6 border-b-2 border-gray-400 pb-4">
        <h1 className="text-4xl font-bold tracking-wider uppercase">{personal.fullName}</h1>
        <h2 className="text-xl font-semibold text-gray-600">{personal.jobTitle}</h2>
        <div className="flex justify-center gap-4 text-xs mt-2 text-gray-500">
          <span>{personal.email}</span>
          <span>|</span>
          <span>{personal.phone}</span>
          <span>|</span>
          <span>{personal.address}</span>
        </div>
         <div className="flex justify-center gap-4 text-xs mt-1 text-gray-500">
          {personal.linkedin && <span>linkedin.com/in/{personal.linkedin}</span>}
          {personal.github && <span>|</span>}
          {personal.github && <span>github.com/{personal.github}</span>}
        </div>
      </header>

      <section className="mb-6">
        <h3 className="text-lg font-bold uppercase border-b border-gray-300 mb-2 pb-1">Summary</h3>
        <p className="text-sm">{summary}</p>
      </section>

      <section className="mb-6">
        <h3 className="text-lg font-bold uppercase border-b border-gray-300 mb-2 pb-1">Experience</h3>
        {experience.map(exp => (
          <div key={exp.id} className="mb-4">
            <div className="flex justify-between items-baseline">
              <h4 className="text-md font-bold">{exp.position}</h4>
              <p className="text-xs font-semibold text-gray-500">{exp.startDate} - {exp.endDate}</p>
            </div>
            <h5 className="text-sm font-semibold italic text-gray-600 mb-1">{exp.company}</h5>
            <p className="text-sm">{exp.description}</p>
          </div>
        ))}
      </section>

      <section className="mb-6">
        <h3 className="text-lg font-bold uppercase border-b border-gray-300 mb-2 pb-1">Education</h3>
        {education.map(edu => (
          <div key={edu.id} className="mb-3">
             <div className="flex justify-between items-baseline">
                <h4 className="text-md font-bold">{edu.degree}</h4>
                <p className="text-xs font-semibold text-gray-500">{edu.startDate} - {edu.endDate}</p>
             </div>
            <h5 className="text-sm font-semibold italic text-gray-600 mb-1">{edu.institution}</h5>
             <p className="text-sm">{edu.description}</p>
          </div>
        ))}
      </section>

      <section>
        <h3 className="text-lg font-bold uppercase border-b border-gray-300 mb-2 pb-1">Skills</h3>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {skills.map(skill => (
            <span key={skill.id} className="text-sm">{skill.name}</span>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ClassicTemplate;
