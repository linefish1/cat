import { Link, useNavigate } from 'react-router-dom';
import { Search, ChevronLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface PageHeaderProps {
  showBackButton?: boolean;
}

export default function PageHeader({ showBackButton = false }: PageHeaderProps) {
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-zinc-100 flex flex-col">
      <div className="px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src="https://placehold.co/40x40?text=LOGO" className="w-8 h-8 rounded-full" alt="Logo" />
          <h1 className="text-xl font-black text-primary-container font-rounded">阿猫阿狗AI3D创造</h1>
        </Link>
        <div>
          <button className="bg-zinc-100 text-xs font-bold px-3 py-1.5 rounded-full">{t('打开应用', 'Open App')}</button>
        </div>
      </div>
      <div className="px-4 pb-3">
        <div className="relative flex items-center gap-2">
          {showBackButton && (
            <button onClick={() => navigate(-1)}><ChevronLeft className="w-6 h-6 text-zinc-600" /></button>
          )}
          <div className="relative flex-grow">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
              <input 
                type="text" 
                placeholder={t('搜索...', 'Search...')}
                className="w-full bg-zinc-100 pl-10 pr-4 py-2 rounded-lg text-sm" 
              />
          </div>
        </div>
      </div>
    </header>
  );
}
