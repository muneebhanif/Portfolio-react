import React, { useState } from 'react';
import { Github, Linkedin, Mail, ExternalLink, ArrowUpRight } from 'lucide-react';

const ContactSection = () => {
  const [hoveredContact, setHoveredContact] = useState(null);

  const contactMethods = [
    {
      id: 1,
      name: 'LinkedIn',
      icon: Linkedin,
      handle: '@MuneebHanifDev',
      url: 'https://www.linkedin.com/in/muneeb-hanif-dev/',
      color: 'from-blue-500 to-blue-700',
      bgColor: 'bg-blue-500',
      description: 'Let\'s connect professionally'
    },
    {
      id: 2,
      name: 'GitHub',
      icon: Github,
      handle: '@MuneebHanif',
      url: 'https://github.com/muneebhanif',
      color: 'from-gray-600 to-gray-800',
      bgColor: 'bg-gray-700',
      description: 'Check out my code'
    },
    {
      id: 3,
      name: 'Email',
      icon: Mail,
      handle: 'muneebhanif519@gmail.com',
      url: 'mailto:muneebhanif519@gmail.com',
      color: 'from-red-500 to-red-700',
      bgColor: 'bg-red-500',
      description: 'Send me a message'
    }
  ];

  const ContactCard = ({ contact, index }) => {
    const IconComponent = contact.icon;
    const isHovered = hoveredContact === contact.id;
    const delay = index * 150;

    return (
      <div
        className={`relative group cursor-pointer transition-all duration-300 ease-out transform-gpu ${
          isHovered ? 'scale-105 z-20' : 'scale-100 z-10'
        }`}
        style={{
          animationDelay: `${delay}ms`,
          transform: `perspective(1000px) rotateX(${isHovered ? -3 : 0}deg) rotateY(${isHovered ? 2 : 0}deg) translateZ(${isHovered ? '10px' : '0px'})`,
        }}
        onMouseEnter={() => setHoveredContact(contact.id)}
        onMouseLeave={() => setHoveredContact(null)}
        onClick={() => window.open(contact.url, '_blank')}
      >
        {/* Glow effect */}
        <div className={`absolute inset-0 bg-gradient-to-r ${contact.color} rounded-3xl blur-lg opacity-0 group-hover:opacity-25 transition-opacity duration-300 scale-105`}></div>
        
        {/* Card */}
        <div className="relative bg-black bg-opacity-90 backdrop-blur-sm border border-gray-700 rounded-3xl p-8 h-64 overflow-hidden">
          {/* Animated background pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className={`w-full h-full bg-gradient-to-br ${contact.color} animate-pulse`}></div>
          </div>
          
          {/* Large faded logo background */}
          <div className="absolute inset-0 flex items-center justify-center opacity-8">
            <IconComponent className="w-32 h-32 text-white transform rotate-3" />
          </div>
          
          {/* Floating particles */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className={`absolute w-1 h-1 bg-gray-400 rounded-full opacity-20 animate-ping`}
                style={{
                  left: `${25 + (i * 20)}%`,
                  top: `${15 + (i * 15)}%`,
                  animationDelay: `${i * 0.7}s`,
                  animationDuration: '4s'
                }}
              ></div>
            ))}
          </div>

          {/* Content */}
          <div className="relative z-10 h-full flex flex-col justify-between">
            {/* Top section with icon and external link indicator */}
            <div className="flex items-start justify-between">
              <div className={`p-4 rounded-2xl bg-gradient-to-r ${contact.color} shadow-xl transform transition-all duration-200 ${isHovered ? 'scale-105 rotate-3' : 'scale-100'}`}>
                <IconComponent className="w-8 h-8 text-white" />
              </div>
              <div className={`p-2 rounded-full bg-gray-800 opacity-0 group-hover:opacity-100 transition-all duration-300 ${isHovered ? 'rotate-45' : 'rotate-0'}`}>
                <ArrowUpRight className="w-4 h-4 text-gray-300" />
              </div>
            </div>

            {/* Bottom section with text */}
            <div className="space-y-3">
              <div>
                <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-white group-hover:to-gray-300 transition-all duration-300">
                  {contact.name}
                </h3>
                <p className="text-gray-400 !text-[15px]">{contact.description}</p>
              </div>
              
              <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full ${contact.bgColor} bg-opacity-20 border border-gray-600 group-hover:border-opacity-50 transition-all duration-300`}>
                <span className="text-white text-sm font-medium">{contact.handle}</span>
                <ExternalLink className="w-3 h-3 text-gray-300" />
              </div>
            </div>
          </div>

          {/* Hover overlay */}
          <div className={`absolute inset-0 bg-gradient-to-br ${contact.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-3xl`}></div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen py-20 px-4" style={{ backgroundColor: '#E5E7DF' }}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-block">
            <h2 className="text-6xl font-bold text-black mb-6 relative">
              Contact Me At
              <div className="absolute -bottom-3 left-0 w-full h-1.5 bg-gradient-to-r from-blue-500 via-red-500 to-gray-700 rounded-full"></div>
            </h2>
          </div>
          <p className="text-xl text-gray-700 mt-8 max-w-3xl mx-auto leading-relaxed">
            Ready to collaborate? Let's connect and build something amazing together. 
            Choose your preferred way to reach out!
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
          {contactMethods.map((contact, index) => (
            <ContactCard key={contact.id} contact={contact} index={index} />
          ))}
        </div>

        {/* Bottom decorative section */}
        <div className="text-center">
          <div className="inline-flex items-center space-x-3 px-8 py-4 bg-black bg-opacity-10 backdrop-blur-sm rounded-full border border-gray-400 hover:border-black transition-all duration-300 group">
            <div className="flex space-x-2">
              {contactMethods.map((contact, index) => {
                const IconComponent = contact.icon;
                return (
                  <div key={index} className={`p-2 rounded-full ${contact.bgColor} bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300`}>
                    <IconComponent className="w-4 h-4 text-black" />
                  </div>
                );
              })}
            </div>
            <span className="text-black font-semibold">Available for opportunities</span>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;