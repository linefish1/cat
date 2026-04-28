import { Search, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function FilterModal({ onClose }: { onClose: () => void }) {
  const { t } = useLanguage();

  return (
    <div className="fixed inset-0 z-50 bg-white p-4 flex flex-col">
      <header className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">{t('筛选器', 'Filters')}</h2>
        <button onClick={onClose} className="bg-primary-container text-white px-4 py-2 rounded-lg font-bold">
          {t('完成', 'Done')}
        </button>
      </header>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
        <input 
          type="text" 
          placeholder={t('3D、美食车、狗...', '3D, food truck, dog...')}
          className="w-full bg-zinc-100 pl-10 pr-4 py-2 rounded-lg text-sm border border-zinc-200" 
        />
      </div>

      <div className="space-y-6">
        <div className="space-y-3">
          <p className="font-semibold">{t('[我们喜爱的专案]', '[Projects We Love]')}</p>
          <p>{t('已储存的专案', 'Saved Projects')}</p>
          <p>{t('跟随', 'Following')}</p>
          <p>{t('我支持的专案', 'Projects I Backed')}</p>
        </div>

        <div className="space-y-4">
          <select className="w-full p-3 border border-zinc-200 rounded-lg text-sm bg-white">
            <option>{t('全部专案', 'All Projects')}</option>
          </select>
          <select className="w-full p-3 border border-zinc-200 rounded-lg text-sm bg-white">
            <option>{t('已认缴金额', 'Amount Pledged')}</option>
          </select>
          <select className="w-full p-3 border border-zinc-200 rounded-lg text-sm bg-white">
            <option>{t('目标', 'Goal')}</option>
          </select>
          <select className="w-full p-3 border border-zinc-200 rounded-lg text-sm bg-white">
            <option>{t('% 已筹集', '% Funded')}</option>
          </select>
        </div>
      </div>
    </div>
  );
}
