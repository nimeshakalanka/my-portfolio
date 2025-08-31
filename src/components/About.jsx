import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const About = () => {
  const skills = [
    { name: "JavaScript", level: 95, color: "from-yellow-400 to-orange-500" },
    { name: "React.js", level: 90, color: "from-blue-400 to-cyan-500" },
    { name: "Node.js", level: 85, color: "from-green-400 to-emerald-500" },
    { name: "Python", level: 80, color: "from-purple-400 to-indigo-500" },
    { name: "MongoDB", level: 75, color: "from-green-500 to-teal-500" },
    { name: "UI/UX Design", level: 85, color: "from-pink-400 to-red-500" }
  ];

  return (
    <section id="about" className="py-20 px-4 bg-slate-800/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full"></div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">
              I'm a passionate developer who loves creating amazing digital experiences
            </h3>
            
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              With over 3 years of experience in web development, I specialize in creating 
              modern, responsive applications that deliver exceptional user experiences. 
              I'm passionate about clean code, innovative solutions, and staying up-to-date 
              with the latest technologies.
            </p>
            
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              My journey in tech started with a curiosity about how things work, and it has 
              evolved into a career focused on building products that make a difference. 
              I believe in the power of technology to solve real-world problems.
            </p>

            <div className="flex space-x-6">
              <a 
                href="#" 
                className="text-gray-400 hover:text-blue-400 transition-all duration-300 transform hover:scale-110"
              >
                <Github size={28} />
              </a>
              <a 
                href="#" 
                className="text-gray-400 hover:text-blue-400 transition-all duration-300 transform hover:scale-110"
              >
                <Linkedin size={28} />
              </a>
              <a 
                href="#" 
                className="text-gray-400 hover:text-blue-400 transition-all duration-300 transform hover:scale-110"
              >
                <Mail size={28} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-semibold text-white mb-8">Technical Skills</h3>
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div key={index} className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300 font-medium">{skill.name}</span>
                    <span className="text-blue-400 font-semibold">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1500 ease-out`}
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
