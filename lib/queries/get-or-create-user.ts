import { TypedSupabaseClient } from "../supabase/types";

export async function getOrCreateUser(
  client: TypedSupabaseClient,
  email: string,
) {
  const { data: existingUser, error: findError } = await client
    .from("users")
    .select("email, created_at")
    .eq("email", email)
    .single();

  if (existingUser) {
    return { data: existingUser, error: null };
  }

  const { data: newUser, error: createError } = await client
    .from("users")
    .insert([{ email }])
    .select("email, created_at")
    .single();

  if (createError) {
    throw createError;
  }

  return { data: newUser, error: null };
}
