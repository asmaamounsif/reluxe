import DropCountdown from '@/components/common/DropCountdown';
import { mockDrop } from '@/data/mock';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Bell } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';

const Drops = () => {
  const { t } = useTranslation();
  const [contact, setContact] = useState('');

  const handleNotify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.trim()) return;
    toast.success(t('drops.notify_success'));
    setContact('');
  };

  return (
    <div className="container py-8 md:py-12">
      <div className="mb-8">
        <p className="font-body text-xs uppercase tracking-[0.2em] text-muted-foreground mb-1">{t('drops.eyebrow')}</p>
        <h1 className="font-display text-3xl md:text-4xl font-bold">{t('drops.title')}</h1>
      </div>

      <DropCountdown drop={mockDrop} />

      {/* Notification signup */}
      <div className="mt-12 max-w-md mx-auto text-center">
        <Bell className="h-8 w-8 text-secondary mx-auto mb-4" />
        <h2 className="font-display text-xl font-bold mb-2">{t('drops.notify_title')}</h2>
        <p className="font-body text-sm text-muted-foreground mb-6">
          {t('drops.notify_desc')}
        </p>
        <form onSubmit={handleNotify} className="flex gap-2">
          <Input
            placeholder={t('drops.notify_placeholder')}
            value={contact}
            onChange={e => setContact(e.target.value)}
            className="flex-1"
          />
          <Button type="submit">{t('drops.notify_btn')}</Button>
        </form>
      </div>
    </div>
  );
};

export default Drops;
