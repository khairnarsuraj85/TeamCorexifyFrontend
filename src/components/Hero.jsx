import React, { useState, useEffect } from "react";
import { ArrowRight, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";

// Define the base URL for your backend API
const API_URL = "https://corexifybackend.onrender.com";

const Hero = () => {
  const navigate = useNavigate();
  
  // --- ADDITION: State to hold the dynamic project count and loading status ---
  const [projectCount, setProjectCount] = useState(0);
  const [loading, setLoading] = useState(true);

  // --- ADDITION: useEffect to fetch data when the component loads ---
  useEffect(() => {
    const fetchProjectCount = async () => {
      try {
        const response = await fetch(`${API_URL}/api/portfolio`);
        if (response.ok) {
          const portfolioData = await response.json();
          if (portfolioData && portfolioData.data) {
            // Filter for projects marked as "Completed" and get the count
            const completedProjects = portfolioData.data.filter(p => p.status === 'Completed');
            setProjectCount(completedProjects.length);
          }
        }
      } catch (error) {
        console.error("Failed to fetch portfolio count:", error);
        // Fallback to a default number if the API call fails
        setProjectCount(6); 
      } finally {
        setLoading(false);
      }
    };

    fetchProjectCount();
  }, []); // The empty array ensures this runs only once on mount

  // --- UPDATE: The stats array now uses the dynamic projectCount state ---
  const stats = [
    { value: loading ? "..." : `${projectCount}+`, label: "Projects Completed" },
    { value: "24/7", label: "Support Available" },
    { value: "100%", label: "Client Satisfaction" },
  ];

  const buttons = [
    {
      label: "Get Started",
      onClick: () => navigate("/how-we-work"),
      icon: <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />,
      className:
        "group bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/25 hover:scale-105 flex items-center justify-center space-x-2 w-56",
    },
    {
      label: "View Portfolio",
      onClick: () => navigate("/portfolio"),
      icon: <Eye size={20} />,
      className:
        "group border-2 border-purple-500 text-purple-400 hover:text-white hover:bg-purple-500/10 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 flex items-center justify-center space-x-2 w-56",
    },
  ];

  return (
    <section
      id="hero"
      className=" flex items-center justify-center px-6 pt-16 bg-gray-950"
    >
      <div className="container mx-auto text-center">
        {/* Tagline */}
        <div className="mb-12">
          <p className="text-2xl md:text-3xl font-semibold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-pulse">
            Your Business, Our Brain. Your Growth, Our Mission.
          </p>
          <div className="mt-3 w-24 h-1 mx-auto bg-gradient-to-r from-purple-500 to-blue-500 rounded-full shadow-lg" />
        </div>

        {/* Company Name */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8">
          <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent leading-tight block">
            Corexify
          </span>
        </h1>

        {/* Catchy Line */}
        <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-12 leading-relaxed">
          Have a business idea or need custom software? We are your creative and
          technical partners to bring your vision to life.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          {buttons.map((btn, idx) => (
            <button
              key={idx}
              onClick={btn.onClick}
              className={btn.className}
            >
              <span>{btn.label}</span>
              {btn.icon}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-2xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;