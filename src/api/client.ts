const API_BASE = localStorage.getItem("memovault_api_url") || "http://localhost:8080";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail || "Request failed");
  }
  return res.json();
}

// Types
export interface Memory {
  id: string;
  memory: string;
  type: string | null;
  created_at: string | null;
}

export interface Stats {
  status: string;
  memory_count: number;
  auto_score: boolean;
  importance_threshold: number;
  backend: string;
  profile: Record<string, unknown>;
  memory_types: Record<string, number>;
}

export interface Profile {
  name: string | null;
  timezone: string | null;
  language: string | null;
  style: string | null;
  projects: string[];
  preferences: Record<string, unknown>;
  custom_fields: Record<string, unknown>;
}

export interface SessionContext {
  profile: string;
  recap: string[];
  relevant_facts: string[];
}

// API functions
export const api = {
  // Status
  getStatus: () => request<{ status: string; memory_count: number }>("/status"),
  getStats: () => request<Stats>("/stats"),

  // Memories
  listMemories: (limit = 50) =>
    request<{ memories: Memory[]; total: number; returned: number }>(
      `/memories?limit=${limit}`
    ),
  addMemory: (content: string, type?: string, skipScoring = false) =>
    request<Memory>("/memories", {
      method: "POST",
      body: JSON.stringify({ content, type, skip_scoring: skipScoring }),
    }),
  searchMemories: (query: string, topK = 5, memoryType?: string, source?: string) =>
    request<{ memories: Memory[]; total: number }>("/memories/search", {
      method: "POST",
      body: JSON.stringify({ query, top_k: topK, memory_type: memoryType, source }),
    }),
  deleteMemory: (id: string) =>
    request<{ message: string }>(`/memories/${id}`, { method: "DELETE" }),
  clearMemories: () =>
    request<{ message: string }>("/memories", { method: "DELETE" }),
  consolidateMemories: (threshold = 0.85) =>
    request<{ status: string; merged_groups: number; total_removed: number }>(
      "/memories/consolidate",
      { method: "POST", body: JSON.stringify({ threshold }) }
    ),

  // Profile
  getProfile: () => request<Profile>("/profile"),
  updateProfile: (field: string, value: unknown) =>
    request<{ message: string }>(`/profile/${field}`, {
      method: "PUT",
      body: JSON.stringify({ value }),
    }),

  // Sessions
  startSession: (firstMessage?: string) =>
    request<SessionContext>("/session/start", {
      method: "POST",
      body: JSON.stringify({ first_message: firstMessage }),
    }),
  endSession: () =>
    request<{ summary: string | null; message: string }>("/session/end", {
      method: "POST",
    }),

  // Chat
  chat: (query: string, topK = 5) =>
    request<{ response: string; memories_used: number }>("/chat", {
      method: "POST",
      body: JSON.stringify({ query, top_k: topK }),
    }),
};
