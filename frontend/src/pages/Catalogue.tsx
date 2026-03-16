import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '@/components/common/ProductCard';
import { useProducts } from '@/contexts/ProductContext';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Catalogue = () => {
  const { t } = useTranslation();
  const { products, categories } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || '';
  const [sortBy, setSortBy] = useState<'newest' | 'price-asc' | 'price-desc'>('newest');
  const [sortOpen, setSortOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = [...products];
    if (activeCategory) {
      const cat = categories.find(c => c.slug === activeCategory.toLowerCase());
      if (cat) list = list.filter(p => p.category_id === cat.id);
    }
    switch (sortBy) {
      case 'price-asc':  list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      default: list.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    }
    return list;
  }, [products, activeCategory, sortBy, categories]);

  const activeCategoryName = useMemo(() => {
    if (!activeCategory) return t('catalog.title_default');
    return categories.find(c => c.slug === activeCategory.toLowerCase())?.name || t('catalog.title_fallback');
  }, [activeCategory, categories, t]);

  const sortLabels: Record<string, string> = {
    newest: t('catalog.sort.newest'),
    'price-asc': t('catalog.sort.price_asc'),
    'price-desc': t('catalog.sort.price_desc'),
  };

  return (
    <div className="bg-background min-h-screen page-enter">
      {/* Header */}
      <section className="relative py-24 overflow-hidden border-b border-secondary/10">
        {/* Background decorative */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[250px] rounded-full bg-secondary/5 blur-[80px]" />
        </div>

        <div className="container px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Eyebrow */}
            <p className="font-body text-[10px] font-bold uppercase tracking-[0.5em] text-secondary mb-5">
              {t('catalog.eyebrow')}
            </p>

            {/* Title */}
            <h1 className="font-serif text-5xl md:text-8xl font-light italic mb-8 text-foreground">
              {activeCategoryName}
            </h1>

            {/* Gold divider */}
            <div className="gold-line max-w-[120px] mx-auto mb-10 opacity-60" />
          </motion.div>

          {/* Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8 max-w-3xl mx-auto">
            <button
              onClick={() => setSearchParams({})}
              className={`relative font-body text-[11px] font-semibold uppercase tracking-widest px-6 h-9 rounded-full border transition-all duration-300 ${
                !activeCategory
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'border-border text-muted-foreground hover:border-secondary/50 hover:text-foreground'
              }`}
            >
              {t('catalog.all')}
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSearchParams({ category: cat.slug })}
                className={`relative font-body text-[11px] font-semibold uppercase tracking-widest px-6 h-9 rounded-full border transition-all duration-300 ${
                  activeCategory === cat.slug
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'border-border text-muted-foreground hover:border-secondary/50 hover:text-foreground'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16">
        <div className="container px-4">
          {/* Toolbar */}
          <div className="flex items-center justify-between mb-10 pb-4 border-b border-secondary/10">
            <p className="font-body text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              {t('catalog.items_count', { count: filtered.length })}
            </p>

            {/* Sort Button */}
            <div className="relative">
              <button
                onClick={() => setSortOpen(!sortOpen)}
                className="flex items-center gap-2 font-body text-[11px] font-semibold uppercase tracking-widest text-muted-foreground hover:text-secondary transition-colors border border-border hover:border-secondary/40 rounded-full px-4 py-2"
              >
                <SlidersHorizontal size={12} />
                {sortLabels[sortBy]}
              </button>
              <AnimatePresence>
                {sortOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    className="absolute right-0 top-full mt-2 bg-background border border-secondary/15 rounded-2xl shadow-luxury p-2 z-20 min-w-[180px]"
                  >
                    {Object.entries(sortLabels).map(([key, label]) => (
                      <button
                        key={key}
                        onClick={() => { setSortBy(key as typeof sortBy); setSortOpen(false); }}
                        className={`w-full text-left font-body text-[11px] uppercase tracking-widest px-4 py-3 rounded-xl transition-colors hover:bg-secondary/10 hover:text-secondary ${sortBy === key ? 'text-secondary font-bold bg-secondary/5' : 'text-muted-foreground'}`}
                      >
                        {label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Product Grid */}
          <AnimatePresence mode="wait">
            {filtered.length > 0 ? (
              <motion.div
                key={activeCategory + sortBy}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-8"
              >
                {filtered.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-40 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl">✦</span>
                </div>
                <p className="font-serif text-3xl font-light italic text-foreground/30 mb-3">{t('catalog.empty.title')}</p>
                <p className="font-body text-sm text-muted-foreground">
                  {t('catalog.empty.desc')}
                </p>
                <button
                  onClick={() => setSearchParams({})}
                  className="mt-8 font-body text-[11px] font-bold uppercase tracking-widest text-secondary border border-secondary/40 hover:border-secondary hover:bg-secondary/5 rounded-full px-8 py-3 transition-all"
                >
                  {t('catalog.empty.btn')}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
};

export default Catalogue;
