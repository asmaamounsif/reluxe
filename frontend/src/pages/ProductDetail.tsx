import { useParams, Link } from 'react-router-dom';
import { useProducts } from '@/contexts/ProductContext';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { ShoppingBag, ArrowLeft, Phone, ShieldCheck, Truck, Instagram, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const ProductDetail = () => {
  const { id } = useParams();
  const { addItem } = useCart();
  const { getProduct } = useProducts();
  const { t } = useTranslation();
  const product = id ? getProduct(id) : undefined;

  if (!product) {
    return (
      <div className="container py-40 text-center page-enter">
        <Sparkles className="h-12 w-12 text-secondary/30 mx-auto mb-6" />
        <h2 className="font-serif text-3xl font-light italic text-foreground/40 uppercase tracking-widest mb-8">
          {t('product_detail.not_found_title')}
        </h2>
        <Button asChild variant="ghost" className="rounded-full border border-secondary/20 px-8 h-12 font-body font-bold uppercase tracking-widest text-[10px] hover:bg-secondary/5 text-secondary">
          <Link to="/catalogue"><ArrowLeft className="mr-2 h-4 w-4 rtl:ml-2 rtl:mr-0 rtl:rotate-180" /> {t('product_detail.return_catalog')}</Link>
        </Button>
      </div>
    );
  }

  const isSold = product.status === 'sold';

  return (
    <div className="bg-background min-h-screen page-enter">
      <div className="container py-12 px-4">
        <Button asChild variant="ghost" className="mb-12 group hover:text-secondary h-auto p-0 font-body font-bold tracking-[0.2em] text-[10px] uppercase transition-colors">
          <Link to="/catalogue" className="flex items-center gap-2">
            <ArrowLeft size={14} className="transition-transform group-hover:ltr:-translate-x-1 group-hover:rtl:translate-x-1 rtl:rotate-180" />
            {t('product_detail.return_catalog')}
          </Link>
        </Button>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 max-w-7xl mx-auto">
          {/* Gallery */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="sticky top-32 space-y-4">
              <div className="relative overflow-hidden rounded-3xl aspect-[4/5] bg-muted shadow-luxury group">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className={`h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110 ${isSold ? 'opacity-40 grayscale blur-[1px]' : ''}`}
                />
                
                {/* Float badges */}
                <div className="absolute top-6 left-6 flex flex-col gap-2.5">
                  {isSold ? (
                    <span className="bg-black/80 backdrop-blur-md text-white text-[9px] h-7 px-4 flex items-center uppercase tracking-[0.25em] font-bold rounded-full">
                      {t('product_detail.archived')}
                    </span>
                  ) : (
                    <span className="bg-secondary/90 backdrop-blur-md text-white text-[9px] h-7 px-4 flex items-center uppercase tracking-[0.25em] font-bold rounded-full">
                      {t('product_detail.unique_piece')}
                    </span>
                  )}
                  {product.original_price && !isSold && (
                    <span className="bg-white/95 text-black text-[9px] h-7 px-4 flex items-center uppercase tracking-[0.1em] font-black rounded-full shadow-sm">
                      -{Math.round((1 - product.price / product.original_price) * 100)}% {t('product_detail.selection')}
                    </span>
                  )}
                </div>

                {isSold && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-serif italic text-4xl text-black/20 ltr:rotate-[-15deg] rtl:rotate-[15deg] tracking-[0.2em]">{t('product_detail.sold_out')}</span>
                  </div>
                )}
              </div>
              
              {/* Optional secondary images grid if needed in future */}
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((img, i) => (
                  <div key={i} className="aspect-square rounded-xl overflow-hidden bg-muted border border-black/5">
                     <img src={img} className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity cursor-pointer" alt="" />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col py-2"
          >
            <div className="mb-12 border-b border-secondary/10 pb-10">
              <div className="flex items-center gap-3 mb-4">
                 <span className="font-body text-[11px] font-bold uppercase tracking-[0.4em] text-secondary">
                   {product.brand}
                 </span>
                 <span className="w-1.5 h-1.5 rounded-full bg-secondary/30" />
                 <span className="font-body text-[10px] text-muted-foreground uppercase tracking-widest">{t('product_detail.premium_collection')}</span>
              </div>
              <h1 className="font-serif text-4xl md:text-7xl font-light italic leading-[1.1] mb-8 text-foreground">
                {product.name}
              </h1>
              
              <div className="flex items-baseline gap-5">
                <span className="font-body text-4xl font-bold text-foreground">{product.price} {t('common.currency')}</span>
                {product.original_price && (
                  <span className="text-xl text-muted-foreground/40 line-through font-light italic">{product.original_price} {t('common.currency')}</span>
                )}
              </div>
            </div>

            {/* Attributes */}
            <div className="space-y-1 mb-12">
              {[
                { label: t('product_detail.attributes.size'), value: product.size },
                { label: t('product_detail.attributes.condition'), value: t('product_detail.attributes.condition_value') },
                { label: t('product_detail.attributes.material'), value: t('product_detail.attributes.material_value') },
              ].map((attr, idx) => (
                <div key={idx} className="flex justify-between items-center py-5 border-b border-black/[0.03]">
                  <span className="font-body text-[10px] font-bold text-foreground/40 uppercase tracking-[0.25em]">{attr.label}</span>
                  <span className="font-body text-sm font-semibold text-foreground bg-secondary/5 px-4 py-1.5 rounded-full ring-1 ring-secondary/10">{attr.value}</span>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="mb-14">
               <h3 className="font-body text-[11px] font-bold uppercase tracking-[0.3em] text-secondary mb-4 underline underline-offset-8 decoration-secondary/30">
                 {t('product_detail.curator_notes')}
               </h3>
               <p className="font-body text-base text-muted-foreground leading-relaxed italic">
                 "{product.description}"
               </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-4 mb-16">
              <Button
                size="lg"
                className={`h-16 rounded-full text-[11px] font-bold uppercase tracking-[0.3em] transition-all shadow-luxury gap-3 ${isSold ? 'bg-muted text-muted-foreground' : 'bg-primary text-primary-foreground hover:scale-[1.02] active:scale-[0.98]'}`}
                disabled={isSold}
                onClick={() => addItem(product)}
              >
                <ShoppingBag size={18} />
                {isSold ? t('product_detail.actions.already_adopted') : t('product_detail.actions.grab_piece')}
              </Button>
              
              <Button asChild variant="outline" size="lg" className="h-16 rounded-full border-secondary/20 hover:bg-secondary/5 text-[11px] font-bold uppercase tracking-[0.3em] gap-3 text-secondary">
                <a href={`https://wa.me/212661163771?text=${encodeURIComponent(t('product_detail.actions.order_msg', { name: product.name, id: product.id }))}`} target="_blank" rel="noreferrer" dir="ltr">
                  <Phone size={18} /> {t('product_detail.actions.order_whatsapp')}
                </a>
              </Button>
            </div>

            {/* Trust footer */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 py-10 border-t border-secondary/10">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-secondary/5 flex items-center justify-center text-secondary shrink-0">
                  <Truck size={20} />
                </div>
                <div>
                  <h4 className="font-body text-[10px] font-bold uppercase tracking-widest mb-1">{t('product_detail.badges.delivery_title')}</h4>
                  <p className="font-body text-[11px] text-muted-foreground">{t('product_detail.badges.delivery_desc')}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-secondary/5 flex items-center justify-center text-secondary shrink-0">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h4 className="font-body text-[10px] font-bold uppercase tracking-widest mb-1">{t('product_detail.badges.payment_title')}</h4>
                  <p className="font-body text-[11px] text-muted-foreground">{t('product_detail.badges.payment_desc')}</p>
                </div>
              </div>
            </div>

            {/* Social Proof */}
            <div className="mt-8 flex items-center justify-center gap-4 py-6 bg-muted/30 rounded-3xl border border-black/5">
               <Instagram size={14} className="text-secondary" />
               <span className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground ltr:text-left rtl:text-right">
                 {t('product_detail.social_proof')}
               </span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
