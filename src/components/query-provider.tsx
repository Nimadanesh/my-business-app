"use client";

import * as React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

export function QueryProvider({ children }: { children: React.ReactNode }) {
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}

// // Access the client
// const queryClient = useQueryClient()

// // Queries
// const query = useQuery({ queryKey: ['todos'], queryFn: getTodos })

// // Mutations
// const mutation = useMutation({
//   mutationFn: postTodo,
//   onSuccess: () => {
//     // Invalidate and refetch
//     queryClient.invalidateQueries({ queryKey: ['todos'] })
//   },
// })
