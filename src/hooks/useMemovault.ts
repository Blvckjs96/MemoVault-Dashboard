import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";

export function useStats() {
  return useQuery({ queryKey: ["stats"], queryFn: api.getStats, refetchInterval: 10000 });
}

export function useMemories(limit = 50) {
  return useQuery({ queryKey: ["memories", limit], queryFn: () => api.listMemories(limit) });
}

export function useProfile() {
  return useQuery({ queryKey: ["profile"], queryFn: api.getProfile });
}

export function useAddMemory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ content, type, skipScoring }: { content: string; type?: string; skipScoring?: boolean }) =>
      api.addMemory(content, type, skipScoring),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["memories"] });
      qc.invalidateQueries({ queryKey: ["stats"] });
    },
  });
}

export function useDeleteMemory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.deleteMemory(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["memories"] });
      qc.invalidateQueries({ queryKey: ["stats"] });
    },
  });
}

export function useSearchMemories() {
  return useMutation({
    mutationFn: ({ query, topK, memoryType }: { query: string; topK?: number; memoryType?: string }) =>
      api.searchMemories(query, topK, memoryType),
  });
}

export function useUpdateProfile() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ field, value }: { field: string; value: unknown }) =>
      api.updateProfile(field, value),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["profile"] }),
  });
}

export function useConsolidate() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (threshold?: number) => api.consolidateMemories(threshold),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["memories"] });
      qc.invalidateQueries({ queryKey: ["stats"] });
    },
  });
}

export function useEndSession() {
  return useMutation({ mutationFn: () => api.endSession() });
}

export function useStartSession() {
  return useMutation({
    mutationFn: (firstMessage?: string) => api.startSession(firstMessage),
  });
}
