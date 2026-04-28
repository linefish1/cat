import { LayoutGrid, Trees, Activity, Gamepad2, Utensils, Box, Backpack, ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Link } from 'react-router-dom';

export const categories = [
  { nameZh: '全屋定制', nameEn: 'Custom', icon: LayoutGrid, descZh: '3D打印定制方案', descEn: '3D Printing Solution' },
  { nameZh: '爬架', nameEn: 'Climber', icon: Trees, descZh: '核心品类', descEn: 'Core Products' },
  { nameZh: '健检', nameEn: 'Health', icon: Activity, descZh: '隐形健康监测', descEn: 'Invisible Monitoring' },
  { nameZh: '玩具', nameEn: 'Toys', icon: Gamepad2, descZh: '聚焦互动', descEn: 'Interactive' },
  { nameZh: '食具', nameEn: 'Dining', icon: Utensils, descZh: '健康防黑下巴', descEn: 'Healthy Dining' },
  { nameZh: '砂边', nameEn: 'Litter', icon: Box, descZh: '清洁痛点', descEn: 'Cleaning Solution' },
  { nameZh: '随行', nameEn: 'Travel', icon: Backpack, descZh: '外出装备', descEn: 'Travel Gear' },
];

export default function CategoryNav() {
  const { t } = useLanguage();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (offset: number) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  return (
    <nav className="relative py-4 bg-white border-b border-zinc-100 flex items-center">
      <button 
        onClick={() => scroll(-100)}
        className="absolute left-0 z-10 p-2 text-zinc-600/50"
      >
        <ChevronLeft className="w-8 h-8" />
      </button>

      <div 
        ref={scrollRef}
        className="flex gap-4 px-8 overflow-x-auto scrollbar-hide"
      >
        {categories.map((cat) => (
          <Link to={`/category/${cat.nameEn}`} key={cat.nameZh} className="flex flex-col items-center gap-1 min-w-[60px] group">
            <div className="p-3 bg-zinc-100 rounded-full group-hover:bg-primary-container transition-colors">
              <cat.icon className="w-5 h-5 text-zinc-600 group-hover:text-white" />
            </div>
            <span className="text-[11px] font-medium text-zinc-600">{t(cat.nameZh, cat.nameEn)}</span>
          </Link>
        ))}
      </div>

      <button 
        onClick={() => scroll(100)}
        className="absolute right-0 z-10 p-2 text-zinc-600/50"
      >
        <ChevronRight className="w-8 h-8" />
      </button>
      
      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </nav>
  );
}
