import React from "react";
import { Monitor, Smartphone, Brain, GraduationCap } from "lucide-react";

// Service Card Component
const ServiceCard = ({ icon: Icon, title, description, delay }) => (
  <div
    className="group bg-gray-800/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300 transform hover:scale-105 text-center animate-fadeIn"
    style={{ animationDelay: `${delay}ms` }}
  >
    {/* Use the Icon component */}
    <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
      {Icon && <Icon size={32} className="text-white" />}
    </div>

    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-pink-500 group-hover:to-purple-500 group-hover:bg-clip-text transition-all">
      {title}
    </h3>

    <p className="text-gray-300 leading-relaxed">{description}</p>
  </div>
);

// Services Section
const Services = () => {
  const services = [
    {
      icon: Monitor,
      title: "Web Development",
      description:
        "Responsive websites & custom web apps built with modern technologies for optimal performance and user experience.",
      delay: 0,
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description:
        "iOS & Android intuitive apps that engage users and drive business growth with seamless functionality.",
      delay: 100,
    },
    {
      icon: Brain,
      title: "AI & ML",
      description:
        "Smart automation solutions that leverage artificial intelligence to streamline your business processes.",
      delay: 200,
    },
    {
      icon: GraduationCap,
      title: "Final Year Project Mentorship",
      description:
        "Guidance and project building support for BE students to ensure impactful, industry-ready projects.",
      delay: 300,
    },
  ];

  return (
    <section id="services" className="py-20 px-6 bg-gray-950">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
              Our Services
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            We provide comprehensive tech solutions to transform your business ideas into reality
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
              delay={service.delay}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
