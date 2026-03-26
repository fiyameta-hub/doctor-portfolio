import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const reviews = [
    {
      name: "Abebe Bekele",
      role: "Patient",
      content: "Dr. Sintayehu is incredibly thorough and takes the time to listen. I never felt rushed during my appointments. His treatment plan significantly improved my chronic condition.",
      rating: 5
    },
    {
      name: "Tigist Alemu",
      role: "Patient",
      content: "Finding a doctor who combines high medical expertise with genuine empathy is rare. Dr. Sintayehu made sure I understood my diagnosis and walked me through every step.",
      rating: 5
    },
    {
      name: "Dawit Mekonnen",
      role: "Patient Family",
      content: "He treated my elderly father with utmost respect and patience. The prescribed medications and lifestyle changes worked wonders. We are deeply grateful to his remarkable care.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-medical-50 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute right-0 bottom-0 w-64 h-64 bg-medical-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 transform translate-x-1/2 translate-y-1/2" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4 tracking-tight">
            Patient Testimonials
          </h2>
          <div className="w-24 h-1 bg-medical-500 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-slate-600 leading-relaxed">
            Read what patients and their families have to say about their experience and care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative"
            >
              <Quote className="absolute top-6 right-8 text-medical-100 w-12 h-12 rotate-180" />
              
              <div className="flex items-center gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              
              <p className="text-slate-600 italic mb-8 relative z-10 leading-relaxed">
                "{review.content}"
              </p>
              
              <div className="flex items-center gap-4 border-t border-slate-100 pt-6">
                <div className="w-12 h-12 bg-medical-100 rounded-full flex items-center justify-center text-medical-700 font-bold text-lg">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">{review.name}</h4>
                  <p className="text-sm text-slate-500">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
