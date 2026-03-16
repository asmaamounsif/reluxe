import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Instagram, Globe, Heart, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import WishlistDrawer from './WishlistDrawer';



const Navbar = () => {
  const { totalItems } = useCart();
  const { totalFavorites } = useWishlist();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t, i18n } = useTranslation();
  const location = useLocation();

  useEffect(() => {
    document.documentElement.dir = i18n.dir();
    document.documentElement.lang = i18n.language;
  }, [i18n, i18n.language]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // close mobile on route change
  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const links = [
    { to: '/', label: t('nav.home') },
    { to: '/catalogue', label: t('nav.collections') },
    { to: '/catalogue?category=homme', label: t('nav.men') },
    { to: '/catalogue?category=femme', label: t('nav.women') },
    { to: '/catalogue?category=enfant', label: t('nav.kids') },
    { to: '/catalogue?category=accessoires', label: t('nav.accessories') },
  ];

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-background/95 backdrop-blur-xl shadow-luxury border-b border-secondary/10' : 'bg-background/80 backdrop-blur-md border-b border-black/5'}`}>
      <div className="container flex h-[72px] items-center justify-between gap-4">

        {/* Logo */}
        <div className="flex-1 flex items-center">
          <Link to="/" className="flex items-center gap-3 group" aria-label="ReLuxe Home">
            <div className="relative w-10 h-10 md:w-12 md:h-12 overflow-hidden rounded-full ring-1 ring-secondary/40 group-hover:ring-secondary transition-all duration-300 flex-shrink-0">
              <img
                src="/reluxe-logo.jpg"
                alt="ReLuxe Logo"
                className="w-full h-full object-cover object-center scale-110 group-hover:scale-125 transition-transform duration-700"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-serif font-semibold text-xl md:text-2xl tracking-[0.18em] uppercase text-primary leading-none">
                Re<span className="text-secondary">Luxe</span>
              </span>
              <span className="font-body text-[8px] uppercase tracking-[0.22em] text-muted-foreground mt-[3px]">
                {t('common.premium_vintage')}
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-7">
          {links.map(l => (
            <Link
              key={l.to}
              to={l.to}
              className="relative font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground transition-colors group"
            >
              {l.label}
              <span className="absolute -bottom-0.5 left-0 h-[1.5px] w-0 bg-secondary group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </div>

        {/* Right: Actions */}
        <div className="flex-1 flex items-center justify-end gap-1 md:gap-2">
          {/* Tracking */}
          <Link
            to="/commandes"
            className="hidden md:flex items-center gap-1.5 font-body text-[10px] font-bold uppercase tracking-widest text-muted-foreground border border-secondary/30 hover:border-secondary hover:text-secondary transition-all rounded-full px-4 py-1.5"
          >
            {t('nav.tracking')}
          </Link>

          {/* Language Selector + Admin */}
          <div className="relative flex items-center gap-1">
            {/* Admin */}
            <Link
              to="/login"
              className="hidden md:inline-flex items-center gap-1.5 font-body text-[10px] font-bold uppercase tracking-widest text-muted-foreground border border-secondary/30 hover:border-secondary hover:text-secondary transition-all rounded-full px-3 py-1.5"
            >
              Admin
            </Link>

            {/* Language Selector Dropdown */}
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-2 p-2 rounded-full hover:bg-secondary/10 text-muted-foreground hover:text-secondary transition-all"
              aria-label="Select Language"
            >
              <Globe size={19} />
              <span className="font-body text-[11px] font-black uppercase tracking-widest hidden md:block">
                {i18n.language}
              </span>
            </button>

            <AnimatePresence>
              {langOpen && (
                <>
                  {/* Invisible backdrop to close dropdown */}
                  <div className="fixed inset-0 z-10" onClick={() => setLangOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 10, rotateX: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 10 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute ltr:right-0 rtl:left-0 mt-3 w-40 bg-card border border-secondary/20 shadow-luxury rounded-2xl overflow-hidden z-20"
                  >
                    <div className="p-1.5 flex flex-col gap-0.5">
                      {(['fr', 'en', 'ar'] as const).map((lng) => (
                        <button
                          key={lng}
                          onClick={() => {
                            i18n.changeLanguage(lng);
                            setLangOpen(false);
                          }}
                          className={`w-full px-4 py-2.5 rounded-xl text-start font-body text-[10px] font-bold uppercase tracking-widest hover:bg-secondary/10 transition-all flex items-center justify-between group ${
                            i18n.language === lng ? 'text-secondary bg-secondary/5' : 'text-muted-foreground'
                          }`}
                        >
                          <span>{lng === 'fr' ? 'Français' : lng === 'en' ? 'English' : 'العربية'}</span>
                          {i18n.language === lng ? (
                            <motion.div layoutId="activeLang" className="w-1.5 h-1.5 rounded-full bg-secondary" />
                          ) : (
                            <ArrowRight size={10} className="opacity-0 group-hover:opacity-40 ltr:translate-x-0 rtl:rotate-180" />
                          )}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* Heart / Favorites Button */}
          <button
            onClick={() => setWishlistOpen(true)}
            className="relative p-2 rounded-full text-muted-foreground hover:text-secondary hover:bg-secondary/10 transition-all duration-300 group flex items-center justify-center"
            aria-label={t('wishlist.title')}
          >
            <Heart 
              size={19} 
              className={`transition-all duration-300 ${
                totalFavorites > 0 
                  ? 'fill-[#A8735F] text-[#A8735F] scale-110' 
                  : 'group-hover:scale-110'
              }`} 
              style={{ color: totalFavorites > 0 ? '#A8735F' : undefined }}
            />
            <AnimatePresence>
              {totalFavorites > 0 && (
                <motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#A8735F] text-[8px] font-bold text-white ring-2 ring-background shadow-sm"
                >
                  {totalFavorites}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/sb_outlet_dv/"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:flex text-muted-foreground hover:text-secondary transition-colors p-2 rounded-full hover:bg-secondary/10"
          >
            <Instagram size={18} />
          </a>

          {/* Cart */}
          <Link to="/panier" className="relative flex items-center justify-center p-2 rounded-full hover:bg-secondary/10 transition-colors group">
            <ShoppingBag size={20} className="text-muted-foreground group-hover:text-secondary transition-colors" />
            <AnimatePresence>
              {totalItems > 0 && (
                <motion.span
                  key="badge"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-secondary text-[9px] font-bold text-white"
                >
                  {totalItems}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          {/* Mobile hamburger */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden h-9 w-9 rounded-full hover:bg-secondary/10"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>
      </div>

      {/* Gold accent line */}
      <div className="gold-line w-full opacity-50" />

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden absolute top-full left-0 w-full bg-background/95 backdrop-blur-xl border-b border-secondary/10 lg:hidden z-50 shadow-luxury"
          >
            {/* Brand Title repeated in mobile */}
            <div className="container pt-6 pb-2 flex items-center gap-3 border-b border-secondary/10 mb-2">
              <span className="font-serif text-lg tracking-[0.18em] uppercase">Re<span className="text-secondary">Luxe</span></span>
            </div>

            <div className="container py-4 flex flex-col gap-1">
              {links.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    to={l.to}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between font-serif text-2xl font-light text-foreground hover:text-secondary py-3 border-b border-black/5 transition-colors group"
                  >
                    {l.label}
                    <span className="text-secondary/30 group-hover:text-secondary transition-colors text-base">→</span>
                  </Link>
                </motion.div>
              ))}

              <Link
                to="/commandes"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between font-serif text-2xl font-light text-foreground hover:text-secondary py-3 border-b border-black/5 transition-colors group"
              >
                {t('nav.tracking')}
                <span className="text-secondary/30 group-hover:text-secondary transition-colors text-base">→</span>
              </Link>

              {/* Mobile Wishlist Link */}
              <button
                onClick={() => { setWishlistOpen(true); setMobileOpen(false); }}
                className="flex items-center justify-between font-serif text-2xl font-light text-foreground hover:text-secondary py-3 border-b border-black/5 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  {t('wishlist.title')}
                  {totalFavorites > 0 && <span className="text-[10px] font-bold text-white bg-[#A8735F] px-2 py-0.5 rounded-full">{totalFavorites}</span>}
                </div>
                <Heart size={20} className={totalFavorites > 0 ? "fill-[#A8735F] text-[#A8735F]" : "text-muted-foreground/30"} />
              </button>

              {/* Mobile Language Selection */}
              <div className="grid grid-cols-3 gap-2 pt-6 pb-2 border-t border-secondary/10 mt-4">
                {(['fr', 'en', 'ar'] as const).map(lng => (
                  <button
                    key={lng}
                    onClick={() => { i18n.changeLanguage(lng); setMobileOpen(false); }}
                    className={`flex flex-col items-center gap-1.5 py-3 rounded-2xl transition-all ${
                      i18n.language === lng 
                        ? 'bg-secondary text-white shadow-luxury' 
                        : 'bg-secondary/5 text-muted-foreground'
                    }`}
                  >
                    <span className="font-body text-[10px] font-black uppercase tracking-widest">{lng}</span>
                    <span className="text-[9px] opacity-60">
                      {lng === 'fr' ? 'Français' : lng === 'en' ? 'English' : 'العربية'}
                    </span>
                  </button>
                ))}
              </div>
              
              <div className="flex items-center justify-between pt-6 opacity-60">
                <div className="flex items-center gap-2 text-muted-foreground text-[10px] font-bold uppercase tracking-widest">
                  <Globe size={14} />
                  <span>ReLuxe Morocco</span>
                </div>
                <a href="https://www.instagram.com/sb_outlet_dv/" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-secondary transition-colors p-2">
                  <Instagram size={20} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <WishlistDrawer open={wishlistOpen} onOpenChange={setWishlistOpen} />
    </nav>
  );
};

export default Navbar;
