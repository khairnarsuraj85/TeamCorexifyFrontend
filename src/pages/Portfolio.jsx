import React, { useState, useEffect } from "react";
import {
  Play,
  ExternalLink,
  Github,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
const API_URL = "https://corexifybackend.onrender.com";

const Portfolio = () => {
  // eslint-disable-next-line no-unused-vars
  const navigate = useNavigate();
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // This is the array of categories for the filter buttons.
  const categories = [
    { id: "all", name: "All Projects" },
    { id: "web", name: "Web Applications" },
    { id: "mobile", name: "Mobile Apps" },
    { id: "ai", name: "AI & Machine Learning" },
  ];

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const response = await fetch(`${API_URL}/api/portfolio`);
        //const response = await fetch('http://localhost:5000/api/portfolio');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setProjects(data.data || []);
      } catch (e) {
        console.error('Failed to fetch portfolio:', e);
        setError('Could not load projects. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolio();
  }, []);

  // Filter projects based on the active category.
  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  // Opens the project detail modal.
  const openProject = (project, index) => {
    setSelectedProject(project);
    setCurrentIndex(index);
  };

  // Closes the project detail modal.
  const closeProject = () => {
    setSelectedProject(null);
  };

  // Navigates between projects within the modal.
  const navigateProject = (direction) => {
    let newIndex;
    if (direction === "next") {
      newIndex = (currentIndex + 1) % filteredProjects.length;
    } else {
      newIndex = (currentIndex - 1 + filteredProjects.length) % filteredProjects.length;
    }
    setCurrentIndex(newIndex);
    setSelectedProject(filteredProjects[newIndex]);
  };

  // Display a loading spinner while fetching data.
  if (loading) {
    return (
      <section className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto"></div>
          <p className="mt-4 text-gray-300">Loading Portfolio...</p>
        </div>
      </section>
    );
  }
  
  // Display an error message if the fetch fails.
  if (error) {
     return (
      <section className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center text-red-400">
          <p>{error}</p>
        </div>
      </section>
    );
  }

  // UPDATED: Display a "Coming Soon" message if there are no projects.
  if (!loading && !error && projects.length === 0) {
    return (
      <section className="min-h-screen bg-gray-950 flex items-center justify-center text-center px-4">
        <div>
          <h2 className="text-4xl font-bold text-white mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400">
              Coming Soon
            </span>
          </h2>
          <p className="text-lg text-gray-400 max-w-xl">
            We are currently curating our latest projects. Please check back shortly to see our new work!
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-950 to-black text-white px-4 py-16 md:px-8">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400">
              Our Portfolio
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            Explore our innovative projects that showcase our expertise in web
            development, mobile apps, and cutting-edge technology solutions.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeFilter === category.id
                  ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/30"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden shadow-xl border border-gray-800 transition-all duration-500 hover:border-purple-500/30 hover:-translate-y-2 hover:shadow-2xl cursor-pointer"
              onClick={() => openProject(project, index)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.thumbnailUrl}
                  alt={project.title}
                  className="w-full h-56 object-cover transition-transform duration-700 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-70"></div>
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-purple-600 text-white text-sm font-medium rounded-full capitalize">
                    {project.category}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                  <div className="flex items-center mt-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center mr-3">
                      <Play size={16} className="text-white" />
                    </div>
                    <span className="text-sm text-gray-300">Watch Demo</span>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-300 mb-4 h-20 overflow-hidden">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-gray-700 text-gray-300 text-xs rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-gray-700/50">
                  {project.status === 'Completed' && project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-purple-400 hover:text-purple-300 flex items-center text-sm font-medium"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink size={16} className="mr-1" />
                      Live Preview
                    </a>
                  ) : (
                    <span className="text-gray-500 text-sm font-medium">In Progress</span>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Github size={20} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* CTA Section and privacy text remain unchanged */}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="relative w-full max-w-4xl bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border border-gray-800">
            <button onClick={closeProject} className="absolute top-4 right-4 z-20 text-white bg-gray-800 hover:bg-gray-700 rounded-full p-2"><X size={24} /></button>
            <button onClick={() => navigateProject("prev")} className="absolute left-2 top-1/2 -translate-y-1/2 z-20 text-white bg-gray-800/50 hover:bg-gray-700/70 rounded-full p-2 hidden md:block"><ChevronLeft size={24} /></button>
            <button onClick={() => navigateProject("next")} className="absolute right-2 top-1/2 -translate-y-1/2 z-20 text-white bg-gray-800/50 hover:bg-gray-700/70 rounded-full p-2 hidden md:block"><ChevronRight size={24} /></button>
            
            <div className="relative pt-[56.25%] bg-black">
              <video
                src={selectedProject.videoUrl}
                className="absolute inset-0 w-full h-full"
                controls
                autoPlay
                muted
                loop
                playsInline
              >
                Your browser does not support the video tag.
              </video>
            </div>

            <div className="p-6">
              <h3 className="text-2xl font-bold text-white mb-2">{selectedProject.title}</h3>
              <p className="text-gray-300 mb-4">{selectedProject.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {selectedProject.technologies.map((tech, i) => (
                  <span key={i} className="px-3 py-1 bg-gray-800 text-gray-300 text-sm rounded-full">{tech}</span>
                ))}
              </div>
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center space-x-4">
                  {selectedProject.status === 'Completed' && selectedProject.liveUrl && (
                     <a href={selectedProject.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg"><ExternalLink size={16} className="mr-2" />Live Preview</a>
                  )}
                  <a href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg"><Github size={16} className="mr-2" />View Code</a>
                </div>
                <span className="px-3 py-1 bg-gray-800 text-gray-300 text-sm rounded-full">
                  {categories.find(c => c.id === selectedProject.category)?.name || selectedProject.category}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;