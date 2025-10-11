import { TypedSupabaseClient } from "../supabase/types";

export async function deleteTodo(
  client: TypedSupabaseClient,
  id: string,
  userId: string
) {
  const { data, error } = await client
    .from("todos")
    .select("*")
    .eq("id", id)
    .eq("user_id", userId)
    .single()
    .throwOnError();

  if (data !== null) {
    const { data } = await client
      .from("todos")
      .delete()
      .eq("id", id)
      .eq("user_id", userId)
      .select(
        "id, title, description, completed_at, created_at, updated_at, order"
      )
      .single();

    return { data, error };
  }

  return { data, error };
}
