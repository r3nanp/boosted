"use client";

import { toast } from "sonner";
import { useSupabaseBrowser } from "@/lib/supabase/client";
import type { Todo } from "@/lib/supabase/types";
import {
  useMutation,
  useQueryClient,
  useSuspenseQuery,
} from "@tanstack/react-query";
import { getTodos } from "@/lib/queries/get-todos";
import { createTodo } from "@/lib/queries/create-todo";
import { deleteTodo } from "@/lib/queries/delete-todo";
import { updateTodo } from "@/lib/queries/update-todo";

export function useTodos(email: string) {
  const supabase = useSupabaseBrowser();
  const {
    data,
    isLoading,
    error,
    refetch: refreshTodos,
  } = useSuspenseQuery({
    queryKey: ["todos", email],
    queryFn: () => getTodos(supabase, email),
  });

  return {
    todos: data || [],
    isLoading,
    error,
    refreshTodos,
  };
}

export const useToggleTodo = (email: string) => {
  const supabase = useSupabaseBrowser();
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["toggleTodo", email],
    mutationFn: async ({ id }: { id: string }) => {
      try {
        const { data } = await updateTodo(supabase, {
          id,
          updates: { completed_at: new Date().toISOString() },
          email,
        });

        return data;
      } catch (err) {
        console.error("Error toggling todo:", err);
        throw err;
      }
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["todos", email] });

      toast.success("Todo toggled", {
        icon: "🔄",
      });
    },
    onError: () => {
      toast.error("Error toggling todo");
    },
  });
};

export const useCreateTodo = (email: string) => {
  const supabase = useSupabaseBrowser();
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["createTodo"],
    mutationFn: async (todo: Pick<Todo, "description" | "title">) => {
      try {
        const data = await createTodo(supabase, todo, email);

        return data;
      } catch (err) {
        console.error("Error creating todo:", err);
        toast.error("Error creating todo");
        throw err;
      }
    },
    onSuccess: async (data) => {
      await queryClient.invalidateQueries({ queryKey: ["todos", email] });

      toast.success("Todo created", {
        icon: "✅",
      });

      toast.promise(
        fetch("/api/v1/webhook", {
          method: "POST",
          body: JSON.stringify({
            id: data.id,
            email,
            title: data.title,
            description: data.description ?? null,
          }),
        }),
        {
          loading: "AI enhancement is in progress",
          success: "AI enhancement is complete",
          error: "Error enhancing todo",
        }
      );
    },
    onError: () => {
      toast.error("Error creating todo");
    },
  });
};

export const useDeleteTodo = (email: string) => {
  const supabase = useSupabaseBrowser();
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["deleteTodo"],
    mutationFn: async (id: string) => {
      try {
        const { error: deleteError } = await deleteTodo(supabase, {
          id,
          email,
        });

        if (deleteError) {
          throw deleteError;
        }
      } catch (err) {
        console.error("Error deleting todo:", err);
        throw err;
      }
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["todos", email] });

      toast.success("Todo deleted", {
        icon: "🗑️",
      });
    },
    onError: () => {
      toast.error("Error deleting todo");
    },
  });
};

export const useUpdateTodo = (email: string) => {
  const supabase = useSupabaseBrowser();
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["updateTodo"],
    mutationFn: async ({
      id,
      updates,
    }: {
      id: string;
      updates: Partial<Todo>;
    }) => {
      try {
        const { data } = await updateTodo(supabase, { id, updates, email });

        if (!data) {
          throw new Error("Todo not found");
        }

        return data;
      } catch (err) {
        console.error("Error updating todo:", err);
        throw err;
      }
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["todos", email] });

      toast.success("Todo updated", {
        icon: "✅",
      });
    },
    onError: () => {
      toast.error("Error updating todo");
    },
  });
};
