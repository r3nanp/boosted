import { N8N_WEBHOOK_URL } from "@/lib/constants";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const schema = z.object({
  id: z.uuid(),
  email: z.email(),
  title: z.string(),
  description: z.string().nullish(),
});

const CORS_HEADERS = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export const POST = async (req: Request) => {
  if (!N8N_WEBHOOK_URL) {
    throw new Error("N8N_WEBHOOK_URL is not set");
  }

  const supabase = await createClient();
  const parsedResult = schema.safeParse(await req.json());

  if (!parsedResult.success) {
    return new Response(
      JSON.stringify({ ok: false, error: parsedResult.error.message }),
      { status: 400, headers: CORS_HEADERS }
    );
  }

  const { id, email, title, description } = parsedResult.data;

  const { data: user, error: userError } = await supabase
    .from("users")
    .select("*")
    .eq("email", email)
    .single();

  if (userError) {
    return new Response(
      JSON.stringify({ ok: false, error: userError.message }),
      {
        status: 500,
        headers: CORS_HEADERS,
      }
    );
  }

  await fetch(N8N_WEBHOOK_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      todo_id: id,
      email: user.email,
      todo_title: title,
      todo_description: description,
    }),
  });

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: CORS_HEADERS,
  });
};
