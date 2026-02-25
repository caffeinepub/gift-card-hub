import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { DollarSign } from 'lucide-react';

interface AmountDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onAmountSelect: (cardId: string) => void;
  cardName: string;
  cardId: string;
}

const amounts = [100, 250, 500, 1000];

export function AmountDialog({ isOpen, onClose, onAmountSelect, cardName, cardId }: AmountDialogProps) {
  const handleAmountClick = () => {
    onAmountSelect(cardId);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-charcoal/95 border-warm-gray/40 text-off-white shadow-2xl shadow-black/30 backdrop-blur-xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center text-off-white drop-shadow-lg">
            Select Amount
          </DialogTitle>
          <DialogDescription className="text-center text-base pt-2 text-warm-gray">
            Choose your {cardName} gift card amount
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-4 py-6">
          {amounts.map((amount) => (
            <Button
              key={amount}
              onClick={handleAmountClick}
              size="lg"
              className="h-24 text-2xl font-bold relative overflow-hidden group bg-orange-accent hover:bg-orange-accent-hover transition-all duration-500 hover:scale-110 hover:shadow-2xl hover:shadow-orange-accent/40 text-white border-0 rounded-xl"
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
              </div>
              
              {/* Glow overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative flex items-center justify-center gap-1 drop-shadow-lg">
                <DollarSign className="w-6 h-6" />
                <span>{amount}</span>
              </div>
            </Button>
          ))}
        </div>
        <div className="text-center text-sm text-warm-gray pb-2 leading-relaxed">
          You'll be redirected to complete a quick verification to prevent multiple claims by the same user.
        </div>
      </DialogContent>
    </Dialog>
  );
}
