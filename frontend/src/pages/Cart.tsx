import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, ShieldCheck, Truck } from 'lucide-react';
import { mockSettings } from '@/data/mock';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const Cart = () => {
  const { items, removeItem, totalPrice } = useCart();
  const { t } = useTranslation();

  if (items.length === 0) {
    return (
      <div className="container py-32 text-center page-enter">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           className="max-w-md mx-auto"
        >
          <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-8 text-secondary">
            <ShoppingBag size={32} />
          </div>
          <h1 className="font-serif text-4xl mb-4 text-foreground italic">{t('cart.empty')}</h1>
          <p className="font-body text-sm text-muted-foreground mb-10 leading-relaxed">
            {t('cart.empty_desc')}
          </p>
          <Button asChild className="rounded-full px-12 h-14 bg-primary text-white font-body text-[11px] font-bold uppercase tracking-widest hover:scale-105 transition-transform shadow-luxury">
            <Link to="/catalogue">{t('cart.browse')}</Link>
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen page-enter">
      <div className="container py-12 md:py-20 max-w-5xl px-4">
        
        <header className="mb-16 border-b border-secondary/10 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
           <div>
             <p className="font-body text-[10px] font-bold uppercase tracking-[0.4em] text-secondary mb-3">{t('cart.selection')}</p>
             <h1 className="font-serif text-5xl md:text-7xl italic font-light text-foreground">{t('cart.title')}</h1>
           </div>
           <p className="font-body text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
             {t('cart.items_selected', { count: items.length })}
           </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* List */}
          <div className="lg:col-span-7 space-y-6">
            <AnimatePresence mode="popLayout">
              {items.map((item, idx) => (
                <motion.div 
                  key={item.product.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: idx * 0.05 }}
                  className="group flex gap-6 p-5 rounded-2xl bg-card border border-secondary/10 hover:border-secondary/25 transition-all card-hover shadow-sm"
                >
                  <Link to={`/produit/${item.product.id}`} className="block w-24 md:w-32 aspect-[3/4] rounded-xl overflow-hidden shrink-0 bg-muted">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </Link>
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-2">
                         <p className="font-body text-[10px] text-secondary font-bold uppercase tracking-[0.2em]">{item.product.brand}</p>
                         <button 
                           onClick={() => removeItem(item.product.id)}
                           className="text-muted-foreground/40 hover:text-red-500 transition-colors"
                           aria-label={t('cart.remove')}
                         >
                           <Trash2 size={16} />
                         </button>
                      </div>
                      <Link to={`/produit/${item.product.id}`} className="hover:text-secondary transition-colors">
                        <h3 className="font-serif text-xl font-semibold mb-2 leading-tight">{item.product.name}</h3>
                      </Link>
                      <p className="font-body text-[11px] text-muted-foreground uppercase tracking-widest">{t('cart.size')} {item.product.size}</p>
                    </div>
                    <p className="font-body text-lg font-bold text-foreground mt-4">{item.product.price} {t('common.currency')}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Reassurance */}
            <div className="pt-10 grid grid-cols-2 gap-6 opacity-60">
               <div className="flex items-center gap-3">
                  <Truck size={16} className="text-secondary" />
                  <span className="font-body text-[10px] font-bold uppercase tracking-widest">{t('cart.badges.fast_delivery')}</span>
               </div>
               <div className="flex items-center gap-3">
                  <ShieldCheck size={16} className="text-secondary" />
                  <span className="font-body text-[10px] font-bold uppercase tracking-widest">{t('cart.badges.authenticity')}</span>
               </div>
            </div>
          </div>

          {/* Checkout Summary */}
          <div className="lg:col-span-5">
            <div className="sticky top-32 p-8 rounded-3xl bg-secondary/5 border border-secondary/10 shadow-luxury">
              <h2 className="font-serif text-2xl font-semibold mb-8 text-foreground pb-4 border-b border-black/[0.05]">{t('cart.summary')}</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center font-body text-sm">
                  <span className="text-muted-foreground uppercase tracking-widest text-[10px] font-bold">{t('cart.subtotal')}</span>
                  <span className="font-semibold">{totalPrice} {t('common.currency')}</span>
                </div>
                <div className="flex justify-between items-center font-body text-sm">
                  <span className="text-muted-foreground uppercase tracking-widest text-[10px] font-bold">{t('cart.delivery_est')}</span>
                  <span className="text-secondary font-bold text-[11px] uppercase tracking-widest italic">{mockSettings.delivery_fee === 0 ? t('cart.free_delivery') : `${mockSettings.delivery_fee} ${t('common.currency')}`}</span>
                </div>
                <div className="border-t border-black/[0.05] pt-6 flex justify-between items-end">
                  <span className="font-serif text-3xl font-light italic">{t('cart.total')}</span>
                  <div className="text-right">
                     <span className="block font-body text-3xl font-black text-foreground">{totalPrice + mockSettings.delivery_fee} {t('common.currency')}</span>
                     <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-[0.3em]">{t('cart.tax_included')}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Button asChild size="lg" className="w-full h-16 rounded-full bg-primary text-white hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl font-body text-xs font-bold uppercase tracking-[0.3em] gap-3">
                  <Link to="/checkout">{t('cart.checkout_btn')} <ArrowRight size={18} className="rtl:rotate-180" /></Link>
                </Button>
                <Link to="/catalogue" className="block text-center py-2 font-body text-[11px] font-bold text-muted-foreground hover:text-secondary uppercase tracking-[0.2em] transition-colors">
                  {t('cart.continue_shopping')}
                </Link>
              </div>

              {/* Secure badge */}
              <div className="mt-8 flex items-center justify-center gap-2 text-muted-foreground/40">
                <ShieldCheck size={14} />
                <span className="text-[9px] font-bold uppercase tracking-[0.2em]">{t('cart.badges.secure')}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Cart;
