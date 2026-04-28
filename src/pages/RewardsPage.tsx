import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Search, ChevronLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import CategoryNav from '../components/CategoryNav';
import PageHeader from '../components/PageHeader';

export default function RewardsPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { id } = useParams();

  const rewards = [
    { title: 'The Unbroken Reader', price: '$ 15', desc: 'For the reader who enjoys an ebook, an EPUB of Unbroken.', backers: '979', delivery: '8月 2026' },
    { title: 'The Unbroken Listener', price: '$ 25', desc: 'Read by award-winning narrator Travis Baldree, select this tier if you want Unbroken as an audiobook.', backers: '205', delivery: '10月 2026' },
    { title: 'The Digital Way', price: '$ 35', desc: 'Receive Unbroken as an ebook and audiobook for a discount. $5 discount already a part of the tier price.', backers: '483', delivery: '10月 2026' },
    { title: 'The Trade Hardcover', price: '$ 50', desc: 'The trade hardcover of Unbroken, featuring cover art by Donato Giancola.', backers: '2922', delivery: '8月 2026' },
    { title: 'The Pacific Northwest Edition', price: '$ 150', desc: 'Featuring dust jacket cover art by Allen Morris, this edition matches the materials used on The Fully-Signed Volume but will only be signed by authors Brent Weeks, Terry Brooks, Seanan McGuire, Michael J. Sullivan, Nancy Kress, Kat Richardson, Zack Argyle, Shawn Speakman, and Peter Orullian.', backers: '623', delivery: '10月 2026' },
  ];

  return (
    <div className="min-h-screen bg-white pb-20">
      <PageHeader showBackButton={true} />

      <CategoryNav />

      <main className="max-w-3xl mx-auto p-4">
        <h2 className="text-2xl font-bold mb-6">{t('选择回报', 'Select a Reward')}</h2>
        
        <div className="mb-8 border border-zinc-100 rounded-lg p-4">
            <p className="font-bold mb-2">认缴但不需要回报</p>
            <label className="text-sm">认缴金额</label>
            <input type="number" className="w-full border border-zinc-200 rounded p-2 mt-1" placeholder="US$" />
        </div>

        <div className="space-y-6">
            {rewards.map((r, i) => (
                <div key={i} className="border border-zinc-200 rounded-lg p-4">
                    <h3 className="font-bold text-lg mb-2">{r.title}</h3>
                    <p className="text-xl font-bold text-zinc-700 mb-2">{r.price}</p>
                    <p className="text-sm text-zinc-600 mb-4">{r.desc}</p>
                    <div className="grid grid-cols-2 gap-4 text-sm text-zinc-500 mb-4">
                        <div><p>{t('支持者', 'Backers')}</p><p className="font-bold text-black">{r.backers}</p></div>
                        <div><p>{t('预计交货', 'Estimated Delivery')}</p><p className="font-bold text-black">{r.delivery}</p></div>
                    </div>
                    <button className="w-full bg-primary-container text-white py-3 rounded-lg font-bold">{t('认缴', 'Pledge')} {r.price}</button>
                </div>
            ))}
        </div>
      </main>
    </div>
  );
}
