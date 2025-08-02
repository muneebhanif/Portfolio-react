import React, { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import {
  Code, Database, Brain, Server, Cpu, Zap, Globe, Terminal
} from 'lucide-react';

const SkillsSection = () => {
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [progressVisible, setProgressVisible] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-quart',
      offset: 120
    });
    
    // Delay progress animation slightly for smoother load
    const timer = setTimeout(() => setProgressVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const skills = [
    {
      id: 1, name: 'MongoDB', category: 'Database', level: 90,
      icon: Database, description: 'NoSQL database design & query optimization',
      color: 'from-green-400 to-green-600'
    },
    {
      id: 2, name: 'Express.js', category: 'Backend', level: 85,
      icon: Server, description: 'Building RESTful APIs & middleware systems',
      color: 'from-gray-400 to-gray-600'
    },
    {
      id: 3, name: 'React.js', category: 'Frontend', level: 88,
      icon: Code, description: 'Building responsive component-based UIs',
      color: 'from-blue-400 to-blue-600'
    },
    {
      id: 4, name: 'Node.js', category: 'Runtime', level: 87,
      icon: Terminal, description: 'Server-side JavaScript execution',
      color: 'from-green-500 to-green-700'
    },
    {
      id: 5, name: 'Machine Learning', category: 'AI', level: 82,
      icon: Brain, description: 'Developing and tuning ML models',
      color: 'from-purple-400 to-purple-600'
    },
    {
      id: 6, name: 'Deep Learning', category: 'AI', level: 78,
      icon: Cpu, description: 'Neural networks implementation',
      color: 'from-indigo-400 to-indigo-600'
    },
    {
      id: 7, name: 'API Development', category: 'Backend', level: 92,
      icon: Globe, description: 'REST/GraphQL API design',
      color: 'from-orange-400 to-orange-600'
    },
    {
      id: 8, name: 'AI Integration', category: 'AI', level: 80,
      icon: Zap, description: 'AI solutions in full-stack apps',
      color: 'from-yellow-400 to-yellow-600'
    }
  ];

  const SkillCard = ({ skill, index }) => {
    const Icon = skill.icon;
    const isHovered = hoveredSkill === skill.id;

    return (
      <div
        className={`relative group transition-all rounded-2xl ${
          isHovered ? 'shadow-xl transform -translate-y-1' : ''
        }`}
        onMouseEnter={() => setHoveredSkill(skill.id)}
        onMouseLeave={() => setHoveredSkill(null)}
      >
        {/* Glow background */}
        <div
          className={`absolute inset-0 bg-gradient-to-r ${skill.color} rounded-2xl blur-lg opacity-0 group-hover:opacity-20 transition duration-300`}
        />

        {/* Card */}
        <div className="relative bg-black bg-opacity-90 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 h-full flex flex-col">
          {/* Icon + Category */}
          <div className="flex justify-between items-center mb-4">
            <div
              className={`p-3 rounded-xl bg-gradient-to-r ${skill.color} shadow-lg transition-transform duration-300 ${
                isHovered ? 'scale-110' : 'scale-100'
              }`}
            >
              <Icon className="w-5 h-5 text-white" />
            </div>
            <span className="text-xs bg-gray-800 text-gray-300 px-2.5 py-1 rounded-full">
              {skill.category}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-white text-lg font-semibold mb-3">
            {skill.name}
          </h3>

          {/* Description */}
          <p className="text-gray-400 !text-[15px] mb-5 min-h-[3.5rem] line-clamp-2">
            {skill.description}
          </p>

          {/* Progress */}
          <div className="mt-auto">
            <div className="flex justify-between text-xs text-gray-500 mb-1.5">
              <span>Proficiency</span>
              <span className="text-white font-medium">{skill.level}%</span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r ${skill.color} transition-all duration-1000 ease-out rounded-full`}
                style={{
                  width: progressVisible ? `${skill.level}%` : '0%'
                }}
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6" style={{ backgroundColor: '#E5E7DF' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-black mb-3 relative inline-block">
            Technical Skills
            <span className="block h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-green-500 w-full mt-2 rounded-full" />
          </h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-xl mx-auto mt-4">
            Expertise in MERN Stack development and AI-powered solutions.
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap justify-center items-center gap-3 mt-6">
            {['MERN', 'AI/ML', 'Full Stack', 'Backend'].map((tech) => (
              <div
                key={tech}
                className="px-3.5 py-1.5 bg-black text-white rounded-full text-sm font-medium transition-transform hover:scale-105"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {skills.map((skill, index) => (
            <SkillCard key={skill.id} skill={skill} index={index} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12 sm:mt-16">
          <button className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition-all duration-300 group">
            <span className="font-medium sm:font-semibold text-sm sm:text-base">
              Let's Build Something Amazing
            </span>
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SkillsSection;