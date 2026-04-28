import { ArrowLeft, Share2 } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-surface-container-lowest text-on-surface font-label-md sticky top-0 border-b border-surface-container-high flex justify-between items-center w-full px-gutter h-16 max-w-container-max mx-auto z-50">
      <div className="flex items-center gap-sm cursor-pointer hover:bg-surface-container-low p-xs rounded transition-colors">
        <ArrowLeft className="text-primary-container" />
      </div>
      <div className="text-xl font-black text-on-surface">阿猫阿狗创.造</div>
      <div className="flex items-center gap-sm cursor-pointer hover:bg-surface-container-low p-xs rounded transition-colors">
        <Share2 className="text-primary-container" />
      </div>
    </header>
  );
}
