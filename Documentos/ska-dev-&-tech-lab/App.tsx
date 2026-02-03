
import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { 
  HashRouter as Router, 
  Routes, 
  Route, 
  Link, 
  useLocation, 
  useNavigate,
  useParams
} from 'react-router-dom';
import { 
  Smartphone, 
  Unlock, 
  ShieldCheck, 
  Github, 
  ExternalLink, 
  ChevronRight,
  MessageCircle,
  AlertTriangle,
  X,
  CheckCircle2,
  Globe,
  Facebook,
  Instagram
} from 'lucide-react';

// ==========================================
// INTERFACES Y TIPADO
// ==========================================

interface Proyecto {
  title: string;
  desc: string;
  tags: string[];
  demo?: string;
  github?: string;
  color: string;
}

interface Servicio {
  id: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
  accent: string;
  details: string[];
}

// ==========================================
// CONFIGURACIÓN DE DATOS
// ==========================================

const MIS_PROYECTOS: Proyecto[] = [
  {
    title: "Grupo AR",
    desc: "Landing page corporativa para logística y transporte con enfoque en conversión y diseño limpio.",
    tags: ["HTML", "CSS", "Business"],
    demo: "https://antoniosk60.github.io/Grupo-AR/",
    color: "#00f2ff" 
  },
  {
    title: "Cotizaciones Lab",
    desc: "Plataforma de cálculo automatizado para presupuestos técnicos rápidos y precisos.",
    tags: ["React", "Logic", "Tool"],
    github: "https://github.com/antoniosk60/Prueba-Cotizaciones",
    color: "#a855f7" 
  },
  {
    title: "Eco Reforestación",
    desc: "Sitio web de impacto ambiental con visualización de metas y sistema de donaciones.",
    tags: ["Frontend", "UX", "Green"],
    demo: "https://antoniosk60.github.io/Reforestacion/",
    color: "#10b981" 
  }
];

const MIS_SERVICIOS: Servicio[] = [
  {
    id: "frp",
    icon: <Unlock size={40} />,
    title: "FRP & Bypass",
    desc: "Especialista en remoción de bloqueos de seguridad y cuentas Google/iCloud.",
    accent: "#00f2ff",
    details: [
      "Remoción de cuenta Google (FRP) en Android 10-14.",
      "Bypass de bloqueo de activación en iOS (Checkm8/Ramdisk).",
      "Soporte para Samsung, Xiaomi (Mi Cloud), Motorola y Apple.",
      "Servicio remoto disponible bajo previa evaluación.",
      "Garantía de integridad de datos según el procedimiento."
    ]
  },
  {
    id: "repair",
    icon: <Smartphone size={40} />,
    title: "Reparación Móvil",
    desc: "Mantenimiento preventivo y correctivo de hardware de última generación.",
    accent: "#a855f7",
    details: [
      "Cambio de pantallas OLED/AMOLED con sellado de fábrica.",
      "Reemplazo de baterías con certificación de ciclos.",
      "Reparación de puertos de carga USB-C y Lightning.",
      "Diagnóstico de fallas en placa base mediante multímetro.",
      "Limpieza por ultrasonido para equipos mojados."
    ]
  },
  {
    id: "web",
    icon: <Globe size={40} />,
    title: "Desarrollo Web",
    desc: "Interfaces modernas y sistemas web escalables diseñados para el rendimiento.",
    accent: "#10b981",
    details: [
      "Desarrollo de Single Page Applications (SPA) con React.",
      "Optimización SEO y velocidad de carga (Core Web Vitals).",
      "Integración de APIs y bases de datos NoSQL.",
      "Diseño responsive 'Mobile-First' con Tailwind CSS.",
      "Mantenimiento técnico y escalabilidad de proyectos."
    ]
  },
  {
    id: "pc",
    icon: <ShieldCheck size={40} />,
    title: "Soporte Sistemas",
    desc: "Optimización extrema y seguridad informática para estaciones de trabajo.",
    accent: "#f59e0b",
    details: [
      "Instalación limpia de Windows 11 / Distribuciones Linux.",
      "Optimización de registro y servicios para alto rendimiento.",
      "Configuración de redes seguras y VPNs corporativas.",
      "Respaldo y recuperación de datos críticos.",
      "Mantenimiento físico y cambio de interfaz térmica (Liquid Metal/Pasta)."
    ]
  }
];

// ==========================================
// COMPONENTES DE APOYO
// ==========================================

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);

  return null;
};

/**
 * Modal con Portal para evitar interferencias de scroll y animaciones de salida
 */
const ServiceModal: React.FC = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const [isClosing, setIsClosing] = useState(false);
  const service = MIS_SERVICIOS.find(s => s.id === serviceId);

  const handleClose = useCallback(() => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      navigate('/');
    }, 400); 
  }, [navigate]);

  useEffect(() => {
    if (!service) return;
    
    const scrollY = window.scrollY;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';
    
    const handleEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') handleClose(); };
    window.addEventListener('keydown', handleEsc);
    
    return () => {
      const savedScrollY = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      window.scrollTo(0, parseInt(savedScrollY || '0') * -1);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [service, handleClose]);

  if (!service) return null;

  const modalContent = (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center p-4 ${isClosing ? 'animate-out' : ''}`}>
      <div 
        className={`absolute inset-0 bg-[#0b0e14]/95 backdrop-blur-xl transition-opacity duration-300 ${isClosing ? 'opacity-0' : 'opacity-100'}`} 
        onClick={handleClose} 
      />
      
      <div 
        className={`relative w-full max-w-2xl bg-[#12161d] border border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden transition-all duration-300 ${isClosing ? 'scale-90 opacity-0' : 'animate-in zoom-in'}`}
        role="dialog"
      >
        <button 
          onClick={handleClose}
          className="absolute top-8 right-8 p-3 text-gray-500 hover:text-white hover:bg-white/5 rounded-full transition-all z-20"
        >
          <X size={24} />
        </button>

        <div className="p-10 md:p-14">
          <div className="flex items-center gap-6 mb-10">
            <div className="p-5 rounded-3xl shadow-lg relative group" style={{ backgroundColor: `${service.accent}15`, color: service.accent }}>
              <div className="absolute inset-0 blur-2xl opacity-40 rounded-full bg-current"></div>
              <div className="relative z-10">{service.icon}</div>
            </div>
            <div>
              <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter leading-none">{service.title}</h3>
              <p className="text-white/20 font-mono text-[10px] uppercase tracking-[0.3em] mt-2">SK Lab Protocol v2.5</p>
            </div>
          </div>

          <div className="space-y-8">
            <p className="text-gray-400 text-lg italic leading-relaxed">"{service.desc}"</p>
            <div className="space-y-4">
              <h4 className="text-[10px] font-black text-white/20 uppercase tracking-[0.5em] mb-4">Protocolo de ejecución:</h4>
              <div className="grid gap-3">
                {service.details.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-4 bg-white/[0.02] border border-white/[0.05] rounded-2xl group hover:border-white/10 transition-all">
                    <CheckCircle2 size={18} className="shrink-0 mt-0.5" style={{ color: service.accent }} />
                    <span className="text-gray-300 text-sm leading-snug group-hover:text-white transition-colors">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            <a 
              href={`https://wa.me/5663812661?text=Hola%20SK,%20vengo%20de%20tu%20sitio%20web%20y%20me%20gustar%C3%ADa%20consultar%20por%20el%20servicio%20de%20${encodeURIComponent(service.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-[2] py-5 px-8 rounded-2xl font-black text-black text-center flex items-center justify-center gap-3 transition-all hover:scale-[1.02] active:scale-95 shadow-xl uppercase tracking-widest text-xs"
              style={{ backgroundColor: service.accent }}
            >
              <MessageCircle size={22} /> Iniciar Consulta
            </a>
            <button 
              onClick={handleClose}
              className="flex-1 py-5 px-8 bg-white/5 border border-white/10 text-white font-black rounded-2xl hover:bg-white/10 transition-all uppercase tracking-widest text-xs"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { hash } = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => hash === path || (path === '#home' && !hash);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-[#0b0e14]/90 backdrop-blur-2xl border-b border-white/5 py-4' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
        <Link to="/#home" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center font-bold text-black italic shadow-lg group-hover:rotate-6 transition-transform">S</div>
          <span className="font-black text-3xl tracking-tighter uppercase">SK</span>
        </Link>
        
        <div className="hidden md:flex gap-10 text-[10px] font-black uppercase tracking-[0.4em]">
          <Link to="/#home" className={`${isActive('#home') ? 'text-cyan-400' : 'text-gray-500'} hover:text-cyan-400 transition-colors`}>Inicio</Link>
          <Link to="/#projects" className={`${isActive('#projects') ? 'text-cyan-400' : 'text-gray-500'} hover:text-cyan-400 transition-colors`}>Portafolio</Link>
          <Link to="/#services" className={`${isActive('#services') ? 'text-cyan-400' : 'text-gray-500'} hover:text-cyan-400 transition-colors`}>Servicios</Link>
          <Link to="/#legal" className={`${isActive('#legal') ? 'text-red-500' : 'text-gray-500'} hover:text-red-500 transition-colors`}>Seguridad</Link>
        </div>

        <a 
          href="https://wa.me/5663812661" 
          target="_blank" 
          rel="noopener noreferrer"
          className="px-6 py-3 bg-white text-black text-[10px] font-black rounded-xl hover:bg-cyan-400 transition-all active:scale-95 uppercase tracking-widest"
        >
          WhatsApp
        </a>
      </div>
    </nav>
  );
};

const MainContent: React.FC = () => {
  const techList = ['React.js', 'Next.js', 'PostgreSQL', 'FRP Unlocker', 'Micro-Electronics', 'Bypass Pro', 'DevOps', 'CyberSecurity'];

  return (
    <main className="overflow-x-hidden">
      {/* HERO SECTION */}
      <section id="home" className="relative pt-64 pb-32 px-8 text-center">
        <div className="absolute inset-0 custom-grid -z-10 opacity-30"></div>
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-cyan-500/10 blur-[150px] rounded-full -z-20"></div>
        
        <div className="max-w-6xl mx-auto relative">
          <span className="inline-block px-4 py-2 bg-cyan-500/10 text-cyan-400 font-mono text-[10px] font-bold tracking-[0.5em] uppercase rounded-full mb-8 border border-cyan-500/20">
            SYSTEMS ENGINEER & HARDWARE SPECIALIST
          </span>
          <h1 className="text-7xl md:text-[11rem] font-black mb-8 tracking-tighter leading-[0.8] uppercase italic">
            DIGITAL <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">EVOLUTION</span>
          </h1>
          <p className="text-gray-400 text-xl md:text-2xl max-w-2xl mx-auto mb-14 font-medium leading-relaxed italic">
            Arquitecto de soluciones web y experto en recuperación de hardware avanzado.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/#projects" className="px-12 py-6 bg-white text-black font-black rounded-2xl hover:scale-105 transition-all shadow-2xl uppercase tracking-widest text-xs">
              Explorar Proyectos
            </Link>
            <a href="https://wa.me/5663812661" target="_blank" rel="noopener noreferrer" className="px-12 py-6 bg-white/5 border border-white/10 text-white font-black rounded-2xl hover:bg-white/10 transition-all flex items-center gap-3 uppercase tracking-widest text-xs">
              <MessageCircle size={20} /> Emergencia Técnica
            </a>
          </div>
        </div>
      </section>

      {/* TECH MARQUEE */}
      <div className="py-12 border-y border-white/5 bg-white/[0.01] overflow-hidden whitespace-nowrap">
        <div className="flex animate-marquee gap-20 items-center">
          {techList.concat(techList).map((tech, i) => (
            <span key={i} className="text-white/10 font-black text-lg uppercase tracking-[0.5em] italic">{tech} //</span>
          ))}
        </div>
      </div>

      {/* PORTFOLIO SECTION */}
      <section id="projects" className="py-40 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none">LAB <br /><span className="text-cyan-500">ARCHIVE</span></h2>
            <div className="text-right">
              <p className="text-gray-500 max-w-xs font-bold uppercase tracking-widest text-[10px] mb-2 opacity-50">Selected Deployments</p>
              <p className="text-white/60 font-medium italic">Resultados tangibles en el mundo real.</p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            {MIS_PROYECTOS.map((p, i) => (
              <div key={i} className="group bg-[#12161d] border border-white/5 rounded-[3rem] overflow-hidden hover:scale-[1.05] transition-all duration-700 shadow-2xl flex flex-col h-full relative hover-glow">
                <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-100 transition-all duration-700 translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0">
                  <ExternalLink size={32} style={{ color: p.color }} />
                </div>
                <div className="h-64 flex items-center justify-center text-9xl font-black opacity-5 group-hover:opacity-20 transition-all duration-700" style={{ backgroundColor: `${p.color}10`, color: p.color }}>
                  {p.title[0]}
                </div>
                <div className="p-12 flex flex-col flex-grow">
                  <h3 className="text-3xl font-black mb-4 uppercase tracking-tighter group-hover:text-cyan-400 transition-colors">{p.title}</h3>
                  <p className="text-gray-500 text-sm mb-10 flex-grow italic leading-relaxed">{p.desc}</p>
                  <div className="flex gap-4">
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noopener noreferrer" className="flex-1 text-center py-4 bg-white/5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all">Live View</a>
                    )}
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer" className="flex-1 text-center py-4 bg-white/5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all">Source</a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-40 px-8 bg-black/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center mb-24 gap-12">
            <div className="text-center md:text-left">
              <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none">CORE <br /> SERVICES</h2>
              <p className="text-gray-500 mt-6 max-w-md font-medium text-lg italic">Soluciones técnicas certificadas. Haz clic para ver el protocolo detallado.</p>
            </div>
            <div className="hidden lg:block w-px h-32 bg-white/10"></div>
            <div className="hidden lg:flex flex-col gap-4 text-[10px] font-black uppercase tracking-[0.5em] text-white/10">
              <span>Precision Hardware</span>
              <span>Advanced Logic</span>
              <span>Secure Systems</span>
            </div>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {MIS_SERVICIOS.map((s, i) => (
              <Link 
                to={`/service/${s.id}`}
                key={i} 
                className="group p-12 bg-[#12161d] rounded-[3rem] border border-white/5 hover:border-white/20 transition-all text-left relative overflow-hidden active:scale-95 block shadow-xl hover:-translate-y-4 duration-700"
              >
                <div className="absolute top-0 right-0 w-32 h-32 blur-[70px] opacity-0 group-hover:opacity-30 transition-opacity duration-700" style={{ backgroundColor: s.accent }}></div>
                <div className="mb-10 p-6 rounded-[2rem] inline-block transition-all duration-700 group-hover:scale-125 group-hover:-rotate-12 relative z-10" style={{ backgroundColor: `${s.accent}15`, color: s.accent }}>
                  <div className="absolute inset-0 bg-current opacity-0 group-hover:opacity-20 blur-2xl transition-opacity rounded-full"></div>
                  {s.icon}
                </div>
                <h3 className="text-2xl font-black mb-4 uppercase tracking-tighter leading-none group-hover:text-white transition-colors">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-8 italic">{s.desc}</p>
                <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-white/20 group-hover:text-white transition-colors">
                  <span>Protocolo SK</span> 
                  <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* LEGAL / SAFETY */}
      <section id="legal" className="py-40 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="bg-[#1a1212] border border-red-500/20 p-12 md:p-20 rounded-[4rem] shadow-2xl relative overflow-hidden flex flex-col md:flex-row gap-12 items-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/5 blur-[100px] pointer-events-none"></div>
            <div className="w-24 h-24 bg-red-500/10 rounded-4xl flex items-center justify-center shrink-0 animate-pulse">
              <AlertTriangle className="text-red-500" size={56} />
            </div>
            <div>
              <h4 className="text-3xl font-black text-white mb-4 uppercase tracking-tighter">SEGURIDAD Y ÉTICA</h4>
              <p className="text-gray-400 text-lg leading-relaxed font-medium italic">
                Operamos bajo los más altos estándares legales. Todo servicio de software requiere comprobante de propiedad. No liberamos equipos con reporte de extravío.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-32 text-center px-8">
        <h3 className="text-6xl md:text-[10rem] font-black tracking-tighter uppercase leading-none italic mb-16">READY FOR <br /><span className="text-cyan-500">BOOT?</span></h3>
        <a 
          href="https://wa.me/5663812661" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-6 px-16 py-8 bg-[#25d366] text-white font-black rounded-3xl hover:scale-110 transition-all shadow-[0_20px_50px_rgba(37,211,102,0.3)] uppercase tracking-widest text-lg"
        >
          <MessageCircle size={32} /> WhatsApp Directo
        </a>
      </section>
    </main>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="py-32 px-8 border-t border-white/5 bg-[#080a0e]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-20">
          <div className="text-center md:text-left">
            <Link to="/#home" className="flex items-center justify-center md:justify-start gap-3 mb-6 group">
              <div className="w-12 h-12 bg-cyan-500 rounded-xl flex items-center justify-center font-bold text-black italic group-hover:scale-110 transition-transform">S</div>
              <span className="font-black text-5xl tracking-tighter">SK</span>
            </Link>
            <p className="text-gray-700 text-[10px] uppercase tracking-[0.6em] font-black">Antonio Sk // Systems Engineer Lab // CDMX</p>
          </div>
          
          <div className="flex gap-8">
            {[
              { icon: <Facebook size={28} />, url: "https://www.facebook.com/search/top?q=Antonio%20Sk", color: "#1877F2" },
              { icon: <Instagram size={28} />, url: "https://www.instagram.com/antonio.sk.0", color: "#E4405F" },
              { icon: <MessageCircle size={28} />, url: "https://wa.me/5663812661", color: "#25D366" }
            ].map((social, idx) => (
              <a 
                key={idx}
                href={social.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group relative p-6 bg-white/[0.02] rounded-3xl text-gray-500 hover:text-white border border-white/5 hover:scale-125 hover:-translate-y-4 transition-all duration-700" 
              >
                <span className="relative z-10">{social.icon}</span>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 blur-2xl transition-opacity rounded-3xl" style={{ backgroundColor: social.color }}></div>
              </a>
            ))}
          </div>
        </div>
        <div className="text-center mt-32 text-[10px] text-gray-800 font-black uppercase tracking-[1em]">
          © {new Date().getFullYear()} // SK TECHNICAL LABORATORY // ALL RIGHTS RESERVED
        </div>
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen selection:bg-cyan-500/30 selection:text-white">
        <style>{`
          html { scroll-behavior: smooth; }
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee { animation: marquee 40s linear infinite; }

          @keyframes borderPulse {
            0% { border-color: rgba(6, 182, 212, 0.2); box-shadow: 0 0 0px rgba(6, 182, 212, 0); }
            50% { border-color: rgba(6, 182, 212, 0.6); box-shadow: 0 0 50px rgba(6, 182, 212, 0.2); }
            100% { border-color: rgba(6, 182, 212, 0.2); box-shadow: 0 0 0px rgba(6, 182, 212, 0); }
          }
          .hover-glow:hover {
            animation: borderPulse 3s infinite ease-in-out;
          }

          .animate-in {
            animation: animateIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          }
          .animate-out {
            animation: animateOut 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          }
          @keyframes animateIn {
            from { opacity: 0; transform: scale(0.9) translateY(40px); }
            to { opacity: 1; transform: scale(1) translateY(0); }
          }
          @keyframes animateOut {
            from { opacity: 1; transform: scale(1) translateY(0); }
            to { opacity: 0; transform: scale(0.9) translateY(20px); }
          }
          
          ::-webkit-scrollbar { width: 8px; }
          ::-webkit-scrollbar-track { background: #0b0e14; }
          ::-webkit-scrollbar-thumb { background: #1a1f29; border-radius: 10px; }
          ::-webkit-scrollbar-thumb:hover { background: #00f2ff; }
        `}</style>
        
        <Navbar />
        <ScrollToTop />
        
        <Routes>
          <Route path="/" element={<><MainContent /><Footer /></>} />
          <Route path="/service/:serviceId" element={
            <>
              <MainContent />
              <Footer />
              <ServiceModal />
            </>
          } />
          <Route path="*" element={<div className="min-h-screen flex items-center justify-center"><Link to="/#home" className="text-cyan-400 p-20 block text-center underline font-black uppercase tracking-widest">Regresar al Laboratorio</Link></div>} />
        </Routes>

        {/* MOBILE FLOATING BUTTON */}
        <div className="fixed bottom-10 right-10 md:hidden z-50">
          <a 
            href="https://wa.me/5663812661" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-20 h-20 bg-cyan-500 rounded-3xl flex items-center justify-center text-black shadow-[0_20px_50px_rgba(6,182,212,0.4)] animate-bounce"
          >
            <MessageCircle size={36} />
          </a>
        </div>
      </div>
    </Router>
  );
};

export default App;
