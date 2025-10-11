import { Todo, TypedSupabaseClient } from "../supabase/types";

export function createTodo(
  client: TypedSupabaseClient,
  todo: Pick<Todo, "title" | "description">
) {
  return client.from("todos").insert([todo]).select().single().throwOnError();
}
