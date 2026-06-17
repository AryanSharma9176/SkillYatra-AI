import React from 'react';
import { Link } from 'lucide-react';

const ResourceCard = ({ resource }) => {
  return (
    <a href={resource.url} target="_blank" rel="noopener noreferrer" className="block bg-gray-800 p-6 rounded-lg hover:bg-gray-700">
      <div className="flex justify-between items-start">
        <h3 className="text-xl font-bold mb-2">{resource.title}</h3>
        <Link className="text-indigo-400" />
      </div>
      <p className="text-gray-400 mb-4">Topic: {resource.topic}</p>
      <span className="bg-gray-700 px-2 py-1 rounded-full text-sm">{resource.type}</span>
    </a>
  );
};

export default ResourceCard;
