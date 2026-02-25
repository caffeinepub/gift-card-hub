import { GiftCard } from '../App';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

interface GiftCardItemProps {
  card: GiftCard;
  onClick: () => void;
}

export function GiftCardItem({ card, onClick }: GiftCardItemProps) {
  return (
    <Card
      className="group cursor-pointer overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-orange-accent/20 hover:scale-[1.05] hover:-translate-y-2 border-warm-gray/30 bg-charcoal/80 backdrop-blur-sm hover:border-orange-accent/50 hover:bg-charcoal/90"
      onClick={onClick}
    >
      <CardContent className="p-0">
        <div className="relative aspect-[3/2] overflow-hidden bg-gradient-to-br from-neutral-dark to-charcoal">
          <img
            src={card.image}
            alt={`${card.name} Gift Card`}
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
          />
          
          {/* Shimmer effect on hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer" />
          </div>
          
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-dark/95 via-neutral-dark/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute inset-0 bg-gradient-to-br from-orange-accent/10 via-purple-accent/10 to-teal-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Hover text */}
          <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            <div className="flex items-center justify-between text-off-white drop-shadow-lg">
              <span className="text-sm font-semibold">Select Amount</span>
              <ArrowRight className="w-5 h-5 animate-pulse" />
            </div>
          </div>
        </div>
        
        <div className="p-4 md:p-6 bg-gradient-to-b from-charcoal/50 to-charcoal/80">
          <h3 className="text-xl md:text-2xl font-bold text-center text-off-white group-hover:text-orange-accent transition-colors duration-300 drop-shadow-lg">
            {card.name}
          </h3>
          <p className="text-sm text-warm-gray text-center mt-2 group-hover:text-orange-accent/80 transition-colors duration-300">
            Click to choose amount
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
