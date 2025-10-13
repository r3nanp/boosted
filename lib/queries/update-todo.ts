import { Todo, TypedSupabaseClient } from "../supabase/types";

export async function updateTodo(
  client: TypedSupabaseClient,
  {
    id,
    updates,
    email,
  }: {
    id: string;
    updates: Partial<Todo>;
    email: string;
  },
) {
  const { data, error } = await client
    .from("users")
    .select()
    .eq("email", email)
    .single();

  if (!data || error) {
    throw new Error("Todo not found");
  }

  const { data: updatedData, error: updatedError } = await client
    .from("todos")
    .update(updates)
    .eq("id", id)
    .eq("user_id", data.id)
    .select(
      "id, title, description, completed_at, created_at, updated_at, order",
    )
    .single();

  return { data: updatedData, error: updatedError };
}
