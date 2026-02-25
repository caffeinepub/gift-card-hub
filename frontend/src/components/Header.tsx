import { Gift } from 'lucide-react';

export function Header() {
  return (
    <header className="border-b border-warm-gray/20 bg-charcoal/80 backdrop-blur-md sticky top-0 z-50 shadow-lg shadow-black/20">
      <div className="container mx-auto px-4 py-4 md:py-6">
        <div className="flex items-center justify-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-orange-accent/30 rounded-lg blur-md" />
            <div className="relative bg-orange-accent p-2.5 rounded-lg shadow-lg">
              <Gift className="w-6 h-6 md:w-7 md:h-7 text-white drop-shadow-lg" />
            </div>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-off-white drop-shadow-md">
            Premium Gift Cards
          </h2>
        </div>
      </div>
    </header>
  );
}
