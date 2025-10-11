import { TypedSupabaseClient } from "../supabase/types";

export async function getTodos(client: TypedSupabaseClient) {
  const { data, error } = await client
    .from("todos")
    .select("*")
    .order("order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return data;
}
