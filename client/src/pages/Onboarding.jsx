import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../services/api';

const goals = [
  "Web Development", "Data Science", "Machine Learning", "DevOps & Cloud",
  "Cybersecurity", "Mobile Development", "UI/UX Design", "Blockchain"
];
const levels = ["Beginner", "Intermediate", "Advanced"];
const times = ["2 hrs/week", "5 hrs/week", "10+ hrs/week"];

const Onboarding = () => {
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState('');
  const [level, setLevel] = useState('');
  const [hoursPerWeek, setHoursPerWeek] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleGenerateRoadmap = async () => {
    if (!goal || !level || !hoursPerWeek) {
      toast.error("Please complete all steps.");
      return;
    }
    setLoading(true);
    try {
      await API.post('/roadmap/generate', { goal, level, hoursPerWeek });
      toast.success("Roadmap generated successfully!");
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to generate roadmap.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold text-center mb-8">Let's Personalize Your Path</h1>
      
      {/* Step 1 */}
      {step === 1 && (
        <div>
          <h2 className="text-2xl font-bold mb-4">1. Choose Your Learning Goal</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {goals.map(g => (
              <button key={g} onClick={() => { setGoal(g); setStep(2); }} className={`p-4 rounded-lg text-center font-semibold ${goal === g ? 'bg-indigo-600' : 'bg-gray-700 hover:bg-gray-600'}`}>
                {g}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <div>
          <h2 className="text-2xl font-bold mb-4">2. Choose Your Current Level</h2>
          <div className="flex justify-center gap-4">
            {levels.map(l => (
              <button key={l} onClick={() => { setLevel(l); setStep(3); }} className={`p-4 rounded-lg font-semibold ${level === l ? 'bg-indigo-600' : 'bg-gray-700 hover:bg-gray-600'}`}>
                {l}
              </button>
            ))}
          </div>
          <button onClick={() => setStep(1)} className="mt-4 text-indigo-400">Back</button>
        </div>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <div>
          <h2 className="text-2xl font-bold mb-4">3. Choose Your Weekly Study Time</h2>
          <div className="flex justify-center gap-4">
            {times.map(t => (
              <button key={t} onClick={() => setHoursPerWeek(t)} className={`p-4 rounded-lg font-semibold ${hoursPerWeek === t ? 'bg-indigo-600' : 'bg-gray-700 hover:bg-gray-600'}`}>
                {t}
              </button>
            ))}
          </div>
           <button onClick={() => setStep(2)} className="mt-4 text-indigo-400">Back</button>
        </div>
      )}

      {goal && level && hoursPerWeek && (
        <div className="text-center mt-8">
          <button onClick={handleGenerateRoadmap} disabled={loading} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full text-lg">
            {loading ? 'Generating...' : 'Generate My Roadmap'}
          </button>
        </div>
      )}
    </div>
  );
};

export default Onboarding;
