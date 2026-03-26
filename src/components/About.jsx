import React from 'react';
import { Award, GraduationCap, Users } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4 tracking-tight">
            About Dr. Sintayehu
          </h2>
          <div className="w-24 h-1 bg-medical-500 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-slate-600 leading-relaxed">
            Committed to providing exceptional care with a patient-first approach, blending deep medical knowledge with genuine compassion for every individual.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Biography Text */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-slate-800">
              A Legacy of Healing & Excellence
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Dr. Sintayehu Bussa is a board-certified specialist with over 15 years of experience in diagnosing, treating, and managing complex orthopedic conditions. He believes in a holistic approach to musculoskeletal health, ensuring patients feel heard and understood while receiving the highest standard of evidence-based surgical and non-surgical care.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Throughout his distinguished career, he has been recognized for his surgical precision and his warm, reassuring bedside manner. Whether managing chronic joint pain, performing complex reconstructions, or treating sports injuries, his goal remains constant: restoring mobility and improving the quality of life for his patients.
            </p>
            
            <div className="pt-4 flex items-center gap-4">
              {/* Optional Signature image placeholder */}
              <div className="h-12 w-48 border-b-2 border-slate-300 border-dashed opacity-50 flex items-center justify-center">
                <span className="font-serif text-slate-400 italic">Signature</span>
              </div>
            </div>
          </div>

          {/* Highlights Cards */}
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="bg-medical-50/50 p-6 rounded-2xl border border-medical-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-medical-600 mb-4">
                <GraduationCap size={24} />
              </div>
              <h4 className="font-bold text-slate-800 mb-2">Education</h4>
              <p className="text-sm text-slate-600">
                Doctor of Medicine (M.D.)<br/>
              JIMMA UNIVERSITY
              </p>
            </div>

            <div className="bg-medical-50/50 p-6 rounded-2xl border border-medical-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-medical-600 mb-4">
                <Award size={24} />
              </div>
              <h4 className="font-bold text-slate-800 mb-2">Certifications</h4>
              <p className="text-sm text-slate-600">
                Board Certified in Orthopedic Surgery<br/>
                Advanced Trauma Life Support (ATLS)
              </p>
            </div>

            <div className="bg-medical-50/50 p-6 rounded-2xl border border-medical-100 hover:shadow-md transition-shadow sm:col-span-2">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-medical-600 mb-4">
                <Users size={24} />
              </div>
              <h4 className="font-bold text-slate-800 mb-2">Professional Memberships</h4>
              <p className="text-sm text-slate-600">
                Member of the Ethiopian Medical Association (EMA) <br />
                Fellow of the College of Surgeons of East, Central and Southern Africa (COSECSA)
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
