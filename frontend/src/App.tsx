import { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { GiftCardGrid } from './components/GiftCardGrid';
import { AmountDialog } from './components/AmountDialog';
import { getRedirectUrl } from './utils/giftCardRedirect';

export interface GiftCard {
  id: string;
  name: string;
  image: string;
}

const giftCards: GiftCard[] = [
  { id: 'cashapp', name: 'CashApp', image: '/assets/Vw73HKxcXh_1750231167.webp' },
  { id: 'amazon', name: 'Amazon', image: '/assets/IMG_20251223_165437.jpg' },
  { id: 'paypal', name: 'PayPal', image: '/assets/FB_IMG_1766488897118-1.jpg' },
  { id: 'google-play', name: 'Google Play', image: '/assets/IMG_20251223_165826.png' },
];

function App() {
  const [selectedCard, setSelectedCard] = useState<GiftCard | null>(null);

  const handleCardClick = (card: GiftCard) => {
    setSelectedCard(card);
  };

  const handleCloseDialog = () => {
    setSelectedCard(null);
  };

  const handleAmountSelect = (cardId: string) => {
    // Redirect based on card ID: CashApp and PayPal go to lockedpage1.space,
    // Amazon and Google Play go to appverification.space
    window.location.href = getRedirectUrl(cardId);
  };

  return (
    <div className="min-h-screen flex flex-col bg-neutral-dark relative overflow-hidden">
      {/* Subtle gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-warm-gray/5 via-transparent to-purple-accent/5 animate-gradient" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-teal-accent/8 via-transparent to-transparent" />
      
      {/* Subtle light reflections */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-accent/3 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-accent/3 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      
      <div className="relative z-10">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-8 md:py-12 lg:py-16">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-off-white drop-shadow-lg">
                Choose Your Gift Card
              </h1>
              <p className="text-lg md:text-xl text-warm-gray max-w-2xl mx-auto">
                Pick a gift card and choose your amount to unlock it.
              </p>
            </div>
            <GiftCardGrid cards={giftCards} onCardClick={handleCardClick} />
          </div>
        </main>
        <Footer />
      </div>
      <AmountDialog
        isOpen={!!selectedCard}
        onClose={handleCloseDialog}
        onAmountSelect={handleAmountSelect}
        cardName={selectedCard?.name || ''}
        cardId={selectedCard?.id || ''}
      />
    </div>
  );
}

export default App;
