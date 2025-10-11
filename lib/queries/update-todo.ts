import { Todo, TypedSupabaseClient } from "../supabase/types";

export async function updateTodo(
  client: TypedSupabaseClient,
  id: string,
  updates: Partial<Todo>
) {
  const { data, error } = await client
    .from("todos")
    .select()
    .eq("id", id)
    .single();

  if (!data || error) {
    throw new Error("Todo not found");
  }

  const { data: updatedData, error: updatedError } = await client
    .from("todos")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  return { data: updatedData, error: updatedError };
}
