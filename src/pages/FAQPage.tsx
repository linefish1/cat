import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Search, ChevronDown, ChevronLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import CategoryNav from '../components/CategoryNav';
import PageHeader from '../components/PageHeader';

export default function FAQPage() {
  const { t } = useLanguage();
  const { id } = useParams();

  const faqs = [
    'Why does the signed limited editions take longer to ship than the trade hardcover?',
    'Who will be able to sign The Pacific Northwest Deluxe Edition?',
    'Have a different question?',
    'Which email address should I use?',
    'I didn\'t get an email. What\'s up?',
    'How will numbering work for the Rare Tome?',
    'Do the books in the Collector\'s Library have their own numbering?',
  ];

  return (
    <div className="min-h-screen bg-white pb-20">
      <PageHeader showBackButton={true} />

      <CategoryNav />

      <main className="max-w-3xl mx-auto p-4">
        <h2 className="text-2xl font-bold mb-6">{t('常见问题', 'FAQ')}</h2>
        
        <div className="space-y-4">
            {faqs.map((q, i) => (
                <div key={i} className="border border-zinc-200 rounded-lg p-4 flex justify-between items-center text-sm font-bold">
                    <p>{q}</p>
                    <ChevronDown className="w-4 h-4 text-zinc-400" />
                </div>
            ))}
        </div>
        
        <div className="mt-8 border-t border-zinc-200 pt-6">
            <p className="mb-4 text-sm">看不对你问题的回复？<br />直接询问专案发起人。</p>
            <button className="bg-zinc-800 text-white font-bold py-3 px-6 rounded-lg text-sm">提问</button>
        </div>
      </main>
    </div>
  );
}
