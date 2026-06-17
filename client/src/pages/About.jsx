import React from 'react';

const About = () => {
  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-4">About SkillPath AI</h1>
      <p className="text-lg text-gray-400 mb-8">
        Our mission is to make quality technology education accessible to everyone, everywhere. We align with the United Nations Sustainable Development Goal 4 (Quality Education) by providing personalized, AI-driven learning paths that adapt to individual needs.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        <div className="bg-gray-800 p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-2">Personalized</h3>
          <p>Learning paths designed just for you.</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-2">AI Powered</h3>
          <p>Leveraging cutting-edge AI for content and support.</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-2">Progress Driven</h3>
          <p>Track your journey and stay motivated.</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-2">Free & Open</h3>
          <p>Committed to providing accessible education.</p>
        </div>
      </div>

      <h2 className="text-3xl font-bold text-center mb-8">Our Tech Stack</h2>
      <div className="flex justify-center flex-wrap gap-4">
        <span className="bg-gray-700 text-white px-4 py-2 rounded-full">React</span>
        <span className="bg-gray-700 text-white px-4 py-2 rounded-full">Node.js</span>
        <span className="bg-gray-700 text-white px-4 py-2 rounded-full">MongoDB</span>
        <span className="bg-gray-700 text-white px-4 py-2 rounded-full">Express</span>
        <span className="bg-gray-700 text-white px-4 py-2 rounded-full">Groq AI</span>
        <span className="bg-gray-700 text-white px-4 py-2 rounded-full">Tailwind CSS</span>
        <span className="bg-gray-700 text-white px-4 py-2 rounded-full">JWT</span>
      </div>
    </div>
  );
};

export default About;
