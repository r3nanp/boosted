import { TypedSupabaseClient } from "../supabase/types";

export async function deleteTodo(
  client: TypedSupabaseClient,
  {
    id,
    email,
  }: {
    id: string;
    email: string;
  },
) {
  const { data: user, error: userError } = await client
    .from("users")
    .select("*")
    .eq("email", email)
    .single();

  if (userError) {
    throw userError;
  }

  const { data, error } = await client
    .from("todos")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id)
    .select(
      "id, title, description, completed_at, created_at, updated_at, order",
    )
    .single();

  return { data, error };
}
