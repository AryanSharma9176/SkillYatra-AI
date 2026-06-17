import React, { useState, useEffect } from 'react';
import API from '../services/api';
import ResourceCard from '../components/ResourceCard';
import { toast } from 'react-toastify';

const Resources = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const { data } = await API.get(`/resources?type=${filter}`);
        setResources(data);
      } catch (error) {
        toast.error("Failed to fetch resources.");
      } finally {
        setLoading(false);
      }
    };
    fetchResources();
  }, [filter]);

  const filteredResources = resources.filter(res => 
    res.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">Resource Library</h1>

      <div className="flex justify-between items-center mb-8">
        <div className="flex gap-2">
          {['All', 'Videos', 'Courses', 'Articles', 'Docs', 'Tools'].map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-full ${filter === f ? 'bg-indigo-600' : 'bg-gray-700'}`}>
              {f}
            </button>
          ))}
        </div>
        <input
          type="text"
          placeholder="Search resources..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="p-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {loading ? <p>Loading resources...</p> : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredResources.map(res => (
            <ResourceCard key={res._id} resource={res} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Resources;
