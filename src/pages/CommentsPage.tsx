import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Search, ChevronLeft, MessageSquare } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import CategoryNav from '../components/CategoryNav';
import PageHeader from '../components/PageHeader';

export default function CommentsPage() {
  const { t } = useLanguage();
  const { id } = useParams();

  const comments = [
    { name: 'Jessica Silva', time: 'about 4 hours ago', content: 'So maybe not an easy one but as a stretch goal...' },
    { name: 'Robin Sullivan', time: 'about 3 hours ago', content: 'We\'ll take note of it. Thanks.' },
    { name: 'Roberta', time: 'about 10 hours ago', content: 'I\'m sure I sound like a broken record...' },
  ];

  return (
    <div className="min-h-screen bg-white pb-20">
      <PageHeader showBackButton={true} />

      <CategoryNav />

      <main className="max-w-3xl mx-auto p-4">
        <h2 className="text-2xl font-bold mb-6">{t('留言', 'Comments')}</h2>
        
        <div className="bg-zinc-50 p-4 rounded-lg text-center mb-6">
            <p className="text-sm">只有支持者才能留言。 <Link to="#" className="text-primary-container font-bold">登入</Link></p>
        </div>

        <div className="space-y-6">
            {comments.map((c, i) => (
                <div key={i} className="flex gap-3">
                    <img src="https://i.pravatar.cc/40" className="w-10 h-10 rounded-full" alt="Avatar" />
                    <div>
                        <p className="font-bold text-sm">{c.name} <span className="text-xs font-normal text-zinc-500">{c.time}</span></p>
                        <p className="text-sm text-zinc-700">{c.content}</p>
                    </div>
                </div>
            ))}
        </div>
        <button className="w-full bg-zinc-800 text-white font-bold py-3 rounded-lg mt-6">{t('载入更多', 'Load More')}</button>
      </main>
    </div>
  );
}
