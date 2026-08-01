import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Lock, Terminal, Cpu, CheckCircle2, Play, ChevronDown, ChevronUp, Eye, Award, User, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import api from '../services/api.js';

const Home = () => {
  const [hackathons, setHackathons] = useState([]);
  const [openFaq, setOpenFaq] = useState(0);
  const [simStep, setSimStep] = useState(0);

  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroY = useTransform(scrollY, [0, 400], [0, 150]);
  const heroScale = useTransform(scrollY, [0, 400], [1, 0.95]);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await api.get('/hackathons?limit=3');
        if (res.data.success) {
          setHackathons(res.data.data);
        }
      } catch (error) {
        console.error('Error loading featured events:', error);
      }
    };
    fetchFeatured();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSimStep((prev) => (prev + 1) % 4);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const simLogs = [
    'Initializing webcam diagnostic stream... OK.',
    'Monaco Sandbox integrity verified: 0 network exploits detected.',
    'Candidate compiling solution for Question 3: All 15 test cases passed.',
    'Proctor AI Trust Audit generated: 100% VERIFIED CLEAR.',
  ];

  const faqs = [
    {
      q: 'WHAT IF THE BROWSER LACKS A WEBCAM CONNECTION?',
      a: 'CodeManthan requires an active diagnostic stream during proctored assessment rounds. If a camera is disconnected, the sandbox issues a Low Alert warning before pausing code compilation until hardware integrity is restored.',
    },
    {
      q: 'HOW DOES THE AI CURATING SCORING ALGORITHM OPERATE?',
      a: 'Our auditing engine analyzes time complexity, code cleanliness, test case coverage, and Monaco sandbox logs. It combines automated metrics with manual Judge evaluation rubrics (Innovation, UI/UX, Scalability) to generate the final Leaderboard score.',
    },
    {
      q: 'CAN EVENT ORGANIZERS CUSTOMIZE JUDGING RUBRICS?',
      a: 'Absolutely! Organizers can define weighted criteria (e.g. 30% Algorithmic Complexity, 25% UI Design, 20% Security) directly in the Event Builder dashboard.',
    },
    {
      q: 'HOW DOES CODEMANTHAN PREVENT TAB SWITCHING AND AI PLAGIARISM?',
      a: 'The platform employs structural security locks that disable clipboard copy-pasting from external sources, track window focus blur events, and cross-reference code submissions against known repository footprints.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 12 } }
  };

  return (
    <div className="w-full overflow-hidden bg-mono-bg text-mono-text selection:bg-white selection:text-black">
      
      {/* GRID-BASED HERO SECTION */}
      <section className="relative w-full min-h-[90vh] flex flex-col border-b border-mono-border">
        {/* Top small grid row */}
        <div className="grid grid-cols-12 border-b border-mono-border text-[10px] font-mono text-mono-muted uppercase tracking-widest">
           <div className="col-span-2 md:col-span-1 p-4 border-r border-mono-border flex items-center justify-center">01</div>
           <div className="col-span-10 md:col-span-11 p-4 flex items-center gap-4">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
              PROCTORING SCREENING ACTIVE
           </div>
        </div>

        {/* Main Hero Area */}
        <motion.div style={{ opacity: heroOpacity, y: heroY, scale: heroScale }} className="flex-1 grid grid-cols-1 md:grid-cols-12 w-full">
           
           {/* Left margin line for strict grid */}
           <div className="hidden md:flex col-span-1 border-r border-mono-border flex-col justify-end py-12 items-center relative">
              <div style={{ writingMode: 'vertical-rl' }} className="text-[10px] font-mono text-mono-muted tracking-widest transform rotate-180">
                 CODEMANTHAN V4.0
              </div>
           </div>

           {/* Giant Typography Column */}
           <div className="col-span-1 md:col-span-8 border-b md:border-b-0 md:border-r border-mono-border p-6 md:p-12 lg:p-16 flex flex-col justify-center overflow-hidden">
              <motion.h1
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                style={{ lineHeight: 0.85 }}
                className="text-[15vw] md:text-[9vw] font-black tracking-tighter text-white uppercase font-sans m-0 pb-4"
              >
                SECURE<br />
                <span className="text-white">CODING.</span>
              </motion.h1>
           </div>

           {/* Right Info Column */}
           <div className="col-span-1 md:col-span-3 flex flex-col">
              
              {/* Geometric Art / Blank Space Box */}
              <div className="flex-1 border-b border-mono-border p-8 flex items-center justify-center relative overflow-hidden min-h-[300px]">
                {/* Abstract geometric rings */}
                <div className="absolute w-64 h-64 border border-mono-border rounded-full opacity-30"></div>
                <div className="absolute w-56 h-56 border border-mono-border rounded-full opacity-40 translate-x-2"></div>
                <div className="absolute w-48 h-48 border border-mono-border rounded-full opacity-50 translate-x-4"></div>
                <div className="absolute w-40 h-40 border border-mono-border rounded-full opacity-70 translate-x-6"></div>
                <div className="absolute w-32 h-32 border border-mono-border rounded-full opacity-100 translate-x-8"></div>
                
                {/* Star / Sunburst in corner */}
                <div className="absolute bottom-4 left-4">
                  <Shield className="w-8 h-8 text-white stroke-[1px]" />
                </div>
              </div>

              {/* Description & Buttons */}
              <div className="p-8 md:p-10 flex flex-col justify-end bg-mono-card">
                <p className="text-sm text-mono-muted font-sans tracking-wide leading-relaxed mb-10">
                  The platform designed for premium screening assessments. Enforce webcam proctoring, block tab switching, and run sandboxed code compilation fairly.
                </p>

                <div className="flex flex-col gap-4 w-full">
                  <Link
                    to="/signup"
                    className="w-full py-4 btn-invert font-sans font-bold text-xs uppercase tracking-widest flex items-center justify-between px-6 group"
                  >
                    Get Started
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    to="/hackathons"
                    className="w-full py-4 bg-black text-white border border-mono-border hover:border-white font-sans font-bold text-xs uppercase tracking-widest transition-all duration-300 text-center"
                  >
                    Explore Events
                  </Link>
                </div>
              </div>

           </div>
        </motion.div>
      </section>

      {/* TICKER TAPE MARQUEE */}
      <div className="w-full overflow-hidden border-y border-mono-border bg-[#0a0a0a] py-4 relative z-10">
        <div className="animate-marquee items-center gap-12 text-xs font-mono font-bold uppercase tracking-widest text-mono-muted">
          {[...Array(4)].map((_, i) => (
             <React.Fragment key={i}>
               <span className="flex items-center gap-3"><Award className="w-4 h-4 text-white"/> $100K+ GLOBAL PRIZES</span>
               <span className="text-[#333]">•</span>
               <span className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-white"/> 50,000+ DEVELOPERS</span>
               <span className="text-[#333]">•</span>
               <span className="flex items-center gap-3"><Lock className="w-4 h-4 text-white"/> 100% SECURE PROCTORING</span>
               <span className="text-[#333]">•</span>
               <span className="flex items-center gap-3"><Terminal className="w-4 h-4 text-white"/> 40+ LANGUAGES SUPPORTED</span>
               <span className="text-[#333]">•</span>
             </React.Fragment>
          ))}
        </div>
      </div>

      {/* AUDIT CAPABILITIES SECTION */}
      <section className="py-32 px-6 max-w-7xl mx-auto border-t border-mono-border relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-24 bg-gradient-to-b from-mono-border to-transparent"></div>
        <div className="text-center mb-20">
          <span className="text-xs font-mono text-mono-muted uppercase tracking-widest">Capabilities</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tighter font-sans uppercase mt-4">
            Built to Prevent Exploits
          </h2>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            { icon: Eye, title: "Visual Audits", desc: "Continuous visual proctoring tracking candidates during coding tests and flagging suspicious anomalies in real time." },
            { icon: Terminal, title: "Monaco Engine", desc: "Execute core functions in Python, JS, and C++ directly against functional automated test cases in our cloud sandbox." },
            { icon: Lock, title: "Structural Locks", desc: "Blocks copy-pasting code from external sources, monitors tab switching, and disables unapproved development tools." }
          ].map((feature, i) => (
            <motion.div key={i} variants={itemVariants} className="mono-card p-8 group mono-card-hover">
              <div className="w-12 h-12 bg-mono-border flex items-center justify-center text-white mb-6 group-hover:bg-white group-hover:text-black transition-colors duration-300">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-sans text-white tracking-tight">{feature.title}</h3>
              <p className="text-sm text-mono-muted mt-3 leading-relaxed font-sans">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* FEATURED UPCOMING HACKATHONS */}
      <section className="py-32 px-6 bg-[#050505] border-t border-b border-mono-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-end justify-between gap-6 mb-16">
            <div>
              <span className="text-xs font-mono text-mono-muted uppercase tracking-widest">Global Hackathons</span>
              <h2 className="text-4xl font-black text-white tracking-tighter font-sans uppercase mt-2">
                Upcoming Events
              </h2>
            </div>
            <Link
              to="/hackathons"
              className="group flex items-center gap-2 text-sm font-bold font-mono text-white hover:text-mono-muted transition-colors uppercase tracking-wider"
            >
              View All <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {hackathons.map((h, i) => (
              <motion.div key={h._id} variants={itemVariants} className="mono-card p-8 flex flex-col justify-between mono-card-hover group">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="px-3 py-1 text-[10px] font-mono font-bold uppercase bg-white text-black tracking-widest">
                      {h.status}
                    </span>
                    <span className="text-xs font-mono text-mono-muted uppercase tracking-widest">{h.mode}</span>
                  </div>
                  <h3 className="text-2xl font-black font-sans text-white tracking-tight leading-tight group-hover:text-mono-muted transition-colors duration-300">
                    {h.title}
                  </h3>
                  <p className="text-sm text-mono-muted mt-4 line-clamp-3 font-sans leading-relaxed">
                    {h.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-mono-border flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-mono text-mono-muted uppercase tracking-widest">Prize Pool</div>
                    <div className="text-base font-sans font-bold text-white mt-1">{h.prizePool}</div>
                  </div>
                  <Link
                    to={`/hackathons/${h._id}`}
                    className="w-10 h-10 rounded-full border border-mono-border flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* REAL-TIME PROCTOR SIMULATOR */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-xs font-mono text-mono-muted uppercase tracking-widest">Simulation</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tighter font-sans uppercase mt-4">
            AI Proctoring Engine
          </h2>
        </div>

        <div className="bg-[#0a0a0a] border border-mono-border p-8 shadow-2xl grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 bg-[#111111] p-6 border border-mono-border flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-mono-border pb-4 mb-6">
              <span className="text-white font-bold font-sans uppercase tracking-tight text-sm">🎥 Live Feed</span>
              <span className="text-black font-bold font-mono text-[10px] bg-white px-3 py-1 uppercase tracking-widest">
                Auditing Active
              </span>
            </div>

            <div className="flex-1 flex items-center justify-center min-h-[250px] border border-mono-border bg-[#050505] relative overflow-hidden">
              {/* Scanning line effect */}
              <motion.div 
                animate={{ top: ['0%', '100%', '0%'] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute left-0 right-0 h-[1px] bg-white/20 w-full z-10 shadow-[0_0_10px_rgba(255,255,255,0.5)]" 
              />
              
              <div className="text-center relative z-20">
                <div className="w-20 h-20 border border-white mx-auto flex items-center justify-center text-white mb-4 bg-mono-card">
                  <User className="w-10 h-10 opacity-50" />
                </div>
                <p className="text-sm text-white font-bold font-sans uppercase tracking-widest">Alex Rivera</p>
                <p className="text-[10px] text-mono-muted font-mono uppercase tracking-widest mt-2">100% Verified Clear</p>
              </div>
              
              <div className="absolute bottom-4 left-4 bg-black px-3 py-1 border border-mono-border text-[10px] font-mono text-mono-muted tracking-widest">
                FPS: 60 | NO ANOMALY
              </div>
            </div>
          </div>

          <div className="bg-[#111111] p-6 border border-mono-border flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold font-sans text-white uppercase tracking-wider mb-4">Audit Logs</h3>
              <div className="bg-black p-4 border border-mono-border mb-6">
                <div className="text-[10px] font-mono text-mono-muted uppercase tracking-widest">System Trust</div>
                <div className="text-xl font-bold font-sans text-white mt-1 flex items-center justify-between">
                  <span>100%</span>
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                </div>
              </div>
              
              <div className="space-y-3 font-mono text-xs text-mono-muted">
                 <AnimatePresence mode="wait">
                    <motion.div
                      key={simStep}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="text-white border-l-2 border-white pl-3 py-1"
                    >
                      {simLogs[simStep]}
                    </motion.div>
                 </AnimatePresence>
              </div>
            </div>

            <button
              onClick={() => setSimStep((prev) => (prev + 1) % 4)}
              className="mt-8 w-full py-4 bg-white text-black hover:bg-black hover:text-white border border-transparent hover:border-white font-sans font-bold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" />
              Force Next Log
            </button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-32 px-6 max-w-4xl mx-auto border-t border-mono-border">
        <div className="text-center mb-16">
          <span className="text-xs font-mono text-mono-muted uppercase tracking-widest">Auditor Guides</span>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tighter font-sans uppercase mt-4">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="border border-mono-border bg-[#0a0a0a] transition-all"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                className="w-full px-8 py-6 text-left font-sans font-bold text-sm sm:text-base text-white uppercase tracking-tight flex items-center justify-between hover:bg-[#111111] transition-colors"
              >
                <span>{faq.q}</span>
                {openFaq === idx ? <ChevronUp className="w-5 h-5 text-white" /> : <ChevronDown className="w-5 h-5 text-mono-muted" />}
              </button>
              <AnimatePresence>
                {openFaq === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-6 text-sm font-sans text-mono-muted leading-relaxed border-t border-mono-border pt-6">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
