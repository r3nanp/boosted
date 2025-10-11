import { TypedSupabaseClient } from "../supabase/types";

export async function deleteTodo(client: TypedSupabaseClient, id: string) {
  const { data, error } = await client
    .from("todos")
    .select("*")
    .eq("id", id)
    .single()
    .throwOnError();

  if (data !== null) {
    await client.from("todos").delete().eq("id", id).throwOnError();
  }

  return { data, error };
}
