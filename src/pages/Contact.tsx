import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, MessageSquare } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-24 pb-20">
      <div className="bg-army-green py-20 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-black mb-6"
          >
            CONTACT <span className="text-army-gold">US</span>
          </motion.h1>
          <p className="text-xl text-white/70 max-w-2xl">
            Have questions? We are here to help. Reach out to our support team for assistance with recruitment queries.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-8">
            {[
              { icon: <Phone />, title: 'Call Us', detail: '+91-11-26173215', sub: 'Mon-Fri, 9:30 AM - 6:00 PM' },
              { icon: <Mail />, title: 'Email Us', detail: 'feedback.recruiting@gov.in', sub: 'Expect a reply within 24-48 hours' },
              { icon: <MapPin />, title: 'Visit Us', detail: 'Directorate General of Recruiting', sub: 'West Block-III, R.K. Puram, New Delhi' },
              { icon: <Clock />, title: 'Working Hours', detail: '09:30 AM to 06:00 PM', sub: 'Closed on Weekends & Holidays' },
            ].map((item, i) => (
              <div key={i} className="flex gap-6">
                <div className="w-12 h-12 bg-army-gold/10 rounded-xl flex items-center justify-center text-army-gold shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h5 className="font-bold text-slate-900 mb-1">{item.title}</h5>
                  <p className="text-slate-900 font-medium">{item.detail}</p>
                  <p className="text-slate-500 text-xs">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white p-10 rounded-[2rem] shadow-xl border border-slate-100">
              <div className="flex items-center gap-3 mb-8">
                <MessageSquare className="text-army-gold" />
                <h3 className="text-2xl font-black text-slate-900">Send us a Message</h3>
              </div>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-500">Full Name</label>
                    <input type="text" className="w-full px-4 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-army-gold/50" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-500">Email Address</label>
                    <input type="email" className="w-full px-4 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-army-gold/50" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500">Subject</label>
                  <select className="w-full px-4 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-army-gold/50">
                    <option>General Inquiry</option>
                    <option>Technical Issue</option>
                    <option>Agnipath Scheme Query</option>
                    <option>Officer Entry Query</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500">Message</label>
                  <textarea rows={5} className="w-full px-4 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-army-gold/50" placeholder="How can we help you?"></textarea>
                </div>
                <button className="w-full bg-army-green text-white py-5 rounded-xl font-black text-lg hover:bg-army-green-light transition-all shadow-xl shadow-army-green/20">
                  SEND MESSAGE
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
