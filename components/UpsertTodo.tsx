import { useEffect, useState } from "react";
import type { Todo } from "@/lib/supabase/types";
import { Sparkles } from "lucide-react";
import { toast } from "sonner";

type TodoWithId = Pick<Todo, "title" | "description"> & { id: string | null };

export const UpsertTodo = ({
  onSubmit,
  onClose,
  todo,
  onEnhanceWithAI,
}: {
  onSubmit: (todo: TodoWithId) => void;
  onClose: () => void;
  todo: Todo | null;
  onEnhanceWithAI?: (
    todo: TodoWithId,
    setTitle: (v: string) => void,
    setDescription: (v: string) => void
  ) => Promise<void>;
}) => {
  const [title, setTitle] = useState(todo?.title ?? "");
  const [description, setDescription] = useState(todo?.description ?? "");
  const [isEnhancing, setIsEnhancing] = useState(false);

  const handleEnhanceWithAI = () => {
    if (!onEnhanceWithAI) return;

    try {
      setIsEnhancing(true);

      toast.promise(
        onEnhanceWithAI(
          { id: todo?.id ?? null, title, description },
          (newTitle: string) => setTitle(newTitle),
          (newDesc: string) => setDescription(newDesc)
        ),
        {
          loading: "Enhancing todo with AI...",
          success: "Todo enhanced with AI",
          error: "Error enhancing todo with AI",
        }
      );
    } catch (err) {
      console.error("Error enhancing todo with AI:", err);
    } finally {
      setIsEnhancing(false);
    }
  };

  useEffect(() => {
    if (!todo) return;

    setTitle(todo.title);
    setDescription(todo.description ?? "");
  }, [todo]);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({
          id: todo?.id ?? null,
          title,
          description,
        });
        onClose();
      }}
      className="space-y-5"
    >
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
          placeholder="What do you need to do?"
          className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:border-transparent hover:border-[rgba(255, 255, 255, 0.2)]"
          style={{
            backgroundColor: "var(--gunmetal)",
            borderColor: "var(--cerulean)",
            color: "var(--text-primary)",
          }}
          autoFocus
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
          placeholder="Add details..."
          rows={3}
          className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:border-transparent hover:border-[rgba(255, 255, 255, 0.2)] focus:border-[rgba(255, 255, 255, 0.2)] bg-[var(--gunmetal)] color-[var(--text-primary)] resize-y"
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
        {todo ? (
          <button
            type="button"
            tabIndex={0}
            aria-label="Enhance with AI"
            disabled={isEnhancing}
            onClick={handleEnhanceWithAI}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                handleEnhanceWithAI();
              }
            }}
            className="flex-1 px-6 py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl hover:bg-[#38bdf8] bg-[var(--cerulean)] color-[var(--text-primary)] disabled:opacity-60"
          >
            <Sparkles
              className="w-5 h-5 color-[var(--text-primary)]"
              aria-hidden="true"
            />
            {isEnhancing ? "Enhancing..." : "Enhance with AI"}
          </button>
        ) : null}
        <button
          type="submit"
          className="flex-1 px-6 py-3 rounded-xl font-medium transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 hover:bg-[#3a8db5] bg-[var(--cerulean)] color-[var(--text-primary)]"
        >
          Save Task
        </button>
      </div>
    </form>
  );
};
