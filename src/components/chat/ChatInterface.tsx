"use client";

import { useEffect, useRef } from "react";
import { MessageList } from "./MessageList";
import { MessageInput } from "./MessageInput";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useChat } from "@/lib/contexts/chat-context";
import { LayoutDashboard, LogIn, BarChart2, Columns, Navigation, Table, ArrowRight } from "lucide-react";

const EXAMPLE_PROMPTS = [
  { label: "Pricing table with three tiers", icon: LayoutDashboard },
  { label: "Login form with email and password", icon: LogIn },
  { label: "Dashboard stats with trend indicators", icon: BarChart2 },
  { label: "Kanban board with task cards", icon: Columns },
  { label: "Nav bar with dropdown menus", icon: Navigation },
  { label: "Data table with sortable columns", icon: Table },
];

export function ChatInterface() {
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { messages, input, setInput, handleInputChange, handleSubmit, status } = useChat();

  useEffect(() => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector(
        "[data-radix-scroll-area-viewport]"
      );
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [messages]);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {messages.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center px-5 overflow-y-auto">
          {/* Hero mark with glow */}
          <div className="relative mb-5 mt-2">
            <div className="absolute inset-0 w-16 h-16 rounded-3xl bg-indigo-500 blur-2xl opacity-20 scale-110" />
            <div className="relative w-16 h-16 rounded-3xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-violet-700 shadow-xl shadow-indigo-300/40 flex items-center justify-center">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-white/90" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
              {/* Shine overlay */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-white/20 to-transparent" />
            </div>
          </div>

          <h2 className="text-[18px] font-bold tracking-tight text-neutral-900 mb-1.5 text-center">
            Build something beautiful
          </h2>
          <p className="text-[13px] text-neutral-400 text-center mb-6 leading-relaxed max-w-[230px]">
            Describe any React component and watch it render live
          </p>

          {/* Divider with label */}
          <div className="w-full flex items-center gap-3 mb-3">
            <div className="h-px flex-1 bg-neutral-100" />
            <span className="text-[10px] font-semibold text-neutral-300 uppercase tracking-widest">
              Try these
            </span>
            <div className="h-px flex-1 bg-neutral-100" />
          </div>

          <div className="w-full space-y-1.5 pb-4">
            {EXAMPLE_PROMPTS.map(({ label, icon: Icon }) => (
              <button
                key={label}
                onClick={() => setInput(label)}
                className="group flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-xl border border-neutral-100 bg-white hover:border-indigo-200/80 hover:bg-gradient-to-r hover:from-indigo-50/60 hover:to-violet-50/30 transition-all duration-150 shadow-sm hover:shadow"
              >
                <div className="w-7 h-7 rounded-lg bg-neutral-50 group-hover:bg-indigo-100/80 border border-neutral-100 group-hover:border-indigo-200/60 flex items-center justify-center flex-shrink-0 transition-all duration-150">
                  <Icon className="h-3.5 w-3.5 text-neutral-400 group-hover:text-indigo-500 transition-colors" />
                </div>
                <span className="text-[13px] text-neutral-600 group-hover:text-neutral-800 leading-snug flex-1 transition-colors">
                  {label}
                </span>
                <ArrowRight className="h-3 w-3 text-neutral-200 group-hover:text-indigo-400 flex-shrink-0 transition-all duration-150 group-hover:translate-x-0.5" />
              </button>
            ))}
          </div>
        </div>
      ) : (
        <ScrollArea ref={scrollAreaRef} className="flex-1 overflow-hidden">
          <MessageList messages={messages} isLoading={status === "streaming"} />
        </ScrollArea>
      )}

      <div className="flex-shrink-0">
        <MessageInput
          input={input}
          handleInputChange={handleInputChange}
          handleSubmit={handleSubmit}
          isLoading={status === "submitted" || status === "streaming"}
        />
      </div>
    </div>
  );
}
