import { useState, useEffect } from 'react';

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const skills = ['AutoCAD', '3D Modeling', 'SketchUp', 'Space Planning', 'Color Theory', 'Revit'];
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-gray-900 text-white">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <a href="#home" className="text-2xl font-bold text-white hover:text-gray-300 transition-colors">
              Karthik<span className="text-blue-400">.</span>
            </a>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-gray-300 hover:text-white transition-colors font-medium">Home</a>
              <a href="#about" className="text-gray-300 hover:text-white transition-colors font-medium">About</a>
              <a href="#projects" className="text-gray-300 hover:text-white transition-colors font-medium">Projects</a>
              <a href="#skills" className="text-gray-300 hover:text-white transition-colors font-medium">Skills</a>
              <a href="#contact" className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors font-medium">Contact</a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white p-2"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pt-4 pb-2 space-y-3">
              <a href="#home" className="block text-gray-300 hover:text-white transition-colors py-2">Home</a>
              <a href="#about" className="block text-gray-300 hover:text-white transition-colors py-2">About</a>
              <a href="#projects" className="block text-gray-300 hover:text-white transition-colors py-2">Projects</a>
              <a href="#skills" className="block text-gray-300 hover:text-white transition-colors py-2">Skills</a>
              <a href="#contact" className="block text-gray-300 hover:text-white transition-colors py-2">Contact</a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative max-w-7xl mx-auto px-6 md:px-8 pt-32 pb-20 md:pt-40 md:pb-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="space-y-6">
              <div className="inline-block">
                <p className="text-blue-400 font-medium text-lg mb-2">Hello, I'm</p>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4">
                  Karthik
                </h1>
                <h2 className="text-2xl md:text-3xl text-gray-400 font-light">
                  Interior Designer
                </h2>
              </div>
              
              <p className="text-lg text-gray-400 leading-relaxed max-w-xl">
                I create beautiful, functional spaces that reflect your personality and enhance your lifestyle. 
                Specialized in residential and commercial interior design with a focus on modern aesthetics.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <a href="#projects" className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-colors">
                  View Projects
                </a>
                <a href="#contact" className="px-8 py-3 border-2 border-slate-600 hover:border-slate-500 rounded-lg font-medium transition-colors">
                  Get in Touch
                </a>
              </div>

              {/* Social Links */}
              <div className="flex gap-4 pt-6">
                <a href="#" className="w-12 h-12 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
                <a href="#" className="w-12 h-12 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
                <a href="#" className="w-12 h-12 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Right Content - Skills Grid */}
          <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
              <h3 className="text-xl font-semibold mb-6 text-white">Design Expertise</h3>
              <div className="grid grid-cols-2 gap-4">
                {skills.map((skill, index) => (
                  <div
                    key={skill}
                    className="bg-slate-700/50 rounded-lg p-4 border border-slate-600 hover:border-blue-500 transition-all hover:transform hover:scale-105"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <p className="text-gray-200 font-medium text-center">{skill}</p>
                  </div>
                ))}
              </div>
              
              {/* Stats Section */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-slate-700">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400">5+</div>
                  <div className="text-sm text-gray-400 mt-1">Years Exp</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400">40+</div>
                  <div className="text-sm text-gray-400 mt-1">Spaces</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400">30+</div>
                  <div className="text-sm text-gray-400 mt-1">Happy Clients</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
