
import React from 'react';
import { useResume } from '../../hooks/useResume';
import type { Experience } from '../../types';

const ExperienceForm: React.FC = () => {
  const { state, dispatch } = useResume();
  const { experience } = state;

  const handleAdd = () => {
    dispatch({
      type: 'ADD_EXPERIENCE',
      payload: {
        id: `exp-${Date.now()}`,
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        description: '',
      },
    });
  };

  const handleRemove = (id: string) => {
    dispatch({ type: 'REMOVE_EXPERIENCE', payload: id });
  };

  const handleChange = (id: string, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const expToUpdate = experience.find(exp => exp.id === id);
    if (expToUpdate) {
      dispatch({ type: 'UPDATE_EXPERIENCE', payload: { ...expToUpdate, [name]: value } });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b pb-2">
        <h2 className="text-xl font-bold text-gray-800">Experience</h2>
        <button
          onClick={handleAdd}
          className="bg-secondary hover:bg-blue-600 text-white font-bold py-2 px-3 rounded-md transition duration-300 text-sm flex items-center gap-1"
        >
          <i className="fas fa-plus"></i> Add
        </button>
      </div>
      <div className="space-y-4">
        {experience.map((exp) => (
          <div key={exp.id} className="p-4 border rounded-md relative space-y-2">
            <button
              onClick={() => handleRemove(exp.id)}
              className="absolute top-2 right-2 text-red-500 hover:text-red-700"
            >
              <i className="fas fa-trash-alt"></i>
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input name="position" value={exp.position} onChange={(e) => handleChange(exp.id, e)} placeholder="Position" className="w-full p-2 border rounded" />
              <input name="company" value={exp.company} onChange={(e) => handleChange(exp.id, e)} placeholder="Company" className="w-full p-2 border rounded" />
              <input name="startDate" value={exp.startDate} onChange={(e) => handleChange(exp.id, e)} placeholder="Start Date (e.g., Jan 2020)" className="w-full p-2 border rounded" />
              <input name="endDate" value={exp.endDate} onChange={(e) => handleChange(exp.id, e)} placeholder="End Date (e.g., Present)" className="w-full p-2 border rounded" />
            </div>
            <textarea name="description" value={exp.description} onChange={(e) => handleChange(exp.id, e)} placeholder="Description..." rows={3} className="w-full p-2 border rounded" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExperienceForm;
