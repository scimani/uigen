"use client";

import { Message } from "ai";
import { cn } from "@/lib/utils";
import { User } from "lucide-react";
import { MarkdownRenderer } from "./MarkdownRenderer";

interface MessageListProps {
  messages: Message[];
  isLoading?: boolean;
}

function AssistantAvatar() {
  return (
    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 shadow-sm shadow-indigo-200 flex items-center justify-center flex-shrink-0">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" className="text-white" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    </div>
  );
}

function TypingDots() {
  return (
    <div className="flex items-center gap-1 py-1">
      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:0ms]" />
      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:120ms]" />
      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:240ms]" />
    </div>
  );
}

export function MessageList({ messages, isLoading }: MessageListProps) {
  const isLastMessage = (index: number) => index === messages.length - 1;

  return (
    <div className="px-4 py-5 space-y-6">
      {messages.map((message, msgIndex) => {
        if (message.role === "user") {
          return (
            <div key={message.id || msgIndex} className="flex items-end justify-end gap-2.5">
              <div className="max-w-[82%]">
                <div className="bg-indigo-600 text-white rounded-2xl rounded-tr-md px-4 py-2.5 text-[13.5px] leading-relaxed shadow-md shadow-indigo-200/60">
                  {message.parts ? (
                    message.parts.map((part, i) =>
                      part.type === "text" ? (
                        <span key={i} className="whitespace-pre-wrap">{part.text}</span>
                      ) : null
                    )
                  ) : (
                    <span className="whitespace-pre-wrap">{message.content}</span>
                  )}
                </div>
              </div>
              <div className="w-7 h-7 rounded-lg bg-neutral-800 flex items-center justify-center flex-shrink-0 mb-0.5 shadow-sm">
                <User className="h-3.5 w-3.5 text-white" />
              </div>
            </div>
          );
        }

        // Assistant message — no bubble, just avatar + flowing content
        const hasContent = message.parts
          ? message.parts.some(p => (p.type === "text" && p.text) || p.type === "tool-invocation")
          : !!message.content;

        const showTyping = isLoading && isLastMessage(msgIndex) && !hasContent;

        return (
          <div key={message.id || msgIndex} className="flex items-start gap-3">
            <div className="mt-0.5">
              <AssistantAvatar />
            </div>

            <div className="flex-1 min-w-0 space-y-1.5 pt-0.5">
              {message.parts ? (
                <>
                  {message.parts.map((part, partIndex) => {
                    switch (part.type) {
                      case "text":
                        if (!part.text) return null;
                        return (
                          <div key={partIndex} className="text-[13.5px] text-neutral-800 leading-relaxed">
                            <MarkdownRenderer content={part.text} className="prose-sm" />
                          </div>
                        );

                      case "tool-invocation": {
                        const tool = part.toolInvocation;
                        const done = tool.state === "result" && tool.result;
                        return (
                          <div key={partIndex} className="flex items-center">
                            <span className={cn(
                              "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium border transition-all",
                              done
                                ? "bg-emerald-50 border-emerald-100/80 text-emerald-600"
                                : "bg-indigo-50 border-indigo-100/80 text-indigo-500"
                            )}>
                              {done ? (
                                <>
                                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                                    <circle cx="6" cy="6" r="5" fill="currentColor" opacity="0.2" />
                                    <path d="M3.5 6l1.8 1.8L8.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                  {tool.toolName}
                                </>
                              ) : (
                                <>
                                  <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                                  {tool.toolName}
                                </>
                              )}
                            </span>
                          </div>
                        );
                      }

                      case "reasoning":
                        return (
                          <details key={partIndex} className="group">
                            <summary className="cursor-pointer text-[11px] font-medium text-neutral-400 hover:text-neutral-600 select-none list-none flex items-center gap-1 transition-colors">
                              <svg className="w-3 h-3 transition-transform group-open:rotate-90" viewBox="0 0 12 12" fill="currentColor">
                                <path d="M4 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                              </svg>
                              Reasoning
                            </summary>
                            <div className="mt-2 pl-3 border-l-2 border-neutral-100 text-[12.5px] text-neutral-500 leading-relaxed">
                              {part.reasoning}
                            </div>
                          </details>
                        );

                      case "step-start":
                        return partIndex > 0 ? (
                          <div key={partIndex} className="py-1">
                            <div className="h-px bg-neutral-100" />
                          </div>
                        ) : null;

                      default:
                        return null;
                    }
                  })}

                  {isLoading && isLastMessage(msgIndex) && (
                    <TypingDots />
                  )}
                </>
              ) : message.content ? (
                <div className="text-[13.5px] text-neutral-800 leading-relaxed">
                  <MarkdownRenderer content={message.content} className="prose-sm" />
                </div>
              ) : showTyping ? (
                <TypingDots />
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
