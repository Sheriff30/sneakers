'use client';

import { useQuery } from '@tanstack/react-query';

import { ordersApi } from '@api/handlers/orders';

export const useMyOrdersQuery = (email: string | undefined) =>
  useQuery({ queryKey: ['orders', email], queryFn: ordersApi.getMine, enabled: !!email });
