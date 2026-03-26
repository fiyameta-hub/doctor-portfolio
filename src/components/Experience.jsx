import React from 'react';
import { Briefcase, MapPin, CalendarDays } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: "Senior Consultant Orthopedic Surgeon",
      hospital: "Yanet General Hospital",
      location: "Hawassa",
      period: "2018 - Present",
      description: "Leading the orthopedics department, specializing in complex joint replacements, trauma care, and mentoring junior resident surgeons."
    },
    {
      role: "Attending Physician",
      hospital: "Black Lion (Tikur Anbessa) Specialized Hospital",
      location: "Addis Ababa",
      period: "2012 - 2018",
      description: "Provided comprehensive inpatient and outpatient orthopedic care. Spearheaded initiatives to improve patient care pathways in the trauma ward."
    },
    {
      role: "Medical Resident",
      hospital: "Zewditu Memorial Hospital",
      location: "Addis Ababa",
      period: "2008 - 2012",
      description: "Completed rigorous residency training in orthopedic surgery with a focus on musculoskeletal trauma and joint reconstruction."
    }
  ];

  return (
    <section id="experience" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4 tracking-tight">
            Professional Experience
          </h2>
          <div className="w-24 h-1 bg-medical-500 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-slate-600 leading-relaxed">
            A proven track record of medical excellence across top-tier hospitals and specialized clinical environments.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative border-l-2 border-medical-200 ml-3 md:ml-0 md:pl-0">
            {experiences.map((exp, index) => (
              <div 
                key={index} 
                className="mb-12 relative pl-8 md:pl-0 w-full flex flex-col md:flex-row items-start group"
              >
                {/* Timeline Dot */}
                <div className="absolute left-[-9px] md:left-1/2 md:-ml-[9px] top-1 w-4 h-4 rounded-full bg-medical-500 border-4 border-white shadow-sm group-hover:bg-medical-600 transition-colors z-10" />

                {/* Left side (Date for desktop) */}
                <div className="hidden md:block md:w-1/2 pr-12 text-right pt-1">
                  <div className="inline-flex items-center gap-2 text-medical-600 font-bold bg-medical-50 px-4 py-1.5 rounded-full">
                    <CalendarDays size={18} />
                    {exp.period}
                  </div>
                </div>

                {/* Right side (Content) */}
                <div className="w-full md:w-1/2 md:pl-12">
                  <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 shadow-sm group-hover:shadow-md transition-shadow">
                    {/* Mobile Date */}
                    <div className="md:hidden inline-flex items-center gap-2 text-medical-600 font-bold bg-medical-50 px-3 py-1 rounded-full text-sm mb-4">
                      <CalendarDays size={16} />
                      {exp.period}
                    </div>

                    <h3 className="text-xl font-bold text-slate-800 mb-2 flex items-center gap-2">
                      <Briefcase size={20} className="text-medical-500 hidden sm:block" />
                      {exp.role}
                    </h3>
                    
                    <h4 className="text-lg font-medium text-medical-600 mb-2">
                      {exp.hospital}
                    </h4>
                    
                    <div className="flex items-center gap-1 text-slate-500 mb-4 text-sm font-medium">
                      <MapPin size={16} />
                      {exp.location}
                    </div>
                    
                    <p className="text-slate-600 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;
