import { Triangle } from "lucide-react";
import { useTranslation } from 'react-i18next';

const Banner = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === 'rtl';

  const items = [
    t('nav.marquee.unique_pieces'),
    t('nav.marquee.no_restock'),
    t('nav.marquee.cod'),
    t('nav.marquee.free_shipping'),
  ];

  const content = (
    <div className="marquee-content py-[9px]" aria-hidden="true">
      {[...items, ...items].map((item, idx) => (
        <div key={idx} className="flex items-center gap-4 flex-shrink-0">
          <Triangle
            size={9}
            className={`fill-white/70 text-white/70 ${isRtl ? '-rotate-90' : 'rotate-90'}`}
          />
          <span className="font-body text-[10px] font-semibold uppercase tracking-[0.28em] text-white whitespace-nowrap">
            {item}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div
      className="bg-secondary overflow-hidden whitespace-nowrap marquee"
      role="marquee"
      aria-label="Information banner"
    >
      {content}
      {content}
    </div>
  );
};

export default Banner;
