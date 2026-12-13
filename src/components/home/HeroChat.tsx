"use client";

import type { FormEvent, MutableRefObject } from "react";
import { useEffect, useRef, useState } from "react";
import PrintLink from "@/components/PrintLink";
import { RotateCcw } from "lucide-react";
import SpriteAvatar, { type SpriteState } from "@/components/SpriteAvatar";
import {
  createChatMessage,
  initialMessage,
  starterPrompts,
  type ChatMessage,
} from "@/components/home/heroChatContent";
import { useIdleSpriteVariant } from "@/components/home/useIdleSpriteVariant";
import { CHAT_VISIT_QUOTA } from "@/lib/chatConfig";

const SPEAKING_DURATION_MS = 900;
const CHAT_REQUEST_TIMEOUT_MS = 30_000;

function clearTimer(timer: MutableRefObject<number | null>) {
  if (timer.current !== null) {
    window.clearTimeout(timer.current);
    timer.current = null;
  }
}

export default function HeroChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([initialMessage]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [chatStatus, setChatStatus] = useState<"checking" | "ready" | "offline">("checking");
  const speakingTimer = useRef<number | null>(null);
  const chatRequest = useRef<AbortController | null>(null);
  const conversationRef = useRef<HTMLDivElement | null>(null);

  const canShowIdleVariant =
    chatStatus === "ready" && !hasError && !input.trim() && !isSpeaking && !isThinking;
  const idleVariant = useIdleSpriteVariant(canShowIdleVariant);

  useEffect(() => {
    return () => {
      clearTimer(speakingTimer);
      chatRequest.current?.abort();
    };
  }, []);

  useEffect(() => {
    let isActive = true;

    fetch("/api/chat", { signal: AbortSignal.timeout(8000) })
      .then(async (response) => {
        if (!response.ok) throw new Error("Chat unavailable");
        const result = await response.json();
        if (!isActive) return;
        if (typeof result.remaining === "number") setRemaining(result.remaining);
        setChatStatus("ready");
      })
      .catch(() => {
        if (isActive) setChatStatus("offline");
      });

    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    const conversation = conversationRef.current;
    if (conversation) conversation.scrollTop = conversation.scrollHeight;
  }, [messages, isThinking]);

  let spriteState: SpriteState = "idle";

  if (hasError) {
    spriteState = "error";
  } else if (isThinking) {
    spriteState = "thinking";
  } else if (isSpeaking) {
    spriteState = "speaking";
  } else if (idleVariant) {
    spriteState = idleVariant;
  }

  const submitPrompt = async (prompt: string) => {
    const trimmedPrompt = prompt.trim();

    if (!trimmedPrompt || isThinking) {
      return;
    }

    setHasError(false);
    setInput("");
    setIsThinking(true);
    setIsSpeaking(false);
    const visitorMessage = createChatMessage("visitor", trimmedPrompt);

    setMessages((currentMessages) => [...currentMessages, visitorMessage]);

    clearTimer(speakingTimer);
    chatRequest.current?.abort();
    const controller = new AbortController();
    chatRequest.current = controller;
    let didTimeout = false;
    const requestTimeout = window.setTimeout(() => {
      didTimeout = true;
      controller.abort();
    }, CHAT_REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: trimmedPrompt }),
        signal: controller.signal,
      });
      if (response.status === 503) {
        setIsThinking(false);
        setChatStatus("offline");
        return;
      }
      const result = (await response.json()) as {
        content?: string;
        error?: string;
        remaining?: number;
      };
      const content = result.content;

      if (typeof result.remaining === "number") {
        setRemaining(result.remaining);
      }

      if (!response.ok || !content) {
        throw new Error(result.error ?? "Unable to get a response.");
      }

      setMessages((currentMessages) => [
        ...currentMessages,
        createChatMessage("andrew", content),
      ]);
      setIsThinking(false);
      setIsSpeaking(true);

      speakingTimer.current = window.setTimeout(() => {
        setIsSpeaking(false);
      }, SPEAKING_DURATION_MS);
    } catch (error) {
      if (
        error instanceof DOMException &&
        error.name === "AbortError" &&
        !didTimeout
      ) {
        return;
      }

      setIsThinking(false);
      setIsSpeaking(false);
      setHasError(true);
      setMessages((currentMessages) => [
        ...currentMessages,
        createChatMessage(
          "andrew",
          error instanceof Error
            ? error.message
            : "I hit a connection issue. Please try that again in a moment."
        ),
      ]);
    } finally {
      window.clearTimeout(requestTimeout);

      if (chatRequest.current === controller) {
        chatRequest.current = null;
      }
    }
  };

  const resetChat = () => {
    clearTimer(speakingTimer);
    chatRequest.current?.abort();
    chatRequest.current = null;
    setMessages([initialMessage]);
    setInput("");
    setIsThinking(false);
    setIsSpeaking(false);
    setHasError(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitPrompt(input);
  };

  if (chatStatus !== "ready") {
    return (
      <div className="ask-andrew-card" role="status">
        {chatStatus === "checking" ? (
          <p>Checking chat availability…</p>
        ) : (
          <>
            <p>Chat is unavailable right now. You can still see my work or ask me directly.</p>
            <div className="print-actions">
              <PrintLink href="/projects" variant="rule">View projects</PrintLink>
              <PrintLink href="/contact" variant="rule">Get in touch</PrintLink>
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="ask-andrew-card">
      <div className="ask-andrew-avatar">
        <div className="flex items-center gap-4">
          <SpriteAvatar state={spriteState} />
          <div>
            <span className="print-label">
              Portfolio assistant
            </span>
            <p className="mt-1 text-sm">
              Ask about my work, stack, or approach.
            </p>
          </div>
        </div>
        <div className="ask-andrew-session-actions">
          <span className="print-label">
            OpenAI API
          </span>
          {remaining !== null && (
            <span aria-label={`${remaining} of ${CHAT_VISIT_QUOTA} questions remaining this visit`}>
              {remaining} / {CHAT_VISIT_QUOTA} left
            </span>
          )}
          {messages.length > 1 && (
            <button
              aria-label="Reset chat"
              className="ask-andrew-reset"
              onClick={resetChat}
              type="button"
            >
              <RotateCcw size={14} />
            </button>
          )}
        </div>
      </div>

      <div className="ask-andrew-chat">
        <div
          ref={conversationRef}
          role="log"
          aria-busy={isThinking}
          aria-label="Ask Andrew conversation"
          aria-live="polite"
          className="ask-andrew-messages"
        >
          {messages.map((message) => (
            <div
              className={`ask-andrew-message ask-andrew-message--${message.role}`}
              key={message.id}
            >
              {message.content}
            </div>
          ))}

          {isThinking && (
            <div className="ask-andrew-message ask-andrew-message--andrew">
              Thinking through that...
            </div>
          )}
        </div>

        <div className="ask-andrew-prompts" aria-label="Suggested prompts">
          {starterPrompts.map((prompt) => (
            <button
              className="ask-andrew-chip"
              disabled={isThinking}
              key={prompt}
              onClick={() => submitPrompt(prompt)}
              type="button"
            >
              <span>{prompt}</span>
            </button>
          ))}
        </div>

        <form className="ask-andrew-form" onSubmit={handleSubmit}>
          <input
            aria-label="Ask Andrew a question"
            disabled={isThinking}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask about my work, stack, or approach..."
            type="text"
            value={input}
          />
          <button disabled={isThinking || !input.trim()} type="submit">
            Send question
          </button>
        </form>
      </div>
    </div>
  );
}