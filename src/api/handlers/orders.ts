import type { CartLine, OrderForCreateDto, OrderForReadDto } from '@app-types';

import { GUEST_STORAGE_KEY } from '@constants';
import { getPersistentData, persistData } from '@utils';

// Loaded when an order is placed or looked up, so browsing the shop never downloads Supabase.
const client = async () => (await import('@api/config/SupabaseClient')).supabase;

const guestIds = () => getPersistentData<string[], string[]>(GUEST_STORAGE_KEY, []);

export const ordersApi = {
  /** Places the order and answers with what the database charged. Sending the same id again stores nothing new. */
  async create({ id, isGuest, ...order }: OrderForCreateDto & { isGuest: boolean }): Promise<{ number: number; total: number }> {
    const { data, error } = await (await client()).rpc('place_order', { order_id: id, ...order });
    if (error) throw error;
    if (isGuest) persistData(GUEST_STORAGE_KEY, [...guestIds(), id]);
    return data;
  },

  /** The signed-in buyer's, newest first, with any they placed here before they had an account. */
  async getMine(): Promise<OrderForReadDto[]> {
    const db = await client();
    const ids = guestIds();
    if (ids.length) {
      const { error } = await db.rpc('claim', { ids });
      if (error) throw error;
      localStorage.removeItem(GUEST_STORAGE_KEY);
    }
    const { data, error } = await db
      .from('orders')
      .select('id, number, total, created_at, order_items(slug, quantity, price)')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data.map(({ created_at: createdAt, order_items: items, ...order }) => ({
      ...order,
      createdAt,
      items: items as (CartLine & { price: number })[],
    }));
  },
};
