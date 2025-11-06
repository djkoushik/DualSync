
import { useContext } from 'react';
import { ResumeContext } from '../context/ResumeContext';
import type { ResumeContextType } from '../types';

export const useResume = (): ResumeContextType => {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
};
