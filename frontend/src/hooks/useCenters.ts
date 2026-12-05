import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/api";
import type { Center, CreateCenterBody, UpdateCenterBody } from "../lib/types";

// Active centers: the ones offered in forms and filters.
export function useCenters() {
  return useQuery({
    queryKey: ["centers"],
    queryFn: () => api<Center[]>("/centers"),
    staleTime: 5 * 60 * 1000,
  });
}

// All centers, including inactive ones (admins only).
export function useAllCenters() {
  return useQuery({
    queryKey: ["centers", "all"],
    queryFn: () => api<Center[]>("/centers?includeInactive=true"),
  });
}

// A center appears in lists of centers, transfers and users, so all of them are reloaded.
function useInvalidateCenters() {
  const queryClient = useQueryClient();
  return () => {
    void queryClient.invalidateQueries({ queryKey: ["centers"] });
    void queryClient.invalidateQueries({ queryKey: ["transfers"] });
    void queryClient.invalidateQueries({ queryKey: ["users"] });
  };
}

export function useCreateCenter() {
  const invalidate = useInvalidateCenters();
  return useMutation({
    mutationFn: (body: CreateCenterBody) =>
      api<Center>("/centers", { method: "POST", body }),
    onSuccess: invalidate,
  });
}

export function useUpdateCenter() {
  const invalidate = useInvalidateCenters();
  return useMutation({
    mutationFn: ({ id, body }: { id: number; body: UpdateCenterBody }) =>
      api<Center>(`/centers/${id}`, { method: "PATCH", body }),
    onSettled: invalidate,
  });
}
