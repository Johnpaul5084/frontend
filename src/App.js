import React, { useState, useEffect, useMemo } from 'react';
import './App.css';
import MockInterview from './components/MockInterview';
import ResumeAnalyzer from './components/ResumeAnalyzer';
import NewsFeed from './components/NewsFeed';
import AITools from './components/AITools';
import EnglishSkills from './components/EnglishSkills';
import Alerts from './components/Alerts';
import Roadmap from './components/Roadmap';
import Internships from './components/Internships';
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [activeTab, setActiveTab] = useState('mock-interview');
  const [init, setInit] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const particlesOptions = useMemo(() => ({
    background: {
      color: {
        value: "transparent",
      },
    },
    fpsLimit: 120,
    interactivity: {
      events: {
        onClick: {
          enable: true,
          mode: "push",
        },
        onHover: {
          enable: true,
          mode: "repulse",
        },
      },
      modes: {
        push: {
          quantity: 4,
        },
        repulse: {
          distance: 200,
          duration: 0.4,
        },
      },
    },
    particles: {
      color: {
        value: "#ffffff",
      },
      links: {
        color: "#ffffff",
        distance: 150,
        enable: true,
        opacity: 0.5,
        width: 1,
      },
      move: {
        direction: "none",
        enable: true,
        outModes: {
          default: "bounce",
        },
        random: false,
        speed: 6,
        straight: false,
      },
      number: {
        density: {
          enable: true,
        },
        value: 80,
      },
      opacity: {
        value: 0.5,
      },
      shape: {
        type: "circle",
      },
      size: {
        value: { min: 1, max: 5 },
      },
    },
    detectRetina: true,
  }), []);

  const tabs = [
    { id: 'mock-interview', name: 'Mock Interview', icon: '🎯' },
    { id: 'resume-analyzer', name: 'Resume Analyzer', icon: '📄' },
    { id: 'ai-tools', name: 'AI Tools', icon: '🤖' },
    { id: 'english', name: 'English Skills', icon: '📚' },
    { id: 'roadmap', name: 'Career Roadmap', icon: '🗺️' },
    { id: 'internships', name: 'Internships', icon: '💼' },
    { id: 'news', name: 'AI News', icon: '📰' },
    { id: 'alerts', name: 'Career Alerts', icon: '🔔' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'mock-interview':
        return <MockInterview />;
      case 'resume-analyzer':
        return <ResumeAnalyzer />;
      case 'ai-tools':
        return <AITools />;
      case 'english':
        return <EnglishSkills />;
      case 'roadmap':
        return <Roadmap />;
      case 'internships':
        return <Internships />;
      case 'news':
        return <NewsFeed />;
      case 'alerts':
        return <Alerts />;
      default:
        return <MockInterview />;
    }
  };

  return (
    <div className="min-h-screen relative" style={{ background: 'var(--primary-gradient)' }} >
      {init && <Particles id="tsparticles" options={particlesOptions} className="absolute inset-0 z-0" />}
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-10 left-10 w-72 h-72 rounded-full mix-blend-multiply filter blur-xl animate-pulse" style={{background: 'var(--primary)', animationDelay: '0s'}}></div>
        <div className="absolute top-0 right-10 w-72 h-72 rounded-full mix-blend-multiply filter blur-xl animate-pulse" style={{background: 'var(--highlight)', animationDelay: '2s'}}></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 rounded-full mix-blend-multiply filter blur-xl animate-pulse" style={{background: 'var(--accent)', animationDelay: '4s'}}></div>
      </div>

      {/* Header */}
      <header className="relative bg-white/10 backdrop-blur-lg border-b border-white/20 shadow-2xl z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative h-20">
          {/* Logo centered at top */}
          <div className="flex justify-center items-center h-full" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center text-2xl shadow-xl transform hover:rotate-12 transition-transform duration-300">
                🚀
              </div>
              <h1 className="text-2xl font-black bg-gradient-to-r from-white to-yellow-200 bg-clip-text text-transparent drop-shadow-lg">
                AI Career Pro
              </h1>
            </div>
          </div>
          {/* Notification bell at top-right */}
          {activeTab !== 'alerts' && (
            <div className="absolute top-4 right-4 md:hidden">
              <div className="relative">
                <motion.button
                  onClick={() => setActiveTab('alerts')}
                  className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-xl shadow-xl relative"
                  whileHover={{ scale: 1.1, rotate: 12 }}
                  transition={{ duration: 0.3 }}
                >
                  🔔
                </motion.button>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse shadow-lg"></div>
              </div>
            </div>
          )}
          {/* Hamburger menu for mobile */}
          <div className="absolute top-4 right-20 md:hidden">
            <motion.button
              onClick={() => setIsDrawerOpen(true)}
              className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-xl shadow-xl"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
            >
              ☰
            </motion.button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="relative bg-white/5 backdrop-blur-lg border-b border-white/10 shadow-xl overflow-visible block z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-full flex justify-center" style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
            <div className="inline-flex items-center gap-6 py-6 flex-wrap justify-center mx-auto" style={{ display: 'inline-flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
            {tabs.map((tab, index) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`tab-button relative flex items-center px-6 py-4 text-sm font-bold transition-all duration-300 rounded-2xl overflow-hidden cursor-pointer font-bold ${
                  activeTab === tab.id ? 'active-tab' : ''
                }`}
                style={{
                  background: activeTab === tab.id
                    ? 'linear-gradient(145deg, var(--highlight), var(--primary))'
                    : 'linear-gradient(145deg, var(--primary), var(--primary-2))',
                  color: 'white',
                  boxShadow: activeTab === tab.id
                    ? '0 14px 30px rgba(0,0,0,.30)'
                    : '0 8px 18px rgba(0,0,0,.22)',
                  animationDelay: `${index * 0.1}s`
                }}
                whileHover={{
                  scale: 1.02,
                  y: -4,
                  boxShadow: activeTab === tab.id
                    ? '0 14px 30px rgba(0,0,0,.30), 0 0 30px rgba(255,255,255,0.8)'
                    : '0 14px 30px rgba(0,0,0,.30), 0 0 20px rgba(255,255,255,0.5)',
                }}
                transition={{ duration: 0.2 }}
                onMouseEnter={(e) => {
                    e.target.style.filter = 'drop-shadow(0 0 10px rgba(255,255,255,0.3))';
                }}
                onMouseLeave={(e) => {
                    e.target.style.filter = 'none';
                }}
              >
                {/* Shine effect */}
                <div className="absolute inset-0 opacity-85"
                     style={{
                       background: 'radial-gradient(220px 160px at var(--mx,50%) var(--my,50%), rgba(255,255,255,.35), transparent 60%)',
                       mixBlendMode: 'screen'
                     }}></div>

                <div className="relative flex items-center space-x-3">
                  <span className="text-xl transform group-hover:scale-110 transition-transform duration-300">
                    {tab.icon}
                  </span>
                  <span className="font-extrabold tracking-wide">{tab.name}</span>
                  {tab.id === 'alerts' && (
                    <span className="ml-2 w-3 h-3 rounded-full flex items-center justify-center text-xs"
                          style={{
                            background: 'var(--danger-gradient)',
                            boxShadow: '0 0 8px rgba(255,75,43,.5)',
                            animation: 'pulse 1.2s infinite'
                          }}>
                      <div className="w-2 h-2 rounded-full" style={{ background: '#fff' }}></div>
                    </span>
                  )}
                </div>

                {/* Active indicator */}
                {activeTab === tab.id && (
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 rounded-full"
                       style={{
                         background: 'var(--accent)',
                         filter: 'drop-shadow(0 2px 8px rgba(255,209,102,.5))'
                       }}></div>
                )}
              </motion.button>
            ))}
          </div></div>
        </div>
        {/* Desktop Notification Bell in Nav (top-right) */}
        {activeTab !== 'alerts' && (
          <div className="hidden md:block absolute top-2 right-4">
            <div className="relative">
              <motion.button
                onClick={() => setActiveTab('alerts')}
                className="w-11 h-11 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-lg shadow-xl"
                whileHover={{ scale: 1.08, rotate: 8 }}
                transition={{ duration: 0.25 }}
              >
                🔔
              </motion.button>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse shadow-lg"></div>
            </div>
          </div>
        )}
      </nav>

      {/* Mobile Drawer Backdrop */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsDrawerOpen(false)}
        ></div>
      )}

      {/* Mobile Drawer */}
      <motion.div
        className="fixed inset-y-0 right-0 z-50 w-80 bg-white/10 backdrop-blur-lg shadow-2xl md:hidden"
        animate={{ x: isDrawerOpen ? 0 : '100%' }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        initial={{ x: '100%' }}
      >
        <div className="flex flex-col h-full">
          {/* Drawer Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/20">
            <h2 className="text-xl font-bold text-white">Menu</h2>
            <button
              onClick={() => setIsDrawerOpen(false)}
              className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white font-bold hover:bg-red-600 transition-colors"
            >
              ✕
            </button>
          </div>
          {/* Drawer Content */}
          <div className="flex-1 p-6 space-y-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setIsDrawerOpen(false);
                }}
                className={`w-full flex items-center px-4 py-3 text-left text-white font-bold rounded-2xl transition-all duration-300 ${
                  activeTab === tab.id ? 'bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg' : 'bg-white/10 hover:bg-white/20'
                }`}
              >
                <span className="text-xl mr-3">{tab.icon}</span>
                <span>{tab.name}</span>
                {tab.id === 'alerts' && (
                  <span className="ml-auto w-3 h-3 rounded-full bg-red-500 animate-pulse"></span>
                )}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="animate-fadeIn"
          >
            {renderTabContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer style={{
        background: 'var(--glass)',
        WebkitBackdropFilter: 'blur(8px)',
        backdropFilter: 'blur(8px)',
        borderTop: '1px solid rgba(0,0,0,0.06)',
        marginTop: '4rem'
      }} className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-sm font-medium" style={{ color: 'var(--muted)' }}>
            Powered by AI • Stay ahead in your career journey
            <div className="mt-2 flex justify-center space-x-4">
              <span style={{ color: 'var(--accent)', animation: 'pulse 2s infinite' }}>✨</span>
              <span style={{ color: 'var(--highlight)', animation: 'pulse 2s infinite', animationDelay: '1s' }}>💎</span>
              <span style={{ color: 'var(--primary)', animation: 'pulse 2s infinite', animationDelay: '2s' }}>🚀</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
