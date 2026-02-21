import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Agnipath', path: '/agnipath' },
    { name: 'Officer Entry', path: '/officer-entry' },
    { name: 'JCO/OR Entry', path: '/jco-or-entry' },
    { name: 'Rally Schedule', path: '/rally-schedule' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="bg-army-gold text-army-green py-1.5 px-4 text-center font-black text-[10px] uppercase tracking-[0.2em] shadow-sm relative z-50">
        ⚠️ 70% VACANCIES ARE RESERVED FOR EX-SERVICEMEN IN ALL RECENT RECRUITMENT RALLIES
      </div>
      <nav className={cn(
        "transition-all duration-300",
        isScrolled || location.pathname !== '/' ? "bg-army-green shadow-lg py-2" : "bg-transparent py-4"
      )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-4">
          <div className="h-14 flex items-center justify-center py-1">
             <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/800px-Emblem_of_India.svg.png" alt="Ministry of Defence" className="h-full object-contain brightness-0 invert" referrerPolicy="no-referrer" />
          </div>
          <div className="flex flex-col">
            <span className="text-white font-bold text-xl leading-tight tracking-tight">रक्षा मंत्रालय</span>
            <span className="text-army-gold text-[10px] font-bold uppercase tracking-widest">Ministry of Defence</span>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <Link 
              key={item.name} 
              to={item.path} 
              className={cn(
                "text-white/90 hover:text-army-gold text-sm font-semibold transition-colors uppercase tracking-wide",
                location.pathname === item.path && "text-army-gold"
              )}
            >
              {item.name}
            </Link>
          ))}
          <button className="bg-army-gold hover:bg-army-gold-dark text-army-green px-6 py-2 rounded-full font-bold text-sm transition-all transform hover:scale-105 shadow-lg flex items-center gap-2">
            <Users size={16} />
            LOGIN / REGISTER
          </button>
        </div>

        <button className="lg:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-army-green-light border-t border-white/10"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <Link 
                  key={item.name} 
                  to={item.path} 
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "text-white text-lg font-medium border-b border-white/5 pb-2",
                    location.pathname === item.path && "text-army-gold"
                  )}
                >
                  {item.name}
                </Link>
              ))}
              <button className="bg-army-gold text-army-green w-full py-3 rounded-xl font-bold mt-4">
                LOGIN / REGISTER
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </nav>
    </header>
  );
};

export default Navbar;
