"use client";

import { queryClient } from "@/lib/query-client";
import { QueryClientProvider } from "@tanstack/react-query";
import { UserProvider } from "@/lib/auth-context";
import { Suspense, type ReactNode } from "react";
import { Loader2 } from "lucide-react";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <UserProvider>
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center">
              <Loader2 className="w-8 h-8 animate-spin color-[var(--cerulean)]" />
            </div>
          }
        >
          {children}
        </Suspense>
      </UserProvider>
    </QueryClientProvider>
  );
}
