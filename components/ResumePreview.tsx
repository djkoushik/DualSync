
import React from 'react';
import { useResume } from '../hooks/useResume';
import ClassicTemplate from '../templates/ClassicTemplate';
import ModernTemplate from '../templates/ModernTemplate';

const ResumePreview: React.FC = () => {
  const { state, template } = useResume();

  const renderTemplate = () => {
    switch (template) {
      case 'classic':
        return <ClassicTemplate data={state} />;
      case 'modern':
        return <ModernTemplate data={state} />;
      default:
        return <ModernTemplate data={state} />;
    }
  };

  return (
    <div className="sticky top-8">
       <div 
        id="resume-preview" 
        className="bg-white rounded-xl shadow-lg aspect-[210/297] w-full overflow-hidden"
        style={{
          transformOrigin: 'top center',
        }}
       >
        {renderTemplate()}
      </div>
    </div>
  );
};

export default ResumePreview;
