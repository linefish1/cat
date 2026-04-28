import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Search, ChevronLeft, User, Users } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import CategoryNav from '../components/CategoryNav';
import PageHeader from '../components/PageHeader';

export default function CreatorPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-white pb-20">
      <PageHeader showBackButton={true} />

      <CategoryNav />

      <main className="max-w-3xl mx-auto p-4">
        <h2 className="text-2xl font-bold mb-6">{t('关于发起人', 'About Creator')}</h2>
        
        <div className="flex items-center gap-4 mb-6">
            <img src="https://i.pravatar.cc/100" className="w-20 h-20 rounded-full" alt="Avatar" />
            <div>
                <h3 className="text-xl font-bold">Peter Orullian</h3>
                <p className="text-sm text-zinc-500">Peter Orullian</p>
            </div>
        </div>

        <div className="grid grid-cols-2 gap-8 mb-8 text-sm">
            <div>
                <p className="font-bold text-lg">1 {t('发起专案', 'Project Created')}</p>
                <p className="text-zinc-500">23 {t('已支持专案', 'Projects Backed')}</p>
            </div>
            <div>
                <p className="text-zinc-500">4月 28 2026 {t('上次登录', 'Last Login')}</p>
                <p className="text-zinc-500">4月 2025 {t('帐号建立', 'Account Created')}</p>
            </div>
        </div>

        <p className="text-zinc-700 leading-relaxed mb-6">
            Peter Orullian is an American fantasy author, composer, and performer. As an author, Orullian has published several epic fantasy novels...
        </p>

        <button className="w-full bg-zinc-100 py-3 rounded-lg font-bold mb-6">{t('跟随', 'Follow')}</button>
        
        <a href="#" className="flex items-center gap-2 text-primary-container font-bold mb-8 underline">
            orullian.com
        </a>

        <div className="border-t border-zinc-200 pt-6">
            <h4 className="font-bold mb-4">{t('协作者', 'Collaborators')}</h4>
            <div className="flex items-center gap-3 mb-3">
                <Users className="w-10 h-10 text-zinc-400 bg-zinc-100 p-2 rounded-full" />
                <p className="font-bold">Michael J. Sullivan</p>
            </div>
            <div className="flex items-center gap-3">
                <Users className="w-10 h-10 text-zinc-400 bg-zinc-100 p-2 rounded-full" />
                <p className="font-bold">Grim Oak Press</p>
            </div>
        </div>
      </main>
    </div>
  );
}
