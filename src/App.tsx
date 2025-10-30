import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Github, ExternalLink } from 'lucide-react';

// Context Providers
import { AuthProvider } from './components/AuthProvider';
import { BlogProvider } from './components/BlogProvider';

// Components
import AnimatedBackground from './components/AnimatedBackground';
import TypewriterText from './components/TypewriterText';
import FeaturesWheel from './components/FeaturesWheel';
import TechStackGrid from './components/TechStackGrid';
import ScrollSection from './components/ScrollSection';
import Navigation from './components/Navigation';

// Pages
import BlogListPage from './components/pages/BlogListPage';
import LoginPage from './components/pages/LoginPage';
import RegisterPage from './components/pages/RegisterPage';
import BlogDetailPage from './components/pages/BlogDetailPage';
import ProfilePage from './components/pages/ProfilePage';
import CreateBlogPage from './components/pages/CreateBlogPage';
import AdminPage from './components/pages/AdminPage';

// Create additional page components inline for now
const HomePage = ({ onPageChange }: { onPageChange: (page: string) => void }) => {
  const descriptionLines = [
    "A modern blogging platform built with cutting-edge technologies.",
    "Featuring real-time interactions and seamless user experience.",
    "Designed for content creators and developers alike.",
    "Empowering stories through innovative web solutions."
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.h1 
            className="text-6xl md:text-8xl mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            BlogSphere
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl mb-8 text-white/80"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Next-Generation Blogging Platform
          </motion.p>

          <motion.div 
            className="mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <TypewriterText 
              lines={descriptionLines} 
              className="text-lg text-white/70 max-w-2xl mx-auto"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex gap-4 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255, 255, 255, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onPageChange('blogs')}
              className="px-8 py-3 bg-white/20 backdrop-blur-md rounded-full border border-white/30 
                         hover:bg-white/30 transition-all duration-300 flex items-center gap-2"
            >
              <Github size={20} />
              Explore Blogs
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255, 255, 255, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onPageChange('register')}
              className="px-8 py-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full 
                         hover:from-purple-600 hover:to-blue-600 transition-all duration-300 
                         flex items-center gap-2 shadow-lg"
            >
              <ExternalLink size={20} />
              Join Community
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8"
        >
          <ArrowDown className="text-white/60" size={32} />
        </motion.div>
      </section>

      {/* Features Section */}
      <ScrollSection direction="up" className="py-20 px-8">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h2 
            className="text-4xl md:text-5xl mb-16 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Key Features
          </motion.h2>
          
          <FeaturesWheel />
        </div>
      </ScrollSection>

      {/* Tech Stack Section */}
      <ScrollSection direction="left" delay={0.2} className="py-20 px-8">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h2 
            className="text-4xl md:text-5xl mb-6 bg-gradient-to-r from-white to-purple-100 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Tech Stack & Tools
          </motion.h2>
          
          <motion.p 
            className="text-white/70 text-lg mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Built with modern technologies for optimal performance and scalability
          </motion.p>
          
          <TechStackGrid />
        </div>
      </ScrollSection>

      {/* Project Overview */}
      <ScrollSection direction="right" delay={0.3} className="py-20 px-8">
        <div className="max-w-4xl mx-auto">
          <motion.h2 
            className="text-4xl md:text-5xl mb-12 text-center bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Project Overview
          </motion.h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20
                         hover:bg-white/15 hover:border-white/30 transition-all duration-300"
            >
              <h3 className="text-2xl mb-4 text-white">Challenge</h3>
              <p className="text-white/80 leading-relaxed">
                Creating a modern, fast, and user-friendly blogging platform that supports 
                real-time interactions, advanced search capabilities, and seamless content management.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20
                         hover:bg-white/15 hover:border-white/30 transition-all duration-300"
            >
              <h3 className="text-2xl mb-4 text-white">Solution</h3>
              <p className="text-white/80 leading-relaxed">
                Developed a full-stack application using React and Node.js, featuring responsive design, 
                real-time commenting system, and comprehensive admin dashboard for content management.
              </p>
            </motion.div>
          </div>
        </div>
      </ScrollSection>

      {/* CTA Section */}
      <ScrollSection direction="up" delay={0.1} className="py-20 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            className="text-4xl md:text-5xl mb-6 bg-gradient-to-r from-white to-purple-100 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Ready to Start Writing?
          </motion.h2>
          
          <motion.p 
            className="text-white/70 text-lg mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Join our community of writers and readers. Share your stories, connect with others, and discover amazing content.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex gap-4 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255, 255, 255, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onPageChange('blogs')}
              className="px-8 py-3 bg-white/20 backdrop-blur-md rounded-full border border-white/30 
                         hover:bg-white/30 transition-all duration-300"
            >
              Browse Articles
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255, 255, 255, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onPageChange('register')}
              className="px-8 py-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full 
                         hover:from-purple-600 hover:to-blue-600 transition-all duration-300 shadow-lg"
            >
              Get Started Free
            </motion.button>
          </motion.div>
        </div>
      </ScrollSection>

      {/* Footer */}
      <footer className="py-12 px-8 border-t border-white/20">
        <motion.div 
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-white/60 mb-4">
            Built with passion and modern web technologies
          </p>
          <div className="flex justify-center gap-6">
            <motion.button
              whileHover={{ scale: 1.1 }}
              onClick={() => onPageChange('blogs')}
              className="text-white/60 hover:text-white transition-colors"
            >
              Blog
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              onClick={() => onPageChange('register')}
              className="text-white/60 hover:text-white transition-colors"
            >
              Join Us
            </motion.button>
            <motion.a
              whileHover={{ scale: 1.1 }}
              className="text-white/60 hover:text-white transition-colors"
              href="#"
            >
              Documentation
            </motion.a>
          </div>
        </motion.div>
      </footer>
    </div>
  );
};

// Simple page components for missing pages

const AdminPage = () => (
  <div className="min-h-screen pt-20 px-8 flex items-center justify-center">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center"
    >
      <h1 className="text-4xl text-white mb-4">Admin Dashboard</h1>
      <p className="text-white/70">Admin features coming soon...</p>
    </motion.div>
  </div>
);

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handlePageChange = (page: string) => {
    setCurrentPage(page);
    setSelectedBlogId(null);
  };

  const handleSelectBlog = (blogId: string) => {
    setSelectedBlogId(blogId);
    setCurrentPage('blog-detail');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onPageChange={handlePageChange} />;
      case 'blogs':
        return (
          <BlogListPage
            onPageChange={handlePageChange}
            onSelectBlog={handleSelectBlog}
            searchQuery={searchQuery}
          />
        );
      case 'login':
        return <LoginPage onPageChange={handlePageChange} />;
      case 'register':
        return <RegisterPage onPageChange={handlePageChange} />;
      case 'profile':
        return <ProfilePage onPageChange={handlePageChange} onSelectBlog={handleSelectBlog} />;
      case 'create':
        return <CreateBlogPage onPageChange={handlePageChange} />;
      case 'admin':
        return <AdminPage onPageChange={handlePageChange} onSelectBlog={handleSelectBlog} />;
      case 'blog-detail':
        return selectedBlogId ? (
          <BlogDetailPage
            onPageChange={handlePageChange}
            blogId={selectedBlogId}
          />
        ) : (
          <div className="min-h-screen pt-20 px-8 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <h1 className="text-4xl text-white mb-4">Blog Not Found</h1>
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => handlePageChange('blogs')}
                className="px-6 py-3 bg-white/20 rounded-lg text-white hover:bg-white/30 transition-all duration-300"
              >
                Back to Blogs
              </motion.button>
            </motion.div>
          </div>
        );
      default:
        return <HomePage onPageChange={handlePageChange} />;
    }
  };

  return (
    <AuthProvider>
      <BlogProvider>
        <div className="min-h-screen text-white overflow-x-hidden">
          <AnimatedBackground />
          
          {/* Navigation - always show but with different styling for home page */}
          <Navigation
            currentPage={currentPage}
            onPageChange={handlePageChange}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
          
          {/* Page Content */}
          {renderPage()}
        </div>
      </BlogProvider>
    </AuthProvider>
  );
}