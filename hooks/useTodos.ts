"use client";

import { toast } from "sonner";
import { useSupabaseBrowser } from "@/lib/supabase/client";
import { Todo } from "@/lib/supabase/types";
import {
  useMutation,
  useQueryClient,
  useSuspenseQuery,
} from "@tanstack/react-query";
import { getTodos } from "@/lib/queries/get-todos";
import { createTodo } from "@/lib/queries/create-todo";
import { deleteTodo } from "@/lib/queries/delete-todo";
import { updateTodo } from "@/lib/queries/update-todo";

export function useTodos() {
  const supabase = useSupabaseBrowser();
  const {
    data,
    isLoading,
    error,
    refetch: refreshTodos,
  } = useSuspenseQuery({
    queryKey: ["todos"],
    queryFn: () => getTodos(supabase),
  });

  return {
    todos: data || [],
    isLoading,
    error,
    refreshTodos,
  };
}

export const useToggleTodo = () => {
  const supabase = useSupabaseBrowser();
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["toggleTodo"],
    mutationFn: async ({ id }: { id: string }) => {
      try {
        const { data } = await updateTodo(supabase, id, { completed_at: null });

        return data;
      } catch (err) {
        console.error("Error toggling todo:", err);
        throw err;
      }
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["todos"] });

      toast.success("Todo toggled", {
        icon: "🔄",
      });
    },
    onError: () => {
      toast.error("Error toggling todo");
    },
  });
};

export const useCreateTodo = () => {
  const supabase = useSupabaseBrowser();
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["createTodo"],
    mutationFn: async (todo: Pick<Todo, "description" | "title">) => {
      try {
        const { data } = await createTodo(supabase, todo);

        return data;
      } catch (err) {
        console.error("Error creating todo:", err);
        toast.error("Error creating todo");
        throw err;
      }
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["todos"] });

      toast.success("Todo created", {
        icon: "✅",
      });
    },
    onError: () => {
      toast.error("Error creating todo");
    },
  });
};

export const useDeleteTodo = () => {
  const supabase = useSupabaseBrowser();
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["deleteTodo"],
    mutationFn: async (id: string) => {
      try {
        const { error: deleteError } = await deleteTodo(supabase, id);

        if (deleteError) {
          throw deleteError;
        }
      } catch (err) {
        console.error("Error deleting todo:", err);
        throw err;
      }
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["todos"] });

      toast.success("Todo deleted", {
        icon: "🗑️",
      });
    },
    onError: () => {
      toast.error("Error deleting todo");
    },
  });
};

export const useUpdateTodo = () => {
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
        const { data } = await updateTodo(supabase, id, updates);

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
      await queryClient.invalidateQueries({ queryKey: ["todos"] });

      toast.success("Todo updated", {
        icon: "✅",
      });
    },
    onError: () => {
      toast.error("Error updating todo");
    },
  });
};
