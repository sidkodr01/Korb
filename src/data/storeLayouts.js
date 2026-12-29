// Typical entrance-to-checkout order per chain. Branches differ, so treat these as
// defaults. To tune one, walk your store and reorder the array; nothing else changes.
import { AISLES, UNCATEGORIZED } from './aisleDictionary.js';

export const DEFAULT_STORE_ID = 'kaufland';

export const STORES = {
  // Produce/bakery -> dry goods -> counters -> frozen and dairy -> drinks before checkout,
  // as described on Kaufland's corporate blog. Household is not mentioned there; its
  // position is an assumption.
  kaufland: {
    id: 'kaufland',
    name: 'Kaufland',
    aisleOrder: ['produce', 'bakery', 'pantry', 'spices', 'meat', 'frozen', 'dairy', 'household', 'drinks'],
  },
  // Produce and bakery at the front, frozen at the end. The middle is an assumption.
  lidl: {
    id: 'lidl',
    name: 'Lidl',
    aisleOrder: ['bakery', 'produce', 'pantry', 'spices', 'drinks', 'household', 'meat', 'dairy', 'frozen'],
  },
  // Fresh food first, drinks and the bakery counter near the checkout. The middle is an
  // assumption.
  rewe: {
    id: 'rewe',
    name: 'Rewe',
    aisleOrder: ['produce', 'meat', 'dairy', 'pantry', 'spices', 'household', 'frozen', 'drinks', 'bakery'],
  },
};

export const STORE_LIST = Object.values(STORES);

/**
 * Full aisle order for a store. Uncategorized comes first so unknown items get sorted
 * before you start walking. Aisles missing from a layout are appended, never dropped.
 */
export function getAisleOrder(storeId) {
  const { aisleOrder } = STORES[storeId] ?? STORES[DEFAULT_STORE_ID];
  const missing = Object.keys(AISLES).filter((id) => id !== UNCATEGORIZED && !aisleOrder.includes(id));
  return [UNCATEGORIZED, ...aisleOrder, ...missing];
}
