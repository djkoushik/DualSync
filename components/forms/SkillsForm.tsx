
import React, { useState } from 'react';
import { useResume } from '../../hooks/useResume';

const SkillsForm: React.FC = () => {
  const { state, dispatch } = useResume();
  const { skills } = state;
  const [newSkill, setNewSkill] = useState('');

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSkill.trim()) {
      dispatch({
        type: 'ADD_SKILL',
        payload: { id: `skill-${Date.now()}`, name: newSkill.trim() },
      });
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (id: string) => {
    dispatch({ type: 'REMOVE_SKILL', payload: id });
  };

  return (
    <div className="space-y-6">
       <div className="border-b pb-2">
        <h2 className="text-xl font-bold text-gray-800">Skills</h2>
      </div>
      <form onSubmit={handleAddSkill} className="flex gap-2">
        <input
          type="text"
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          placeholder="Add a new skill"
          className="flex-grow px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
        />
        <button
          type="submit"
          className="bg-secondary hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-md transition duration-300"
        >
          Add
        </button>
      </form>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <div
            key={skill.id}
            className="flex items-center bg-blue-100 text-blue-800 text-sm font-medium pl-3 pr-2 py-1 rounded-full"
          >
            {skill.name}
            <button
              onClick={() => handleRemoveSkill(skill.id)}
              className="ml-2 text-blue-500 hover:text-blue-700"
            >
              &times;
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsForm;
