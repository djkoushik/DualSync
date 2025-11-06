
import React, { useState } from 'react';
import PersonalDetailsForm from './forms/PersonalDetailsForm';
import SummaryForm from './forms/SummaryForm';
import ExperienceForm from './forms/ExperienceForm';
import EducationForm from './forms/EducationForm';
import SkillsForm from './forms/SkillsForm';

type Tab = 'personal' | 'summary' | 'experience' | 'education' | 'skills';

const TabButton: React.FC<{
  label: string;
  icon: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex-1 p-3 text-sm md:text-base font-semibold text-center transition-colors duration-200 flex items-center justify-center gap-2 ${
      isActive
        ? 'bg-primary text-white'
        : 'text-gray-600 hover:bg-gray-200'
    }`}
  >
    <i className={`fas ${icon}`}></i>
    <span>{label}</span>
  </button>
);

const ResumeForm: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('personal');

  const renderContent = () => {
    switch (activeTab) {
      case 'personal':
        return <PersonalDetailsForm />;
      case 'summary':
        return <SummaryForm />;
      case 'experience':
        return <ExperienceForm />;
      case 'education':
        return <EducationForm />;
      case 'skills':
        return <SkillsForm />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg">
      <div className="flex border-b border-gray-200 rounded-t-xl overflow-hidden">
        <TabButton label="Personal" icon="fa-user" isActive={activeTab === 'personal'} onClick={() => setActiveTab('personal')} />
        <TabButton label="Summary" icon="fa-bullhorn" isActive={activeTab === 'summary'} onClick={() => setActiveTab('summary')} />
        <TabButton label="Experience" icon="fa-briefcase" isActive={activeTab === 'experience'} onClick={() => setActiveTab('experience')} />
        <TabButton label="Education" icon="fa-graduation-cap" isActive={activeTab === 'education'} onClick={() => setActiveTab('education')} />
        <TabButton label="Skills" icon="fa-cogs" isActive={activeTab === 'skills'} onClick={() => setActiveTab('skills')} />
      </div>
      <div className="p-6">
        {renderContent()}
      </div>
    </div>
  );
};

export default ResumeForm;
