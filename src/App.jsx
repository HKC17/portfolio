import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, Code, Database, Cloud, Award, ChevronDown } from 'lucide-react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const skills = {
    languages: ['Python', 'Java', 'JavaScript', 'SQL', 'C#'],
    frameworks: ['Django', 'Spring Boot', 'React.js', 'Pandas', 'NumPy', 'Polars'],
    databases: ['MySQL', 'MongoDB', 'SQL', 'NoSQL'],
    devops: ['Azure DevOps', 'Docker', 'CI/CD', 'Git']
  };

  const projects = [
    {
      title: 'Job Application Tracker',
      stack: ['React.js', 'Django REST', 'Python', 'MongoDB'],
      description: 'Full-stack job tracking application with RESTful APIs, JWT authentication, and responsive UI using Tailwind CSS.',
      highlights: ['CRUD operations', 'JWT auth', 'Responsive design']
    },
    {
      title: 'Trek Booking Web App',
      stack: ['Java', 'Spring Boot', 'React.js', 'MySQL'],
      description: 'Comprehensive booking platform managing 200+ trekking packages and 500+ bookings with real-time updates.',
      highlights: ['Real-time updates', 'Advanced search', 'Optimized queries']
    }
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-black text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-gray-400 to-gray-200 bg-clip-text text-transparent">
              HC
            </div>
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'experience', 'projects', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize hover:text-gray-400 transition-colors ${activeSection === item ? 'text-gray-400' : ''}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 bg-clip-text text-transparent">
              Harsh Kiran Chaudhari
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-6">Backend Developer | Python Specialist</p>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
              Building robust, scalable systems with Python, Django & MongoDB. Over 1+ year of experience optimizing data processes involving millions of records and deploying high-performance APIs for complex financial platforms.
            </p>
          </div>
          
          <div className="flex justify-center space-x-4 mb-12">
            <a href="https://github.com/HKC17" target="_blank" rel="noopener noreferrer" 
               className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all hover:scale-110">
              <Github className="w-6 h-6" />
            </a>
            <a href="https://www.linkedin.com/in/harsh--chaudhari/" target="_blank" rel="noopener noreferrer"
               className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all hover:scale-110">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="mailto:harshkiranchaudhari@gmail.com"
               className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all hover:scale-110">
              <Mail className="w-6 h-6" />
            </a>
          </div>

          <button onClick={() => scrollToSection('about')} className="animate-bounce">
            <ChevronDown className="w-8 h-8 text-gray-400" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">About Me</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
              <h3 className="text-2xl font-semibold mb-4 text-gray-300">Professional Summary</h3>
              <p className="text-gray-300 leading-relaxed">
                Results-driven Backend Developer with expertise in designing and deploying robust, scalable systems. 
                Proven track record of optimizing data processes involving millions of records and delivering 
                high-performance solutions for complex financial platforms with zero-downtime deployments.
              </p>
              <div className="mt-6 space-y-2">
                <div className="flex items-center text-gray-300">
                  <MapPin className="w-5 h-5 mr-2 text-gray-400" />
                  Thane, Maharashtra
                </div>
                <div className="flex items-center text-gray-300">
                  <Phone className="w-5 h-5 mr-2 text-gray-400" />
                  +91-7410779343
                </div>
                <div className="flex items-center text-gray-300">
                  <Mail className="w-5 h-5 mr-2 text-gray-400" />
                  harshkiranchaudhari@gmail.com
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
              <h3 className="text-2xl font-semibold mb-4 text-gray-300">Key Achievements</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <Award className="w-5 h-5 mr-2 text-gray-400 flex-shrink-0 mt-1" />
                  <span>"Extra Miller" Award for exceptional contributions in backend development</span>
                </li>
                <li className="flex items-start">
                  <Award className="w-5 h-5 mr-2 text-gray-400 flex-shrink-0 mt-1" />
                  <span>Reduced deployment cycles by 83.3% (30 min → 5 min)</span>
                </li>
                <li className="flex items-start">
                  <Award className="w-5 h-5 mr-2 text-gray-400 flex-shrink-0 mt-1" />
                  <span>Saved 100+ operational hours monthly through automation</span>
                </li>
                <li className="flex items-start">
                  <Award className="w-5 h-5 mr-2 text-gray-400 flex-shrink-0 mt-1" />
                  <span>100% on-time project delivery record</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Skills Grid */}
          <div className="mt-12 grid md:grid-cols-4 gap-6">
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10">
              <Code className="w-8 h-8 text-gray-400 mb-4" />
              <h4 className="font-semibold mb-3">Languages</h4>
              <div className="flex flex-wrap gap-2">
                {skills.languages.map(skill => (
                  <span key={skill} className="px-3 py-1 bg-gray-700/50 rounded-full text-sm">{skill}</span>
                ))}
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10">
              <Code className="w-8 h-8 text-gray-400 mb-4" />
              <h4 className="font-semibold mb-3">Frameworks</h4>
              <div className="flex flex-wrap gap-2">
                {skills.frameworks.map(skill => (
                  <span key={skill} className="px-3 py-1 bg-gray-700/50 rounded-full text-sm">{skill}</span>
                ))}
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10">
              <Database className="w-8 h-8 text-gray-400 mb-4" />
              <h4 className="font-semibold mb-3">Databases</h4>
              <div className="flex flex-wrap gap-2">
                {skills.databases.map(skill => (
                  <span key={skill} className="px-3 py-1 bg-gray-700/50 rounded-full text-sm">{skill}</span>
                ))}
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10">
              <Cloud className="w-8 h-8 text-gray-400 mb-4" />
              <h4 className="font-semibold mb-3">DevOps</h4>
              <div className="flex flex-wrap gap-2">
                {skills.devops.map(skill => (
                  <span key={skill} className="px-3 py-1 bg-gray-700/50 rounded-full text-sm">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="min-h-screen flex items-center px-6 py-20">
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="text-4xl font-bold mb-12 text-center">Experience</h2>
          <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-2xl font-semibold text-gray-300">Associate Consultant</h3>
                <p className="text-xl text-gray-300">Backend Developer - Python</p>
                <p className="text-gray-400">Treadbinary Technologies Pvt. Ltd.</p>
              </div>
              <div className="text-right">
                <p className="text-gray-300">May 2024 – Present</p>
                <p className="text-gray-400">Thane, Maharashtra</p>
              </div>
            </div>
            <ul className="space-y-4 mt-6 text-gray-300">
              <li className="flex items-start">
                <span className="text-gray-400 mr-2">▸</span>
                <span>Engineered high-performance RESTful APIs using Django, Python, and MongoDB for a large-scale royalty distribution platform, managing complex financial transactions and critical business logic.</span>
              </li>
              <li className="flex items-start">
                <span className="text-gray-400 mr-2">▸</span>
                <span>Optimized data processing for millions of records using Pandas, Polars, and MongoDB aggregation, reducing 100+ operational hours monthly.</span>
              </li>
              <li className="flex items-start">
                <span className="text-gray-400 mr-2">▸</span>
                <span>Established robust data integration between platform and international databases ensuring real-time accuracy and consistency across critical data modules.</span>
              </li>
              <li className="flex items-start">
                <span className="text-gray-400 mr-2">▸</span>
                <span>Provided technical mentorship implementing code reviews and Agile methodologies, achieving 100% on-time delivery.</span>
              </li>
              <li className="flex items-start">
                <span className="text-gray-400 mr-2">▸</span>
                <span>Automated CI/CD with Docker, Azure DevOps, and Jenkins, reducing deployment time by 83.3% while implementing zero-downtime deployments.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen flex items-center px-6 py-20">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-4xl font-bold mb-12 text-center">Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-gray-500 transition-all">
                <h3 className="text-2xl font-semibold mb-3 text-gray-300">{project.title}</h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.stack.map(tech => (
                    <span key={tech} className="px-3 py-1 bg-white/10 rounded-full text-sm">{tech}</span>
                  ))}
                </div>
                <p className="text-gray-300 mb-4">{project.description}</p>
                <div className="space-y-2">
                  {project.highlights.map((highlight, i) => (
                    <div key={i} className="flex items-center text-sm text-gray-400">
                      <span className="text-gray-500 mr-2">✓</span>
                      {highlight}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center px-6 py-20">
        <div className="max-w-4xl mx-auto w-full text-center">
          <h2 className="text-4xl font-bold mb-8">Let's Connect</h2>
          <p className="text-xl text-gray-300 mb-12">
            Interested in working together? Feel free to reach out!
          </p>
          <div className="flex justify-center space-x-6">
            <a href="mailto:harshkiranchaudhari@gmail.com" 
               className="flex items-center px-8 py-4 bg-gray-700 hover:bg-gray-600 rounded-full transition-all hover:scale-105">
              <Mail className="w-5 h-5 mr-2" />
              Email Me
            </a>
            <a href="https://www.linkedin.com/in/harsh--chaudhari/" target="_blank" rel="noopener noreferrer"
               className="flex items-center px-8 py-4 bg-white/10 hover:bg-white/20 rounded-full transition-all hover:scale-105">
              <Linkedin className="w-5 h-5 mr-2" />
              LinkedIn
            </a>
            <a href="https://github.com/HKC17" target="_blank" rel="noopener noreferrer"
               className="flex items-center px-8 py-4 bg-white/10 hover:bg-white/20 rounded-full transition-all hover:scale-105">
              <Github className="w-5 h-5 mr-2" />
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-400 border-t border-white/10">
        <p>© 2024 Harsh Chaudhari. Built with React & Tailwind CSS.</p>
      </footer>
    </div>
  );
}