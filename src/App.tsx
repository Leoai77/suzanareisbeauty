import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Instagram, 
  MessageCircle, 
  MapPin, 
  CheckCircle2, 
  ChevronRight, 
  Menu, 
  X, 
  Star,
  Sparkles,
  ArrowRight
} from "lucide-react";
import { cn } from "@/src/lib/utils";

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Início", href: "#home" },
    { name: "Sobre", href: "#about" },
    { name: "Tratamentos", href: "#services" },
    { name: "Resultados", href: "#results" },
    { name: "Depoimentos", href: "#testimonials" },
    { name: "Contato", href: "#contact" },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="#home" className="flex flex-col">
          <span className="text-xl font-serif font-bold tracking-widest text-gold uppercase">Suzana Reis</span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-ink/60 -mt-1">Estética Facial</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-ink/70 hover:text-gold transition-colors uppercase tracking-wider"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="https://www.whatsapp.com/catalog/557191671015/?app_absent=0&utm_campaign=Cat%C3%A1logo&utm_source=instabio" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-gold text-white px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-gold-dark transition-all shadow-lg shadow-gold/20"
          >
            Agendar
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-ink"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl border-t border-off-white md:hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-serif text-ink hover:text-gold transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="https://www.whatsapp.com/catalog/557191671015/?app_absent=0&utm_campaign=Cat%C3%A1logo&utm_source=instabio" 
                className="bg-gold text-white p-4 rounded-xl text-center font-bold uppercase tracking-widest"
              >
                Falar no WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-off-white -z-10" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gold/5 -z-10 hidden lg:block" />
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <div className="inline-flex items-center space-x-2 bg-gold/10 text-gold-dark px-4 py-1 rounded-full mb-6">
            <Sparkles size={14} />
            <span className="text-xs font-bold uppercase tracking-widest">Sua pele em sua melhor versão</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-serif leading-[1.1] mb-6 text-ink">
            Transforme sua pele com <span className="italic text-gold">cuidado especializado</span>
          </h1>
          <p className="text-lg text-ink/70 mb-10 max-w-lg leading-relaxed">
            Tratamentos faciais personalizados para realçar sua beleza natural e devolver o brilho que você merece.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="https://www.whatsapp.com/catalog/557191671015/?app_absent=0&utm_campaign=Cat%C3%A1logo&utm_source=instabio"
              className="bg-gold text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-gold-dark transition-all shadow-xl shadow-gold/30 flex items-center justify-center group"
            >
              Agende sua avaliação
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
            </a>
            <a 
              href="#services"
              className="border border-gold text-gold px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-gold hover:text-white transition-all flex items-center justify-center"
            >
              Ver tratamentos
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] bg-off-white">
            <img 
              src="https://iili.io/BdZfbv2.jpg" 
              alt="Suzana Reis - Estética Facial" 
              className="w-full h-full object-cover block"
              decoding="async"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gold/20 rounded-full blur-3xl -z-10" />
          <div className="absolute -top-6 -right-6 w-48 h-48 bg-gold/10 rounded-full blur-3xl -z-10" />
          <div className="absolute bottom-4 right-4 bg-white p-6 rounded-2xl shadow-2xl hidden md:block z-20 border border-gold/10">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center text-gold">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <p className="text-xs text-ink/60 uppercase tracking-widest font-bold">Experiência</p>
                <p className="text-lg font-serif font-bold text-ink">Resultados Reais</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  const highlights = [
    "Atendimento personalizado",
    "Equipamentos modernos",
    "Resultados naturais",
    "Ambiente seguro e confortável"
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <h2 className="text-sm font-bold text-gold uppercase tracking-[0.3em] mb-4">Sobre a profissional</h2>
            <h3 className="text-4xl md:text-5xl font-serif mb-8 text-ink">
              Dedicada a realçar sua <span className="italic">beleza natural</span>
            </h3>
            <p className="text-lg text-ink/70 mb-8 leading-relaxed">
              Especialista em estética facial, Suzana Reis dedica-se a transformar a autoestima de suas clientes através de técnicas modernas e seguras, sempre priorizando a saúde da pele e a harmonia facial.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {highlights.map((item) => (
                <div key={item} className="flex items-center space-x-3">
                  <div className="w-5 h-5 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                    <CheckCircle2 size={14} />
                  </div>
                  <span className="text-sm font-medium text-ink/80">{item}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center space-x-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                    <img src={`https://picsum.photos/seed/client${i}/100/100`} alt="Client" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
              <p className="text-sm font-medium text-ink/60">
                <span className="text-ink font-bold">+500</span> clientes satisfeitas
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://iili.io/BdQp2ZQ.jpg" 
                alt="Suzana Reis" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-10 -left-10 w-40 h-40 border-2 border-gold/20 rounded-3xl -z-10" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 border-2 border-gold/20 rounded-3xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const treatments = [
    {
      name: "Limpeza de pele",
      description: "Remoção profunda de impurezas, cravos e células mortas, devolvendo o viço e a saúde à sua pele.",
      image: "https://i.ibb.co/BKKjv3Y1/image.jpg"
    },
    {
      name: "Peeling químico",
      description: "Tratamento para renovação celular, melhora da textura, manchas e linhas finas de expressão.",
      image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800"
    },
    {
      name: "Design de sobrancelhas",
      description: "Harmonização do olhar através de técnicas de visagismo para realçar sua expressão facial.",
      image: "https://i.ibb.co/fVxXWjLn/image.jpg"
    },
    {
      name: "Tratamentos labiais",
      description: "Hidratação profunda e revitalização para lábios mais saudáveis, macios e rejuvenescidos.",
      image: "https://iili.io/BdZR7TJ.jpg"
    }
  ];

  return (
    <section id="services" className="py-24 bg-off-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-gold uppercase tracking-[0.3em] mb-4">Tratamentos</h2>
          <h3 className="text-4xl md:text-5xl font-serif mb-6 text-ink">
            Cuidados especializados para <span className="italic">cada detalhe</span>
          </h3>
          <p className="text-ink/60">
            Oferecemos uma gama completa de tratamentos faciais desenvolvidos para atender às necessidades específicas da sua pele.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {treatments.map((service, idx) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6">
                <h4 className="text-xl font-serif font-bold mb-3 text-ink group-hover:text-gold transition-colors">
                  {service.name}
                </h4>
                <p className="text-sm text-ink/60 leading-relaxed mb-6">
                  {service.description}
                </p>
                <a 
                  href="https://www.whatsapp.com/catalog/557191671015/?app_absent=0&utm_campaign=Cat%C3%A1logo&utm_source=instabio" 
                  className="text-xs font-bold uppercase tracking-widest text-gold flex items-center hover:translate-x-2 transition-transform"
                >
                  Saber mais <ChevronRight size={14} className="ml-1" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Results = () => {
  return (
    <section id="results" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-bold text-gold uppercase tracking-[0.3em] mb-4">Resultados reais</h2>
            <h3 className="text-4xl md:text-5xl font-serif mb-8 text-ink">
              A transformação que <span className="italic">você pode ver</span>
            </h3>
            <p className="text-lg text-ink/70 mb-10 leading-relaxed">
              Cada pele é única e merece um protocolo exclusivo. Confira alguns dos resultados alcançados em nossa clínica através de tratamentos personalizados e acompanhamento dedicado.
            </p>
            <div className="space-y-6">
              {[
                { title: "Pele mais luminosa", desc: "Redução de manchas e uniformização do tom" },
                { title: "Textura refinada", desc: "Poros menos visíveis e pele mais lisa" },
                { title: "Contorno definido", desc: "Harmonização e rejuvenescimento natural" }
              ].map((item) => (
                <div key={item.title} className="flex items-start space-x-4">
                  <div className="mt-1 w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0">
                    <CheckCircle2 size={16} />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-ink">{item.title}</h4>
                    <p className="text-sm text-ink/60">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="rounded-2xl overflow-hidden shadow-lg aspect-[3/4]">
                <img src="https://iili.io/BdZRFku.jpg" alt="Antes" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute top-4 left-4 bg-black/50 text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded">Antes</div>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg aspect-[3/4]">
                <img src="https://iili.io/BdZRAkg.jpg" alt="Depois" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute top-4 left-4 bg-gold text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded">Depois</div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-4 pt-12"
            >
              <div className="rounded-2xl overflow-hidden shadow-lg aspect-[3/4]">
                <img src="https://iili.io/BdZRT21.jpg" alt="Antes" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute top-4 left-4 bg-black/50 text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded">Antes</div>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg aspect-[3/4]">
                <img src="https://iili.io/BdZR7TJ.jpg" alt="Depois" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute top-4 left-4 bg-gold text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded">Depois</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      text: "Atendimento incrível, minha pele mudou completamente! A Suzana é uma profissional de mão cheia.",
      author: "Mariana Silva",
      role: "Cliente há 1 ano"
    },
    {
      text: "Profissional extremamente cuidadosa e competente. O ambiente é super relaxante e os resultados são maravilhosos.",
      author: "Cláudia Santos",
      role: "Design de Sobrancelhas"
    },
    {
      text: "Resultados visíveis desde a primeira sessão. Recomendo de olhos fechados para quem busca cuidado real.",
      author: "Beatriz Oliveira",
      role: "Limpeza de Pele"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-off-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-gold uppercase tracking-[0.3em] mb-4">Depoimentos</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-ink">
            O que dizem nossas <span className="italic">clientes</span>
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm relative"
            >
              <div className="flex text-gold mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-ink/80 italic mb-8 leading-relaxed">
                "{review.text}"
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full overflow-hidden">
                  <img src={`https://picsum.photos/seed/author${idx}/100/100`} alt={review.author} referrerPolicy="no-referrer" />
                </div>
                <div>
                  <p className="font-serif font-bold text-ink">{review.author}</p>
                  <p className="text-xs text-ink/40 uppercase tracking-widest">{review.role}</p>
                </div>
              </div>
              <div className="absolute top-8 right-8 text-gold/10">
                <Sparkles size={48} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-ink rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          <div className="p-12 lg:p-20 lg:w-1/2 flex flex-col justify-center">
            <h2 className="text-sm font-bold text-gold uppercase tracking-[0.3em] mb-6">Contato</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-white mb-8">
              Vamos cuidar da <span className="italic text-gold">sua pele?</span>
            </h3>
            <p className="text-white/60 mb-12 text-lg leading-relaxed">
              Agende sua avaliação e descubra o protocolo ideal para as necessidades da sua pele. Atendimento em Missal e São Miguel do Iguaçu.
            </p>
            
            <div className="space-y-8">
              <a 
                href="https://www.whatsapp.com/catalog/557191671015/?app_absent=0&utm_campaign=Cat%C3%A1logo&utm_source=instabio" 
                className="flex items-center space-x-6 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-all">
                  <MessageCircle size={28} />
                </div>
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-widest font-bold mb-1">WhatsApp</p>
                  <p className="text-xl text-white font-serif">(71) 9167-1015</p>
                </div>
              </a>
              
              <a 
                href="https://instagram.com/suzanareisbeauty" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-6 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-all">
                  <Instagram size={28} />
                </div>
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-widest font-bold mb-1">Instagram</p>
                  <p className="text-xl text-white font-serif">@suzanareisbeauty</p>
                </div>
              </a>

              <div className="flex items-center space-x-6">
                <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center text-gold">
                  <MapPin size={28} />
                </div>
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-widest font-bold mb-1">Localização</p>
                  <p className="text-xl text-white font-serif">Missal e São Miguel do Iguaçu - PR</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2 relative min-h-[400px] bg-ink">
            <img 
              src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=1200" 
              alt="Estética Facial" 
              className="absolute inset-0 w-full h-full object-cover block"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
            
            <div className="absolute bottom-12 left-12 right-12">
              <a 
                href="https://www.whatsapp.com/catalog/557191671015/?app_absent=0&utm_campaign=Cat%C3%A1logo&utm_source=instabio"
                className="w-full bg-gold text-white py-5 rounded-2xl font-bold uppercase tracking-widest text-center block hover:bg-gold-dark transition-all shadow-2xl shadow-gold/20"
              >
                Agendar via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 bg-off-white border-t border-ink/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
        <div className="flex flex-col items-center md:items-start">
          <span className="text-lg font-serif font-bold tracking-widest text-gold uppercase">Suzana Reis</span>
          <span className="text-[9px] uppercase tracking-[0.3em] text-ink/40 -mt-1">Estética Facial</span>
        </div>
        
        <p className="text-xs text-ink/40 uppercase tracking-widest text-center">
          © {new Date().getFullYear()} Suzana Reis Estética Facial. Todos os direitos reservados.
        </p>
        
        <div className="flex space-x-6">
          <a href="#" className="text-ink/40 hover:text-gold transition-colors"><Instagram size={20} /></a>
          <a href="#" className="text-ink/40 hover:text-gold transition-colors"><MessageCircle size={20} /></a>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="selection:bg-gold/30 selection:text-gold-dark">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Results />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      
      {/* Floating WhatsApp Button */}
      <a 
        href="https://www.whatsapp.com/catalog/557191671015/?app_absent=0&utm_campaign=Cat%C3%A1logo&utm_source=instabio"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform group"
      >
        <MessageCircle size={32} />
        <span className="absolute right-full mr-4 bg-white text-ink px-4 py-2 rounded-xl text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Falar no WhatsApp
        </span>
      </a>
    </div>
  );
}
