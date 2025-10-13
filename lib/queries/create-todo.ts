import type { Todo, TypedSupabaseClient } from "../supabase/types";

export async function createTodo(
  client: TypedSupabaseClient,
  todo: Pick<Todo, "title" | "description">,
  email: string,
) {
  const { data, error } = await client
    .from("users")
    .select("*")
    .eq("email", email)
    .single();

  if (error) {
    throw error;
  }

  const { data: todoData, error: todoError } = await client
    .from("todos")
    .insert([{ ...todo, user_id: data.id }])
    .select(
      "id, title, description, completed_at, created_at, updated_at, order",
    )
    .single();

  if (todoError) {
    throw todoError;
  }

  return todoData;
}
