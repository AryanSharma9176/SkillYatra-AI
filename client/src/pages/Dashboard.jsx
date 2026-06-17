import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import { Book, Bot, Folder, Compass, CheckCircle } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoadmap = async () => {
      try {
        const { data } = await API.get('/roadmap');
        setRoadmap(data);
      } catch (error) {
        console.error("Failed to fetch roadmap", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRoadmap();
  }, []);

  if (loading) {
    return <div className="text-center p-8">Loading dashboard...</div>;
  }

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-2">Welcome, {user?.name}!</h1>
      {roadmap ? (
        <>
          <p className="text-gray-400 mb-8">Your goal: {roadmap.goal}</p>

          {/* Progress Section */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="font-bold text-lg">Progress</h3>
              <p className="text-3xl font-bold text-indigo-400">{Math.round(roadmap.progress)}%</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="font-bold text-lg">Steps Completed</h3>
              <p className="text-3xl font-bold text-indigo-400">{roadmap.steps.filter(s => s.completed).length} / {roadmap.steps.length}</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="font-bold text-lg">Learning Streak</h3>
              <p className="text-3xl font-bold text-indigo-400">{user.streak || 0} days</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Link to="/roadmap" className="bg-indigo-600 hover:bg-indigo-700 p-6 rounded-lg flex items-center">
              <Book className="mr-4" /> Continue Roadmap
            </Link>
            <Link to="/chat" className="bg-gray-700 hover:bg-gray-600 p-6 rounded-lg flex items-center">
              <Bot className="mr-4" /> Ask AI Question
            </Link>
            <Link to="/projects" className="bg-gray-700 hover:bg-gray-600 p-6 rounded-lg flex items-center">
              <Folder className="mr-4" /> Find a Project
            </Link>
            <Link to="/resources" className="bg-gray-700 hover:bg-gray-600 p-6 rounded-lg flex items-center">
              <Compass className="mr-4" /> Browse Resources
            </Link>
          </div>

          {/* Next Steps */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Your Next Steps</h2>
            <div className="space-y-4">
              {roadmap.steps.filter(s => !s.completed).slice(0, 3).map(step => (
                <div key={step._id} className="bg-gray-800 p-4 rounded-lg flex justify-between items-center">
                  <div>
                    <h3 className="font-bold">{step.title}</h3>
                    <p className="text-sm text-gray-400">{step.duration}</p>
                  </div>
                  <Link to="/roadmap" className="text-indigo-400 hover:underline">View</Link>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="text-center p-8 bg-gray-800 rounded-lg">
            <h2 className="text-2xl font-bold mb-4">No roadmap found!</h2>
            <p className="mb-4">It looks like you haven't generated a learning roadmap yet.</p>
            <Link to="/onboarding" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded">
                Create Your Roadmap
            </Link>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
