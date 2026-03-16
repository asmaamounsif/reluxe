import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle,
} from "@/components/ui/sheet";
import { useWishlist } from "@/contexts/WishlistContext";
import { useTranslation } from "react-i18next";
import { Trash2, ShoppingBag, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface WishlistDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const WishlistDrawer = ({ open, onOpenChange }: WishlistDrawerProps) => {
  const { favorites, removeFromFavorites } = useWishlist();
  const { t, i18n } = useTranslation();
  const isRTL = i18n.dir() === 'rtl';

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent 
        side={isRTL ? "left" : "right"} 
        className="w-full sm:max-w-md bg-background/95 backdrop-blur-xl border-secondary/15 p-0 flex flex-col"
      >
        <SheetHeader className="p-6 border-b border-secondary/10">
          <SheetTitle className="font-serif text-2xl tracking-wider flex items-center gap-3">
            <Heart size={20} className="fill-[#A8735F] text-[#A8735F]" />
            {t('wishlist.title')}
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
          <AnimatePresence initial={false}>
            {favorites.length > 0 ? (
              <div className="space-y-6">
                {favorites.map((product) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                    animate={{ opacity: 1, height: "auto", marginBottom: 24 }}
                    exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="flex gap-4 group"
                  >
                    <div className="w-20 h-24 rounded-xl overflow-hidden bg-muted flex-shrink-0">
                      <img 
                        src={product.images[0]} 
                        alt={product.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="font-serif text-sm font-semibold text-foreground tracking-wide line-clamp-1">
                            {product.name}
                          </h4>
                          <button 
                            onClick={() => removeFromFavorites(product.id)}
                            className="text-muted-foreground hover:text-destructive transition-colors"
                            aria-label={t('wishlist.remove')}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <p className="font-body text-[10px] uppercase tracking-widest text-muted-foreground mt-1">
                          {product.brand}
                        </p>
                        <p className="font-body text-xs font-bold text-[#A8735F] mt-2">
                          {product.price} {t('common.currency')}
                        </p>
                      </div>
                      
                      <Link 
                        to={`/produit/${product.id}`}
                        onClick={() => onOpenChange(false)}
                        className="font-body text-[9px] font-bold uppercase tracking-[0.2em] text-foreground/40 hover:text-[#A8735F] transition-colors flex items-center gap-2"
                      >
                        <ShoppingBag size={12} />
                        {t('wishlist.view_product')}
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20">
                <div className="w-16 h-16 rounded-full bg-[#A8735F]/5 flex items-center justify-center mb-2">
                  <Heart size={32} className="text-[#A8735F]/20" />
                </div>
                <h3 className="font-serif text-xl text-foreground/80">{t('wishlist.empty')}</h3>
                <p className="font-body text-xs text-muted-foreground max-w-[200px] leading-relaxed">
                  {t('wishlist.add_hint')}
                </p>
                <Button 
                  variant="outline" 
                  onClick={() => onOpenChange(false)}
                  className="mt-6 rounded-full border-[#A8735F]/20 text-[#A8735F] hover:bg-[#A8735F]/10 px-8"
                  asChild
                >
                  <Link to="/catalogue">{t('home.feature_grid.view_all')}</Link>
                </Button>
              </div>
            )}
          </AnimatePresence>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default WishlistDrawer;
