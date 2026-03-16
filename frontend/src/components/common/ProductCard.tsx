import { Product } from '@/types';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { Button } from '@/components/ui/button';
import { ShoppingBag, Eye, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface ProductCardProps {
  product: Product;
  index?: number;
}

const ProductCard = ({ product, index = 0 }: ProductCardProps) => {
  const { t } = useTranslation();
  const { addItem } = useCart();
  const { toggleFavorite, isFavorite } = useWishlist();
  const isSold = product.status === 'sold';
  const [hovered, setHovered] = useState(false);
  const activeFavorite = isFavorite(product.id);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: Math.min(index * 0.06, 0.3), duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col h-full"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image Container */}
      <Link
        to={`/produit/${product.id}`}
        className="block relative overflow-hidden rounded-2xl aspect-[3/4] bg-muted"
        tabIndex={isSold ? -1 : 0}
        aria-label={t('product.see_product', { name: product.name })}
      >
        <motion.img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          animate={{ scale: hovered ? 1.07 : 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className={`h-full w-full object-cover transition-all duration-700 ${isSold ? 'opacity-35 grayscale' : ''}`}
        />

        {/* Gradient Overlay on Hover */}
        <AnimatePresence>
          {hovered && !isSold && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"
            />
          )}
        </AnimatePresence>

        {/* Status Badge */}
        <div className="absolute top-3 left-3 z-10">
          {isSold ? (
            <span className="inline-flex items-center bg-black/80 backdrop-blur-sm text-white text-[9px] h-6 px-3 uppercase tracking-[0.2em] font-semibold rounded-full font-body">
              {t('product.sold')}
            </span>
          ) : (
            <span className="inline-flex items-center bg-secondary/90 backdrop-blur-sm text-white text-[9px] h-6 px-3 uppercase tracking-[0.2em] font-semibold rounded-full font-body">
              {t('product.unique')}
            </span>
          )}
        </div>

        {/* Favorite Button */}
        {!isSold && (
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleFavorite(product);
            }}
            className="absolute top-3 right-3 z-20 p-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-[#A8735F] transition-all duration-300 group/fav"
            aria-label={activeFavorite ? t('product.fav_remove') : t('product.fav_add')}
          >
            <Heart 
              size={16} 
              className={`transition-all duration-300 ${activeFavorite ? 'fill-[#A8735F] text-[#A8735F]' : 'group-hover/fav:scale-110'}`} 
            />
          </button>
        )}

        {/* Hover Actions */}
        <AnimatePresence>
          {hovered && !isSold && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.25 }}
              className="absolute bottom-4 left-0 right-0 z-10 flex items-center gap-2 px-4"
            >
              <Button
                onClick={(e) => { e.preventDefault(); addItem(product); }}
                className="flex-1 h-10 rounded-full bg-white text-black hover:bg-secondary hover:text-white font-body text-[10px] font-bold uppercase tracking-widest transition-all duration-300 gap-2 shadow-lg"
              >
                <ShoppingBag size={14} />
                {t('product.add')}
              </Button>
              <Link
                to={`/produit/${product.id}`}
                className="flex items-center justify-center h-10 w-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white hover:bg-white hover:text-black transition-all duration-300"
              >
                <Eye size={14} />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sold Overlay */}
        {isSold && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-serif italic text-xl text-black/25 ltr:rotate-[-12deg] rtl:rotate-[12deg] tracking-widest font-normal pointer-events-none select-none">
              {t('product.archived')}
            </span>
          </div>
        )}
      </Link>

      {/* Info Section */}
      <div className="pt-4 pb-2 px-1 flex flex-col">
        <p className="font-body text-[9px] text-secondary font-bold uppercase tracking-[0.3em] mb-1">
          {product.brand}
        </p>
        <Link to={`/produit/${product.id}`} className="block hover:text-secondary transition-colors">
          <h3 className="font-serif text-base font-semibold leading-snug mb-2 line-clamp-2 text-foreground">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-2.5">
          <p className="font-body text-sm font-bold text-foreground">{product.price} {t('common.currency')}</p>
          {product.original_price && (
            <p className="font-body text-xs text-muted-foreground/60 line-through">{product.original_price} {t('common.currency')}</p>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export default ProductCard;
