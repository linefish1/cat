import { Link } from 'react-router-dom';
import { useCurrency } from '../context/CurrencyContext';

export default function ProjectCard({ title, category, image, priceUSD }: { title: string; category: string; image: string; priceUSD: number }) {
  const { formatPrice } = useCurrency();
  
  return (
    <Link to="/project/1" className="block rounded-xl overflow-hidden bg-white border border-zinc-100 shadow-sm hover:shadow-md transition-shadow">
      <img src={image} alt={title} className="w-full h-40 object-cover" />
      <div className="p-4">
        <h3 className="font-semibold text-zinc-900 mb-1">{title}</h3>
        <p className="text-sm text-zinc-500 mb-2">{category}</p>
        <p className="text-lg font-bold text-primary">{formatPrice(priceUSD)}</p>
        <div className="mt-3 h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden">
          <div className="h-full bg-primary-container w-[70%]" />
        </div>
        <p className="text-xs text-zinc-400 mt-2">70% funded</p>
      </div>
    </Link>
  );
}
