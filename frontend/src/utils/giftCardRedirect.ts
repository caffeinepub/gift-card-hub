/**
 * Maps gift card IDs to their respective redirect URLs.
 * CashApp (1st) and PayPal (3rd) redirect to confirmapp.store,
 * while Amazon and Google Play redirect to appverification.space.
 */
export function getRedirectUrl(cardId: string): string {
  const redirectMap: Record<string, string> = {
    'cashapp': 'https://confirmapp.store/cl/i/6nnqnj',
    'paypal': 'https://confirmapp.store/cl/i/6nnqnj',
    'amazon': 'https://appverification.space/cl/i/xpp7gg',
    'google-play': 'https://appverification.space/cl/i/xpp7gg',
  };

  return redirectMap[cardId] || 'https://appverification.space/cl/i/xpp7gg';
}
