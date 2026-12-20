export type MenuItem = {
  id: string;
  name: string;
  category: string;
  priceUZS: number;
  prepMinutes: number;
  description: string;
};

export const MENU: MenuItem[] = [
  { id: 'plov', name: 'Traditional Uzbek Plov', category: 'Main dishes', priceUZS: 45000, prepMinutes: 60, description: 'Rice cooked with carrots, onions and tender beef.' },
  { id: 'manti', name: 'Manti', category: 'Main dishes', priceUZS: 38000, prepMinutes: 35, description: 'Steamed dumplings with a savoury filling.' },
  { id: 'somsa', name: 'Beef Somsa', category: 'Starters', priceUZS: 16000, prepMinutes: 25, description: 'Oven-baked pastry with beef and onions.' },
  { id: 'salad', name: 'Achichuk Salad', category: 'Salads', priceUZS: 20000, prepMinutes: 10, description: 'Fresh tomatoes, onions and herbs.' },
  { id: 'tea', name: 'Green Tea', category: 'Drinks', priceUZS: 8000, prepMinutes: 5, description: 'Traditional Uzbek green tea.' },
];

export function money(value: number) {
  return `${value.toLocaleString('en-US')} UZS`;
}
