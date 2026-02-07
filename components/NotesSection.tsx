"use client";

import { useState, useEffect } from "react";
import { StickyNote, Plus, Trash2, CheckSquare, Square } from "lucide-react";

const STORAGE_TODOS = "dashboard-todos";
const STORAGE_NOTES = "dashboard-notes";

interface TodoItem {
  id: string;
  text: string;
  done: boolean;
}

export default function NotesSection() {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [newTodo, setNewTodo] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_TODOS);
      if (saved) setTodos(JSON.parse(saved));
      const savedNotes = localStorage.getItem(STORAGE_NOTES);
      if (savedNotes) setNotes(savedNotes);
    } catch (_) {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_TODOS, JSON.stringify(todos));
    } catch (_) {}
  }, [todos]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_NOTES, notes);
    } catch (_) {}
  }, [notes]);

  const addTodo = () => {
    const text = newTodo.trim();
    if (!text) return;
    setTodos((prev) => [
      ...prev,
      { id: crypto.randomUUID(), text, done: false },
    ]);
    setNewTodo("");
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const removeTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <section className="rounded-2xl border border-dash-border bg-gradient-to-b from-[#1A1C20] to-[#08090D] p-6 flex flex-col gap-6">
      <div className="flex items-center gap-2">
        <StickyNote className="size-5 text-dash-primary" />
        <h3 className="text-lg font-semibold text-dash-primary">
          Notes & to-do
        </h3>
      </div>

      <div>
        <p className="text-sm text-dash-muted mb-2">Checklist</p>
        <div className="flex gap-2 mb-3">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
            placeholder="Add a task..."
            className="flex-1 rounded-lg border border-dash-border bg-[#27282f] px-3 py-2 text-sm text-dash-primary placeholder:text-dash-muted focus:outline-none focus:ring-1 focus:ring-dash-primary"
          />
          <button
            type="button"
            onClick={addTodo}
            className="rounded-lg bg-dash-primary px-3 py-2 text-[#020408] hover:opacity-90 transition-opacity shrink-0"
            aria-label="Add task"
          >
            <Plus className="size-5" />
          </button>
        </div>
        <ul className="flex flex-col gap-1.5 max-h-40 overflow-y-auto">
          {todos.length === 0 ? (
            <li className="text-sm text-dash-muted py-1">
              No tasks yet. Add one above.
            </li>
          ) : (
            todos.map((t) => (
              <li
                key={t.id}
                className="flex items-center gap-2 group text-sm"
              >
                <button
                  type="button"
                  onClick={() => toggleTodo(t.id)}
                  className="shrink-0 text-dash-muted hover:text-dash-primary transition-colors"
                  aria-label={t.done ? "Mark undone" : "Mark done"}
                >
                  {t.done ? (
                    <CheckSquare className="size-4 text-dash-success" />
                  ) : (
                    <Square className="size-4" />
                  )}
                </button>
                <span
                  className={`flex-1 min-w-0 ${
                    t.done ? "line-through text-dash-muted" : "text-dash-primary"
                  }`}
                >
                  {t.text}
                </span>
                <button
                  type="button"
                  onClick={() => removeTodo(t.id)}
                  className="shrink-0 p-1 text-dash-muted hover:text-dash-danger opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label="Remove task"
                >
                  <Trash2 className="size-4" />
                </button>
              </li>
            ))
          )}
        </ul>
      </div>

      <div>
        <p className="text-sm text-dash-muted mb-2">Things to do / Notes</p>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Write your notes, ideas, or things to remember..."
          rows={4}
          className="w-full rounded-lg border border-dash-border bg-[#27282f] px-3 py-2 text-sm text-dash-primary placeholder:text-dash-muted focus:outline-none focus:ring-1 focus:ring-dash-primary resize-y min-h-[80px]"
        />
      </div>
    </section>
  );
}
