import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero = ({ scrollToSection }) => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-slate-900 to-purple-900/20"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_70%)]"></div>
      
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="relative inline-block">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
              alt="Profile"
              className="w-32 h-32 md:w-40 md:h-40 rounded-full mx-auto border-4 border-blue-400 shadow-2xl shadow-blue-400/25"
            />
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-400/20 to-purple-400/20 animate-pulse"></div>
          </div>
        </div>
        
        <div className="space-y-4 mb-8">
          <p className="text-lg text-blue-400 font-medium tracking-wider">
            HELLO, I'M
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
            <span className="bg-gradient-to-r from-white via-blue-200 to-blue-400 bg-clip-text text-transparent">
              Pavan Uthsara
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 font-light">
            Full Stack Developer & UI/UX Designer
          </p>
        </div>
        
        <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          I craft digital experiences that combine beautiful design with powerful functionality. 
          Specializing in modern web technologies and user-centered design principles.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button
            onClick={() => scrollToSection('projects')}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-blue-500/25"
          >
            View My Work
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-slate-900 px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-blue-400/25"
          >
            Let's Connect
          </button>
        </div>

        <div className="animate-bounce">
          <ChevronDown 
            size={32} 
            className="text-blue-400 mx-auto cursor-pointer" 
            onClick={() => scrollToSection('about')} 
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;