import { Facebook, Instagram, Twitter, Youtube, Apple, Disc, Play, BookOpen, Music } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useCurrency } from '../context/CurrencyContext';

export default function Footer() {
  const { t } = useLanguage();
  const { currency, toggleCurrency } = useCurrency();

  return (
    <footer className="bg-zinc-950 text-zinc-300 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="w-10 h-10 bg-primary-container rounded-lg flex items-center justify-center font-bold text-white text-xl">K</div>
        </div>

        <div className="grid grid-cols-2 gap-8 mb-12">
          {/* ... (existing columns) ... */}
          <div>
            <h4 className="font-bold text-white mb-4">{t('发现', 'Discover')}</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/category/Custom">{t('全屋定制', 'Custom')}</Link></li>
              <li><Link to="/category/Climber">{t('爬架', 'Climber')}</Link></li>
              <li><Link to="/category/Health">{t('健检', 'Health')}</Link></li>
              <li><Link to="/category/Toys">{t('玩具', 'Toys')}</Link></li>
              <li><Link to="/category/Dining">{t('食具', 'Dining')}</Link></li>
              <li><Link to="/category/Litter">{t('砂边', 'Litter')}</Link></li>
              <li><Link to="/category/Travel">{t('随行', 'Travel')}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">{t('关于', 'About')}</h4>
            <ul className="space-y-2 text-sm">
              <li>{t('关于我们', 'About Us')}</li>
              <li>{t('我们的章程', 'Our Charter')}</li>
              <li>{t('媒体', 'Media')}</li>
              <li>{t('工作机会', 'Careers')}</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">{t('支持', 'Support')}</h4>
            <ul className="space-y-2 text-sm">
              <li>{t('说明中心', 'Help Center')}</li>
              <li>{t('我们的规则', 'Our Rules')}</li>
              <li>{t('发起人资源', 'Creator Resources')}</li>
              <li>{t('助推基金', 'Stadia Fund')}</li>
              <li>{t('品牌资产', 'Brand Assets')}</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">{t('更多', 'More')}</h4>
            <ul className="space-y-2 text-sm">
              <li>{t('电子报', 'Newsletter')}</li>
              <li>{t('专案更新', 'Project Updates')}</li>
              <li>{t('相关艺术', 'The Creative Independent')}</li>
              <li>{t('移动应用程序', 'Mobile App')}</li>
              <li>{t('研究', 'Research')}</li>
            </ul>
          </div>
        </div>

        <div className="space-y-4 mb-8">
            <select className="w-full bg-zinc-900 text-white p-3 rounded text-sm border-zinc-700">
                <option value="zh-CN">简体中文</option>
                <option value="zh-TW">繁体中文</option>
                <option value="en">English</option>
            </select>
            <select 
              value={currency}
              onChange={(e) => toggleCurrency(e.target.value as 'USD' | 'CNY')}
              className="w-full bg-zinc-900 text-white p-3 rounded text-sm border-zinc-700"
            >
                <option value="USD">{t('$ 美元 (USD)', '$ US Dollar (USD)')}</option>
                <option value="CNY">{t('¥ 人民币 (CNY)', '¥ Chinese Yuan (CNY)')}</option>
            </select>
        </div>

        <div className="flex flex-wrap gap-4 mb-8">
          <Facebook className="w-6 h-6" />
          <Instagram className="w-6 h-6" />
          <Twitter className="w-6 h-6" />
          <Disc className="w-6 h-6" />
          <Youtube className="w-6 h-6" />
          <Play className="w-6 h-6" title="Douyin" />
          <Music className="w-6 h-6" title="TikTok" />
          <BookOpen className="w-6 h-6" title="Xiaohongshu" />
        </div>

        <div className="flex gap-4 mb-8">
            <button className="flex-1 bg-zinc-900 p-2 rounded flex items-center justify-center gap-2">
                <Apple className="w-6 h-6" />
                <div className="text-xs text-left">
                    <div>{t('下载于', 'Download on the')}</div>
                    <div className="font-bold">App Store</div>
                </div>
            </button>
            <button className="flex-1 bg-zinc-900 p-2 rounded flex items-center justify-center gap-2">
                <div className="text-xl font-bold">▶</div>
                <div className="text-xs text-left">
                    <div>{t('获取于', 'GET IT ON')}</div>
                    <div className="font-bold">Google Play</div>
                </div>
            </button>
        </div>

        <div className="text-sm">阿猫阿狗AI3D创造 © 2026</div>
      </div>
    </footer>
  );
}
