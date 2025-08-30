import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Portfolio from "./pages/Portfolio";
import Services from "./components/Services";
import About from "./components/About";
import Team from "./components/Team";
import Contact from "./components/Contact";
import HowWeWork from "./pages/HowWeWork";
import ParticleBackground from "./components/ParticleBackground";
import Footer from "./components/footer";
import ProjectInquiry from "./pages/ProjectInquiry";
import AdminLogin from "./admin/AdminLogin";
import AdminDashboard from "./admin/AdminDashboard";
// 1. Import the new NotFound component
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Router>
      <div className="relative min-h-screen bg-gray-900 text-white overflow-x-hidden">
        {/* The Header and Footer are rendered based on the route inside AdminDashboard, so we adjust logic slightly */}
        <Routes>
          {/* Public Routes with Header/Footer */}
          <Route path="/*" element={<MainLayout />} />
          
          {/* Admin Routes without Header/Footer */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

// Helper component to wrap public pages with Header and Footer
const MainLayout = () => (
  <>
    <Header />
    <main className="relative z-10">
      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <ParticleBackground />
              <Hero />
              <Services />
              <About />
              <Team />
              <Contact />
            </>
          }
        />

        {/* Other Public Pages */}
        <Route
          path="/how-we-work"
          element={
            <>
              <ParticleBackground />
              <HowWeWork />
            </>
          }
        />
        <Route
          path="/portfolio"
          element={
            <>
              <ParticleBackground />
              <Portfolio />
            </>
          }
        />
        <Route
          path="/start-project"
          element={
            <>
              <ParticleBackground />
              <ProjectInquiry />
            </>
          }
        />

        {/* 2. Add the catch-all route for 404 Not Found pages */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <Footer />
  </>
);

export default App;