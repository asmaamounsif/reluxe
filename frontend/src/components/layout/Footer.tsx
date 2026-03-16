import { Link } from 'react-router-dom';
import { Instagram, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-primary text-primary-foreground relative overflow-hidden">
      {/* Subtle gold gradient accent */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-secondary to-transparent opacity-60" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-secondary/5 blur-[80px] pointer-events-none" />

      <div className="container relative z-10 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">

          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link to="/" className="flex flex-col leading-none mb-6 group" aria-label="ReLuxe">
              <span className="font-serif text-3xl tracking-[0.2em] uppercase leading-none text-primary-foreground group-hover:text-secondary transition-colors">
                Re<span className="text-secondary">Luxe</span>
              </span>
              <span className="font-body text-[9px] uppercase tracking-[0.25em] text-primary-foreground/50 mt-2">
                {t('common.premium_vintage')}
              </span>
            </Link>
            <p className="font-body text-sm text-primary-foreground/60 leading-relaxed max-w-xs mb-8">
              {t('footer.desc')}
            </p>
            {/* Contact Info */}
            <div className="space-y-3">
              <a href="tel:+212661163771" className="flex items-center gap-3 text-primary-foreground/60 hover:text-secondary transition-colors group" dir="ltr">
                <Phone size={14} className="flex-shrink-0" />
                <span className="font-body text-sm">+212 661-163771</span>
              </a>
              <div className="flex items-center gap-3 text-primary-foreground/60">
                <MapPin size={14} className="flex-shrink-0" />
                <span className="font-body text-sm">{t('footer.location')}</span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h4 className="font-body text-[10px] font-bold uppercase tracking-[0.3em] text-secondary mb-6">
              {t('footer.nav_title')}
            </h4>
            <div className="flex flex-col gap-3">
              {[
                { to: '/catalogue', label: t('footer.catalog') },
                { to: '/drops', label: t('footer.drops') },
                { to: '/commandes', label: t('footer.orders') },
              ].map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="group flex items-center gap-2 font-body text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
                >
                  <span className="w-0 group-hover:w-3 h-px bg-secondary transition-all duration-300" />
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Social */}
          <div className="md:col-span-4">
            <h4 className="font-body text-[10px] font-bold uppercase tracking-[0.3em] text-secondary mb-6">
              {t('footer.follow')}
            </h4>
            <a
              href="https://www.instagram.com/sb_outlet_dv/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 bg-white/5 hover:bg-secondary/20 border border-white/10 hover:border-secondary/40 rounded-2xl px-5 py-3.5 transition-all duration-300"
              dir="ltr"
            >
              <Instagram size={18} className="text-secondary" />
              <span className="font-body text-sm text-primary-foreground/80 group-hover:text-primary-foreground transition-colors">
                @sb_outlet_dv
              </span>
              <ArrowUpRight size={14} className="text-secondary opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
            </a>
            <p className="font-body text-xs text-primary-foreground/40 mt-6 leading-relaxed">
              {t('footer.delivery_info')}
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="gold-line opacity-20 mt-14 mb-8" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] font-body text-primary-foreground/30 uppercase tracking-[0.2em]">
          <p>{t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
