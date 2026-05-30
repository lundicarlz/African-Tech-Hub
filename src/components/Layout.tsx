import { Outlet, Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight, ChevronRight, Globe, Github, Twitter, Linkedin } from 'lucide-react';
import { Button } from './ui/button';

export default function Layout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Solutions', path: '/solutions' },
    { name: 'Case Studies', path: '/case-studies' },
    { name: 'Insights', path: '/insights' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-accent/20 relative">
      {/* Background Orbs */}
      <div className="fixed top-[-10%] right-[-10%] w-[500px] h-[500px] bg-accent rounded-full blur-[120px] opacity-20 pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-secondary rounded-full blur-[120px] opacity-30 pointer-events-none z-0" />
      
      {/* Header */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/5 backdrop-blur-md border-b border-white/10 shadow-sm' : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-gradient-to-br from-accent to-secondary rounded-md flex items-center justify-center text-white font-bold text-xl transition-transform group-hover:scale-105">
                A
              </div>
              <span className="font-heading font-bold text-xl tracking-tight text-white uppercase">
                African Tech Hub
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-accent ${
                    location.pathname === link.path ? 'text-accent' : 'text-slate-300'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-4">
              <Link to="/contact">
                <Button className="bg-accent text-primary px-6 py-2.5 rounded-full font-bold hover:bg-accent hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all">
                  Book Consultation
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background pt-24 px-4 sm:px-6 h-screen overflow-y-auto w-full md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-2xl font-heading font-medium py-2 border-b border-border text-foreground hover:text-accent transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <div className="mt-8">
                <Link to="/contact">
                  <Button className="w-full h-14 text-lg bg-accent text-primary rounded-full font-bold hover:bg-accent hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all">
                    Book Consultation
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 relative z-10">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white/5 border-t border-white/10 backdrop-blur-xl py-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            <div className="space-y-6">
              <Link to="/" className="flex items-center gap-2 group">
                <div className="w-8 h-8 bg-gradient-to-br from-accent to-secondary rounded-md flex items-center justify-center text-white font-bold text-xl transition-transform group-hover:scale-105">
                  A
                </div>
                <span className="font-heading font-bold text-xl tracking-tight text-white uppercase">
                  African Tech Hub
                </span>
              </Link>
              <p className="text-muted-foreground max-w-sm">
                Building Africa's Digital Future. We empower organizations with innovative technology solutions that drive growth and digital transformation.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-all">
                  <Twitter size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-all">
                  <Linkedin size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-all">
                  <Github size={18} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-heading font-semibold text-white mb-6 text-lg">Services</h4>
              <ul className="space-y-4">
                {['Software Development', 'Artificial Intelligence', 'Cloud Solutions', 'Cybersecurity', 'Data Analytics', 'IT Consulting'].map((item) => (
                  <li key={item}>
                    <Link to="/services" className="text-muted-foreground hover:text-accent transition-colors flex items-center gap-2 group">
                      <ChevronRight size={14} className="text-accent/0 group-hover:text-accent transition-all -ml-6 group-hover:ml-0 opacity-0 group-hover:opacity-100" />
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-semibold text-white mb-6 text-lg">Company</h4>
              <ul className="space-y-4">
                {['About Us', 'Case Studies', 'Insights', 'Careers', 'Contact'].map((item) => (
                  <li key={item}>
                    <Link to={`/${item.toLowerCase().replace(' ', '-')}`} className="text-muted-foreground hover:text-accent transition-colors flex items-center gap-2 group">
                      <ChevronRight size={14} className="text-accent/0 group-hover:text-accent transition-all -ml-6 group-hover:ml-0 opacity-0 group-hover:opacity-100" />
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="font-heading font-semibold text-white mb-6 text-lg">Newsletter</h4>
              <p className="text-muted-foreground">Subscribe to our newsletter for the latest insights in African tech.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-white/5 border border-white/10 rounded-md px-4 py-2 w-full focus:outline-none focus:border-accent text-white"
                />
                <Button className="bg-accent hover:bg-accent/90 text-primary">
                  <ArrowRight size={18} />
                </Button>
              </div>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p> 2026 African Tech Hub. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
              <div className="flex items-center gap-2">
                <Globe size={14} /> Global (English)
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
