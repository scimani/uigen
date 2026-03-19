"use client";

import { ChangeEvent, FormEvent, KeyboardEvent } from "react";
import { ArrowUp, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface MessageInputProps {
  input: string;
  handleInputChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  handleSubmit: (e: FormEvent<HTMLFormElement>) => void;
  isLoading: boolean;
}

export function MessageInput({
  input,
  handleInputChange,
  handleSubmit,
  isLoading,
}: MessageInputProps) {
  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      const form = e.currentTarget.form;
      if (form) form.requestSubmit();
    }
  };

  const canSubmit = !isLoading && !!input.trim();

  return (
    <div className="px-4 pb-4 pt-2">
      <form onSubmit={handleSubmit}>
        {/* Floating card */}
        <div className={cn(
          "rounded-2xl border bg-white overflow-hidden transition-all duration-200",
          isLoading
            ? "border-neutral-200 shadow-md shadow-neutral-100/60"
            : "border-neutral-200 shadow-lg shadow-neutral-200/60 focus-within:border-indigo-300/70 focus-within:shadow-xl focus-within:shadow-indigo-100/40"
        )}>
          <textarea
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder="Describe the component you want to build..."
            disabled={isLoading}
            className="w-full min-h-[88px] max-h-[180px] px-4 pt-3.5 pb-2 text-[13.5px] text-neutral-900 placeholder:text-neutral-400 bg-transparent resize-none focus:outline-none leading-relaxed disabled:opacity-60"
            rows={3}
          />

          {/* Action bar */}
          <div className="flex items-center justify-between px-3 pb-2.5 pt-1 border-t border-neutral-50">
            {/* Left: status hint */}
            <div className="flex items-center gap-1.5 h-5">
              {isLoading ? (
                <>
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:0ms]" />
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:120ms]" />
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:240ms]" />
                  <span className="text-[11px] text-indigo-400 ml-0.5 font-medium">Generating…</span>
                </>
              ) : (
                <span className="text-[11px] text-neutral-400">
                  ↵ send &nbsp;·&nbsp; ⇧↵ newline
                </span>
              )}
            </div>

            {/* Right: submit button */}
            <button
              type="submit"
              disabled={!canSubmit}
              className={cn(
                "w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-150",
                canSubmit
                  ? "bg-indigo-600 hover:bg-indigo-700 active:scale-90 shadow-md shadow-indigo-300/50 cursor-pointer"
                  : "bg-neutral-100 cursor-not-allowed"
              )}
            >
              {isLoading ? (
                <Loader2 className="h-3.5 w-3.5 text-neutral-400 animate-spin" />
              ) : (
                <ArrowUp className={cn("h-4 w-4", canSubmit ? "text-white" : "text-neutral-400")} />
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
