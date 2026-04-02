/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  ChevronRight, 
  Clock, 
  Users, 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook, 
  UtensilsCrossed,
  ArrowRight,
  Menu as MenuIcon,
  X,
  ShoppingBag,
  Calendar,
  CheckCircle2,
  Star,
  MessageSquare,
  Play,
  Award,
  ShieldCheck,
  Heart,
  Send,
  Navigation
} from 'lucide-react';
import { 
  BUSINESS_DETAILS, 
  MENU_CATEGORIES, 
  MENU_ITEMS, 
  REVIEWS
} from './constants';

// --- Components ---

const SectionHeader = ({ title, subtitle, centered = true }: { title: string, subtitle?: string, centered?: boolean }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className={`mb-16 ${centered ? 'text-center' : 'text-left'}`}
  >
    <h2 className="text-4xl md:text-6xl font-display uppercase italic mb-4 leading-tight text-charcoal">
      {title.split(' ').map((word, i) => (
        <span key={i} className={i === title.split(' ').length - 1 ? 'text-brand-gold' : ''}>
          {word}{' '}
        </span>
      ))}
    </h2>
    {subtitle && <p className="text-charcoal/40 tracking-widest uppercase text-xs font-black">{subtitle}</p>}
  </motion.div>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/95 py-4 border-b border-black/5 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-10 h-10 rounded-xl bg-brand-gold flex items-center justify-center group-hover:rotate-12 transition-transform shadow-lg shadow-brand-gold/20">
            <UtensilsCrossed className="text-white w-6 h-6" />
          </div>
          <span className="text-xl md:text-2xl font-display font-black tracking-tighter uppercase italic text-charcoal">Park Malabar</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-charcoal/60">
          <a href="#menu" className="hover:text-brand-gold transition-colors">Menu</a>
          <a href="#experience" className="hover:text-brand-gold transition-colors">Experience</a>
          <a href="#reviews" className="hover:text-brand-gold transition-colors">Reviews</a>
          <a href="#location" className="hover:text-brand-gold transition-colors">Location</a>
          <div className="w-[1px] h-4 bg-black/10" />
          <a 
            href="https://www.instagram.com/parkmalabar?igsh=OHYyb3ljMHdsMHQz" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-brand-gold transition-colors"
          >
            <Instagram size={18} />
          </a>
          <a href="#reserve" className="bg-brand-gold text-white px-6 py-2.5 rounded-full font-black hover:bg-brand-yellow transition-all transform hover:scale-105 shadow-lg shadow-brand-gold/20">
            Book a Table
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-charcoal" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-cream z-[60] p-8 flex flex-col gap-8 md:hidden"
          >
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-2">
                <UtensilsCrossed className="text-brand-gold w-8 h-8" />
                <span className="text-2xl font-display font-black tracking-tighter uppercase italic text-charcoal">Park Malabar</span>
              </div>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-charcoal/50 hover:text-charcoal">
                <X size={32} />
              </button>
            </div>
            
            <div className="flex flex-col gap-6 text-3xl font-display uppercase italic text-charcoal">
              <a href="#menu" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-brand-gold transition-colors">Menu</a>
              <a href="#experience" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-brand-gold transition-colors">Experience</a>
              <a href="#reviews" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-brand-gold transition-colors">Reviews</a>
              <a href="#location" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-brand-gold transition-colors">Location</a>
            </div>

            <div className="mt-auto flex flex-col gap-4">
              <a 
                href="https://www.instagram.com/parkmalabar?igsh=OHYyb3ljMHdsMHQz" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-brand-gold font-black uppercase tracking-widest text-sm"
              >
                <Instagram size={20} /> Follow on Instagram
              </a>
              <a href="#reserve" onClick={() => setIsMobileMenuOpen(false)} className="bg-brand-gold text-white w-full py-4 rounded-2xl font-black text-center uppercase tracking-widest">Book a Table</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-to-br from-cream via-peach/40 to-cream">
      {/* Decorative Elements */}
      <div className="absolute top-40 left-10 w-4 h-4 rounded-full bg-brand-gold/20 animate-pulse" />
      <div className="absolute bottom-40 right-10 w-6 h-6 rounded-full bg-brand-red/10 animate-bounce" />
      <div className="absolute top-1/4 right-1/4 w-2 h-2 rounded-full bg-soft-green/40" />
      
      {/* Abstract Shapes for Depth */}
      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-brand-gold/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-soft-red/5 rounded-full blur-[60px] translate-y-1/4 -translate-x-1/4" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-1 bg-brand-gold/10 px-3 py-1 rounded-full border border-brand-gold/20">
              <Star size={14} className="text-brand-gold fill-brand-gold" />
              <span className="text-brand-gold font-black text-[10px] uppercase tracking-widest">{BUSINESS_DETAILS.rating} Rating</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-charcoal/10" />
            <span className="text-charcoal/40 font-black text-[10px] uppercase tracking-widest">{BUSINESS_DETAILS.priceRange}</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-display font-black mb-8 leading-[0.9] uppercase italic text-charcoal">
            Park Malabar <br />
            <span className="text-brand-gold">Trivandrum</span>
          </h1>
          
          <p className="text-lg md:text-xl text-charcoal/60 mb-12 max-w-xl font-light leading-relaxed">
            Where authentic Malabar tradition meets modern culinary art. 
            Experience the soul of Kerala in every bite with our curated recipes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#menu" className="w-full sm:w-auto bg-brand-gold text-white px-12 py-5 rounded-full font-black uppercase tracking-widest hover:bg-brand-yellow transition-all transform hover:scale-105 flex items-center justify-center gap-3 shadow-xl shadow-brand-gold/20">
              Explore Menu <ChevronRight size={20} />
            </a>
            <a href="#reserve" className="w-full sm:w-auto border border-charcoal/10 bg-white/80 px-12 py-5 rounded-full font-black uppercase tracking-widest hover:bg-white transition-all flex items-center justify-center gap-3 soft-shadow">
              Book a Table <Calendar size={20} />
            </a>
          </div>

          <div className="mt-12 flex items-center gap-8 text-charcoal/40">
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-brand-gold" />
              <span className="text-[10px] uppercase tracking-widest font-black">{BUSINESS_DETAILS.openingHours}</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute inset-0 bg-brand-gold/10 rounded-full blur-[60px] -z-10" />
          <div className="relative rounded-[4rem] overflow-hidden soft-shadow border-8 border-white group">
            <div className="absolute inset-0 bg-gradient-to-t from-cream/40 via-transparent to-transparent z-10" />
            <img 
              src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop" 
              alt="Fine Dining" 
              className="w-full h-full object-cover aspect-[4/5] group-hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
      >
        <span className="text-[8px] font-black uppercase tracking-[0.4em] text-charcoal">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-charcoal to-transparent" />
      </motion.div>
    </section>
  );
};

const MenuCard = ({ item }: { item: any, key?: string }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="glass-card rounded-[2.5rem] overflow-hidden group transition-all duration-500 flex flex-col h-full relative p-0 soft-shadow"
    >
      {/* Image if exists */}
      {item.image && (
        <div className="h-48 overflow-hidden relative">
          <img 
            src={item.image} 
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
      )}
      
      {/* Content */}
      <div className={`flex flex-col flex-1 ${item.image ? 'p-8 pt-6' : 'p-8'}`}>
        <div className="flex justify-between items-start mb-4 gap-4">
          <div className="flex flex-col gap-2">
            {/* Tag Badge */}
            {item.tag && (
              <motion.span 
                initial={{ x: -20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                className="bg-brand-gold text-white text-[8px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-full w-fit mb-2 shadow-lg shadow-brand-gold/20"
              >
                {item.tag}
              </motion.span>
            )}
            <h3 className="text-2xl md:text-3xl font-display uppercase italic group-hover:text-brand-gold transition-colors leading-tight text-charcoal">
              {item.name}
            </h3>
          </div>
          <div className="text-brand-gold font-display text-2xl shrink-0 italic">{item.price}</div>
        </div>
        <p className="text-charcoal/50 text-sm leading-relaxed mb-10 flex-1 font-light">
          {item.description}
        </p>
        
        <a 
          href={`https://wa.me/${BUSINESS_DETAILS.whatsapp.replace(/\s/g, '')}?text=Hi, I'd like to order ${item.name}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-brand-gold text-white py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-brand-yellow transition-all flex items-center justify-center gap-3 group/btn shadow-lg shadow-brand-gold/20"
        >
          Order via WhatsApp <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
        </a>
      </div>
    </motion.div>
  );
};

const MenuSection = () => {
  const [menuData, setMenuData] = useState<any>(null);
  const [activeCategory, setActiveCategory] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/menu')
      .then(res => res.json())
      .then(data => {
        setMenuData(data);
        setActiveCategory(data.categories[0].id);
        setLoading(false);
      })
      .catch(err => console.error("Failed to fetch menu:", err));
  }, []);

  if (loading) return (
    <div className="py-32 text-center">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
        className="inline-block mb-6"
      >
        <UtensilsCrossed className="text-brand-gold w-12 h-12 opacity-20" />
      </motion.div>
      <div className="text-charcoal/30 uppercase tracking-[0.5em] text-[10px] font-black">
        Preparing the feast...
      </div>
    </div>
  );

  return (
    <section id="menu" className="py-32 px-6 relative overflow-hidden bg-cream">
      {/* Section Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-brand-gold/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader title="The Menu" subtitle="A culinary journey through Malabar" />

        {/* Interactive Menu Tabs */}
        <div className="relative mb-20">
          <div className="flex overflow-x-auto pb-6 gap-4 no-scrollbar justify-start md:justify-center px-4 -mx-4">
            {menuData.categories.map((cat: any) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  // Smooth scroll to top of menu grid on mobile
                  if (window.innerWidth < 768) {
                    const grid = document.getElementById('menu-grid');
                    grid?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className={`px-10 py-5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] transition-all whitespace-nowrap shrink-0 border ${
                  activeCategory === cat.id 
                  ? 'bg-brand-gold text-white border-brand-gold shadow-2xl shadow-brand-gold/30 scale-105' 
                  : 'bg-white/50 text-charcoal/40 border-black/5 hover:bg-white hover:text-charcoal'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
          {/* Gradient indicators for scroll */}
          <div className="absolute left-0 top-0 bottom-6 w-12 bg-gradient-to-r from-cream to-transparent pointer-events-none md:hidden" />
          <div className="absolute right-0 top-0 bottom-6 w-12 bg-gradient-to-l from-cream to-transparent pointer-events-none md:hidden" />
        </div>

        {/* Menu Grid */}
        <motion.div 
          id="menu-grid"
          key={activeCategory}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {menuData.items[activeCategory]?.map((item: any, idx: number) => (
              <MenuCard 
                key={`${activeCategory}-${idx}`} 
                item={item} 
              />
            ))}
          </AnimatePresence>
        </motion.div>
        
        <div className="mt-24 text-center">
          <p className="text-charcoal/30 text-[10px] uppercase tracking-[0.4em] font-black mb-8">Can't find what you're looking for?</p>
          <a 
            href={`https://wa.me/${BUSINESS_DETAILS.whatsapp.replace(/\s/g, '')}?text=Hi, I'd like to see your full menu.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 text-brand-gold hover:text-brand-yellow transition-colors font-black uppercase tracking-[0.3em] text-xs group"
          >
            Download Full PDF Menu <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

const ReviewsSection = () => {
  return (
    <section id="reviews" className="py-24 px-6 relative overflow-hidden bg-beige/50">
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader title="Guest Reviews" subtitle="What our visitors say" />
        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass-card p-10 rounded-[2.5rem] relative soft-shadow"
            >
              <MessageSquare className="text-brand-gold/10 absolute top-10 right-10 w-12 h-12" />
              <div className="flex items-center gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => <Star key={i} size={14} className="text-brand-gold fill-brand-gold" />)}
              </div>
              <p className="text-charcoal/80 text-lg italic mb-8 leading-relaxed">"{review.comment}"</p>
              <div className="flex items-center justify-between pt-6 border-t border-black/5">
                <div className="font-display uppercase text-brand-gold">{review.name}</div>
                <div className="text-[10px] uppercase tracking-widest text-charcoal/20">{review.date}</div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 bg-white/80 px-8 py-4 rounded-full border border-black/5 soft-shadow">
            <Star className="text-brand-gold fill-brand-gold w-5 h-5" />
            <span className="text-charcoal/60 font-black uppercase text-[10px] tracking-widest">4.6 Stars from 955+ Reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const features = [
    { title: "Premium Quality", desc: "Only the finest local ingredients", icon: <Award /> },
    { title: "Authentic Taste", desc: "Traditional Malabar recipes", icon: <Heart /> },
    { title: "Safe & Clean", desc: "Highest hygiene standards", icon: <ShieldCheck /> },
    { title: "Fast Delivery", desc: "Hot food at your doorstep", icon: <Navigation /> }
  ];

  return (
    <section className="py-24 px-6 relative bg-cream">
      <div className="max-w-7xl mx-auto">
        <SectionHeader title="Why Choose Us" subtitle="The Park Malabar difference" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center group"
            >
              <div className="w-20 h-20 rounded-3xl bg-white border border-black/5 flex items-center justify-center mx-auto mb-8 group-hover:bg-brand-gold group-hover:text-white transition-all group-hover:rotate-12 soft-shadow">
                {React.cloneElement(f.icon as React.ReactElement, { size: 32 })}
              </div>
              <h4 className="text-2xl font-display uppercase italic mb-4 group-hover:text-brand-gold transition-colors text-charcoal">{f.title}</h4>
              <p className="text-charcoal/40 text-xs uppercase tracking-widest leading-relaxed font-black">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const LocationSection = () => {
  return (
    <section id="location" className="py-24 px-6 relative overflow-hidden bg-beige/30">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <SectionHeader title="Find Us" subtitle="Visit the Malabar hub" centered={false} />
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-brand-gold/10 flex items-center justify-center shrink-0">
                  <MapPin className="text-brand-gold w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-display uppercase mb-2 text-charcoal">Our Address</h4>
                  <p className="text-charcoal/60 leading-relaxed max-w-sm">{BUSINESS_DETAILS.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-brand-gold/10 flex items-center justify-center shrink-0">
                  <Clock className="text-brand-gold w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-display uppercase mb-2 text-charcoal">Opening Hours</h4>
                  <p className="text-charcoal/60 leading-relaxed">{BUSINESS_DETAILS.openingHours}</p>
                </div>
              </div>
              <div className="pt-8 flex flex-wrap gap-4">
                <a 
                  href={BUSINESS_DETAILS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brand-gold text-white px-8 py-4 rounded-full font-black uppercase tracking-widest hover:bg-brand-yellow transition-all flex items-center gap-3 shadow-lg shadow-brand-gold/20"
                >
                  Get Directions <Navigation size={20} />
                </a>
                <a 
                  href={`tel:${BUSINESS_DETAILS.phone.replace(/\s/g, '')}`}
                  className="border border-black/10 bg-white/50 px-8 py-4 rounded-full font-black uppercase tracking-widest hover:bg-white transition-all flex items-center gap-3 soft-shadow"
                >
                  Call Now <Phone size={20} />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="h-[500px] rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl"
          >
            <iframe 
              src="https://maps.google.com/maps?q=Park%20Malabar%20Restaurant%20Trivandrum&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(100%)' }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section id="reserve" className="py-24 px-6 relative overflow-hidden bg-soft-red/20">
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="glass-card p-12 md:p-20 rounded-[4rem] relative overflow-hidden soft-shadow">
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-gold/5 rounded-full blur-[100px] -mr-40 -mt-40" />
          
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-display uppercase italic mb-4 text-charcoal">Book Your <span className="text-brand-gold">Table</span></h2>
            <p className="text-charcoal/40 text-xs uppercase tracking-[0.3em] font-black">Experience the magic in person</p>
          </div>

          <form className="grid md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-[0.2em] text-charcoal/30 font-black ml-2">Full Name</label>
              <input type="text" className="w-full bg-white border border-black/5 rounded-2xl px-6 py-4 focus:border-brand-gold outline-none transition-all text-charcoal" placeholder="Ahmad Maqbool" />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-[0.2em] text-charcoal/30 font-black ml-2">Phone Number</label>
              <input type="tel" className="w-full bg-white border border-black/5 rounded-2xl px-6 py-4 focus:border-brand-gold outline-none transition-all text-charcoal" placeholder="+91 00000 00000" />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-[0.2em] text-charcoal/30 font-black ml-2">Guests</label>
              <select className="w-full bg-white border border-black/5 rounded-2xl px-6 py-4 focus:border-brand-gold outline-none transition-all text-charcoal appearance-none">
                <option>2 Guests</option>
                <option>4 Guests</option>
                <option>6+ Guests</option>
              </select>
            </div>
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-[0.2em] text-charcoal/30 font-black ml-2">Date & Time</label>
              <input type="datetime-local" className="w-full bg-white border border-black/5 rounded-2xl px-6 py-4 focus:border-brand-gold outline-none transition-all text-charcoal" />
            </div>
            <div className="md:col-span-2 mt-4">
              <button className="w-full bg-brand-gold text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-brand-yellow transition-all shadow-xl shadow-brand-gold/20 flex items-center justify-center gap-3">
                Confirm Booking <Send size={20} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-24 px-6 border-t border-black/5 relative overflow-hidden bg-neutral-dark/30">
      <div className="absolute inset-0 bg-white/40 z-0" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-brand-gold flex items-center justify-center">
                <UtensilsCrossed className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-display font-black tracking-tighter uppercase italic text-charcoal">Park Malabar</span>
            </div>
            <p className="text-charcoal/60 max-w-sm text-lg leading-relaxed mb-10">
              The ultimate destination for authentic Malabar flavors in Trivandrum. Modern vibes, traditional soul.
            </p>
            <div className="flex gap-6">
              <a 
                href="https://www.instagram.com/parkmalabar?igsh=OHYyb3ljMHdsMHQz" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center hover:bg-brand-gold hover:text-white transition-all border border-black/5 soft-shadow"
              >
                <Instagram size={24} />
              </a>
              <a href="#" className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center hover:bg-brand-gold hover:text-white transition-all border border-black/5 soft-shadow">
                <Facebook size={24} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-gold mb-8">Quick Links</h4>
            <ul className="space-y-4 text-sm font-bold uppercase tracking-widest">
              <li><a href="#menu" className="text-charcoal/40 hover:text-brand-gold transition-colors">Menu</a></li>
              <li><a href="#experience" className="text-charcoal/40 hover:text-brand-gold transition-colors">Experience</a></li>
              <li><a href="#reviews" className="text-charcoal/40 hover:text-brand-gold transition-colors">Reviews</a></li>
              <li><a href="#location" className="text-charcoal/40 hover:text-brand-gold transition-colors">Location</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-gold mb-8">Contact Us</h4>
            <ul className="space-y-6 text-sm">
              <li className="flex items-center gap-4 text-charcoal/40">
                <Phone size={18} className="text-brand-gold" />
                <a href={`tel:${BUSINESS_DETAILS.phone.replace(/\s/g, '')}`} className="hover:text-charcoal transition-colors">{BUSINESS_DETAILS.phone}</a>
              </li>
              <li className="flex items-start gap-4 text-charcoal/40">
                <MapPin size={18} className="text-brand-gold mt-1" />
                <span className="leading-relaxed">{BUSINESS_DETAILS.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-[0.3em] text-charcoal/20 font-black">
            © 2026 Park Malabar Restaurant Trivandrum.
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.3em] text-charcoal/20 font-black">
            <a href="#" className="hover:text-brand-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const StickyMobileBar = () => {
  return (
    <div className="fixed bottom-6 left-6 right-6 z-[100] md:hidden">
      <div className="glass-card rounded-full p-2 flex items-center justify-between shadow-2xl shadow-black/10 border-white/60">
        <a 
          href={`tel:${BUSINESS_DETAILS.phone.replace(/\s/g, '')}`}
          className="flex-1 flex flex-col items-center gap-1 py-2 text-charcoal/60 hover:text-brand-gold transition-colors"
        >
          <Phone size={18} />
          <span className="text-[8px] font-black uppercase tracking-widest">Call</span>
        </a>
        <div className="w-[1px] h-8 bg-black/5" />
        <a 
          href={`https://wa.me/${BUSINESS_DETAILS.whatsapp.replace(/\s/g, '')}?text=Hi, I'd like to order food.`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex flex-col items-center gap-1 py-2 text-charcoal/60 hover:text-brand-gold transition-colors"
        >
          <MessageSquare size={18} />
          <span className="text-[8px] font-black uppercase tracking-widest">WhatsApp</span>
        </a>
        <div className="w-[1px] h-8 bg-black/5" />
        <a 
          href={BUSINESS_DETAILS.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex flex-col items-center gap-1 py-2 text-charcoal/60 hover:text-brand-gold transition-colors"
        >
          <Navigation size={18} />
          <span className="text-[8px] font-black uppercase tracking-widest">Directions</span>
        </a>
        <a 
          href="#reserve"
          className="bg-brand-gold text-white px-6 py-3 rounded-full font-black uppercase text-[10px] tracking-widest ml-2 shadow-lg shadow-brand-gold/20"
        >
          Book
        </a>
      </div>
    </div>
  );
};

// --- Main App ---

const GlobalBackground = () => (
  <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-cream">
    {/* Base Gradient - Static for performance */}
    <div className="absolute inset-0 bg-gradient-to-br from-cream via-beige/30 to-cream" />
    
    {/* Animated Blobs - Optimized with lower blur and will-change */}
    <motion.div 
      animate={{ 
        x: [0, 40, 0], 
        y: [0, 20, 0],
        scale: [1, 1.05, 1],
      }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      style={{ willChange: "transform" }}
      className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-peach/15 rounded-full blur-[80px]"
    />
    <motion.div 
      animate={{ 
        x: [0, -30, 0], 
        y: [0, 40, 0],
        scale: [1, 1.05, 1],
      }}
      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      style={{ willChange: "transform" }}
      className="absolute bottom-[-15%] right-[-10%] w-[70%] h-[70%] bg-soft-red/10 rounded-full blur-[100px]"
    />
    <motion.div 
      animate={{ 
        x: [0, 20, 0], 
        y: [0, -30, 0],
        scale: [1, 1.1, 1]
      }}
      transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      style={{ willChange: "transform" }}
      className="absolute top-[20%] right-[10%] w-[40%] h-[40%] bg-soft-green/10 rounded-full blur-[80px]"
    />

    {/* Noise Overlay for Texture */}
    <div className="absolute inset-0 noise-overlay opacity-[0.015]" />
    
    {/* Subtle Pattern */}
    <div className="absolute inset-0 pattern-dots opacity-[0.02]" />
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-gold selection:text-charcoal text-charcoal font-body antialiased relative">
      <GlobalBackground />
      <Navbar />
      <main>
        <Hero />
        <MenuSection />
        <ReviewsSection />
        <WhyChooseUs />
        <LocationSection />
        <ContactSection />
      </main>
      <Footer />
      <StickyMobileBar />
    </div>
  );
}
