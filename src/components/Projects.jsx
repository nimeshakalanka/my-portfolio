import React from 'react';
import { Github, ExternalLink } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A full-featured online shopping platform with payment integration, inventory management, and admin dashboard. Built with modern technologies for scalability.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe", "Tailwind CSS"],
      github: "#",
      demo: "#",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop"
    },
    {
      title: "Social Media Dashboard",
      description: "A comprehensive analytics dashboard for social media management with real-time data visualization and automated reporting features.",
      technologies: ["React", "D3.js", "Firebase", "Material-UI"],
      github: "#",
      demo: "#",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop"
    },
    {
      title: "Task Management App",
      description: "A collaborative project management tool with real-time updates, team collaboration, and advanced filtering capabilities.",
      technologies: ["Vue.js", "Socket.io", "Express", "PostgreSQL"],
      github: "#",
      demo: "#",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop"
    },
    {
      title: "Weather Forecast App",
      description: "A beautiful weather application with location-based forecasts, interactive maps, and detailed weather analytics.",
      technologies: ["React Native", "OpenWeather API", "Redux"],
      github: "#",
      demo: "#",
      image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop"
    }
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-slate-800/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Here are some of my recent works that showcase my skills and creativity
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full mt-4"></div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Featured Project */}
          <div className="lg:col-span-2 bg-gradient-to-br from-slate-800/80 to-slate-700/80 backdrop-blur-lg rounded-2xl overflow-hidden border border-slate-600 hover:border-blue-400/50 transition-all duration-500 transform hover:scale-[1.02]">
            <div className="md:flex">
              <div className="md:w-1/2">
                <img
                  src={projects[0].image}
                  alt={projects[0].title}
                  className="w-full h-64 md:h-full object-cover"
                />
              </div>
              
              <div className="md:w-1/2 p-8 flex flex-col justify-center">
                <div className="bg-blue-400/10 text-blue-400 px-3 py-1 rounded-full text-sm font-medium w-fit mb-4">
                  Featured Project
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{projects[0].title}</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {projects[0].description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {projects[0].technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="bg-blue-600/20 text-blue-300 px-3 py-1 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex space-x-4">
                  <a
                    href={projects[0].github}
                    className="flex items-center text-gray-400 hover:text-white transition-colors group"
                  >
                    <Github size={18} className="mr-2 group-hover:scale-110 transition-transform" />
                    View Code
                  </a>
                  <a
                    href={projects[0].demo}
                    className="flex items-center text-gray-400 hover:text-blue-400 transition-colors group"
                  >
                    <ExternalLink size={18} className="mr-2 group-hover:scale-110 transition-transform" />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Other Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.slice(1).map((project, index) => (
            <div
              key={index}
              className="group bg-slate-800/50 backdrop-blur-lg rounded-2xl overflow-hidden border border-slate-700 hover:border-blue-400/50 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="bg-blue-600/20 text-blue-300 px-2 py-1 rounded-md text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex space-x-4">
                  <a
                    href={project.github}
                    className="flex items-center text-gray-400 hover:text-white transition-colors text-sm group"
                  >
                    <Github size={16} className="mr-2 group-hover:scale-110 transition-transform" />
                    Code
                  </a>
                  <a
                    href={project.demo}
                    className="flex items-center text-gray-400 hover:text-blue-400 transition-colors text-sm group"
                  >
                    <ExternalLink size={16} className="mr-2 group-hover:scale-110 transition-transform" />
                    Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;