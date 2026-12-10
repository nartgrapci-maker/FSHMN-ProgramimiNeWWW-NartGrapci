// Funksione të pastra (pa React) që testohen me: node --test src/logic.test.js
// Kërkon në titull dhe kategori, pa dallim shkronjash të mëdha/vogla.
export function search(list, query) {
  const q = query.trim().toLowerCase();
  return list.filter((a) => `${a.title} ${a.category}`.toLowerCase().includes(q));
}

// Kthen listë të re: vendet e aktivitetit zbriten me 1, por kurrë nën 0.
export function reserve(list, id) {
  return list.map((a) => (a.id === id && a.places > 0 ? { ...a, places: a.places - 1 } : a));
}

export function total(reservations) {
  return reservations.reduce((sum, r) => sum + r.price, 0);
}

export const formatPrice = (price) => (price === 0 ? "Falas" : `${price} €`);
