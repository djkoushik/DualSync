
import React from 'react';
import { useResume } from '../../hooks/useResume';
import type { PersonalDetails } from '../../types';

const InputField: React.FC<{
  label: string;
  name: keyof PersonalDetails;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
}> = ({ label, name, value, onChange, placeholder, type = 'text' }) => (
  <div>
    <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
      {label}
    </label>
    <input
      type={type}
      id={name}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
    />
  </div>
);

const PersonalDetailsForm: React.FC = () => {
  const { state, dispatch } = useResume();
  const { personal } = state;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({
      type: 'UPDATE_PERSONAL',
      payload: { [e.target.name]: e.target.value },
    });
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-800 border-b pb-2">Personal Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField label="Full Name" name="fullName" value={personal.fullName} onChange={handleChange} placeholder="e.g., Jane Doe" />
        <InputField label="Job Title" name="jobTitle" value={personal.jobTitle} onChange={handleChange} placeholder="e.g., Senior Frontend Developer" />
        <InputField label="Email" name="email" value={personal.email} onChange={handleChange} type="email" placeholder="e.g., jane.doe@example.com" />
        <InputField label="Phone" name="phone" value={personal.phone} onChange={handleChange} placeholder="e.g., 123-456-7890" />
        <InputField label="Address" name="address" value={personal.address} onChange={handleChange} placeholder="e.g., San Francisco, CA" />
        <InputField label="LinkedIn" name="linkedin" value={personal.linkedin} onChange={handleChange} placeholder="e.g., linkedin.com/in/janedoe" />
        <InputField label="GitHub" name="github" value={personal.github} onChange={handleChange} placeholder="e.g., github.com/janedoe" />
      </div>
    </div>
  );
};

export default PersonalDetailsForm;
