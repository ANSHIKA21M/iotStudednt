import React from 'react';
import { ChevronDown, Zap, Wifi, Settings } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fadeInUp">
          <div className="flex justify-center space-x-4 mb-8">
            <div className="p-3 rounded-full bg-amber-100 dark:bg-amber-900/20 animate-pulse">
              <Zap className="h-8 w-8 text-amber-700 dark:text-amber-400" />
            </div>
            <div className="p-3 rounded-full bg-green-100 dark:bg-green-900/20 animate-pulse delay-100">
              <Wifi className="h-8 w-8 text-green-700 dark:text-green-400" />
            </div>
            <div className="p-3 rounded-full bg-amber-100 dark:bg-amber-900/20 animate-pulse delay-200">
              <Settings className="h-8 w-8 text-amber-700 dark:text-amber-400" />
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6">
            <span className="text-amber-700 dark:text-amber-400">IoT</span> Projects
            <br />
            <span className="text-green-700 dark:text-green-400">Made Simple</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Explore the world of Arduino, NodeMCU, and ESP32 projects. From smart sensors to home automation, 
            discover step-by-step tutorials and live sensor data visualization.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button
              onClick={scrollToProjects}
              className="bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
            >
              View Projects
            </button>
            <button
              onClick={() => document.getElementById('tutorials')?.scrollIntoView({ behavior: 'smooth' })}
              className="border-2 border-green-600 dark:border-green-400 text-green-700 dark:text-green-400 hover:bg-green-600 hover:text-white dark:hover:bg-green-400 dark:hover:text-gray-900 font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105"
            >
              Learn Tutorials
            </button>
          </div>

          <div className="animate-bounce">
            <ChevronDown 
              className="h-8 w-8 text-gray-400 mx-auto cursor-pointer hover:text-amber-600 transition-colors duration-200"
              onClick={scrollToProjects}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;