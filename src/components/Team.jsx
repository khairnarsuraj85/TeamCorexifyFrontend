import React from "react";
import { useNavigate } from "react-router-dom";

// Team Member Card Component
const TeamMember = ({ initials, name, role, description, delay }) => (
  <div
    className="group bg-gray-800 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300 transform hover:scale-105 text-center animate-fadeIn"
    style={{ animationDelay: `${delay}ms` }}
  >
    <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
      <span className="text-2xl font-bold text-white">{initials}</span>
    </div>

    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-pink-500 group-hover:to-purple-500 group-hover:bg-clip-text transition-all">
      {name}
    </h3>

    <p className="text-purple-400 font-semibold mb-4">{role}</p>

    <p className="text-gray-300 leading-relaxed text-sm">{description}</p>
  </div>
);

// Team Section
const Team = () => {
  const navigate = useNavigate();

  const teamMembers = [
    {
      initials: "AG",
      name: "Anuj Gadekar",
      role: "Full-stack Developer",
      description:
        "Full-stack developer with 1+ years experience in building scalable web applications and leading technical teams.",
    },
    {
      initials: "SK",
      name: "Suraj Khairnar",
      role: "Operations Manager",
      description:
        "Strategic operations leader ensuring smooth project delivery and maintaining excellent client relationships.",
      delay: 100,
    },
    {
      initials: "AP",
      name: "Amit Patil",
      role: "Database Architect",
      description:
        "Database specialist with expertise in designing robust, scalable data solutions for enterprise applications.",
      delay: 200,
    },
    {
      initials: "PK",
      name: "Pankaj Katre",
      role: "Software Engineer",
      description:
        "Frontend specialist creating beautiful, responsive user interfaces with modern frameworks and best practices.",
      delay: 300,
    },
  ];

  return (
    <section id="team" className="py-20 px-6 bg-gray-950">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
              Meet Our Team
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Talented professionals dedicated to turning your vision into reality
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {teamMembers.map((member) => (
            <TeamMember
              key={member.name}
              initials={member.initials}
              name={member.name}
              role={member.role}
              description={member.description}
              delay={member.delay}
            />
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <p className="text-lg text-gray-300 mb-6">
            Ready to work with our amazing team?
          </p>
          <button
            onClick={() => {
              navigate("/how-we-work");
              window.scrollTo(0, 0);
            }}
            className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105"
          >
            Let's Get Started
          </button>
        </div>
      </div>
    </section>
  );
};

export default Team;
