import { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import { useOrders } from '@/contexts/OrderContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { mockSettings } from '@/data/mock';
import { Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, Truck, Sparkles, Phone } from 'lucide-react';
import { toast } from 'sonner';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const checkoutSchema = (t: any) => z.object({
  name: z.string().trim().min(2, t('checkout.form.name_error')).max(100),
  phone: z.string().trim().regex(/^(0[5-7]\d{8}|\+212[5-7]\d{8})$/, t('checkout.form.phone_error')),
  city: z.string().trim().min(2, t('checkout.form.city_error')).max(100),
  address: z.string().trim().min(5, t('checkout.form.address_error')).max(300),
});

const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const { addOrder } = useOrders();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', phone: '', city: '', address: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (items.length === 0 && !submitted) return <Navigate to="/panier" />;

  const total = totalPrice + mockSettings.delivery_fee;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const payload = { ...form, phone: form.phone.replace(/\s+/g, '') };
    const result = checkoutSchema(t).safeParse(payload);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach(err => {
        if (err.path[0]) fieldErrors[String(err.path[0])] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setIsSubmitting(true);

    const orderItems = items.map(item => ({
      product_id: item.product.id,
      price: Number(item.product.price),
    }));
    
    const newOrder = await addOrder({
      customer_name: form.name,
      customer_phone: form.phone,
      customer_city: form.city,
      customer_address: form.address,
      total_amount: total,
      delivery_fee: mockSettings.delivery_fee,
      status: 'pending',
      items: orderItems,
    });

    setIsSubmitting(false);

    if (newOrder) {
      setSubmitted(true);
      clearCart();
      toast.success(t('checkout.success_msg'));
      setTimeout(() => {
        navigate(`/commandes?phone=${encodeURIComponent(form.phone)}`);
      }, 1500);
    } else {
      toast.error(t('checkout.error_msg'));
    }
  };

  const formatPhone = (val: string) => {
    let cleaned = val.replace(/[^\d+]/g, '');
    if (cleaned.startsWith('+212')) {
      return `+212 ${cleaned.slice(4).replace(/\D/g, '').replace(/(.{2})(?=\d)/g, '$1 ')}`.trim();
    }
    return cleaned.replace(/\D/g, '').replace(/(.{2})(?=\d)/g, '$1 ').trim();
  };

  const updateField = (field: string, value: string) => {
    const finalValue = field === 'phone' ? formatPhone(value) : value;
    setForm(prev => ({ ...prev, [field]: finalValue }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  return (
    <div className="bg-background min-h-screen page-enter">
      <div className="container py-12 md:py-20 max-w-6xl px-4 mx-auto">
        
        <header className="mb-14 text-center">
           <p className="font-body text-[10px] uppercase font-bold tracking-[0.4em] text-secondary mb-4">{t('checkout.subtitle')}</p>
           <h1 className="font-serif text-5xl md:text-7xl italic font-light text-foreground">{t('checkout.title')}</h1>
           <div className="gold-line max-w-[80px] mx-auto mt-8 opacity-50" />
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Form Side */}
          <div className="lg:col-span-12 xl:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-card border border-secondary/15 rounded-[40px] p-8 md:p-12 shadow-luxury"
            >
              <form onSubmit={handleSubmit} className="space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label htmlFor="name" className="font-body text-[10px] uppercase font-bold tracking-widest text-muted-foreground ml-1 rtl:mr-1 rtl:ml-0">{t('checkout.form.name_label')}</Label>
                    <Input id="name" placeholder={t('checkout.form.name_placeholder')} className="h-14 rounded-2xl bg-secondary/5 border-secondary/10 px-6 font-semibold focus:ring-secondary/20" value={form.name} onChange={e => updateField('name', e.target.value)} />
                    <AnimatePresence>
                      {errors.name && (
                        <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="text-[10px] font-bold text-destructive mt-1 uppercase tracking-wider overflow-hidden">
                          {errors.name}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="phone" className="font-body text-[10px] uppercase font-bold tracking-widest text-muted-foreground ml-1 rtl:mr-1 rtl:ml-0">{t('checkout.form.phone_label')}</Label>
                    <Input id="phone" placeholder={t('checkout.form.phone_placeholder')} className="h-14 rounded-2xl bg-secondary/5 border-secondary/10 px-6 font-semibold focus:ring-secondary/20 text-left ltr:text-left rtl:text-right" dir="ltr" value={form.phone} onChange={e => updateField('phone', e.target.value)} />
                    <AnimatePresence>
                      {errors.phone && (
                        <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="text-[10px] font-bold text-destructive mt-1 uppercase tracking-wider overflow-hidden">
                          {errors.phone}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-3">
                    <Label htmlFor="city" className="font-body text-[10px] uppercase font-bold tracking-widest text-muted-foreground ml-1 rtl:mr-1 rtl:ml-0">{t('checkout.form.city_label')}</Label>
                    <Input id="city" placeholder={t('checkout.form.city_placeholder')} className="h-14 rounded-2xl bg-secondary/5 border-secondary/10 px-6 font-semibold focus:ring-secondary/20" value={form.city} onChange={e => updateField('city', e.target.value)} />
                    <AnimatePresence>
                      {errors.city && (
                        <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="text-[10px] font-bold text-destructive mt-1 uppercase tracking-wider overflow-hidden">
                          {errors.city}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="address" className="font-body text-[10px] uppercase font-bold tracking-widest text-muted-foreground ml-1 rtl:mr-1 rtl:ml-0">{t('checkout.form.address_label')}</Label>
                    <Input id="address" placeholder={t('checkout.form.address_placeholder')} className="h-14 rounded-2xl bg-secondary/5 border-secondary/10 px-6 font-semibold focus:ring-secondary/20" value={form.address} onChange={e => updateField('address', e.target.value)} />
                    <AnimatePresence>
                      {errors.address && (
                        <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="text-[10px] font-bold text-destructive mt-1 uppercase tracking-wider overflow-hidden">
                          {errors.address}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-black/[0.05]">
                  <div className="flex items-center gap-4 text-muted-foreground/60">
                    <ShieldCheck size={20} className="text-secondary shrink-0" />
                    <p className="font-body text-[11px] font-bold uppercase tracking-widest leading-relaxed whitespace-pre-line text-left rtl:text-right">{t('checkout.payment_confidential')}</p>
                  </div>
                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="h-16 px-12 rounded-full bg-primary text-primary-foreground font-body text-xs font-bold uppercase tracking-[0.3em] hover:scale-105 active:scale-95 transition-all shadow-luxury min-w-[280px]"
                  >
                    {isSubmitting ? t('checkout.processing') : t('checkout.confirm_btn')}
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>

          {/* Details Side */}
          <div className="lg:col-span-12 xl:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="sticky top-32 space-y-8"
            >
              <div className="bg-secondary/5 border border-secondary/15 rounded-[40px] p-8 md:p-10 shadow-sm">
                <h3 className="font-serif text-2xl mb-8 flex items-center justify-between italic">
                  <span>{t('checkout.summary.title')}</span>
                  <span className="text-sm font-body font-bold not-italic text-secondary bg-secondary/10 px-3 py-1 rounded-full">{items.length}</span>
                </h3>
                
                <div className="space-y-6 mb-8 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                  {items.map(item => (
                    <div key={item.product.id} className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-muted shrink-0 shadow-sm">
                        <img src={item.product.images[0]} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0 pr-4 rtl:pr-0 rtl:pl-4">
                        <p className="font-body text-[9px] text-secondary font-bold uppercase tracking-widest truncate">{item.product.brand}</p>
                        <h4 className="font-body text-sm font-semibold truncate leading-tight">{item.product.name}</h4>
                      </div>
                      <span className="font-body text-sm font-bold shrink-0">{item.product.price} {t('common.currency')}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-4 pt-8 border-t border-black/[0.05]">
                   <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      <span>{t('checkout.summary.subtotal')}</span>
                      <span>{totalPrice} {t('common.currency')}</span>
                   </div>
                   <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      <span>{t('checkout.summary.delivery_est')}</span>
                      <span className="text-secondary italic">{mockSettings.delivery_fee === 0 ? t('checkout.summary.free') : `${mockSettings.delivery_fee} ${t('common.currency')}`}</span>
                   </div>
                   <div className="pt-4 flex justify-between items-end text-foreground">
                      <span className="font-serif text-2xl font-light italic">{t('checkout.summary.total')}</span>
                      <div className="text-right ltr:text-right rtl:text-left">
                         <span className="font-body text-4xl font-black">{total} {t('common.currency')}</span>
                         <span className="block text-[9px] uppercase tracking-[0.3em] font-medium text-muted-foreground mt-1">{t('checkout.summary.payment_method')}</span>
                      </div>
                   </div>
                </div>
              </div>

              {/* Trust Badge Card */}
              <div className="flex items-center gap-5 p-6 bg-white border border-black/5 rounded-3xl">
                 <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                    <Truck size={24} />
                 </div>
                 <div className="flex-1">
                    <p className="font-body text-[10px] font-bold uppercase tracking-widest mb-1">{t('checkout.badges.premium_delivery')}</p>
                    <p className="font-body text-[11px] text-muted-foreground leading-snug">{t('checkout.badges.premium_delivery_desc')}</p>
                 </div>
              </div>
            </motion.div>
          </div>

        </div>

        <div className="mt-12 text-center">
           <Button asChild variant="link" className="font-body text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground hover:text-secondary group">
             <Link to="/panier" className="flex items-center gap-3">
               <ArrowLeft size={14} className="rtl:rotate-180 group-hover:ltr:-translate-x-1 group-hover:rtl:translate-x-1 transition-transform" /> {t('checkout.return_cart')}
             </Link>
           </Button>
        </div>

      </div>
    </div>
  );
};

export default Checkout;
