"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { CHAT_LABELS } from "@/lib/chatbot/knowledge";
import { CloseIcon } from "@/components/ui/Icons";

const ChatBotPanel = dynamic(() => import("./ChatBotPanel"), {
  ssr: false,
  loading: () => null,
});

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  useEffect(() => {
    const handleOpen = () => {
      setHasOpened(true);
      setOpen(true);
    };
    window.addEventListener("mkg-open-chat", handleOpen);
    return () => window.removeEventListener("mkg-open-chat", handleOpen);
  }, []);

  const toggle = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next) setHasOpened(true);
      return next;
    });
  };

  return (
    <>
      {hasOpened && <ChatBotPanel open={open} onClose={() => setOpen(false)} />}

      <button
        type="button"
        id="mk-chatbot-bubble"
        className="chat-launcher"
        onClick={toggle}
        aria-label={open ? CHAT_LABELS.en.closeAria : CHAT_LABELS.en.openAria}
        aria-expanded={open}
        aria-controls="mk-chatbot-dialog"
      >
        {open ? (
          <CloseIcon size={20} />
        ) : (
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        )}
      </button>
    </>
  );
}
