import React from 'react';
import { motion } from 'motion/react';
import { Users, FileText, CheckCircle, MapPin, Shield } from 'lucide-react';

const JcoOrEntry = () => {
  return (
    <div className="pt-32 pb-20">
      <div className="bg-army-green py-20 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://picsum.photos/seed/jco_or_entry/1920/1080" 
            alt="JCO OR Entry" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-black mb-6"
          >
            JCO / OR <span className="text-army-gold">ENTRY</span>
          </motion.h1>
          <p className="text-xl text-white/70 max-w-2xl mb-6">
            The backbone of the Indian Army. Junior Commissioned Officers and Other Ranks form the core fighting force.
          </p>
          <div className="bg-army-gold text-army-green px-6 py-3 rounded-2xl font-black text-lg inline-flex items-center gap-3 shadow-2xl border-2 border-white/20">
            <Shield className="text-army-green" />
            70% VACANCIES RESERVED FOR EX-SERVICEMEN
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 p-10 mb-16">
          <h2 className="text-3xl font-black text-slate-900 mb-8">Regular Cadre Enrollment</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Apart from the Agnipath scheme, the Indian Army recruits for specialized roles in the Regular Cadre, including Nursing Assistants, Religious Teachers, and Havildar Education.
              </p>
              <div className="space-y-4">
                {[
                  'Soldier Technical Nursing Assistant',
                  'Religious Teacher (JCO)',
                  'Havildar (Surveyor Automated Cartographer)',
                  'Junior Commissioned Officer (Catering)'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="text-army-gold" size={20} />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
              <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <FileText size={20} className="text-army-gold" />
                Required Documents
              </h4>
              <ul className="text-sm text-slate-500 space-y-3">
                <li>• Matriculation / 10+2 Certificate</li>
                <li>• Domicile / Nativity Certificate</li>
                <li>• Caste Certificate (if applicable)</li>
                <li>• Character Certificate (last 6 months)</li>
                <li>• Relationship Certificate (for SOS/SOEX)</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
           {[
             { icon: <Users />, title: 'Eligibility', desc: 'Varies by trade. Generally 17.5 to 23 years for soldiers, up to 34 for JCOs.' },
             { icon: <MapPin />, title: 'Rally Sites', desc: 'Recruitment is conducted through open rallies across the country.' },
             { icon: <CheckCircle />, title: 'Verification', desc: 'Strict verification of all documents and background checks.' },
           ].map((item, i) => (
             <div key={i} className="bg-slate-50 p-8 rounded-2xl border border-slate-100 text-center">
               <div className="w-12 h-12 bg-army-green text-white rounded-xl flex items-center justify-center mx-auto mb-6">
                 {item.icon}
               </div>
               <h5 className="font-bold text-slate-900 mb-2">{item.title}</h5>
               <p className="text-slate-500 text-xs">{item.desc}</p>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default JcoOrEntry;
