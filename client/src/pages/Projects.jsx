import React, { useState, useEffect } from 'react';
import API from '../services/api';
import { toast } from 'react-toastify';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const { data } = await API.get('/projects');
        setProjects(data);
      } catch (error) {
        toast.error("Failed to fetch projects.");
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);
  
  const generateNewProjects = async () => {
      setLoading(true);
      try {
          const roadmapRes = await API.get('/roadmap');
          const {goal, level} = roadmapRes.data;
          const { data } = await API.post('/projects/generate', {goal, level});
          setProjects(data);
      } catch (error) {
          toast.error("Failed to generate new projects.");
      } finally {
          setLoading(false);
      }
  }

  const filteredProjects = projects.filter(p => filter === 'All' || p.level === filter);

  return (
    <div className="container mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Project Ideas</h1>
        <button onClick={generateNewProjects} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded">
            Generate New Ideas
        </button>
      </div>

      <div className="flex gap-4 mb-8">
        {['All', 'Beginner', 'Intermediate', 'Advanced'].map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-full ${filter === f ? 'bg-indigo-600' : 'bg-gray-700'}`}>
            {f}
          </button>
        ))}
      </div>

      {loading ? <p>Loading projects...</p> : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((proj, index) => (
            <div key={index} className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-2">{proj.title}</h3>
              <p className="text-gray-400 mb-4">{proj.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {proj.technologies.map(tech => <span key={tech} className="bg-gray-700 px-2 py-1 rounded-full text-sm">{tech}</span>)}
              </div>
              <p className="text-sm text-indigo-400">Time: {proj.estimatedTime}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Projects;
