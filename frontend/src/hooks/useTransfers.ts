import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { api } from "../lib/api";
import type {
  CreateTransferBody,
  Paginated,
  Transfer,
  TransferDetail,
  TransferStatus,
  Urgency,
} from "../lib/types";

export type TransferFilters = {
  status?: TransferStatus;
  statuses?: TransferStatus[];
  urgency?: Urgency;
  centerId?: number;
  driverId?: number;
  q?: string;
  sort?: "created" | "urgency" | "scheduled";
  page: number;
  pageSize: number;
};

export function useTransfers(
  filters: TransferFilters,
  options: { enabled?: boolean } = {},
) {
  return useQuery({
    queryKey: ["transfers", filters],
    queryFn: () => {
      const params = new URLSearchParams({
        page: String(filters.page),
        pageSize: String(filters.pageSize),
      });
      if (filters.statuses && filters.statuses.length > 0) {
        params.set("status", filters.statuses.join(","));
      } else if (filters.status) {
        params.set("status", filters.status);
      }
      if (filters.urgency) params.set("urgency", filters.urgency);
      if (filters.centerId) params.set("centerId", String(filters.centerId));
      if (filters.driverId) params.set("driverId", String(filters.driverId));
      if (filters.q) params.set("q", filters.q);
      if (filters.sort) params.set("sort", filters.sort);
      return api<Paginated<Transfer>>(`/transfers?${params.toString()}`);
    },
    placeholderData: keepPreviousData,
    enabled: options.enabled ?? true,
  });
}

export function useCreateTransfer() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: CreateTransferBody) =>
      api<Transfer>("/transfers", { method: "POST", body }),
    onSuccess: () => {
      // The lists are out of date now: they will be requested again.
      void queryClient.invalidateQueries({ queryKey: ["transfers"] });
    },
  });
}

export function useTransfer(id: number) {
  return useQuery({
    queryKey: ["transfers", "detail", id],
    queryFn: () => api<TransferDetail>(`/transfers/${id}`),
    enabled: Number.isInteger(id) && id > 0,
  });
}

export function useUpdateTransfer(id: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: CreateTransferBody) =>
      api<Transfer>(`/transfers/${id}`, { method: "PATCH", body }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["transfers"] });
    },
  });
}

type TransferAction = "release" | "start" | "deliver" | "cancel";

export function useTransferAction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, action }: { id: number; action: TransferAction }) =>
      api<Transfer>(`/transfers/${id}/${action}`, { method: "POST" }),
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: ["transfers"] });
    },
  });
}

export function useAssignTransfer(id: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: { driverId?: number; scheduledAt: string }) =>
      api<Transfer>(`/transfers/${id}/assign`, { method: "POST", body }),
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: ["transfers"] });
    },
  });
}

export function useRescheduleTransfer(id: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: { scheduledAt: string }) =>
      api<Transfer>(`/transfers/${id}/schedule`, { method: "PATCH", body }),
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: ["transfers"] });
    },
  });
}
