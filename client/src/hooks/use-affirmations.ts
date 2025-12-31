import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type AffirmationInput } from "@shared/routes";

// Use shared api contract
export function useRandomAffirmation() {
  return useQuery({
    queryKey: [api.affirmations.getRandom.path],
    queryFn: async () => {
      const res = await fetch(api.affirmations.getRandom.path, { credentials: "include" });
      if (!res.ok) {
        if (res.status === 404) return null; // No affirmations yet
        throw new Error("Failed to fetch random affirmation");
      }
      return api.affirmations.getRandom.responses[200].parse(await res.json());
    },
    // Don't refetch automatically, we want the user to click the button
    refetchOnWindowFocus: false,
    staleTime: Infinity, 
  });
}

export function useCreateAffirmation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: AffirmationInput) => {
      const validated = api.affirmations.create.input.parse(data);
      const res = await fetch(api.affirmations.create.path, {
        method: api.affirmations.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.affirmations.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to create affirmation");
      }
      return api.affirmations.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      // Invalidate random so next fetch might get the new one
      queryClient.invalidateQueries({ queryKey: [api.affirmations.getRandom.path] });
    },
  });
}
