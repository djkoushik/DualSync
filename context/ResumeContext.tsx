
import React, { createContext, useReducer, useState } from 'react';
import type { ResumeData, ResumeAction, ResumeContextType, Template } from '../types';
import { initialResumeData } from '../constants';

const resumeReducer = (state: ResumeData, action: ResumeAction): ResumeData => {
  switch (action.type) {
    case 'UPDATE_PERSONAL':
      return { ...state, personal: { ...state.personal, ...action.payload } };
    case 'UPDATE_SUMMARY':
      return { ...state, summary: action.payload };
    case 'ADD_EXPERIENCE':
      return { ...state, experience: [...state.experience, action.payload] };
    case 'UPDATE_EXPERIENCE':
      return {
        ...state,
        experience: state.experience.map((exp) =>
          exp.id === action.payload.id ? action.payload : exp
        ),
      };
    case 'REMOVE_EXPERIENCE':
      return {
        ...state,
        experience: state.experience.filter((exp) => exp.id !== action.payload),
      };
    case 'ADD_EDUCATION':
      return { ...state, education: [...state.education, action.payload] };
    case 'UPDATE_EDUCATION':
       return {
        ...state,
        education: state.education.map((edu) =>
          edu.id === action.payload.id ? action.payload : edu
        ),
      };
    case 'REMOVE_EDUCATION':
       return {
        ...state,
        education: state.education.filter((edu) => edu.id !== action.payload),
      };
    case 'ADD_SKILL':
      return { ...state, skills: [...state.skills, action.payload] };
    case 'UPDATE_SKILL':
      return {
        ...state,
        skills: state.skills.map((skill) =>
          skill.id === action.payload.id ? action.payload : skill
        ),
      };
    case 'REMOVE_SKILL':
      return {
        ...state,
        skills: state.skills.filter((skill) => skill.id !== action.payload),
      };
    case 'SET_STATE':
      return action.payload;
    default:
      return state;
  }
};

export const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export const ResumeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(resumeReducer, initialResumeData);
  const [template, setTemplate] = useState<Template>('modern');

  return (
    <ResumeContext.Provider value={{ state, dispatch, template, setTemplate }}>
      {children}
    </ResumeContext.Provider>
  );
};
