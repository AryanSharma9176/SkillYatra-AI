import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Bot, Target, BarChart } from 'lucide-react';

const Home = () => {
  return (
    <div className="bg-gray-900 text-white">
      {/* Hero Section */}
      <section className="text-center py-20 px-4">
        <h1 className="text-5xl font-bold mb-4">Learn Smarter with AI-Powered Roadmaps</h1>
        <p className="text-xl text-gray-400 mb-8">Your personalized guide to mastering new skills. Let AI build your learning path.</p>
        <Link to="/register" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-full text-lg">
          Get Started for Free
        </Link>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-gray-800">
        <div className="container mx-auto grid md:grid-cols-4 gap-8 text-center">
          <div className="feature-card">
            <Rocket className="h-12 w-12 mx-auto mb-4 text-indigo-400" />
            <h3 className="text-xl font-bold mb-2">AI Roadmap Generator</h3>
            <p className="text-gray-400">Personalized learning paths tailored to your goals and skill level.</p>
          </div>
          <div className="feature-card">
            <Bot className="h-12 w-12 mx-auto mb-4 text-indigo-400" />
            <h3 className="text-xl font-bold mb-2">AI Doubt Assistant</h3>
            <p className="text-gray-400">Get instant answers to your technical questions, 24/7.</p>
          </div>
          <div className="feature-card">
            <Target className="h-12 w-12 mx-auto mb-4 text-indigo-400" />
            <h3 className="text-xl font-bold mb-2">Project Ideas</h3>
            <p className="text-gray-400">AI-suggested projects to apply your skills and build a portfolio.</p>
          </div>
          <div className="feature-card">
            <BarChart className="h-12 w-12 mx-auto mb-4 text-indigo-400" />
            <h3 className="text-xl font-bold mb-2">Progress Tracking</h3>
            <p className="text-gray-400">Visualize your learning journey and stay motivated.</p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4">
        <h2 className="text-4xl font-bold text-center mb-12">How It Works</h2>
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-center gap-12">
            <div className="text-center">Step 1: Tell us your goals</div>
            <div className="text-center">Step 2: Get your AI roadmap</div>
            <div className="text-center">Step 3: Learn and track progress</div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-gray-800">
        <h2 className="text-4xl font-bold text-center mb-12">Loved by Learners Worldwide</h2>
        <div className="container mx-auto grid md:grid-cols-3 gap-8">
          <div className="testimonial-card p-6 bg-gray-700 rounded-lg">
            <p className="text-gray-300 mb-4">"SkillPath AI created a perfect roadmap for me to learn DevOps. I finally feel like I have a clear path."</p>
            <p className="font-bold">- Alex Johnson</p>
          </div>
          <div className="testimonial-card p-6 bg-gray-700 rounded-lg">
            <p className="text-gray-300 mb-4">"The AI chat is a lifesaver. I can get unstuck so much faster now without waiting for answers on forums."</p>
            <p className="font-bold">- Sarah Lee</p>
          </div>
          <div className="testimonial-card p-6 bg-gray-700 rounded-lg">
            <p className="text-gray-300 mb-4">"I landed my first web dev job thanks to the projects suggested by this platform. Highly recommended!"</p>
            <p className="font-bold">- Michael Chen</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-20 px-4">
        <h2 className="text-4xl font-bold mb-4">Ready to Accelerate Your Learning?</h2>
        <p className="text-xl text-gray-400 mb-8">Join thousands of learners and start your AI-guided journey today.</p>
        <Link to="/register" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-full text-lg">
          Start Learning Now
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 p-4 text-center text-gray-400">
        <p>&copy; {new Date().getFullYear()} SkillPath AI. All rights reserved.</p>
        <Link to="/about" className="hover:text-white">About Us</Link>
      </footer>
    </div>
  );
};

export default Home;
