"use client";

import { useState, Suspense, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Loader2, AlertCircle, LogOut } from "lucide-react";
import TodoCard from "@/components/TodoCard";
import CreateTodoModal from "@/components/CreateTodoModal";
import {
  useCreateTodo,
  useDeleteTodo,
  useTodos,
  useToggleTodo,
  useUpdateTodo,
} from "@/hooks/useTodos";
import { useUser } from "@/lib/auth-context";
import type { Todo } from "@/lib/supabase/types";
import { UpsertTodo } from "@/components/UpsertTodo";
import { Bubble } from "@typebot.io/react";
import { TYPEBOT_ID, TYPEBOT_API_HOST } from "@/lib/constants";

function BoostedHeader({
  onLogout,
  userEmail,
}: {
  onLogout: () => void;
  userEmail: string;
}) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-4xl sm:text-5xl font-semibold mb-2 color-[var(--text-primary)]">
            Boosted
          </h1>
          <p style={{ color: "var(--text-muted)" }}>
            Boosted is a simple todo app with AI-powered tasks to help you stay
            focused and productive
          </p>
          <p className="text-sm mt-2" style={{ color: "var(--text-muted)" }}>
            Signed in as:{" "}
            <span style={{ color: "var(--cerulean)" }}>{userEmail}</span>
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onLogout}
          className="flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all"
          style={{
            backgroundColor: "var(--gunmetal)",
            color: "var(--text-primary)",
          }}
          title="Sign out"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden sm:inline">Sign out</span>
        </motion.button>
      </div>
    </motion.header>
  );
}

function TodosSection({
  onToggle,
  onDelete,
  onCreate,
  onEditOpen,
  openModal,
  setOpenModal,
  email,
}: {
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onCreate: (todoData: Pick<Todo, "title" | "description">) => Promise<void>;
  onEditOpen: (todo: Todo) => void;
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  email: string;
}) {
  const { todos, isLoading, error } = useTodos(email);

  const activeTodos = todos.filter((t) => t.completed_at === null);
  const completedTodos = todos.filter((t) => t.completed_at !== null);

  const handleEnhanceWithAI = async (
    todo: Pick<Todo, "title" | "description">,
    setTitle: (v: string) => void,
    setDescription: (v: string) => void
  ) => {
    const response = await fetch("/api/v1/webhook", {
      method: "POST",
      body: JSON.stringify({
        id: null,
        email,
        type: "enhance",
        title: todo.title,
        description: todo.description,
      }),
    });

    const data = await response.json();

    if (data.ok) {
      setTitle(data.title);
      setDescription(data.description);
    }
  };

  return (
    <>
      <div className="space-y-6">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setOpenModal(true)}
          className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all color-[var(--text-primary)]"
          style={{
            background:
              "linear-gradient(135deg, var(--cerulean) 0%, var(--dark-slate-gray) 100%)",
          }}
        >
          <Plus className="w-5 h-5" />
          Create New Task
        </motion.button>

        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <Loader2
              className="w-8 h-8 animate-spin"
              style={{ color: "var(--cerulean)" }}
            />
          </div>
        )}

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 p-4 rounded-2xl border"
            style={{
              backgroundColor: "rgba(255, 100, 100, 0.1)",
              borderColor: "rgba(255, 100, 100, 0.3)",
              color: "var(--text-primary)",
            }}
          >
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <div>
              <p className="font-medium">Error loading todos</p>
              <p className="text-sm opacity-90">
                {typeof error === "string"
                  ? error
                  : error instanceof Error
                  ? error.message
                  : "Unknown error"}
              </p>
              <p className="text-sm mt-2 opacity-75">
                Make sure you've set up Supabase correctly. Check
                SUPABASE_SETUP.md
              </p>
            </div>
          </motion.div>
        )}

        {!isLoading && !error && todos.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12 px-6 rounded-2xl shadow-md"
            style={{ backgroundColor: "var(--dark-slate-gray)" }}
          >
            <div className="text-6xl mb-4">📝</div>
            <h3
              className="text-xl font-semibold mb-2"
              style={{ color: "var(--text-primary)" }}
            >
              No tasks yet
            </h3>
            <p className="mb-6" style={{ color: "var(--text-muted)" }}>
              Create your first task and start being productive!
            </p>
          </motion.div>
        )}

        {!isLoading && activeTodos.length > 0 && (
          <div className="space-y-4">
            <h2
              className="text-xl font-semibold px-2"
              style={{ color: "var(--text-primary)" }}
            >
              Active Tasks ({activeTodos.length})
            </h2>
            <div className="grid gap-4">
              <AnimatePresence mode="popLayout">
                {activeTodos.map((todo) => (
                  <TodoCard
                    key={todo.id}
                    todo={todo}
                    onToggle={onToggle}
                    onDelete={onDelete}
                    onEdit={() => onEditOpen(todo)}
                  />
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}

        {!isLoading && completedTodos.length > 0 && (
          <div className="space-y-4">
            <h2
              className="text-xl font-semibold px-2"
              style={{ color: "var(--text-primary)" }}
            >
              Completed ({completedTodos.length})
            </h2>
            <div className="grid gap-4">
              <AnimatePresence mode="popLayout">
                {completedTodos.map((todo) => (
                  <TodoCard
                    key={todo.id}
                    todo={todo}
                    onToggle={onToggle}
                    onDelete={onDelete}
                    onEdit={() => onEditOpen(todo)}
                  />
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>

      {openModal ? (
        <CreateTodoModal isOpen={openModal} onClose={() => setOpenModal(false)}>
          <UpsertTodo
            todo={null}
            onSubmit={({ title, description }) => {
              onCreate({ title, description });
              setOpenModal(false);
            }}
            onEnhanceWithAI={handleEnhanceWithAI}
            onClose={() => setOpenModal(false)}
          />
        </CreateTodoModal>
      ) : null}
    </>
  );
}

function EditTodoModal({
  todo,
  isOpen,
  onClose,
  onEdit,
}: {
  todo: Todo | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit: (update: {
    id: string;
    title: string;
    description: string;
  }) => Promise<void>;
}) {
  const [title, setTitle] = useState(todo?.title ?? "");
  const [description, setDescription] = useState(todo?.description ?? "");

  useEffect(() => {
    if (todo) {
      setTitle(todo.title ?? "");
      setDescription(todo.description ?? "");
    }
  }, [todo, isOpen]);

  if (!todo) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onEdit({
      id: todo.id,
      title: title.trim(),
      description: description.trim(),
    });
  };

  return (
    <CreateTodoModal isOpen={isOpen} onClose={onClose} isEdit>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            className="block text-sm font-medium mb-2"
            style={{ color: "var(--text-primary)" }}
          >
            Title *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Edit title"
            className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:border-transparent hover:border-[rgba(255, 255, 255, 0.2)]"
            style={{
              backgroundColor: "var(--gunmetal)",
              borderColor: "var(--cerulean)",
              color: "var(--text-primary)",
            }}
            required
          />
        </div>

        <div>
          <label
            className="block text-sm font-medium mb-2"
            style={{ color: "var(--text-primary)" }}
          >
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Edit description..."
            rows={3}
            className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:border-transparent resize-none hover:border-[rgba(255, 255, 255, 0.2)] focus:border-[rgba(255, 255, 255, 0.2)] bg-[var(--gunmetal)] color-[var(--text-primary)]"
          />
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-6 py-3 rounded-xl font-medium transition-colors hover:bg-[rgba(255, 255, 255, 0.1)] color-[var(--text-primary)] bg-[var(--gunmetal)]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 px-6 py-3 rounded-xl font-medium transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 hover:bg-[#3a8db5] bg-[var(--cerulean)] color-[var(--text-primary)]"
          >
            Save Changes
          </button>
        </div>
      </form>
    </CreateTodoModal>
  );
}

export default function Home() {
  const { user, isLoading: authLoading } = useUser();
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editTodo, setEditTodo] = useState<Todo | null>(null);

  const createTodoMutation = useCreateTodo(user?.email || "");
  const toggleTodoMutation = useToggleTodo(user?.email || "");
  const deleteTodoMutation = useDeleteTodo(user?.email || "");
  const updateTodoMutation = useUpdateTodo(user?.email || "");

  const handleCreateTodo = async (
    todoData: Pick<Todo, "title" | "description">
  ) => {
    try {
      await createTodoMutation.mutateAsync(todoData);
      setIsModalOpen(false);
    } catch (err) {
      console.error("Failed to create todo:", err);
    }
  };

  const handleToggleTodo = async (id: string) => {
    await toggleTodoMutation.mutateAsync({ id });
  };

  const handleDeleteTodo = async (id: string) => {
    await deleteTodoMutation.mutateAsync(id);
  };

  const handleEditOpen = (todo: Todo) => {
    setEditTodo(todo);
    setIsEditModalOpen(true);
  };

  const handleEditTodo = async ({
    id,
    title,
    description,
  }: {
    id: string;
    title: string;
    description: string;
  }) => {
    try {
      await updateTodoMutation.mutateAsync({
        id,
        updates: { title, description },
      });
      setIsEditModalOpen(false);
      setEditTodo(null);
    } catch (err) {
      console.error("Failed to edit todo:", err);
    }
  };

  const handleEditModalClose = () => {
    setIsEditModalOpen(false);
    setEditTodo(null);
  };

  const handleLogout = () => {
    router.push("/login");
    window.localStorage.removeItem("boosted_user");
  };

  // We want to persist login, so rely on the `authLoading` state to ensure the app waits until
  // user context is loaded from localStorage or backend before redirecting to "/login".
  // Only redirect if we're done loading and no user is found. Don't hide content while loading.
  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [authLoading, user, router]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin" aria-label="Loading..." />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <BoostedHeader onLogout={handleLogout} userEmail={user.email} />

        <Suspense
          fallback={
            <div className="flex items-center justify-center py-12">
              <Loader2
                className="w-8 h-8 animate-spin"
                style={{ color: "var(--cerulean)" }}
              />
            </div>
          }
        >
          <TodosSection
            onToggle={handleToggleTodo}
            onDelete={handleDeleteTodo}
            onCreate={handleCreateTodo}
            onEditOpen={handleEditOpen}
            openModal={isModalOpen}
            setOpenModal={setIsModalOpen}
            email={user.email}
          />
        </Suspense>

        {isEditModalOpen && editTodo && (
          <EditTodoModal
            todo={editTodo}
            isOpen={isEditModalOpen}
            onClose={handleEditModalClose}
            onEdit={handleEditTodo}
          />
        )}

        <Bubble
          typebot={TYPEBOT_ID}
          apiHost={TYPEBOT_API_HOST}
          theme={{ button: { backgroundColor: "#1D1D1D" } }}
          prefilledVariables={{
            email: user.email,
          }}
        />
      </div>
    </div>
  );
}
