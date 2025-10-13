"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
  useCallback,
} from "react";
import { useSupabaseBrowser } from "./supabase/client";
import type { User } from "./supabase/types";
import { getOrCreateUser } from "./queries/get-or-create-user";

interface UserContextType {
  user: Omit<User, "id"> | null;
  setUserInfo: (email: string) => Promise<void>;
  isLoading: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const supabase = useSupabaseBrowser();
  const [user, setUser] = useState<Omit<User, "id"> | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const setUserInfo = useCallback(
    async (email: string) => {
      setIsLoading(true);
      try {
        const { data, error } = await getOrCreateUser(supabase, email);

        if (data && !error) {
          setUser({
            email: data.email,
            created_at: data.created_at,
          });
          localStorage.setItem("boosted_user", JSON.stringify(data));
        } else {
          setUser(null);
          localStorage.removeItem("boosted_user");
        }
      } catch {
        setUser(null);
        localStorage.removeItem("boosted_user");
      }
      setIsLoading(false);
    },
    [supabase],
  );

  useEffect(() => {
    const local = localStorage.getItem("boosted_user");

    if (local) {
      try {
        const parsed = JSON.parse(local);
        setUser((state) => ({
          ...state,
          email: parsed.email,
          created_at: parsed.created_at,
        }));
      } catch {
        setUser(null);
      }
    }
  }, []);

  return (
    <UserContext.Provider value={{ user, setUserInfo, isLoading }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}
