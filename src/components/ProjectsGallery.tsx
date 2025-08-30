import React, { useState } from 'react';
import { Search, ExternalLink, Github, Share2 } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  technologies: string[];
  status: 'completed' | 'in-progress' | 'planned';
}

const ProjectsGallery: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const projects: Project[] = [
    {
      id: 1,
      title: 'Arduino Temperature Sensor',
      description: 'Real-time temperature monitoring with DHT22 sensor and LCD display. Includes data logging and alert system.',
      image: 'https://images.pexels.com/photos/356040/pexels-photo-356040.jpeg',
      category: 'arduino',
      technologies: ['Arduino Uno', 'DHT22', '16x2 LCD'],
      status: 'completed'
    },
    {
      id: 2,
      title: 'NodeMCU WiFi Weather Station',
      description: 'Internet-connected weather monitoring station with web interface and mobile app integration.',
      image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg',
      category: 'nodemcu',
      technologies: ['NodeMCU', 'BME280', 'ThingSpeak'],
      status: 'completed'
    },
    {
      id: 3,
      title: 'ESP32 Smart Home Controller',
      description: 'Complete home automation system controlling lights, fans, and appliances via smartphone app.',
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg',
      category: 'esp32',
      technologies: ['ESP32', 'Relay Module', 'Blynk'],
      status: 'completed'
    },
    {
      id: 4,
      title: 'IoT Plant Monitoring System',
      description: 'Automated plant care system with soil moisture sensing and automatic watering.',
      image: 'https://images.pexels.com/photos/1158758/pexels-photo-1158758.jpeg',
      category: 'arduino',
      technologies: ['Arduino Nano', 'Soil Sensor', 'Water Pump'],
      status: 'in-progress'
    },
    {
      id: 5,
      title: 'Smart Security System',
      description: 'Motion detection and facial recognition system with instant notifications.',
      image: 'https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg',
      category: 'esp32',
      technologies: ['ESP32-CAM', 'PIR Sensor', 'Telegram Bot'],
      status: 'in-progress'
    },
    {
      id: 6,
      title: 'Bluetooth LED Strip Controller',
      description: 'RGB LED strip controller with music synchronization and custom patterns.',
      image: 'https://images.pexels.com/photos/1036936/pexels-photo-1036936.jpeg',
      category: 'arduino',
      technologies: ['Arduino Pro Mini', 'HC-05', 'WS2812B'],
      status: 'completed'
    }
  ];

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'arduino', label: 'Arduino' },
    { id: 'nodemcu', label: 'NodeMCU' },
    { id: 'esp32', label: 'ESP32' }
  ];

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'in-progress': return 'bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400';
      case 'planned': return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Featured <span className="text-amber-700 dark:text-amber-400">Projects</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Discover innovative IoT solutions built with Arduino, NodeMCU, and ESP32
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search projects or technologies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            <div className="flex space-x-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    selectedCategory === category.id
                      ? 'bg-amber-600 text-white shadow-lg'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-amber-100 dark:hover:bg-amber-900/20'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="group bg-gradient-to-br from-amber-50 to-green-50 dark:from-gray-700 dark:to-gray-600 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-fadeInUp"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                    {project.status.replace('-', ' ')}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-white dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-full text-sm border border-amber-200 dark:border-gray-500"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex space-x-2">
                    <button className="p-2 bg-amber-600 hover:bg-amber-700 text-white rounded-full transition-colors duration-200 transform hover:scale-110">
                      <ExternalLink className="h-4 w-4" />
                    </button>
                    <button className="p-2 bg-gray-600 hover:bg-gray-700 text-white rounded-full transition-colors duration-200 transform hover:scale-110">
                      <Github className="h-4 w-4" />
                    </button>
                    <button className="p-2 bg-green-600 hover:bg-green-700 text-white rounded-full transition-colors duration-200 transform hover:scale-110">
                      <Share2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              No projects found matching your search criteria.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsGallery;