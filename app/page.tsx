"use client";

import { useState, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Loader2, AlertCircle } from "lucide-react";
import TodoCard from "@/components/TodoCard";
import CreateTodoModal from "@/components/CreateTodoModal";
import {
  useCreateTodo,
  useDeleteTodo,
  useTodos,
  useToggleTodo,
} from "@/hooks/useTodos";

function BoostedHeader() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8"
    >
      <h1 className="text-4xl sm:text-5xl font-semibold mb-2 color-[var(--text-primary)]">
        Boosted
      </h1>
      <p style={{ color: "var(--text-muted)" }}>
        Boosted is a simple todo app with AI-powered tasks to help you stay
        focused and productive
      </p>
    </motion.header>
  );
}

function TodosSection({
  onToggle,
  onDelete,
  onCreate,
  openModal,
  setOpenModal,
}: {
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onCreate: (todoData: {
    title: string;
    description: string;
    color: string;
  }) => Promise<void>;
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
}) {
  const { todos, isLoading, error } = useTodos();

  const activeTodos = todos.filter((t) => t.completed_at === null);
  const completedTodos = todos.filter((t) => t.completed_at !== null);

  return (
    <>
      <div className="space-y-6">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setOpenModal(true)}
          className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all"
          style={{
            background:
              "linear-gradient(135deg, var(--cerulean) 0%, var(--dark-slate-gray) 100%)",
            color: "var(--text-primary)",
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
                  />
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>

      <CreateTodoModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        onCreate={onCreate}
      />
    </>
  );
}

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const createTodoMutation = useCreateTodo();
  const toggleTodoMutation = useToggleTodo();
  const deleteTodoMutation = useDeleteTodo();

  const handleCreateTodo = async (todoData: {
    title: string;
    description: string;
  }) => {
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

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <BoostedHeader />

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
            openModal={isModalOpen}
            setOpenModal={setIsModalOpen}
          />
        </Suspense>
      </div>
    </div>
  );
}
