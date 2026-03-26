import React from 'react';
import { CalendarCheck, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative pt-24 pb-32 md:pt-36 md:pb-48 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-medical-50/50 -z-10" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-medical-100/60 to-transparent -z-10" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-medical-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob" />
      <div className="absolute top-48 -left-24 w-72 h-72 bg-medical-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* Text Content */}
          <div className="flex-1 w-full text-center lg:text-left">
            <div className="inline-block px-4 py-1.5 rounded-full bg-medical-100 text-medical-700 font-semibold text-sm mb-6 shadow-sm border border-medical-200">
              Welcome to the Clinic
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 leading-tight mb-6">
              Expert Medical Care by <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-medical-600 to-medical-400">
                Dr. Sintayehu bussa
              </span>
            </h1>
            <h2 className="text-xl md:text-2xl text-slate-600 font-medium mb-6">
              Specialist in Orthopedics
            </h2>
            <p className="text-slate-600 text-lg mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Providing compassionate, comprehensive, and patient-centered care. Dedicated to improving your health and well-being with years of trusted medical expertise.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <a
                href="#contact"
                className="w-full sm:w-auto px-8 py-3.5 bg-medical-600 hover:bg-medical-700 text-white rounded-full font-semibold transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <CalendarCheck size={20} />
                Book Appointment
              </a>
              <a
                href="#services"
                className="w-full sm:w-auto px-8 py-3.5 bg-white text-medical-700 hover:text-medical-800 border-2 border-medical-100 hover:border-medical-200 rounded-full font-semibold transition-all hover:shadow-md flex items-center justify-center gap-2 group"
              >
                Explore Services
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Image/Photo Placeholder */}
          <div className="flex-1 w-full flex justify-center lg:justify-end relative">
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Outer glowing ring */}
              <div className="absolute inset-0 bg-gradient-to-tr from-medical-300 to-medical-100 rounded-[2rem] transform rotate-3 scale-105 opacity-50" />
              {/* Placeholder Card */}
              <div className="relative w-full h-full bg-white rounded-[2rem] shadow-xl overflow-hidden border-4 border-white z-10 flex items-center justify-center group">
                <div className="absolute inset-0 bg-slate-100 group-hover:bg-slate-200 transition-colors duration-500" />
                <div className="relative z-10 text-center p-6 text-slate-400">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-slate-200 flex items-center justify-center">
                    <svg className="w-10 h-10 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <p className="font-medium text-slate-500">Dr. Sintayehu Bussa</p>
                  <p className="text-sm">Professional Photo Here</p>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-lg border border-slate-50 z-20 flex items-center gap-3 animate-bounce shadow-medical-100">
                <div className="bg-medical-100 w-12 h-12 rounded-full flex items-center justify-center text-medical-600">
                  <span className="font-bold text-lg">15+</span>
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-medium">Years of</p>
                  <p className="font-bold text-slate-800">Experience</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
