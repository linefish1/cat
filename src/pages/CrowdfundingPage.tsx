import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Search, ChevronRight, Share2, Heart, Flag } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import CategoryNav from '../components/CategoryNav';
import PageHeader from '../components/PageHeader';
import Footer from '../components/Footer';

export default function CrowdfundingPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-white pb-20">
      <PageHeader showBackButton={true} />
      <CategoryNav />


      {/* Main Content */}
      <main className="max-w-3xl mx-auto">
        <div className="p-4">
            <img src="https://images.unsplash.com/photo-1593642532744-d377ab507dc8?w=800&q=80" alt="Hero" className="w-full h-60 object-cover rounded-lg mb-4" />
            
            <h1 className="text-2xl font-bold mb-2">Unbroken: New Tales By Masters Of Fantasy</h1>
            <p className="text-zinc-600 mb-6">An anthology of SF&F stories from Brandon Sanderson & Peter Orullian, Christopher Paolini, Seanan McGuire, Matt Dinniman and many more.</p>

            <div className="flex items-center gap-2 mb-6 border-zinc-100 border-t border-b p-4">
                <img src="https://i.pravatar.cc/40" className="w-10 h-10 rounded-full" alt="Avatar" />
                <div>
                    <p className="font-bold">Peter Orullian</p>
                    <p className="text-xs text-zinc-500">{t('首次发起 • 23 已支持', 'First project • 23 backed')}</p>
                </div>
                <button className="ml-auto border border-zinc-200 px-4 py-2 rounded-lg font-bold text-sm">更多</button>
            </div>

            <div className="mb-6">
                <p className="text-3xl font-bold text-primary-container">$1,042,805</p>
                <p className="text-zinc-500 text-sm mb-4">{t('已认缴 (总目标 $ 50,000)', 'Pledged of $50,000 goal')}</p>
                <div className="w-full bg-zinc-200 h-2 rounded-full mb-4"><div className="bg-primary-container w-3/4 h-2 rounded-full"></div></div>
                <div className="flex gap-8 mb-6">
                    <div>
                        <p className="font-bold text-lg">7,262</p>
                        <p className="text-sm text-zinc-500">名支持者</p>
                    </div>
                    <div>
                        <p className="font-bold text-lg">29</p>
                        <p className="text-sm text-zinc-500">天 剩余</p>
                    </div>
                </div>
            </div>

            <button className="w-full bg-primary-container text-white py-4 rounded-lg font-bold text-lg mb-6">支持这个专案</button>
            
            <div className="flex gap-2 text-sm text-zinc-600 mb-8 border-t border-zinc-100 pt-4">
                <p className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-primary-container"></span> {t('我们喜爱的专案', 'Projects We Love')}</p>
                <p className="flex items-center gap-1">• {t('虚构小说', 'Fiction')}</p>
                <p className="flex items-center gap-1">• 📍 {t('西雅图, WA', 'Seattle, WA')}</p>
            </div>
            
            <div className="flex gap-4 mb-8">
                <button className="flex-grow border border-zinc-200 py-3 rounded-lg flex items-center justify-center gap-2 font-bold"><Heart className="w-5 h-5"/> 提醒我</button>
                <div className="flex gap-2 p-3 border border-zinc-200 rounded-lg">
                    <div className="w-6 h-6 bg-zinc-300 rounded-full"></div>
                    <div className="w-6 h-6 bg-zinc-300 rounded-full"></div>
                    <div className="w-6 h-6 bg-zinc-300 rounded-full"></div>
                </div>
            </div>

            <div className="bg-zinc-50 p-4 rounded-lg text-sm text-zinc-600 mb-8">
                <p className="whitespace-pre-line">All or nothing。 此專案只有在 周三, 五月 27 2026 11:00 PM AWST 之前達成目標，才能獲得資金。

阿猫阿狗將創意發起人與支持者連接，為專案募資。
專案並不保證兌現回報，但發起人應當經常與支持者溝通。
只有在專案在宣傳活動截止時間之前達成籌款目標後，你才會被扣款。</p>
            </div>
            
            {/* Project Details Sections (Simplified) */}
            <div className="border-b border-zinc-200 mb-8 flex gap-6 text-sm font-bold text-zinc-500">
                <p className="text-primary-container border-b-2 border-primary-container pb-2">宣传活动</p>
                <Link to={`/project/${id}/rewards`}>回报</Link>
                <Link to={`/project/${id}/creator`}>发起人</Link>
                <Link to={`/project/${id}/faq`}>常见问题 17</Link>
                <Link to={`/project/${id}/updates`}>更新 17</Link>
                <Link to={`/project/${id}/comments`}>留言 669</Link>
            </div>

            {/* Simulated Long Content */}
            <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80" className="w-full rounded-lg mb-4" alt="Content" />
            <p className="mb-4">Hello, I'm Peter Orullian, welcome to my Kickstarter! I'm an author with a few books published...</p>
            <img src="https://images.unsplash.com/photo-1593642532744-d377ab507dc8?w=800&q=80" className="w-full rounded-lg mb-4" alt="Content" />
            
            {/* Related Projects Section */}
            <div className="border-t border-zinc-200 pt-8 mt-8">
                <h3 className="font-bold text-lg mb-4">可瞭解的相似专案</h3>
                <div className="border border-zinc-200 rounded-lg p-4 flex gap-4">
                    <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&q=80" className="w-20 h-20 object-cover rounded" alt="Related" />
                    <div>
                        <p className="font-bold">A Gathering of Shadows - Illustrated Deluxe Edition</p>
                        <p className="text-xs text-zinc-500">剩余 17 天 • 已筹集 1674%</p>
                    </div>
                </div>
                <button className="w-full mt-4 border border-zinc-200 py-3 rounded-lg font-bold">查看更多</button>
            </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
