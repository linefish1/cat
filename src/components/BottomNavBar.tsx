import { Compass, Search, User, Bookmark } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function BottomNavBar() {
  const { t } = useLanguage();

  return (
    <nav className="fixed bottom-0 w-full bg-white border-t border-zinc-100 flex justify-around items-center h-16 px-4 pb-1">
      <button className="flex flex-col items-center gap-1 text-primary-container">
        <Compass className="w-6 h-6" />
        <span className="text-[10px] font-medium">{t('发现', 'Discover')}</span>
      </button>
      <button className="flex flex-col items-center gap-1 text-zinc-400">
        <Search className="w-6 h-6" />
        <span className="text-[10px] font-medium">{t('搜索', 'Search')}</span>
      </button>
      <button className="flex flex-col items-center gap-1 text-zinc-400">
        <Bookmark className="w-6 h-6" />
        <span className="text-[10px] font-medium">{t('已保存', 'Saved')}</span>
      </button>
      <button className="flex flex-col items-center gap-1 text-zinc-400">
        <User className="w-6 h-6" />
        <span className="text-[10px] font-medium">{t('个人资料', 'Profile')}</span>
      </button>
    </nav>
  );
}
