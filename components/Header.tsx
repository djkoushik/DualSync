
import React from 'react';
import TemplateSelector from './TemplateSelector';

const Header: React.FC = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <header className="bg-white shadow-md p-4 flex justify-between items-center print:hidden">
      <div className="flex items-center gap-3">
        <i className="fas fa-file-alt text-3xl text-primary"></i>
        <h1 className="text-2xl font-bold text-gray-800">AI Resume Builder</h1>
      </div>
      <div className="flex items-center gap-4">
        <TemplateSelector />
        <button
          onClick={handlePrint}
          className="bg-primary hover:bg-blue-800 text-white font-bold py-2 px-4 rounded-lg transition duration-300 flex items-center gap-2"
        >
          <i className="fas fa-print"></i>
          <span>Print / PDF</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
