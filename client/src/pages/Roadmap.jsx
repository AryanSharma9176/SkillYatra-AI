import React, { useState, useEffect } from 'react';
import API from '../services/api';
import RoadmapCard from '../components/RoadmapCard';
import { toast } from 'react-toastify';

const Roadmap = () => {
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchRoadmap = async () => {
    try {
      const { data } = await API.get('/roadmap');
      setRoadmap(data);
    } catch (error) {
      toast.error("Failed to fetch roadmap.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoadmap();
  }, []);

  const handleStepCompletion = async () => {
      // Re-fetch the roadmap to update progress
      fetchRoadmap();
  }

  if (loading) {
    return <div className="text-center p-8">Loading roadmap...</div>;
  }

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-2">{roadmap?.goal} Roadmap</h1>
      <p className="text-gray-400 mb-8">Your personalized path to mastery.</p>
      
      <div className="relative">
        {/* Progress Bar Line */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-gray-700"></div>

        <div className="space-y-8">
          {roadmap?.steps.map((step, index) => (
            <RoadmapCard 
                key={step._id} 
                step={step} 
                index={index} 
                onStepComplete={handleStepCompletion}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Roadmap;
