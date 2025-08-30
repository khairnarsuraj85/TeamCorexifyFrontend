import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const HowWeWork = () => {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(1);
  const [isForward, setIsForward] = useState(true);
  const totalSteps = 4;

  // Auto-animate through steps with smooth looping (fixed)
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => {
        if (isForward) {
          if (prev < totalSteps) {
            return prev + 1;
          } else {
            setIsForward(false);
            return totalSteps - 1;
          }
        } else {
          if (prev > 1) {
            return prev - 1;
          } else {
            setIsForward(true);
            return 2;
          }
        }
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [isForward, totalSteps]);

  return (
    <section className="min-h-screen bg-gradient-to-br bg-gray-950 text-white px-4 py-16 md:px-8">
      <div className="container mx-auto max-w-6xl">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400">
              Our Development Process
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            Transparent workflow that ensures your vision becomes reality with
            quality, speed, and ongoing support
          </p>
        </div>

        {/* Progress Bar */}
        <div className="relative my-16 hidden md:block">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-800 transform -translate-y-1/2"></div>
          <div
            className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-blue-500 to-purple-600 transform -translate-y-1/2 transition-all duration-1000 ease-in-out"
            style={{ width: `${((activeStep - 1) / (totalSteps - 1)) * 100}%` }}
          ></div>

          <div className="flex justify-between relative z-10">
            {[1, 2, 3, 4].map((step) => (
              <div
                key={step}
                className={`w-16 h-16 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 ${
                  step <= activeStep
                    ? "bg-gradient-to-br from-blue-600 to-purple-700 scale-110 shadow-lg shadow-blue-500/30"
                    : "bg-gray-800"
                }`}
                onClick={() => {
                  setActiveStep(step);
                  setIsForward(step > activeStep);
                }}
              >
                <span className="text-xl font-bold">{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {/* Step 1 */}
          <div
            className={`bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl shadow-xl border transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
              activeStep === 1
                ? "border-blue-500/50 shadow-blue-500/20"
                : "border-gray-800"
            }`}
          >
            <div className="flex items-center mb-6">
              <div className="bg-gradient-to-br from-blue-600 to-purple-700 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                <span className="text-xl font-bold">1</span>
              </div>
              <h3 className="text-xl font-bold">Discovery & Planning</h3>
            </div>
            <p className="text-gray-300 mb-4">
              We start with in-depth discussions to understand your vision,
              business goals, and technical requirements.
            </p>
            <ul className="text-gray-400 space-y-2 text-sm">
              <li>✓ Requirement analysis</li>
              <li>✓ Technical architecture design</li>
              <li>✓ Project roadmap creation</li>
            </ul>
          </div>

          {/* Step 2 */}
          <div
            className={`bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl shadow-xl border transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
              activeStep === 2
                ? "border-purple-500/50 shadow-purple-500/20"
                : "border-gray-800"
            }`}
          >
            <div className="flex items-center mb-6">
              <div className="bg-gradient-to-br from-purple-600 to-pink-700 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                <span className="text-xl font-bold">2</span>
              </div>
              <h3 className="text-xl font-bold">Design & Development</h3>
            </div>
            <p className="text-gray-300 mb-4">
              Our team builds your solution using modern frameworks with
              iterative development cycles.
            </p>
            <ul className="text-gray-400 space-y-2 text-sm">
              <li>✓ UI/UX design mockups</li>
              <li>✓ Agile development sprints</li>
              <li>✓ Continuous integration</li>
            </ul>
          </div>

          {/* Step 3 */}
          <div
            className={`bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl shadow-xl border transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
              activeStep === 3
                ? "border-cyan-500/50 shadow-cyan-500/20"
                : "border-gray-800"
            }`}
          >
            <div className="flex items-center mb-6">
              <div className="bg-gradient-to-br from-cyan-600 to-blue-700 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                <span className="text-xl font-bold">3</span>
              </div>
              <h3 className="text-xl font-bold">Testing & Deployment</h3>
            </div>
            <p className="text-gray-300 mb-4">
              Rigorous QA testing followed by seamless deployment to production
              environments.
            </p>
            <ul className="text-gray-400 space-y-2 text-sm">
              <li>✓ Automated & manual testing</li>
              <li>✓ Performance optimization</li>
              <li>✓ CI/CD pipeline setup</li>
            </ul>
          </div>

          {/* Step 4 */}
          <div
            className={`bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl shadow-xl border transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
              activeStep === 4
                ? "border-green-500/50 shadow-green-500/20"
                : "border-gray-800"
            }`}
          >
            <div className="flex items-center mb-6">
              <div className="bg-gradient-to-br from-green-600 to-teal-700 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                <span className="text-xl font-bold">4</span>
              </div>
              <h3 className="text-xl font-bold">Maintenance & Growth</h3>
            </div>
            <p className="text-gray-300 mb-4">
              Ongoing support, feature enhancements, and performance monitoring
              to ensure long-term success.
            </p>
            <ul className="text-gray-400 space-y-2 text-sm">
              <li>✓ 24/7 technical support</li>
              <li>✓ Regular feature updates</li>
              <li>✓ Scalability planning</li>
            </ul>
          </div>
        </div>

        {/* Pricing */}
        <section className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-10 mb-20 border border-gray-700 shadow-2xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Affordable & Transparent Pricing
            </h2>
            <p className="text-gray-300 mt-3 max-w-2xl mx-auto">
              We understand every rupee matters. That’s why we keep our pricing
              simple, affordable, and clear — no surprise costs, only honest
              work.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid gap-6 sm:grid-cols-2">
            {/* One-Time Setup */}
            <div className="bg-gray-800/50 p-8 rounded-2xl border border-blue-900/50 text-center hover:scale-105 transition-transform">
              <h3 className="text-xl font-semibold text-blue-400 mb-2">
                One-Time Setup
              </h3>
              <p className="text-3xl font-bold text-white">₹3000+</p>
              <p className="text-gray-400 text-sm mb-4">
                Website/App starting cost
              </p>
              <p className="text-gray-300 text-sm">
                Perfect if you just want to get started without breaking the
                bank.
              </p>
            </div>

            {/* Monthly Plan */}
            <div className="bg-gray-800/50 p-8 rounded-2xl border border-purple-900/50 text-center hover:scale-105 transition-transform">
              <h3 className="text-xl font-semibold text-purple-400 mb-2">
                Monthly Care Plan
              </h3>
              <p className="text-3xl font-bold text-white">₹5000/mo</p>
              <p className="text-gray-400 text-sm mb-4">All inclusive</p>
              <p className="text-gray-300 text-sm">
                Hosting, updates, security & support — everything handled so you
                can focus on growing your business.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-2xl p-10 border border-gray-700 shadow-2xl">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Ready to Transform Your Business?
              </h3>
              <p className="text-lg text-gray-300 max-w-xl">
                Schedule a free consultation with our experts to discuss your
                project requirements and get a personalized quote.
              </p>
            </div>
            <div className="w-full lg:w-auto">
              <div className="flex flex-col sm:flex-row gap-4 max-w-xl lg:max-w-none">
                <button
                  onClick={() => {
                    navigate("/start-project");
                    window.scrollTo(0, 0);
                  }}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 px-8 py-4 rounded-xl font-bold text-white shadow-lg hover:shadow-blue-500/20 transition-all"
                >
                  Tell Us About Your Project
                </button>
              </div>
              <p className="text-gray-400 text-sm mt-3 text-center">
                We respect your privacy. No spam, ever.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowWeWork;
