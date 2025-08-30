import React from "react";
import { Rocket, Target, Users } from "lucide-react";

// Value Card Component
const ValueCard = ({ icon, title, description, delay }) => {
  const IconComponent = icon; // assign to a variable starting with uppercase
  return (
    <div
      className="group bg-gray-800/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300 transform hover:scale-105 text-center animate-fadeIn"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
        <IconComponent size={32} className="text-white" />
      </div>

      <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-pink-500 group-hover:to-purple-500 group-hover:bg-clip-text transition-all">
        {title}
      </h3>

      <p className="text-gray-300 leading-relaxed">{description}</p>
    </div>
  );
};
// About Section
const About = () => {
  const values = [
    {
      icon: Rocket,
      title: "Innovation",
      description:
        "Staying ahead with creative, cutting-edge solutions that push the boundaries of technology and business growth.",
      delay: 0,
    },
    {
      icon: Target,
      title: "Excellence",
      description:
        "High standards with quality delivery, ensuring every project exceeds expectations and drives real results.",
      delay: 100,
    },
    {
      icon: Users,
      title: "Partnership",
      description:
        "Building long-term trusted client relations based on transparency, communication, and shared success.",
      delay: 200,
    },
  ];

  return (
    <section id="about" className="py-20 px-6 bg-gray-950">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
              About Us
            </span>
          </h2>

          <div className="max-w-4xl mx-auto">
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-8">
              We bridge the gap between technology and business. We believe in building solutions that meet today's needs and anticipate tomorrow's challenges.
            </p>

            <p className="text-lg text-gray-400 leading-relaxed">
              Our team combines technical expertise with business acumen to deliver innovative solutions that drive growth, efficiency, and success for our clients across various industries.
            </p>
          </div>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {values.map((value, index) => (
            <ValueCard
              key={index}
              icon={value.icon}
              title={value.title}
              description={value.description}
              delay={value.delay}
            />
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent mb-2">
                1+
              </div>
              <div className="text-gray-400">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent mb-2">
                10+
              </div>
              <div className="text-gray-400">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-pink-500 bg-clip-text text-transparent mb-2">
                5+
              </div>
              <div className="text-gray-400">Team Members</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent mb-2">
                24/7
              </div>
              <div className="text-gray-400">Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
