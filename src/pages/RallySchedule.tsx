import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Calendar, Search, Filter } from 'lucide-react';

const RallySchedule = () => {
  const rallies = [
    { zone: 'Ambala', state: 'Haryana', location: 'Rohtak', date: '10 Mar - 25 Mar 2026', category: 'Agniveer' },
    { zone: 'Bangalore', state: 'Karnataka', location: 'Hassan', date: '15 Mar - 30 Mar 2026', category: 'Agniveer' },
    { zone: 'Chennai', state: 'Tamil Nadu', location: 'Trichy', date: '05 Apr - 20 Apr 2026', category: 'Nursing Assistant' },
    { zone: 'Danapur', state: 'Bihar', location: 'Muzaffarpur', date: '12 Apr - 28 Apr 2026', category: 'Agniveer' },
    { zone: 'Jalandhar', state: 'Punjab', location: 'Ludhiana', date: '20 Apr - 05 May 2026', category: 'Agniveer' },
  ];

  return (
    <div className="pt-24 pb-20">
      <div className="bg-army-green py-20 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-black mb-6"
          >
            RALLY <span className="text-army-gold">SCHEDULE</span>
          </motion.h1>
          <p className="text-xl text-white/70 max-w-2xl">
            Find recruitment rallies happening in your zone. Check dates, locations, and categories for upcoming events.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="flex-grow relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search by State, Zone or City..." 
              className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-army-gold/50 transition-all"
            />
          </div>
          <button className="bg-white border border-slate-200 px-8 py-4 rounded-2xl font-bold text-slate-600 flex items-center gap-2 hover:bg-slate-50 transition-all">
            <Filter size={20} /> Filter
          </button>
        </div>

        <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-slate-500">ZRO / ARO</th>
                  <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-slate-500">State</th>
                  <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-slate-500">Venue</th>
                  <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-slate-500">Dates</th>
                  <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-slate-500">Category</th>
                  <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-slate-500">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rallies.map((rally, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-6 font-bold text-slate-900">{rally.zone}</td>
                    <td className="px-8 py-6 text-slate-600">{rally.state}</td>
                    <td className="px-8 py-6 text-slate-600 flex items-center gap-2">
                      <MapPin size={14} className="text-army-gold" /> {rally.location}
                    </td>
                    <td className="px-8 py-6 text-slate-600 flex items-center gap-2">
                      <Calendar size={14} className="text-army-gold" /> {rally.date}
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-[10px] font-black uppercase px-2 py-1 bg-army-green/5 text-army-green rounded">
                        {rally.category}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <button className="text-army-gold font-bold text-sm hover:underline">View PDF</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RallySchedule;
