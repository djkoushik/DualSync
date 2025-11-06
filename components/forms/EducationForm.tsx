
import React from 'react';
import { useResume } from '../../hooks/useResume';
import type { Education } from '../../types';

const EducationForm: React.FC = () => {
  const { state, dispatch } = useResume();
  const { education } = state;

  const handleAdd = () => {
    dispatch({
      type: 'ADD_EDUCATION',
      payload: {
        id: `edu-${Date.now()}`,
        institution: '',
        degree: '',
        startDate: '',
        endDate: '',
        description: '',
      },
    });
  };

  const handleRemove = (id: string) => {
    dispatch({ type: 'REMOVE_EDUCATION', payload: id });
  };

  const handleChange = (id: string, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const eduToUpdate = education.find(edu => edu.id === id);
    if (eduToUpdate) {
      dispatch({ type: 'UPDATE_EDUCATION', payload: { ...eduToUpdate, [name]: value } });
    }
  };

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center border-b pb-2">
        <h2 className="text-xl font-bold text-gray-800">Education</h2>
        <button
          onClick={handleAdd}
          className="bg-secondary hover:bg-blue-600 text-white font-bold py-2 px-3 rounded-md transition duration-300 text-sm flex items-center gap-1"
        >
          <i className="fas fa-plus"></i> Add
        </button>
      </div>
      <div className="space-y-4">
        {education.map((edu) => (
          <div key={edu.id} className="p-4 border rounded-md relative space-y-2">
            <button
              onClick={() => handleRemove(edu.id)}
              className="absolute top-2 right-2 text-red-500 hover:text-red-700"
            >
              <i className="fas fa-trash-alt"></i>
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input name="degree" value={edu.degree} onChange={(e) => handleChange(edu.id, e)} placeholder="Degree" className="w-full p-2 border rounded" />
              <input name="institution" value={edu.institution} onChange={(e) => handleChange(edu.id, e)} placeholder="Institution" className="w-full p-2 border rounded" />
              <input name="startDate" value={edu.startDate} onChange={(e) => handleChange(edu.id, e)} placeholder="Start Date" className="w-full p-2 border rounded" />
              <input name="endDate" value={edu.endDate} onChange={(e) => handleChange(edu.id, e)} placeholder="End Date" className="w-full p-2 border rounded" />
            </div>
            <textarea name="description" value={edu.description} onChange={(e) => handleChange(edu.id, e)} placeholder="Description..." rows={2} className="w-full p-2 border rounded" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default EducationForm;
