import ProductCard from '@/components/common/ProductCard';
import DropCountdown from '@/components/common/DropCountdown';
import { useProducts } from '@/contexts/ProductContext';
import { mockDrop } from '@/data/mock';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MessageCircle,
  Phone,
  Truck,
  ShieldCheck,
  Calendar,
  Rocket,
  ShoppingBag,
  CheckCircle2,
  Instagram,
  Clock,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const fadeUp: any = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as any,
    },
  },
};

const float: any = {
  animate: (i: number) => ({
    y: [0, -15, 0],
    transition: {
      duration: 4 + (i * 0.5),
      repeat: Infinity,
      ease: "easeInOut",
      delay: i * 0.1
    }
  })
};

const Index = () => {
  const { t } = useTranslation();
  const { products } = useProducts();
  const featuredProducts = products.filter(p => p.status === 'available').slice(0, 8);

  const steps = [
    { num: '01', title: t('home.how_it_works.step1_title'), desc: t('home.how_it_works.step1_desc'), icon: Calendar },
    { num: '02', title: t('home.how_it_works.step2_title'), desc: t('home.how_it_works.step2_desc'), icon: Rocket },
    { num: '03', title: t('home.how_it_works.step3_title'), desc: t('home.how_it_works.step3_desc'), icon: ShoppingBag },
    { num: '04', title: t('home.how_it_works.step4_title'), desc: t('home.how_it_works.step4_desc'), icon: CheckCircle2 },
    { num: '05', title: t('home.how_it_works.step5_title'), desc: t('home.how_it_works.step5_desc'), icon: Truck },
  ];

  return (
    <div className="bg-background min-h-screen page-enter">

      {/* ─────────────────────────────── HERO ─────────────────────────────── */}
      <section className="relative h-[80vh] min-h-[720px] lg:min-h-[750px] flex items-center">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1800&h=1100&fit=crop&q=80"
            alt="ReLuxe Hero"
            className="w-full h-full object-cover brightness-[0.25]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        </div>

        {/* Content */}
        <div className="container relative z-10 px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            {/* 📝 Text Side (Hierarchy & Typography) */}
            <div className="max-w-2xl">
              {/* Block 1: Location Tag */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="mb-10"
              >
                <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                  <span className="font-body text-[9px] font-bold uppercase tracking-[0.4em] text-white/50">{t('home.hero.location')}</span>
                </div>
              </motion.div>

              {/* Block 2: Main Headline */}
              <div className="mb-12 overflow-hidden">
                <motion.h1
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="font-serif font-light text-white leading-[0.9] text-[clamp(4rem,10vw,8rem)]"
                >
                  {t('home.hero.title_a')}<br />
                  <span className="italic text-secondary">{t('home.hero.title_b')}</span>
                </motion.h1>
              </div>

              {/* Block 3: Secondary Subtext with Divider */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="flex flex-col gap-8"
              >
                <div className="space-y-5 max-w-md">
                  <p className="font-body text-sm md:text-base font-bold uppercase tracking-[0.35em] text-white/80 leading-relaxed">
                    {t('home.hero.subtitle')}
                  </p>
                  
                  <p className="font-body text-[11px] md:text-sm font-semibold uppercase tracking-[0.3em] text-secondary text-center">
                    {t('home.hero.limited')}
                  </p>
                </div>

                {/* CTA Buttons Row */}
                <div className="flex flex-col sm:flex-row gap-5 pt-6">
                  <Link 
                    to="/catalogue" 
                    className="group h-[64px] px-10 rounded-full bg-secondary text-white font-body text-[11px] font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:translate-y-[-2px] transition-all shadow-luxury min-w-[220px]"
                  >
                     {t('home.hero.btn_explore')}
                     <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                  <a 
                    href="https://wa.me/212661163771" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="h-[64px] px-10 rounded-full bg-white/5 border border-white/10 text-white font-body text-[11px] font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-white/10 transition-all min-w-[220px]"
                  >
                     <MessageCircle size={16} />
                     {t('home.hero.btn_whatsapp')}
                  </a>
                </div>
              </motion.div>
            </div>

            {/* 🎯 Feature Cards Section (Improved Triangle Layout) */}
            <div className="hidden lg:flex items-center justify-center min-h-[500px]">
              <div className="flex items-center gap-12 lg:gap-16 ltr:flex-row rtl:flex-row-reverse">
                
                {/* TIP Column: Card A (100% Unique Pieces) */}
                <div className="flex flex-col justify-center">
                    <motion.div
                    variants={float}
                    animate="animate"
                    custom={0}
                    whileHover={{ scale: 1.05, y: -4, transition: { duration: 0.2 } }}
                    className="w-[240px] bg-primary rounded-[32px] p-9 shadow-luxury border border-white/10 z-[3]"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center text-white mb-5">
                      <ShieldCheck size={22} />
                    </div>
                    <h3 className="font-serif text-3xl font-semibold text-white leading-none mb-2">{t('home.hero.feature1_val')}</h3>
                    <p className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">{t('home.hero.feature1_label')}</p>
                    <p className="font-body text-[10px] text-white/40 mt-4 italic text-start leading-tight">{t('home.hero.feature1_desc')}</p>
                  </motion.div>
                </div>

                {/* STACK Column: Card B & Card C */}
                <div className="flex flex-col gap-12 lg:gap-16">
                  {/* Card B: 24h Confirmation (Top) */}
                  <motion.div
                    variants={float}
                    animate="animate"
                    custom={1.5}
                    whileHover={{ scale: 1.05, y: -4, transition: { duration: 0.2 } }}
                    className="w-[240px] bg-white/95 backdrop-blur-md rounded-[32px] p-9 shadow-luxury border border-secondary/15 z-[2]"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary mb-5">
                      <Clock size={22} />
                    </div>
                    <h3 className="font-serif text-3xl font-semibold text-primary leading-none mb-2">{t('home.hero.feature2_val')}</h3>
                    <p className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-primary/60">{t('home.hero.feature2_label')}</p>
                    <p className="font-body text-[10px] text-primary/40 mt-4 italic text-start leading-tight">{t('home.hero.feature2_desc')}</p>
                  </motion.div>

                  {/* Card C: Cash on Delivery (Bottom) */}
                  <motion.div
                    variants={float}
                    animate="animate"
                    custom={3}
                    whileHover={{ scale: 1.05, y: -4, transition: { duration: 0.2 } }}
                    className="w-[240px] bg-white/95 backdrop-blur-md rounded-[32px] p-9 shadow-luxury border border-secondary/15 z-[1]"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary mb-5">
                      <Truck size={22} />
                    </div>
                    <h3 className="font-serif text-3xl font-semibold text-primary leading-none mb-2">{t('home.hero.feature3_val')}</h3>
                    <p className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-primary/60">{t('home.hero.feature3_label')}</p>
                    <p className="font-body text-[10px] text-primary/40 mt-4 italic text-start leading-tight">{t('home.hero.feature3_desc')}</p>
                  </motion.div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─────────────────────────────── DROPS SECTION ─────────────────────────────── */}
      <section className="py-24 md:py-32 bg-background border-b border-secondary/10 overflow-hidden">
        <div className="container px-4">
          <div className="flex flex-col lg:flex-row items-stretch justify-center gap-6 lg:gap-10 max-w-7xl mx-auto">
            
            {/* Left: Info Card (The "White" One) */}
            <div className="flex-1 lg:flex-[1.2] flex flex-col items-stretch">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full p-8 md:p-12 rounded-[48px] bg-card border border-secondary/15 shadow-luxury relative overflow-hidden group flex flex-col justify-center"
              >
                {/* Decorative accent */}
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-secondary/5 rounded-full blur-3xl group-hover:bg-secondary/10 transition-colors duration-700" />
                
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 mb-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                    <p className="font-body text-[10px] uppercase tracking-[0.3em] text-secondary font-bold">{t('home.hero.limited')}</p>
                  </div>
                  
                  <h2 
                    className="font-serif text-3xl md:text-4xl font-light italic mb-4 leading-tight text-foreground"
                    dangerouslySetInnerHTML={{ __html: t('home.drops.title_html') }}
                  />
                  
                  <div className="space-y-3 text-sm md:text-base font-body text-muted-foreground leading-relaxed max-w-lg mb-6">
                    <p dangerouslySetInnerHTML={{ __html: t('home.drops.p1') }} />
                    <p dangerouslySetInnerHTML={{ __html: t('home.drops.p2') }} />
                  </div>

                  <a
                    href="https://www.instagram.com/sb_outlet_dv/"
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-3 h-12 px-6 rounded-full border border-secondary/20 text-secondary font-body text-[10px] font-bold uppercase tracking-widest hover:bg-secondary hover:text-white transition-all duration-300 w-fit"
                  >
                    <Instagram size={14} />
                    @sb_outlet_dv
                    <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Right: Countdown Card (The "Dark" One) */}
            <div className="flex-1 lg:flex-[1.2]">
              <DropCountdown drop={mockDrop} />
            </div>

          </div>
        </div>
      </section>

      {/* ─────────────────────────────── ABOUT / BRAND ─────────────────────────────── */}
      <section className="py-24 md:py-32 bg-background overflow-hidden">
        <div className="container px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center max-w-6xl mx-auto">

            {/* Left: Text */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
            >
              <p className="font-body text-[10px] font-bold uppercase tracking-[0.4em] text-secondary mb-6">
                {t('home.about.subtitle')}
              </p>
              <h2
                className="font-serif text-5xl md:text-6xl font-light mb-8 leading-[1.05] text-foreground"
                dangerouslySetInnerHTML={{ __html: t('home.about.title') }}
              />
              <div className="gold-line w-16 mb-8 opacity-70" />
              <div className="space-y-6 text-base font-body text-muted-foreground leading-relaxed">
                <p dangerouslySetInnerHTML={{ __html: t('home.about.p1') }} />
                <p dangerouslySetInnerHTML={{ __html: t('home.about.p2') }} />
                <p dangerouslySetInnerHTML={{ __html: t('home.about.p3') }} />
              </div>
            </motion.div>

            {/* Right: Cinematic Image Column */}
            <motion.div
              variants={fadeUp}
              custom={1}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              className="relative"
            >
              {/* Icon fallback or cinematic image */}
              <div className="aspect-[4/5] md:aspect-square rounded-[40px] overflow-hidden bg-muted relative shadow-luxury">
                <img
                  src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=1000&h=1000&fit=crop&q=90"
                  alt="ReLuxe Vintage Selection"
                  className="w-full h-full object-cover grayscale-[20%] hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Visual accent at bottom */}
                <div className="absolute bottom-10 left-10 right-10 flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                    <span className="font-body text-[10px] font-bold tracking-[0.4em] text-white/70 uppercase">{t('home.about.image_badge')}</span>
                  </div>
                  <h3 className="font-serif text-3xl font-light italic text-white leading-tight">{t('home.about.image_title')}</h3>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────── HOW IT WORKS ─────────────────────────────── */}
      <section className="py-24 md:py-32 bg-muted/30 border-y border-secondary/10 overflow-hidden">
        <div className="container px-4 max-w-5xl mx-auto">
          {/* Heading */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <p className="font-body text-[10px] font-bold uppercase tracking-[0.45em] text-secondary mb-5">
              {t('home.how_it_works.subtitle')}
            </p>
            <h2 className="font-serif text-4xl md:text-6xl font-light italic mb-4 text-foreground">
              {t('home.how_it_works.title')}
            </h2>
            <div className="gold-line max-w-[80px] mx-auto mt-4 opacity-50" />
          </motion.div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Big steps */}
            {steps.slice(0, 3).map((step, i) => (
              <motion.div
                key={step.num}
                variants={fadeUp}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-40px' }}
                className="group relative bg-background rounded-2xl p-8 border border-secondary/10 hover:border-secondary/30 card-hover shadow-luxury"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                    <step.icon size={22} className="text-secondary" />
                  </div>
                  <span className="font-serif text-5xl font-light text-secondary/15 leading-none">{step.num}</span>
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3 text-foreground">{step.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Bottom 2 steps centered */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 max-w-2xl mx-auto">
            {steps.slice(3).map((step, i) => (
              <motion.div
                key={step.num}
                variants={fadeUp}
                custom={i + 3}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-40px' }}
                className="group relative bg-background rounded-2xl p-8 border border-secondary/10 hover:border-secondary/30 card-hover shadow-luxury"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                    <step.icon size={22} className="text-secondary" />
                  </div>
                  <span className="font-serif text-5xl font-light text-secondary/15 leading-none">{step.num}</span>
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3 text-foreground">{step.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────── FEATURED PRODUCTS ─────────────────────────────── */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container px-4">
          {/* Header */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6"
          >
            <div>
              <p className="font-body text-[10px] font-bold uppercase tracking-[0.45em] text-secondary mb-4">
                {t('home.featured.subtitle')}
              </p>
              <h2 className="font-serif text-4xl md:text-6xl font-light italic text-foreground leading-tight">
                {t('home.featured.title')}
              </h2>
            </div>
            <Link
              to="/catalogue"
              className="group inline-flex items-center gap-2 font-body text-[11px] font-bold uppercase tracking-widest text-secondary hover:gap-3 transition-all"
            >
              {t('home.featured.explore')}
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          {/* Grid */}
          {featuredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-8">
              {featuredProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          ) : (
            <div className="py-24 text-center">
              <p className="font-serif text-3xl font-light italic text-foreground/25">{t('home.featured.empty')}</p>
            </div>
          )}
        </div>
      </section>

      {/* ─────────────────────────────── CTA SECTION ─────────────────────────────── */}
      <section className="relative py-32 md:py-40 overflow-hidden bg-primary">
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-secondary/10 blur-[120px] pointer-events-none" />

        <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-secondary/50 to-transparent" />

        <div className="container relative z-10 px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-4xl mx-auto"
          >
            <p className="font-body text-[10px] font-bold uppercase tracking-[0.45em] text-secondary mb-8">
              {t('home.cta.subtitle')}
            </p>
            <h2
              className="font-serif font-light text-primary-foreground leading-[0.95] mb-8 text-[clamp(2.8rem,7vw,6rem)]"
              dangerouslySetInnerHTML={{ __html: t('home.cta.title') }}
            />
            <p className="font-body text-base md:text-lg text-primary-foreground/50 mb-12 max-w-xl mx-auto leading-relaxed">
              {t('home.cta.desc')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/catalogue"
                className="group inline-flex items-center justify-center gap-3 h-14 px-10 rounded-full bg-secondary text-white font-body text-[11px] font-bold uppercase tracking-widest hover:bg-secondary/85 transition-all duration-300 shadow-luxury"
              >
                {t('home.cta.catalog_btn')}
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="https://wa.me/212661163771"
                target="_blank"
                rel="noreferrer"
                dir="ltr"
                className="group inline-flex items-center justify-center gap-3 h-14 px-10 rounded-full border border-primary-foreground/20 text-primary-foreground font-body text-[11px] font-bold uppercase tracking-widest hover:bg-[#25D366] hover:border-[#25D366] hover:text-white transition-all duration-300"
              >
                <Phone size={15} />
                {t('home.cta.whatsapp')}
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex items-center justify-center gap-8 mt-16 flex-wrap">
              {[
                { icon: ShieldCheck, label: t('home.cta.badges.authentic') },
                { icon: Truck, label: t('home.cta.badges.delivery') },
                { icon: CheckCircle2, label: t('home.cta.badges.cod') },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-primary-foreground/30">
                  <Icon size={14} />
                  <span className="font-body text-[10px] uppercase tracking-widest">{label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
