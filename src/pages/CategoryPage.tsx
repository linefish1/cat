import { Search, ChevronDown, ChevronRight, LayoutGrid } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import ProjectCard from '../components/ProjectCard';
import CategoryNav, { categories } from '../components/CategoryNav';
import Footer from '../components/Footer';
import BottomNavBar from '../components/BottomNavBar';
import { useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';
import FilterModal from '../components/FilterModal';

export default function CategoryPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { name } = useParams<{ name: string }>();
  const [showFilters, setShowFilters] = useState(false);
  const [showCatMenu, setShowCatMenu] = useState(false);
  const [visibleCount, setVisibleCount] = useState(4);

  const currentCategory = categories.find(c => c.nameEn === name);
  const categoryDisplayName = currentCategory ? t(currentCategory.nameZh, currentCategory.nameEn) : t('设计', 'Design');

  const initialProjects = [
    { priceUSD: 19.99, title: "Item 1", category: name || "Design", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80" },
    { priceUSD: 29.99, title: "Item 2", category: name || "Design", image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80" },
    { priceUSD: 39.99, title: "Item 3", category: name || "Design", image: "https://images.unsplash.com/photo-1593642532744-d377ab507dc8?w=400&q=80" },
    { priceUSD: 9.99, title: "Item 4", category: name || "Design", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80" },
    { priceUSD: 59.99, title: "Item 5", category: name || "Design", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80" },
    { priceUSD: 69.99, title: "Item 6", category: name || "Design", image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80" },
    { priceUSD: 79.99, title: "Item 7", category: name || "Design", image: "https://images.unsplash.com/photo-1593642532744-d377ab507dc8?w=400&q=80" },
    { priceUSD: 89.99, title: "Item 8", category: name || "Design", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80" },
  ];

  const visibleProjects = initialProjects.slice(0, visibleCount);

  const loadMore = () => {
    setVisibleCount(prev => prev + 4);
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      {showFilters && <FilterModal onClose={() => setShowFilters(false)} />}
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-zinc-100 p-4 flex items-center gap-4">
        <button onClick={() => navigate('/')} className="p-2">
            <ChevronRight className="w-6 h-6 rotate-180" />
        </button>
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
          <input type="text" placeholder={t('搜索...', 'Search...')} className="w-full bg-zinc-100 pl-10 pr-4 py-2 rounded-lg text-sm" />
        </div>
      </header>

      <CategoryNav />

      {/* Filters */}
      <div className="px-4 pb-4">
        <div className="flex gap-2 mb-3">
          <div className="relative">
            <button 
              onClick={() => name === 'Custom' && setShowCatMenu(!showCatMenu)}
              className="flex items-center gap-1 border border-zinc-200 px-3 py-1 rounded-full text-xs font-semibold"
            >
              {categoryDisplayName} <ChevronDown className="w-3 h-3"/>
            </button>
            {showCatMenu && name === 'Custom' && (
              <div className="absolute top-8 left-0 min-w-[120px] bg-white border border-zinc-200 rounded-lg shadow-lg z-50 p-1 text-xs space-y-1">
                <button onClick={() => setShowCatMenu(false)} className="block w-full text-left p-2 hover:bg-zinc-100 rounded">{t('别墅', 'Villa')}</button>
                <button onClick={() => setShowCatMenu(false)} className="block w-full text-left p-2 hover:bg-zinc-100 rounded">{t('联排', 'Townhouse')}</button>
                <button onClick={() => setShowCatMenu(false)} className="block w-full text-left p-2 hover:bg-zinc-100 rounded">{t('公寓', 'Apartment')}</button>
              </div>
            )}
          </div>
          <button className="flex items-center gap-1 border border-zinc-200 px-3 py-1 rounded-full text-xs font-semibold">{t('全世界', 'Worldwide')} <ChevronDown className="w-3 h-3"/></button>
        </div>
        <button onClick={() => setShowFilters(true)} className="text-xs font-semibold text-primary-container">{t('更多筛选器', 'More filters')}</button>
      </div>

      <main className="px-4 py-6">
        <h2 className="text-2xl font-bold mb-6">{name || t('探索专案', 'Explore Projects')}</h2>
        
        <div className="grid grid-cols-2 gap-4">
            {visibleProjects.map((p, i) => (
                <ProjectCard key={i} {...p} />
            ))}
        </div>

        {visibleCount < initialProjects.length && (
            <button onClick={loadMore} className="w-full py-4 mt-8 border border-zinc-200 rounded-lg font-bold text-primary-container">
                {t('载入更多', 'Load more')}
            </button>
        )}
      </main>

      <Footer />
      <BottomNavBar />
    </div>
  );
}
