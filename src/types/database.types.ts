type Order = { id: string; user_id: string | null; number: number; total: number; created_at: string };
type OrderItem = { order_id: string; slug: string; quantity: number; price: number };

type Table<Row, Relationships extends unknown[] = []> = { Row: Row; Insert: never; Update: never; Relationships: Relationships };

/** The part of the shared Supabase project that belongs to this app: the `sneakers` schema. */
export type Database = {
  sneakers: {
    Tables: {
      orders: Table<Order>;
      order_items: Table<
        OrderItem,
        [
          {
            foreignKeyName: 'order_items_order_id_fkey';
            columns: ['order_id'];
            isOneToOne: false;
            referencedRelation: 'orders';
            referencedColumns: ['id'];
          },
        ]
      >;
    };
    Views: Record<string, never>;
    Functions: {
      place_order: {
        Args: {
          order_id: string;
          name: string;
          email: string;
          address: string;
          city: string;
          zip: string;
          country: string;
          items: { slug: string; quantity: number }[];
        };
        Returns: { number: number; total: number };
      };
      claim: { Args: { ids: string[] }; Returns: undefined };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
