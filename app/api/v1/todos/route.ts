import { createTodo } from "@/lib/queries/create-todo";
import { getTodos } from "@/lib/queries/get-todos";
import { updateTodo } from "@/lib/queries/update-todo";
import { createClient } from "@/lib/supabase/server";
import z from "zod";

const GETSchema = z.object({
  email: z.email(),
});

export const OPTIONS = async () => {
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
};

export const HEAD = async (req: Request) => {
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
};

export const GET = async (req: Request) => {
  const { searchParams } = new URL(req.url);
  const spEmail = searchParams.get("email");

  const parsedEmail = GETSchema.safeParse({ email: spEmail });

  if (!parsedEmail.success) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: parsedEmail.error.message,
      }),
      {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
        status: 422,
      },
    );
  }

  const supabase = await createClient();
  const { email } = parsedEmail.data;

  if (!email) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: "Email is required",
      }),
      { status: 400 },
    );
  }

  try {
    const todos = await getTodos(supabase, email);

    return new Response(JSON.stringify(todos), {
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
      status: 200,
    });
  } catch (error) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: error instanceof Error ? error.message : "Unknown error",
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      },
    );
  }
};

const POSTSchema = z.object({
  email: z.email(),
  title: z.string(),
  description: z.string(),
});

export const POST = async (req: Request) => {
  const supabase = await createClient();
  const parsedResult = POSTSchema.safeParse(await req.json());

  if (!parsedResult.success) {
    const errors = parsedResult.error.issues
      .map((issue) => issue.message)
      .join(", ");

    return new Response(
      JSON.stringify({
        ok: false,
        error: errors,
      }),
      {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      },
    );
  }

  const { email, title, description } = parsedResult.data;

  try {
    const todo = await createTodo(supabase, { title, description }, email);

    return new Response(
      JSON.stringify({
        ok: true,
        todo,
      }),
      {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      },
    );
  } catch (error) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: error instanceof Error ? error.message : "Unknown error",
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      },
    );
  }
};

const PUTSchema = z.object({
  email: z.email(),
  id: z.uuid(),
  title: z.string(),
  description: z.string(),
});

export const PUT = async (req: Request) => {
  const supabase = await createClient();
  const parsedResult = PUTSchema.safeParse(await req.json());

  if (!parsedResult.success) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: parsedResult.error.message,
      }),
      {
        status: 400,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      },
    );
  }

  const { email, id, title, description } = parsedResult.data;

  try {
    const todo = await updateTodo(supabase, {
      id,
      updates: { title, description },
      email,
    });

    return new Response(JSON.stringify({ ok: true, todo }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: error instanceof Error ? error.message : "Unknown error",
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      },
    );
  }
};
