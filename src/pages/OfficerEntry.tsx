import React from 'react';
import { motion } from 'motion/react';
import { Award, Star, BookOpen, UserCheck, Shield } from 'lucide-react';

const OfficerEntry = () => {
  return (
    <div className="pt-32 pb-20">
      <div className="bg-army-green py-20 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://picsum.photos/seed/officer_entry/1920/1080" 
            alt="Officer Entry" 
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
            OFFICER <span className="text-army-gold">ENTRY</span>
          </motion.h1>
          <p className="text-xl text-white/70 max-w-2xl">
            Lead from the front. The Indian Army offers various entry schemes for graduates and undergraduates to join as commissioned officers.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div className="bg-white p-10 rounded-[2rem] shadow-xl border border-slate-100">
            <div className="w-16 h-16 bg-army-gold/10 rounded-2xl flex items-center justify-center text-army-gold mb-8">
              <Star size={32} />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-6">Permanent Commission</h3>
            <p className="text-slate-600 mb-8">
              A career in the Army until retirement. Entries include NDA (after 10+2), IMA (after graduation), and Technical Entry Scheme.
            </p>
            <button className="text-army-green font-bold flex items-center gap-2 hover:gap-4 transition-all">
              Learn More <Star size={16} />
            </button>
          </div>

          <div className="bg-white p-10 rounded-[2rem] shadow-xl border border-slate-100">
            <div className="w-16 h-16 bg-army-gold/10 rounded-2xl flex items-center justify-center text-army-gold mb-8">
              <Award size={32} />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-6">Short Service Commission</h3>
            <p className="text-slate-600 mb-8">
              Serve for 10 years, extendable to 14 years. Entries include OTA (Non-Tech), NCC Special Entry, and JAG Entry.
            </p>
            <button className="text-army-green font-bold flex items-center gap-2 hover:gap-4 transition-all">
              Learn More <Award size={16} />
            </button>
          </div>
        </div>

        <div className="text-center mb-16">
          <h2 className="text-3xl font-black text-slate-900 mb-12">Selection Process for Officers</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <BookOpen />, title: 'Written Exam', desc: 'UPSC exams like NDA or CDS for most entries.' },
              { icon: <UserCheck />, title: 'SSB Interview', desc: '5-day psychological and physical assessment.' },
              { icon: <Shield />, title: 'Medical Board', desc: 'Rigorous medical check-up for fitness.' },
              { icon: <Star />, title: 'Merit List', desc: 'Final selection based on exam and SSB marks.' },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-army-gold mb-4 border border-slate-100">
                  {item.icon}
                </div>
                <h5 className="font-bold text-slate-900 mb-2">{item.title}</h5>
                <p className="text-slate-500 text-xs">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfficerEntry;
