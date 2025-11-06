// FIX: Import React types to resolve "Cannot find namespace 'React'" error.
import type { Dispatch, SetStateAction } from 'react';

export interface PersonalDetails {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  address: string;
  linkedin: string;
  github: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Skill {
  id: string;
  name: string;
}

export type Template = 'classic' | 'modern';

export interface ResumeData {
  personal: PersonalDetails;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
}

export type ResumeAction =
  | { type: 'UPDATE_PERSONAL'; payload: Partial<PersonalDetails> }
  | { type: 'UPDATE_SUMMARY'; payload: string }
  | { type: 'ADD_EXPERIENCE'; payload: Experience }
  | { type: 'UPDATE_EXPERIENCE'; payload: Experience }
  | { type: 'REMOVE_EXPERIENCE'; payload: string }
  | { type: 'ADD_EDUCATION'; payload: Education }
  | { type: 'UPDATE_EDUCATION'; payload: Education }
  | { type: 'REMOVE_EDUCATION'; payload: string }
  | { type: 'ADD_SKILL'; payload: Skill }
  | { type: 'UPDATE_SKILL'; payload: { id: string; name: string } }
  | { type: 'REMOVE_SKILL'; payload: string }
  | { type: 'SET_STATE'; payload: ResumeData };

export interface ResumeContextType {
  state: ResumeData;
  dispatch: Dispatch<ResumeAction>;
  template: Template;
  setTemplate: Dispatch<SetStateAction<Template>>;
}
