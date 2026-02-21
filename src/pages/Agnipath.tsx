import React from 'react';
import { motion } from 'motion/react';
import { Shield, Target, Zap, CheckCircle } from 'lucide-react';

const Agnipath = () => {
  return (
    <div className="pt-32 pb-20">
      <div className="bg-army-green py-20 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://picsum.photos/seed/agnipath_hero/1920/1080" 
            alt="Agnipath" 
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
            AGNIPATH <span className="text-army-gold">SCHEME</span>
          </motion.h1>
          <p className="text-xl text-white/70 max-w-2xl">
            A transformative recruitment reform for the Indian Army, providing a unique opportunity for youth to serve the nation as Agniveers.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h2 className="text-3xl font-black text-slate-900 mb-6">What is Agnipath?</h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              The Agnipath Scheme is a central government initiative to recruit youth into the three branches of the Indian Armed Forces. Candidates recruited under this scheme are called Agniveers. They will serve for a period of four years.
            </p>
            <div className="space-y-4">
              {[
                'Opportunity to serve the nation for 4 years.',
                'Attractive Seva Nidhi package on completion.',
                'Skill development and certification.',
                'Up to 25% Agniveers to be enrolled in regular cadre.'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle className="text-army-gold" size={20} />
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://picsum.photos/seed/training_agniveer/800/600" alt="Training" className="rounded-2xl shadow-lg" referrerPolicy="no-referrer" />
            <img src="https://picsum.photos/seed/soldier_agniveer/800/600" alt="Soldier" className="rounded-2xl shadow-lg mt-8" referrerPolicy="no-referrer" />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: <Shield size={40} />, title: 'Eligibility', desc: 'Age between 17.5 to 21 years. Educational qualifications vary by post.' },
            { icon: <Target size={40} />, title: 'Selection', desc: 'Online CEE followed by Physical Fitness Test and Medical Examination.' },
            { icon: <Zap size={40} />, title: 'Benefits', desc: 'Monthly salary, risk & hardship allowance, and Seva Nidhi package.' },
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl hover:shadow-2xl transition-all">
              <div className="text-army-gold mb-6">{item.icon}</div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h4>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Agnipath;
