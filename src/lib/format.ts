// Les prix sont stockés en francs CFA (XOF), sans décimales.
export function formatPrice(amount: number): string {
  // Espace normale comme séparateur de milliers, pour un affichage identique partout
  return `${Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} FCFA`
}
