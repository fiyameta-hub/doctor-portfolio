import React from 'react';
import { HeartPulse, Stethoscope, Activity, FileStack, Droplets, ShieldCheck } from 'lucide-react';

const Services = () => {
  const servicesList = [
    {
      title: "Joint Replacement",
      description: "Expert hip, knee, and shoulder replacement surgeries, including minimally invasive techniques for faster recovery.",
      icon: <Activity size={28} />,
      color: "blue"
    },
    {
      title: "Sports Medicine",
      description: "Comprehensive treatment for sports-related injuries, ligament tears, and joint instability to get you back in the game.",
      icon: <HeartPulse size={28} />,
      color: "indigo"
    },
    {
      title: "Fracture Care & Trauma",
      description: "Rapid and effective treatment for complex fractures and musculoskeletal trauma using advanced surgical and non-surgical methods.",
      icon: <Stethoscope size={28} />,
      color: "rose"
    },
    {
      title: "Arthritis Management",
      description: "Personalized care plans combining medication, physical therapy, and joint injections to relieve pain and improve mobility.",
      icon: <ShieldCheck size={28} />,
      color: "emerald"
    },
    {
      title: "Spine Care",
      description: "Diagnosis and treatment of back and neck pain, herniated discs, and spinal deformities for improved quality of life.",
      icon: <FileStack size={28} />,
      color: "cyan"
    },
    {
      title: "Pediatric Orthopedics",
      description: "Specialized care for children's growing bones and joints, treating congenital conditions, fractures, and growth abnormalities.",
      icon: <Droplets size={28} />,
      color: "teal"
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4 tracking-tight">
            Specializations & Services
          </h2>
          <div className="w-24 h-1 bg-medical-500 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-slate-600 leading-relaxed">
            Providing a wide range of medical services with a focus on comprehensive, evidence-based care tailored to each patient's unique health needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-medical-600 bg-medical-50 group-hover:bg-medical-600 group-hover:text-white transition-colors duration-300`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-medical-700 transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Call to Action block */}
        <div className="mt-16 bg-medical-600 rounded-3xl p-8 md:p-12 text-center text-white shadow-lg relative overflow-hidden">
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full transform translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full transform -translate-x-1/2 translate-y-1/2"></div>
          
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Need specialized care not listed here?</h3>
            <p className="text-medical-100 mb-8 max-w-2xl mx-auto text-lg hover:text-white transition-colors">
              Contact our clinic to discuss your specific medical needs. We provide personalized care plans for complex medical situations.
            </p>
            <a 
              href="#contact" 
              className="inline-block px-8 py-3 bg-white text-medical-800 font-semibold rounded-full shadow hover:bg-slate-50 transition-colors"
            >
              Contact the Clinic
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Services;
