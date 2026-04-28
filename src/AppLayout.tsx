import CategoryNav from './components/CategoryNav';
import ProjectCard from './components/ProjectCard';
import BottomNavBar from './components/BottomNavBar';
import Footer from './components/Footer';
import { Search, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from './context/LanguageContext';

export default function AppLayout() {
  const { toggleLang, t } = useLanguage();

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Mobile Top Bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-zinc-100 flex flex-col">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="https://placehold.co/40x40?text=LOGO" className="w-8 h-8 rounded-full" alt="Logo" />
            <h1 className="text-xl font-black text-primary-container font-rounded">阿猫阿狗AI3D创造</h1>
          </div>
          <div>
            <button className="bg-zinc-100 text-xs font-bold px-3 py-1.5 rounded-full">{t('打开应用', 'Open App')}</button>
          </div>
        </div>
        <div className="px-4 pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
            <input 
              type="text" 
              placeholder={t('搜索...', 'Search...')}
              className="w-full bg-zinc-100 pl-10 pr-4 py-2 rounded-lg text-sm" 
            />
          </div>
        </div>
      </header>

      <CategoryNav />

      <main className="px-4 py-6 space-y-10">
        {/* Featured Project */}
        <section>
          <h2 className="text-lg font-bold mb-3">{t('精选', 'Featured')}</h2>
          <Link to="/project/1" className="block rounded-2xl overflow-hidden shadow-lg border border-zinc-100">
            <img src="https://images.unsplash.com/photo-1593642532744-d377ab507dc8?w=800&q=80" alt="Hero" className="w-full h-60 object-cover" />
            <div className="p-4 bg-white">
              <h3 className="text-lg font-bold mb-1">{t('Unbroken: 独奏游戏', 'Unbroken: A Solo Game')}</h3>
              <p className="text-zinc-500 text-sm mb-3">{t('紧张刺激的单人纸牌生存游戏。', 'Tense, quick-playing solo card game of survival.')}</p>
              <div className="flex items-center gap-2">
                <img src="https://i.pravatar.cc/40" className="w-8 h-8 rounded-full" alt="Avatar" />
                <span className="text-sm font-medium">{t('由 Abyssal Games 提供', 'By Abyssal Games')}</span>
              </div>
            </div>
          </Link>
        </section>

        {/* Recommended Grid */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold">{t('推荐', 'Recommended')}</h2>
            <button className="text-sm font-semibold text-primary-container flex items-center">
              {t('查看全部', 'View all')} <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <ProjectCard priceUSD={199.99} title={t("艺术表 V2", "ArtWatch V2")} category={t("科技", "Tech")} image="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80" />
            <ProjectCard priceUSD={49.99} title={t("静心垫", "ZenMat Pro")} category={t("健康", "Wellness")} image="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80" />
          </div>
        </section>

        {/* Banner */}
        <section className="bg-primary-container text-white p-6 rounded-2xl">
          <h3 className="text-xl font-bold mb-2">{t('Q1 产品更新', 'Q1 Product Updates')}</h3>
          <p className="text-sm opacity-90 mb-4">{t('新工具帮助创作者更有效地管理项目。', 'New tools for creators to manage campaigns more efficiently.')}</p>
          <button className="bg-white text-primary-container px-4 py-2 rounded-lg font-bold text-sm">{t('阅读日志', 'Read the log')}</button>
        </section>
      </main>

      <Footer />
      <BottomNavBar />
    </div>
  );
}
