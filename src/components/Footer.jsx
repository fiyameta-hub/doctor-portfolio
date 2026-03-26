import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Info */}
          <div className="col-span-1 lg:col-span-1">
            <a href="#home" className="text-2xl font-bold text-white mb-6 block flex items-center gap-2">
              <span className="bg-medical-600 text-white py-1.5 px-2 rounded-lg text-lg">Dr</span>
              Sintayehu
            </a>
            <p className="text-slate-400 leading-relaxed mb-6">
              Expert medical care combining deep clinical experience with a heartfelt, patient-first approach.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-medical-600 hover:text-white transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-medical-600 hover:text-white transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-medical-600 hover:text-white transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-medical-600 hover:text-white transition-colors">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="hover:text-medical-400 transition-colors inline-block">Home</a></li>
              <li><a href="#about" className="hover:text-medical-400 transition-colors inline-block">About Doctor</a></li>
              <li><a href="#services" className="hover:text-medical-400 transition-colors inline-block">Services</a></li>
              <li><a href="#experience" className="hover:text-medical-400 transition-colors inline-block">Experience</a></li>
              <li><a href="#testimonials" className="hover:text-medical-400 transition-colors inline-block">Patient Feedback</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Specializations</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="hover:text-medical-400 transition-colors inline-block">Joint Replacement</a></li>
              <li><a href="#services" className="hover:text-medical-400 transition-colors inline-block">Sports Medicine</a></li>
              <li><a href="#services" className="hover:text-medical-400 transition-colors inline-block">Fracture Care</a></li>
              <li><a href="#services" className="hover:text-medical-400 transition-colors inline-block">Arthritis Management</a></li>
              <li><a href="#services" className="hover:text-medical-400 transition-colors inline-block">Spine Care</a></li>
            </ul>
          </div>

          {/* Contact Summary */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Clinic Hours</h4>
            <ul className="space-y-3 text-slate-400">
              <li className="flex justify-between border-b border-slate-800 pb-2">
                <span>Mon - Fri:</span>
                <span className="text-white">8:00 AM - 5:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-slate-800 pb-2">
                <span>Saturday:</span>
                <span className="text-white">9:00 AM - 1:00 PM</span>
              </li>
              <li className="flex justify-between text-medical-400">
                <span>Sunday:</span>
                <span>Closed</span>
              </li>
            </ul>
            <a href="#contact" className="inline-block mt-6 px-6 py-2 border border-medical-500 text-medical-400 hover:bg-medical-600 hover:text-white rounded-full transition-colors text-sm font-semibold">
              Get Directions
            </a>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Dr. Sintayehu. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
          
          <button 
            onClick={scrollToTop}
            className="w-10 h-10 bg-slate-800 hover:bg-medical-600 text-white rounded-full flex items-center justify-center transition-colors shadow-lg"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
