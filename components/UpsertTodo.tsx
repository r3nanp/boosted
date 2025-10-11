import { useState } from "react";
import type { Todo } from "@/lib/supabase/types";
import TextArea from "react-expanding-textarea";

export const UpsertTodo = ({
  onSubmit,
  onClose,
  todo,
}: {
  onSubmit: (todo: Pick<Todo, "title" | "description">) => void;
  onClose: () => void;
  todo: Todo | null;
}) => {
  const [title, setTitle] = useState(todo?.title ?? "");
  const [description, setDescription] = useState(todo?.description ?? "");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({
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
        <TextArea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add details..."
          rows={3}
          className="w-full px-4 py-3 h-full rounded-xl border focus:outline-none focus:ring-2 focus:border-transparent hover:border-[rgba(255, 255, 255, 0.2)] focus:border-[rgba(255, 255, 255, 0.2)] bg-[var(--gunmetal)] color-[var(--text-primary)]"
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
          Save Task
        </button>
      </div>
    </form>
  );
};
