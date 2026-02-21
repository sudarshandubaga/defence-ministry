import React, { useState, useEffect, useRef } from 'react';
import { 
  Shield, 
  Users, 
  FileText, 
  CheckCircle, 
  Bell, 
  Calendar, 
  ArrowRight, 
  MapPin, 
  Award,
  Target,
  Zap,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { StatCard, Notice, SelectionStep, JobOpening } from '../types';

// --- Mock Data ---

const HERO_IMAGES = [
  "https://picsum.photos/seed/army_hero1/1920/1080",
  "https://picsum.photos/seed/army_hero2/1920/1080",
  "https://picsum.photos/seed/army_hero3/1920/1080",
  "https://picsum.photos/seed/army_hero4/1920/1080"
];

const STATS: StatCard[] = [
  { label: 'Total Registrations', value: '1,24,56,789', icon: 'Users', color: 'bg-blue-600' },
  { label: 'Active Rallies', value: '42', icon: 'MapPin', color: 'bg-orange-600' },
  { label: 'Vacancies Published', value: '15,400', icon: 'FileText', color: 'bg-emerald-600' },
  { label: 'Applications Received', value: '8,90,123', icon: 'CheckCircle', color: 'bg-indigo-600' },
];

const NOTICES: Notice[] = [
  { id: '1', title: 'Agniveer Intake 02/2026: Online Registration Open for All States', date: '20 Feb 2026', category: 'Notification' },
  { id: '2', title: 'Technical Entry Scheme (TES-52) Course Commencing Jul 2026', date: '18 Feb 2026', category: 'Ongoing' },
  { id: '3', title: 'Common Entrance Exam (CEE) Result for JCO/OR Published', date: '15 Feb 2026', category: 'Update' },
  { id: '4', title: 'Medical Examination Schedule for SSB Interview Candidates', date: '12 Feb 2026', category: 'Update' },
  { id: '5', title: 'Short Service Commission (Non-Tech) Men & Women Notification', date: '10 Feb 2026', category: 'Notification' },
];

const SELECTION_STEPS: SelectionStep[] = [
  { id: 1, title: 'Registration', description: 'Create your profile on the Join Indian Army portal.' },
  { id: 2, title: 'Agnipath Scheme', description: 'Choose your entry scheme and check eligibility.' },
  { id: 3, title: 'Online CEE', description: 'Appear for the Common Entrance Examination.' },
  { id: 4, title: 'Physical Fitness', description: 'Qualify the 1.6km run, pull-ups, and zig-zag balance.' },
  { id: 5, title: 'Medical Test', description: 'Comprehensive medical check-up at rally site.' },
  { id: 6, title: 'Merit List', description: 'Final selection based on CEE and physical marks.' },
  { id: 7, title: 'Training', description: 'Commencement of training at designated centers.' },
];

const JOBS: JobOpening[] = [
  { id: 'J1', title: 'Agniveer (General Duty) - All Arms', category: 'Agnipath', lastDate: '15 Mar 2026', link: '#' },
  { id: 'J2', title: 'Agniveer (Technical) - Aviation & Ammunition', category: 'Agnipath', lastDate: '15 Mar 2026', link: '#' },
  { id: 'J3', title: 'Agniveer (Clerk/Store Keeper) - Technical', category: 'Agnipath', lastDate: '15 Mar 2026', link: '#' },
  { id: 'J4', title: 'Soldier Nursing Assistant (Army Medical Corps)', category: 'Regular', lastDate: '20 Mar 2026', link: '#' },
];

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  // JS Marquee Logic
  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    let animationId: number;
    let scrollPos = 0;

    const scroll = () => {
      scrollPos += 0.5; // Speed
      if (scrollPos >= marquee.scrollHeight / 2) {
        scrollPos = 0;
      }
      marquee.scrollTop = scrollPos;
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);
    
    const handleMouseEnter = () => cancelAnimationFrame(animationId);
    const handleMouseLeave = () => animationId = requestAnimationFrame(scroll);

    marquee.addEventListener('mouseenter', handleMouseEnter);
    marquee.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationId);
      marquee.removeEventListener('mouseenter', handleMouseEnter);
      marquee.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.img 
            key={currentImage}
            src={HERO_IMAGES[currentImage]} 
            alt="Indian Army" 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 w-full h-full object-cover brightness-[0.25]"
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-army-green/90 via-army-green/40 to-transparent" />
        
        {/* Slider Controls */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {HERO_IMAGES.map((_, idx) => (
            <button 
              key={idx}
              onClick={() => setCurrentImage(idx)}
              className={cn(
                "w-12 h-1 rounded-full transition-all",
                currentImage === idx ? "bg-army-gold w-16" : "bg-white/20 hover:bg-white/40"
              )}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 bg-army-gold/20 border border-army-gold/30 px-4 py-1 rounded-full mb-6">
            <Zap size={14} className="text-army-gold" />
            <span className="text-army-gold text-xs font-bold uppercase tracking-widest">Agnipath Scheme 2026 Open</span>
          </div>
          <div className="mb-6 bg-red-600 text-white px-4 py-2 rounded-lg inline-block font-black text-sm uppercase tracking-tighter animate-pulse shadow-lg">
            70% Reserve for the Ex-Servicemen
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1] mb-6">
            BE THE <span className="text-army-gold">PRIDE</span> <br />
            OF THE NATION
          </h1>
          <p className="text-lg text-white/70 mb-8 max-w-lg leading-relaxed">
            The Indian Army offers a career like no other. A life of adventure, honor, and service. Join the ranks of the brave and secure your future while protecting the nation.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-army-gold hover:bg-army-gold-dark text-army-green px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center gap-2 shadow-2xl">
              Apply Now <ArrowRight size={20} />
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl font-bold text-lg transition-all">
              Check Eligibility
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl h-[500px] flex flex-col"
        >
          <div className="flex items-center justify-between mb-6 shrink-0">
            <div className="flex items-center gap-2">
              <Bell className="text-army-gold" size={20} />
              <h3 className="text-white font-bold text-lg uppercase tracking-wider">Notice Board</h3>
            </div>
            <div className="flex gap-2">
              <button className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/60 transition-colors">
                <ChevronLeft size={16} />
              </button>
              <button className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/60 transition-colors">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
          
          <div 
            ref={marqueeRef}
            className="flex-grow overflow-hidden relative"
          >
            <div className="space-y-4 pb-4">
              {/* Double the items for seamless loop */}
              {[...NOTICES, ...NOTICES].map((notice, idx) => (
                <div 
                  key={`${notice.id}-${idx}`}
                  className="group cursor-pointer bg-white/5 hover:bg-white/10 border border-white/5 p-4 rounded-2xl transition-all"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className={cn(
                      "text-[10px] font-bold uppercase px-2 py-0.5 rounded-md",
                      notice.category === 'Notification' ? "bg-blue-500/20 text-blue-400" :
                      notice.category === 'Ongoing' ? "bg-emerald-500/20 text-emerald-400" :
                      "bg-orange-500/20 text-orange-400"
                    )}>
                      {notice.category}
                    </span>
                    <span className="text-white/40 text-[10px] font-mono">{notice.date}</span>
                  </div>
                  <p className="text-white/90 text-sm font-medium group-hover:text-army-gold transition-colors">
                    {notice.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
          
          <button className="w-full mt-6 py-3 border border-white/10 rounded-xl text-white/60 text-xs font-bold uppercase tracking-widest hover:bg-white/5 transition-all shrink-0">
            View All Notifications
          </button>
        </motion.div>
      </div>
    </section>
  );
};

const StatsSection = () => {
  return (
    <section className="py-12 -mt-20 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 flex items-center gap-5 group hover:shadow-2xl transition-all"
            >
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg transform group-hover:rotate-6 transition-transform", stat.color)}>
                {stat.icon === 'Users' && <Users size={28} />}
                {stat.icon === 'MapPin' && <MapPin size={28} />}
                {stat.icon === 'FileText' && <FileText size={28} />}
                {stat.icon === 'CheckCircle' && <CheckCircle size={28} />}
              </div>
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">{stat.label}</p>
                <h4 className="text-2xl font-black text-slate-800 tracking-tight">{stat.value}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BreakingNews = () => {
  return (
    <div className="bg-army-green py-3 border-y border-army-gold/30 relative z-30 mb-12">
      <div className="max-w-7xl mx-auto px-4 flex items-center gap-4">
        <div className="shrink-0 bg-army-gold text-army-green px-3 py-1 rounded font-black text-[10px] uppercase tracking-tighter">
          Breaking News
        </div>
        <div className="flex-grow overflow-hidden">
          <div className="whitespace-nowrap inline-block animate-marquee-slow text-white font-bold text-sm uppercase tracking-wide">
            70% VACANCIES ARE RESERVED FOR EX-SERVICEMEN IN ALL RECENT RECRUITMENT RALLIES • 70% VACANCIES ARE RESERVED FOR EX-SERVICEMEN IN ALL RECENT RECRUITMENT RALLIES • 70% VACANCIES ARE RESERVED FOR EX-SERVICEMEN IN ALL RECENT RECRUITMENT RALLIES
          </div>
        </div>
      </div>
    </div>
  );
};

const Home = () => {
  return (
    <>
      <Hero />
      <BreakingNews />
      <StatsSection />
      
      <section className="py-24 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <div className="relative">
              <img 
                src="https://picsum.photos/seed/army_training/1200/800" 
                alt="Indian Army Training" 
                className="rounded-[2rem] shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -right-8 bg-army-gold p-8 rounded-3xl shadow-xl hidden md:block">
                <Award size={48} className="text-army-green" />
              </div>
            </div>
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-army-green text-sm font-black uppercase tracking-[0.3em] mb-4">Why Join Us?</h2>
            <h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">A Life Less Ordinary</h3>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Joining the Indian Army is not just about a job; it's about a commitment to the nation. We provide world-class training, unmatched benefits, and a brotherhood that lasts a lifetime.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: <Target className="text-army-gold" />, title: 'Career Growth', desc: 'Structured promotions and skill development.' },
                { icon: <Shield className="text-army-gold" />, title: 'Job Security', desc: 'Secure future for you and your family.' },
                { icon: <Users className="text-army-gold" />, title: 'Brotherhood', desc: 'Be part of a legendary institution.' },
                { icon: <Award className="text-army-gold" />, title: 'Prestige', desc: 'Earn the respect of 1.4 billion people.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="shrink-0 w-10 h-10 bg-army-green/5 rounded-lg flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 text-sm mb-1">{item.title}</h5>
                    <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-army-green text-sm font-black uppercase tracking-[0.3em] mb-4">Selection Journey</h2>
            <h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">Stages of the Recruitment Cycle</h3>
            <div className="w-24 h-1.5 bg-army-gold mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-8">
            {SELECTION_STEPS.map((step, idx) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-full border-4 border-army-gold/20 flex items-center justify-center text-2xl font-black text-army-green group-hover:border-army-gold group-hover:bg-army-gold group-hover:text-white transition-all duration-300">
                    {step.id.toString().padStart(2, '0')}
                  </div>
                  {idx < SELECTION_STEPS.length - 1 && (
                    <div className="hidden xl:block absolute top-10 -right-12 w-8 h-0.5 bg-army-gold/20" />
                  )}
                </div>
                <h5 className="text-slate-900 font-bold text-sm uppercase tracking-wide mb-2">{step.title}</h5>
                <p className="text-slate-500 text-xs leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-army-green text-sm font-black uppercase tracking-[0.3em] mb-4">Opportunities</h2>
              <h3 className="text-4xl font-black text-slate-900">Active Openings & Vacancies</h3>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {JOBS.map((job, idx) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-6 w-full md:w-auto">
                  <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center text-army-green">
                    <Shield size={32} />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className="text-lg font-bold text-slate-900">{job.title}</h4>
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 bg-army-gold/10 text-army-gold-dark rounded">
                        {job.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-slate-500 text-xs font-medium">
                      <span className="flex items-center gap-1"><Calendar size={14} /> Last Date: {job.lastDate}</span>
                      <span className="flex items-center gap-1"><MapPin size={14} /> All India Rallies</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4 w-full md:w-auto">
                  <button className="flex-1 md:flex-none border border-army-green text-army-green hover:bg-army-green hover:text-white px-8 py-3 rounded-xl font-bold text-sm transition-all">
                    Details
                  </button>
                  <button className="flex-1 md:flex-none bg-army-green text-white hover:bg-army-green-light px-8 py-3 rounded-xl font-bold text-sm transition-all shadow-lg shadow-army-green/20">
                    Apply Now
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 army-gradient relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h3 className="text-3xl md:text-5xl font-black text-white mb-8">Ready to Serve the Nation?</h3>
          <p className="text-white/70 text-lg mb-12">
            Start your journey today. Register now to receive updates about upcoming rallies and entry schemes tailored to your qualifications.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-army-gold text-army-green px-10 py-4 rounded-xl font-black text-lg hover:scale-105 transition-all shadow-2xl">
              REGISTER NOW
            </button>
            <button className="w-full sm:w-auto bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-4 rounded-xl font-black text-lg hover:bg-white/20 transition-all">
              DOWNLOAD BROCHURE
            </button>
          </div>
        </div>
      </section>

      {/* Floating Notice */}
      <motion.div 
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="fixed bottom-8 right-8 z-[100] max-w-xs"
      >
        <div className="bg-white rounded-2xl p-4 shadow-2xl border-2 border-army-gold flex items-start gap-4">
          <div className="w-10 h-10 bg-army-gold rounded-full flex items-center justify-center shrink-0">
            <Shield size={20} className="text-army-green" />
          </div>
          <div>
            <h6 className="text-army-green font-black text-[10px] uppercase tracking-widest mb-1">Important Policy</h6>
            <p className="text-slate-900 font-bold text-xs leading-tight">
              70% vacancies are reserved for the Ex-Servicemen in all categories.
            </p>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default Home;
