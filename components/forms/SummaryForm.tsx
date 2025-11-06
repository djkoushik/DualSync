
import React from 'react';
import { useResume } from '../../hooks/useResume';

const SummaryForm: React.FC = () => {
  const { state, dispatch } = useResume();

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    dispatch({ type: 'UPDATE_SUMMARY', payload: e.target.value });
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-800 border-b pb-2">Professional Summary</h2>
      <div>
        <label htmlFor="summary" className="block text-sm font-medium text-gray-700 mb-1">
          Summary
        </label>
        <textarea
          id="summary"
          name="summary"
          rows={6}
          value={state.summary}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
          placeholder="Write a brief summary about your professional background..."
        />
      </div>
    </div>
  );
};

export default SummaryForm;
