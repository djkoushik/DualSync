
import React from 'react';
import { ResumeProvider } from './context/ResumeContext';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';
import Header from './components/Header';

function App() {
  return (
    <ResumeProvider>
      <div className="min-h-screen font-sans">
        <Header />
        <main className="p-4 md:p-8 print:p-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 print:grid-cols-1">
            <div className="print:hidden">
              <ResumeForm />
            </div>
            <div className="print:block">
              <ResumePreview />
            </div>
          </div>
        </main>
      </div>
    </ResumeProvider>
  );
}

export default App;
