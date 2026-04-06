import React, { useState, useEffect } from 'react';
import { 
  Utensils, 
  HeartPulse, 
  Headset, 
  PieChart, 
  GraduationCap, 
  X, 
  ArrowRight, 
  // Linkedin, 
  // Twitter, 
  Menu, 
  Satellite,
  Lock,
  Quote,
  ChevronLeft,
  Send,
  Loader2,
  AlertCircle
} from 'lucide-react';

/**
 * Lead Form Component
 * Captures user input and sends it to your Formspree endpoint.
 * UI no longer displays the raw recipient email.
 */
const ContactForm = ({ serviceTitle, onBack, color }) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    message: '',
    service: serviceTitle
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Your verified Formspree ID
      const FORMSPREE_ID = "xaqlpykr"; 
      
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          ...formData,
          _subject: `ASTROCIPHER LEAD: ${serviceTitle} from ${formData.name}`,
          _replyto: formData.email
        })
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitted(true);
      } else {
        const errorMsg = data?.errors?.map(e => e.message).join(', ') || "Uplink endpoint inactive.";
        throw new Error(errorMsg);
      }
    } catch (err) {
      console.error("Form Submission Error:", err);
      setError(err.message || "Connection failed. Please check your network.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-6 animate-[scaleUp_0.3s_ease-out]">
        <div className={`w-16 h-16 rounded-full bg-${color}-500/20 flex items-center justify-center mb-4 text-${color}-400`}>
          <Send size={32} />
        </div>
        <h3 className="text-2xl font-bold mb-2 brand-font text-white">Transmission Successful</h3>
        <p className="text-gray-400 mb-6 leading-relaxed">
          The details for <span className="text-white font-semibold">{serviceTitle}</span> have been encrypted and routed to <span className="text-indigo-400 font-mono">HQ_STRATEGIC_NODE</span>.
        </p>
        <button 
          onClick={onBack}
          className={`px-8 py-3 rounded-full border border-${color}-500/50 text-${color}-400 hover:bg-${color}-500 hover:text-white transition-all font-bold tracking-wider uppercase text-xs`}
        >
          RETURN_TO_INTEL
        </button>
      </div>
    );
  }

  return (
    <div className="animate-[scaleUp_0.3s_ease-out]">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-gray-500 hover:text-white mb-6 transition-colors text-xs font-mono tracking-widest"
      >
        <ChevronLeft size={14} /> ABORT_CONNECTION
      </button>
      <h3 className="text-2xl font-bold mb-1 uppercase tracking-tighter">Strategic Inquiry</h3>
      <p className="text-gray-400 text-sm mb-6 font-light italic">Initiating secure uplink for <span className="text-white font-medium">{serviceTitle}</span>.</p>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-mono text-gray-500 uppercase mb-1 tracking-widest">Full Name</label>
            <input 
              required
              name="name"
              value={formData.name}
              onChange={handleChange}
              type="text" 
              placeholder="Full Name"
              className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-indigo-500 transition-colors text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-[10px] font-mono text-gray-500 uppercase mb-1 tracking-widest">Email Address</label>
            <input 
              required
              name="email"
              value={formData.email}
              onChange={handleChange}
              type="email" 
              placeholder="Email@domain.com"
              className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-indigo-500 transition-colors text-sm text-white"
            />
          </div>
        </div>
        <div>
          <label className="block text-[10px] font-mono text-gray-500 uppercase mb-1 tracking-widest">Organization / Business</label>
          <input 
            required
            name="organization"
            value={formData.organization}
            onChange={handleChange}
            type="text" 
            placeholder="Entity Name"
            className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-indigo-500 transition-colors text-sm text-white"
          />
        </div>
        <div>
          <label className="block text-[10px] font-mono text-gray-500 uppercase mb-1 tracking-widest">Inquiry Details</label>
          <textarea 
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="3"
            placeholder="Describe your automation requirements..."
            className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-indigo-500 transition-colors text-sm text-white resize-none"
          ></textarea>
        </div>

        {error && (
          <div className="flex items-center gap-2 text-red-400 text-[10px] font-mono bg-red-400/10 p-3 rounded border border-red-400/20 animate-pulse">
            <AlertCircle size={14} /> ERROR_UPLINK: {error.toUpperCase()}
          </div>
        )}

        <button 
          disabled={loading}
          type="submit"
          className={`w-full bg-${color}-600 hover:bg-${color}-700 text-white font-bold py-4 rounded-xl transition-all shadow-xl shadow-${color}-500/20 active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-widest text-xs`}
        >
          {loading ? (
            <><Loader2 className="animate-spin" size={16} /> TRANSMITTING...</>
          ) : (
            "Initialize Uplink"
          )}
        </button>
      </form>
      <p className="mt-4 text-[10px] text-center text-gray-500 font-mono uppercase tracking-widest">
        ENCRYPTION: AES-256-BIT | HQ_TARGET: ENCRYPTED_ENDPOINT
      </p>
    </div>
  );
};

/**
 * Service Modal Component
 */
const ServiceModal = ({ isOpen, onClose, service }) => {
  const [view, setView] = useState('info'); 

  useEffect(() => {
    if (!isOpen) {
      const timer = setTimeout(() => setView('info'), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen || !service) return null;

  const config = {
    restaurant: {
      color: "orange",
      title: "Restaurant Automation",
      subtitle: "REVENUE OPTIMIZATION MODEL",
      icon: <Utensils className="text-orange-500 w-8 h-8" />,
      desc: "Helps restaurants convert idle hours into revenue sources through dynamic scheduling and smart inventory AI.",
      btnText: "Request Demo",
      chart: (
        <div className="flex items-end justify-between h-48 gap-4 mb-4 relative z-10 px-2">
          <div className="w-full bg-gray-700/50 rounded-t-lg relative">
            <div className="absolute bottom-0 w-full bg-orange-500/50 rounded-t-lg animate-[growBar_1.5s_ease-out_forwards]" style={{ height: '30%' }}></div>
          </div>
          <div className="w-full bg-gray-700/50 rounded-t-lg relative">
            <div className="absolute bottom-0 w-full bg-orange-500/70 rounded-t-lg animate-[growBar_1.5s_ease-out_forwards]" style={{ height: '55%' }}></div>
          </div>
          <div className="w-full bg-gray-700/50 rounded-t-lg relative">
            <div className="absolute bottom-0 w-full bg-orange-500 rounded-t-lg animate-[growBar_1.5s_ease-out_forwards]" style={{ height: '85%' }}></div>
          </div>
        </div>
      )
    },
    hospital: {
      color: "emerald",
      title: "Hospital Automation",
      subtitle: "NO-SHOW REDUCTION MATRIX",
      icon: <HeartPulse className="text-emerald-500 w-8 h-8" />,
      desc: "No-shows cost the healthcare industry billions. Astrocipher implements intelligent engagement bots that confirm appointments via multi-channel automation.",
      btnText: "Schedule Consultation",
      chart: (
        <div className="flex justify-center items-center mb-6 relative z-10">
          <div className="relative w-40 h-40">
            <div className="w-full h-full rounded-full border-8 border-gray-700"></div>
            <div className="absolute inset-0 rounded-full border-8 border-emerald-500 border-l-transparent border-b-transparent -rotate-45"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-white">40%</span>
              <span className="text-[10px] uppercase text-gray-400">Recovered</span>
            </div>
          </div>
        </div>
      )
    },
    bpo: {
      color: "cyan",
      title: "Running BPO",
      subtitle: "EFFICIENCY METRICS",
      icon: <Headset className="text-cyan-500 w-8 h-8" />,
      desc: "Expert management of your business processes and customer support. We ensure smooth operations and 24/7 availability.",
      btnText: "Get Custom Quote",
      chart: (
        <div className="flex justify-center items-center mb-6 relative z-10">
          <div className="relative w-48 h-24 overflow-hidden">
            <div className="w-full h-full bg-gray-700 rounded-t-full"></div>
            <div className="absolute bottom-0 left-0 w-full h-full bg-cyan-500 rounded-t-full origin-bottom transform scale-x-[0.9] scale-y-[0.9]"></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center z-10 border-4 border-slate-700">
              <span className="text-2xl font-bold text-white mb-6">99%</span>
            </div>
          </div>
        </div>
      )
    },
    data: {
      color: "violet",
      title: "Data Analysis",
      subtitle: "PREDICTIVE ANALYTICS",
      icon: <PieChart className="text-violet-500 w-8 h-8" />,
      desc: "Transform raw data into actionable insights. Our advanced algorithms categorize and visualize complex datasets to drive strategic decision-making.",
      btnText: "Start Analyzing",
      chart: (
        <div className="h-32 w-full flex items-end justify-between gap-1 mb-8 relative z-10 px-2 border-l border-b border-gray-600">
          <div className="w-1/6 bg-violet-500/20 h-[20%] relative"><div className="absolute top-0 w-full h-1 bg-violet-500"></div></div>
          <div className="w-1/6 bg-violet-500/30 h-[35%] relative"><div className="absolute top-0 w-full h-1 bg-violet-500"></div></div>
          <div className="w-1/6 bg-violet-500 h-[90%] relative"><div className="absolute top-0 w-full h-1 bg-white shadow-[0_0_10px_white]"></div></div>
        </div>
      )
    },
    school: {
      color: "blue",
      title: "School Automation",
      subtitle: "ACADEMIC ADMIN PROTOCOL",
      icon: <GraduationCap className="text-blue-500 w-8 h-8" />,
      desc: "Next-gen administrative AI for educational institutions. Automate student records, attendance tracking, and parent communication channels.",
      btnText: "Inquire Now",
      chart: (
        <div className="flex flex-col gap-2 relative z-10">
          {[80, 65, 90].map((val, i) => (
            <div key={i} className="w-full bg-gray-700/50 h-4 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-500 rounded-full animate-[growWidth_1.5s_ease-out_forwards]" 
                style={{ width: `${val}%` }}
              ></div>
            </div>
          ))}
          <div className="text-[10px] text-gray-500 flex justify-between mt-1 font-mono uppercase tracking-tighter">
            <span>ADMIN_LOAD</span>
            <span>SYSTEM_SYNC</span>
          </div>
        </div>
      )
    }
  };

  const s = config[service];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4 bg-black/80 backdrop-blur-sm transition-opacity duration-300">
      <div className="w-full max-w-4xl bg-[#1e293b] border border-gray-700 rounded-2xl shadow-2xl overflow-hidden relative animate-[scaleUp_0.3s_ease-out]">
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-gray-400 hover:text-white z-20 bg-gray-800 w-8 h-8 rounded-full flex items-center justify-center transition-colors shadow-lg"
        >
          <X size={18} />
        </button>
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Visual Side */}
          <div className="bg-slate-800 p-8 flex flex-col justify-center relative overflow-hidden hidden md:flex">
            <div className={`absolute inset-0 bg-gradient-to-br from-${s.color}-900/20 to-transparent`}></div>
            <h4 className={`text-xs font-mono text-${s.color}-400 mb-6 relative z-10 uppercase tracking-[0.3em]`}>{s.subtitle}</h4>
            {s.chart}
            {service === 'restaurant' && (
              <div className="flex justify-between text-[10px] font-mono text-gray-500 px-2 relative z-10 mt-4 uppercase">
                <span>Phase_01</span>
                <span>Phase_02</span>
                <span>Phase_03</span>
              </div>
            )}
          </div>
          {/* Content Side */}
          <div className="p-8 md:p-10 min-h-[500px] flex flex-col justify-center bg-slate-900/40">
            {view === 'info' ? (
              <div className="animate-[scaleUp_0.3s_ease-out]">
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-3 rounded-xl bg-${s.color}-500/10 text-${s.color}-400`}>
                    {React.cloneElement(s.icon, { size: 24 })}
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight uppercase tracking-widest">{s.title}</h3>
                </div>
                <p className="text-gray-300 mb-10 leading-relaxed font-light">
                  {s.desc}
                </p>
                <button 
                  onClick={() => setView('form')}
                  className={`w-full bg-${s.color}-600 hover:bg-${s.color}-700 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-xl shadow-${s.color}-500/20 flex items-center justify-center gap-3 active:scale-[0.98] group uppercase tracking-[0.2em] text-xs`}
                >
                  {s.btnText} 
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ) : (
              <ContactForm 
                serviceTitle={s.title} 
                color={s.color} 
                onBack={() => setView('info')} 
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const serviceCards = [
    { id: 'restaurant', title: 'Restaurant Automation', icon: <Utensils />, color: 'orange', desc: 'Maximize profit margins by intelligently utilizing idle hours.' },
    { id: 'hospital', title: 'Hospital Automation', icon: <HeartPulse />, color: 'emerald', desc: 'Reduce no-shows and recover revenue streams effectively.' },
    { id: 'bpo', title: 'Running BPO', icon: <Headset />, color: 'cyan', desc: 'Streamline operations with AI-enhanced Business Process Outsourcing.' },
    { id: 'data', title: 'Data Analysis', icon: <PieChart />, color: 'violet', desc: 'Unlock the power of your data with advanced predictive analytics.' },
    { id: 'school', title: 'School Automation', icon: <GraduationCap />, color: 'blue', desc: 'Next-gen administrative AI for educational institutions.' },
  ];

  const logoUrl = "Gemini_Generated_Image_r3o3wsr3o3wsr3o3-removebg-preview.jpg";
  // const placeholderLogo = "https://via.placeholder.com/150/6366f1/ffffff?text=AC";

  return (
    <div className="min-h-screen bg-[#0f172a] text-white selection:bg-indigo-500 selection:text-white font-['Inter'] relative overflow-x-hidden antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&family=Orbitron:wght@500;700&display=swap');
        
        .brand-font { font-family: 'Orbitron', sans-serif; }
        
        @keyframes float {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(30px, -30px); }
        }
        
        @keyframes growBar {
          from { height: 0; }
          to { height: var(--h); }
        }

        @keyframes growWidth {
          from { width: 0; }
        }

        @keyframes scaleUp {
          from { transform: scale(0.95) translateY(20px); opacity: 0; }
          to { transform: scale(1) translateY(0); opacity: 1; }
        }

        .glass {
          background: rgba(30, 41, 59, 0.7);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }

        .gradient-text {
          background: linear-gradient(135deg, #6366f1 0%, #ec4899 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}</style>

      {/* Background Ambient Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px] animate-[float_15s_infinite_ease-in-out]"></div>
        <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] animate-[float_15s_infinite_ease-in-out_3s]"></div>
      </div>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 border-b ${scrolled ? 'bg-slate-900/95 py-4 border-white/5 shadow-2xl' : 'glass py-6 border-white/10'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src={logoUrl} 
                onError={(e) => e.target.src = placeholderLogo} 
                alt="AstroCipher Logo" 
                className="w-10 h-10 md:w-12 md:h-12 object-contain rounded-full shadow-lg shadow-indigo-500/20"
              />
              <span className="text-lg md:text-xl font-bold tracking-wider brand-font uppercase">AstroCipher Medical Care</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="hover:text-indigo-400 transition-colors text-xs font-mono uppercase tracking-widest">Services</a>
              <a href="#testimonials" className="hover:text-indigo-400 transition-colors text-xs font-mono uppercase tracking-widest">Testimonials</a>
              <a href="#contact" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-full text-xs font-bold transition-all shadow-lg shadow-indigo-500/30 active:scale-95 uppercase tracking-widest">
                Connect HQ
              </a>
            </div>

            <div className="md:hidden">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-gray-400 hover:text-white transition-colors"
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-slate-900 border-b border-white/10 p-6 space-y-4 animate-[scaleUp_0.2s_ease-out] shadow-2xl">
            <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 hover:bg-white/5 rounded-xl transition-colors font-mono text-xs uppercase tracking-widest text-gray-400">Services</a>
            <a href="#testimonials" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 hover:bg-white/5 rounded-xl transition-colors font-mono text-xs uppercase tracking-widest text-gray-400">Testimonials</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-4 bg-indigo-600 text-center rounded-xl font-bold text-xs uppercase tracking-[0.2em]">Connect HQ</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header className="relative pt-48 pb-24 lg:pt-64 lg:pb-40 overflow-hidden z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 text-[10px] font-mono text-indigo-400 border border-indigo-500/30 px-4 py-1.5 rounded-full uppercase tracking-[0.3em] bg-indigo-500/5 mb-8 animate-pulse">
            Next-Gen Business Intelligence
          </div>
          <h1 className="text-5xl sm:text-7xl lg:text-9xl font-bold tracking-tight mb-8 brand-font leading-tight">
            Decoding the Future of <br />
            <span className="gradient-text">Business Automation</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-400 mb-12 leading-relaxed font-light">
            Astrocipher Technologies transforms idle hours into profit and eliminates inefficiencies through cutting-edge AI solutions and strategic intelligence modules.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a href="#services" className="px-12 py-5 border border-indigo-500/50 bg-indigo-500/10 text-indigo-300 rounded-full font-bold hover:bg-indigo-600 hover:text-white transition-all duration-300 backdrop-blur-sm shadow-xl shadow-indigo-500/10 active:scale-95 uppercase text-xs tracking-widest">
              Explore Intelligence Modules
            </a>
          </div>
        </div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none"></div>
      </header>

      {/* Services Section */}
      <section id="services" className="py-32 bg-black/30 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 brand-font uppercase">Our Intelligence Modules</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light">Click on a sector below to explore real-time analytics, projected ROI, and deployment strategies tailored for your industry.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceCards.map((service) => (
              <div 
                key={service.id}
                onClick={() => setActiveModal(service.id)}
                className="group relative p-10 rounded-[2.5rem] bg-white/5 border border-white/10 hover:border-indigo-500/50 hover:bg-white/[0.08] transition-all duration-500 cursor-pointer overflow-hidden shadow-sm"
              >
                {/* Background Icon Watermark */}
                <div className={`absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] group-hover:scale-110 transition-all duration-700 text-${service.color}-500`}>
                  {React.cloneElement(service.icon, { size: 140 })}
                </div>
                
                {/* Main Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-${service.color}-500/20 flex items-center justify-center mb-8 text-${service.color}-400 group-hover:scale-110 group-hover:bg-${service.color}-500 group-hover:text-white transition-all duration-500 shadow-2xl shadow-${service.color}-500/20`}>
                  {React.cloneElement(service.icon, { size: 32 })}
                </div>
                
                <h3 className="text-2xl font-bold mb-4 tracking-tight uppercase tracking-widest text-gray-200">{service.title}</h3>
                <p className="text-gray-400 mb-8 leading-relaxed text-sm md:text-base font-light">
                  {service.desc}
                </p>
                
                <div className={`flex items-center text-${service.color}-400 text-[10px] font-mono font-bold group-hover:translate-x-3 transition-transform duration-300 uppercase tracking-widest`}>
                  Access Intelligence <ArrowRight className="ml-2" size={14} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-32 relative z-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-20 brand-font uppercase">Client Transmissions</h2>
          
          <div className="relative glass p-12 md:p-24 rounded-[4rem] border border-dashed border-white/20 overflow-hidden shadow-2xl">
            {/* Blocking Overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/75 z-10 backdrop-blur-xl">
              <div className="text-center p-8">
                <div className="inline-block p-6 rounded-full bg-indigo-500/10 mb-8 animate-pulse border border-indigo-500/30">
                  <Satellite className="text-indigo-400" size={48} />
                </div>
                <h3 className="text-3xl font-bold text-white brand-font mb-4 uppercase tracking-widest">Data Synchronizing</h3>
                <p className="text-gray-400 max-w-sm mx-auto mb-8 text-lg font-light">Our central node is currently verifying and aggregating encrypted transmissions from our global partners.</p>
                <div className="inline-flex items-center gap-3 text-xs font-mono text-indigo-400 border border-indigo-500/30 px-4 py-2 rounded-full uppercase tracking-[0.2em] bg-indigo-500/5">
                  <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping"></span>
                  UPLINK_IN_PROGRESS
                </div>
              </div>
            </div>
            
            {/* Mock blurred testimonial content */}
            <div className="opacity-10 blur-xl pointer-events-none scale-110">
              <Quote className="text-gray-500 mb-8 mx-auto" size={56} />
              <p className="text-2xl md:text-3xl italic mb-10 font-light leading-relaxed">
                "Astrocipher completely revolutionized our global workflow. The autonomous protocols are seamless and the ROI surpassed our projections."
              </p>
              <div className="flex items-center justify-center gap-6">
                <div className="w-16 h-16 bg-gray-700 rounded-full border-4 border-gray-800"></div>
                <div className="text-left">
                  <div className="h-6 w-48 bg-gray-700 rounded mb-2"></div>
                  <div className="h-4 w-32 bg-gray-800 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-[#020617] border-t border-white/5 pt-32 pb-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center mb-24">
            <div className="flex items-center gap-5 mb-10">
              <img 
                src={logoUrl} 
                onError={(e) => e.target.src = placeholderLogo} 
                alt="Logo" 
                className="w-14 h-14 object-contain rounded-full shadow-[0_0_40px_rgba(99,102,241,0.4)]"
              />
              <span className="text-3xl md:text-4xl font-bold brand-font tracking-[0.2em] uppercase">ASTROCIPHER MEDICAL CARE</span>
            </div>
            <p className="text-gray-400 max-w-2xl text-xl mb-12 font-light leading-relaxed">
              Pioneering the frontier of business efficiency through intelligent code and specialized AI modules. 
              Join the automation revolution and optimize your operations today.
            </p>
            <div className="flex gap-8">
              {[
                // { icon: <Linkedin size={24} />, label: 'LinkedIn' },
                // { icon: <Twitter size={24} />, label: 'Twitter' }
              ].map((social, i) => (
                <button key={i} className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-indigo-600 hover:border-indigo-400 hover:text-white transition-all duration-500 group shadow-lg active:scale-95">
                  <div className="group-hover:scale-110 group-hover:rotate-6 transition-transform">{social.icon}</div>
                </button>
              ))}
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-16 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-gray-500 text-xs font-mono uppercase tracking-widest opacity-60">
              &copy; {new Date().getFullYear()} Astrocipher Technologies. All rights reserved. Target: HQ_MAIN
            </div>
            <div className="flex gap-10 text-[10px] font-mono text-gray-600 uppercase tracking-[0.3em]">
              <button className="hover:text-indigo-400 transition-colors">Privacy_Protocol</button>
              <button className="hover:text-indigo-400 transition-colors">Terms_Of_Sync</button>
            </div>
          </div>
        </div>
      </footer>

      {/* Service Detail Modal System */}
      <ServiceModal 
        isOpen={!!activeModal} 
        onClose={() => setActiveModal(null)} 
        service={activeModal} 
      />
    </div>
  );
}