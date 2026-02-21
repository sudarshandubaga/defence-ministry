import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-army-green text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="h-16 flex items-center justify-center py-1">
                 <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/800px-Emblem_of_India.svg.png" alt="Ministry of Defence" className="h-full object-contain brightness-0 invert" referrerPolicy="no-referrer" />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-xl leading-tight tracking-tight">रक्षा मंत्रालय</span>
                <span className="text-army-gold text-[10px] font-bold uppercase tracking-widest">Ministry of Defence</span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              The official recruitment portal for the Indian Army, under the Ministry of Defence. Dedicated to finding the best talent to serve and protect the sovereignty of India.
            </p>
            <div className="flex gap-4">
              {['Facebook', 'Twitter', 'Instagram', 'Youtube'].map(s => (
                <div key={s} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-army-gold transition-colors cursor-pointer">
                  <span className="sr-only">{s}</span>
                  <div className="w-4 h-4 bg-white/40 rounded-sm" />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h5 className="text-army-gold font-bold uppercase tracking-widest text-xs mb-8">Quick Links</h5>
            <ul className="space-y-4 text-sm text-white/70">
              <li><a href="#" className="hover:text-white transition-colors">Home Page</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Agnipath Scheme</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Officer Selection</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Rally Schedule</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Common Entrance Exam</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-army-gold font-bold uppercase tracking-widest text-xs mb-8">Policies</h5>
            <ul className="space-y-4 text-sm text-white/70">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Hyperlink Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Copyright Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Disclaimer</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-army-gold font-bold uppercase tracking-widest text-xs mb-8">Contact Us</h5>
            <ul className="space-y-6 text-sm text-white/70">
              <li className="flex gap-3">
                <MapPin size={18} className="text-army-gold shrink-0" />
                <span>Directorate General of Recruiting, West Block-III, R.K. Puram, New Delhi - 110066</span>
              </li>
              <li className="flex gap-3">
                <Phone size={18} className="text-army-gold shrink-0" />
                <span>+91-11-26173215 / 26175473</span>
              </li>
              <li className="flex gap-3">
                <Mail size={18} className="text-army-gold shrink-0" />
                <span>feedback.recruiting@gov.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} Join Indian Army Recruitment Portal. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <img src="https://www.nic.in/wp-content/uploads/2019/06/nic-logo.png" alt="NIC" className="h-8 opacity-40 grayscale hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
            <img src="https://www.digitalindia.gov.in/writereaddata/files/digital-india-logo.png" alt="Digital India" className="h-8 opacity-40 grayscale hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
