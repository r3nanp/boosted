import { TypedSupabaseClient } from "../supabase/types";

export async function getTodos(client: TypedSupabaseClient, email: string) {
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
    .select(
      "id, title, description, completed_at, created_at, updated_at, order",
    )
    .eq("user_id", user.id)
    .order("order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return data;
}
