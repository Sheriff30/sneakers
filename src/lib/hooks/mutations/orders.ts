'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';

import { ordersApi } from '@api/handlers/orders';

export const usePlaceOrderMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({ mutationFn: ordersApi.create, onSuccess: () => queryClient.invalidateQueries({ queryKey: ['orders'] }) });
};
