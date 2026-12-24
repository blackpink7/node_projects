import { db } from './db.js';
import { products } from './schema.js';

// 1. Qo'shish
await db.insert(products).values([
  { name: 'Telefon', price: 3000000, category: 'Elektronika' },
  { name: 'Non', price: 5000, category: 'Oziq-ovqat' },
  { name: 'Krossovka', price: 600000, category: 'Kiyim', inStock: false },
  { name: 'Kitob', price: 45000, category: 'Kitoblar' },
  { name: 'Quloqchin', price: 250000, category: 'Elektronika' },
]);

// 2. O'qish
const all = await db.select().from(products);
console.log(all);

process.exit(0);