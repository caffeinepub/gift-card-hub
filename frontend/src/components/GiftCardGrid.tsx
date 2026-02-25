import { GiftCard } from '../App';
import { GiftCardItem } from './GiftCardItem';

interface GiftCardGridProps {
  cards: GiftCard[];
  onCardClick: (card: GiftCard) => void;
}

export function GiftCardGrid({ cards, onCardClick }: GiftCardGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
      {cards.map((card) => (
        <GiftCardItem key={card.id} card={card} onClick={() => onCardClick(card)} />
      ))}
    </div>
  );
}
