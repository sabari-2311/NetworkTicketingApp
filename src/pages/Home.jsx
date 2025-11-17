import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  const features = [
    {
      title: "Ticket Management",
      description: "Create and manage network tickets with ease",
      icon: "📝"
    },
    {
      title: "Real-time Tracking",
      description: "Monitor ticket status and updates in real-time",
      icon: "🔍"
    },
    {
      title: "Team Collaboration",
      description: "Assign tickets and collaborate with team members",
      icon: "👥"
    },
    {
      title: "Analytics",
      description: "Get insights on ticket resolution and performance",
      icon: "📊"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-indigo-600 mb-4">
            Welcome to Network Ticketing App
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Streamline your network issue resolution process with our comprehensive ticketing system
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg p-6 transform transition-transform hover:scale-105"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button 
            onClick={() => navigate('/register')}
            className="bg-indigo-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-indigo-700 transition-colors"
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}
