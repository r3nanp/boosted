import { createClient } from "@/lib/supabase/server";
import z from "zod";

const schema = z.object({
  email: z.email(),
});

const CORS_HEADERS = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export const OPTIONS = async () => {
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: CORS_HEADERS,
  });
};

export const HEAD = async () => {
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: CORS_HEADERS,
  });
};

export const GET = async (
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) => {
  const { id } = await params;
  const url = new URL(req.url);
  const spEmail = url.searchParams.get("email");

  const parsedBody = schema.safeParse({ email: spEmail });

  if (!parsedBody.success) {
    return new Response(
      JSON.stringify({ ok: false, error: parsedBody.error.message }),
      {
        status: 400,
        headers: CORS_HEADERS,
      },
    );
  }

  const { email } = parsedBody.data;

  try {
    const supabase = await createClient();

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
        },
      );
    }

    const { data, error } = await supabase
      .from("todos")
      .select("*")
      .eq("id", id)
      .eq("user_id", user.id)
      .single();

    if (error) {
      return new Response(JSON.stringify({ ok: false, error: error.message }), {
        status: 500,
        headers: CORS_HEADERS,
      });
    }

    return new Response(JSON.stringify({ ok: true, todo: data }), {
      status: 200,
      headers: CORS_HEADERS,
    });
  } catch (error) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: error instanceof Error ? error.message : "Unknown error",
      }),
      {
        status: 500,
        headers: CORS_HEADERS,
      },
    );
  }
};
