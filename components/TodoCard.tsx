/** biome-ignore-all lint/a11y/useSemanticElements: <fix> */
"use client";

import { motion } from "framer-motion";
import { Check, Trash2 } from "lucide-react";
import type { Todo } from "@/lib/supabase/types";
import { cn } from "@/lib/cn";

export function TodoCard({
  todo,
  onToggle,
  onDelete,
  onEdit,
}: {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit?: () => void;
}) {
  const isCompleted = todo.completed_at !== null;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group relative"
    >
      <div
        onClick={onEdit}
        role="button"
        tabIndex={0}
        onKeyUp={(e) => {
          if (e.key === "Enter") {
            onEdit?.();
          }
        }}
        className="rounded-2xl p-5 shadow-md hover:shadow-xl transition-all duration-200 bg-[var(--dark-slate-gray)] border border-[rgba(41,120,160,0.3)] cursor-pointer"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3
              className={cn(
                "text-lg font-semibold break-words color-[var(--text-primary)]",
                isCompleted ? "line-through opacity-60" : "",
              )}
            >
              {todo.title}
            </h3>
            {todo.description && (
              <p className="text-sm mt-1 line-clamp-3 color-[var(--text-muted)]">
                {todo.description}
              </p>
            )}
          </div>

          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggle(todo.id);
              }}
              type="button"
              className="p-1.5 rounded-lg shadow-sm transition-colors bg-[var(--cerulean)] hover:bg-[#3a8db5]"
              title={isCompleted ? "Mark as incomplete" : "Mark as complete"}
            >
              <Check className="w-4 h-4 color-[var(--text-primary)]" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(todo.id);
              }}
              type="button"
              className="p-1.5 rounded-lg shadow-sm transition-colors bg-[rgba(255,100,100,0.8)] hover:bg-[rgba(255,100,100,1)]"
              title="Delete todo"
            >
              <Trash2 className="w-4 h-4 color-[var(--text-primary)]" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
