
import React from 'react';
import { useResume } from '../hooks/useResume';
import type { Template } from '../types';

const templates: { id: Template; name: string }[] = [
  { id: 'modern', name: 'Modern' },
  { id: 'classic', name: 'Classic' },
];

const TemplateSelector: React.FC = () => {
  const { template, setTemplate } = useResume();

  return (
    <div className="flex items-center bg-gray-200 rounded-lg p-1">
      {templates.map((t) => (
        <button
          key={t.id}
          onClick={() => setTemplate(t.id)}
          className={`px-4 py-1 text-sm font-semibold rounded-md transition-colors duration-200 ${
            template === t.id ? 'bg-primary text-white shadow' : 'text-gray-600 hover:bg-gray-300'
          }`}
        >
          {t.name}
        </button>
      ))}
    </div>
  );
};

export default TemplateSelector;
