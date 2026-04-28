import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Search, ChevronLeft, MessageSquare, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import CategoryNav from '../components/CategoryNav';
import PageHeader from '../components/PageHeader';

export default function UpdatesPage() {
  const { t } = useLanguage();
  const { id } = useParams();

  const updates = [
    { id: 17, title: 'Brent Weeks & Signatures', date: '四月 26 2026', comments: 10, likes: 85 },
    { id: 16, title: 'Brandon Sanderson/Peter Orullian Story Art | New Goals', date: '四月 25 2026', comments: 86, likes: 92 },
    { id: 15, title: 'The Road to 1M ... What\'s in Store!', date: '四月 24 2026', comments: 40, likes: 104 },
  ];

  return (
    <div className="min-h-screen bg-white pb-20">
      <PageHeader showBackButton={true} />

      <CategoryNav />

      <main className="max-w-3xl mx-auto p-4">
        <h2 className="text-2xl font-bold mb-6">{t('更新', 'Updates')}</h2>
        
        <div className="space-y-6">
            {updates.map((u) => (
                <div key={u.id} className="border border-zinc-200 rounded-lg p-4">
                    <p className="text-xs text-zinc-500 mb-1">更新 #{u.id}</p>
                    <h3 className="font-bold text-lg mb-2">{u.title}</h3>
                    <div className="flex items-center gap-2 mb-4">
                        <img src="https://i.pravatar.cc/30" className="w-8 h-8 rounded-full" alt="Avatar" />
                        <p className="text-sm font-bold">Peter Orullian <span className="text-xs font-normal text-teal-600 bg-teal-50 px-1 rounded">发起人</span></p>
                        <p className="text-xs text-zinc-400">{u.date}</p>
                    </div>
                    <div className="flex items-center gap-4 text-zinc-500 text-sm mb-4">
                        <span className="flex items-center gap-1"><MessageSquare className="w-4 h-4" /> {u.comments}</span>
                        <span className="flex items-center gap-1"><Heart className="w-4 h-4" /> {u.likes}</span>
                        <button className="ml-auto border border-zinc-200 px-4 py-2 rounded-lg font-bold text-sm">阅读更多</button>
                    </div>
                </div>
            ))}
        </div>
        <button className="w-full bg-zinc-800 text-white font-bold py-3 rounded-lg mt-6">{t('载入更多', 'Load More')}</button>
      </main>
    </div>
  );
}
