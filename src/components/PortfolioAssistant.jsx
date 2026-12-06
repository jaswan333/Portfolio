import { useState, useRef, useEffect, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoChatbubbleEllipses, IoClose, IoSend, IoSparkles, IoRefresh } from "react-icons/io5";
import {
  getPortfolioAnswer,
  renderMessageParts,
  QUICK_PROMPTS,
  typingDelayMs,
} from "../lib/portfolioAssistant";

const WELCOME =
  "Hi — I'm the portfolio guide for Jaswan. Ask about projects, internships, hackathons, certs, or how to reach him. Answers come from this site, not a live model.";

function MessageBody({ text, from }) {
  if (from === "user") return <p className="assistant-msg-text">{text}</p>;
  const parts = renderMessageParts(text);
  return (
    <p className="assistant-msg-text">
      {parts.map((part) =>
        part.type === "link" ? (
          <a
            key={part.key}
            href={part.href}
            target="_blank"
            rel="noreferrer"
            className="assistant-msg-link"
          >
            {part.label}
          </a>
        ) : (
          <span key={part.key}>{part.value}</span>
        ),
      )}
    </p>
  );
}

export default function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ id: "welcome", from: "bot", text: WELCOME }]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);
  const inputRef = useRef(null);
  const msgId = useRef(0);
  const listId = useId();

  const nextMsgId = (prefix) => {
    msgId.current += 1;
    return `${prefix}-${msgId.current}`;
  };

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing, open]);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 280);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [open]);

  const resetChat = () => {
    setMessages([{ id: nextMsgId("welcome"), from: "bot", text: WELCOME }]);
    setInput("");
    setTyping(false);
  };

  const send = (q) => {
    const text = (q ?? input).trim();
    if (!text || typing) return;
    setMessages((m) => [...m, { id: nextMsgId("u"), from: "user", text }]);
    setInput("");
    setTyping(true);
    const answer = getPortfolioAnswer(text);
    const delay = typingDelayMs(answer);
    window.setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { id: nextMsgId("b"), from: "bot", text: answer }]);
    }, delay);
  };

  const showQuickPrompts = messages.length <= 2 && !typing;

  return (
    <div className="assistant-root" aria-live="polite">
      <AnimatePresence>
        {open && (
          <motion.div
            className="assistant-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.section
            className="assistant-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="assistant-title"
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          >
            <header className="assistant-header">
              <motion.span
                className="assistant-header-glow"
                aria-hidden="true"
                animate={{ opacity: [0.35, 0.65, 0.35] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="assistant-avatar" aria-hidden="true">
                <IoSparkles size={18} />
              </div>
              <div className="assistant-header-copy">
                <p id="assistant-title" className="assistant-title">
                  Portfolio guide
                </p>
                <p className="assistant-sub">Grounded answers · Jaswan L</p>
              </div>
              <div className="assistant-status">
                <span className="assistant-status-dot" />
                <span className="assistant-status-label">Ready</span>
              </div>
              <div className="assistant-header-actions">
                <button
                  type="button"
                  className="assistant-icon-btn"
                  onClick={resetChat}
                  aria-label="Clear conversation"
                  title="Clear chat"
                >
                  <IoRefresh size={17} />
                </button>
                <button
                  type="button"
                  className="assistant-icon-btn"
                  onClick={() => setOpen(false)}
                  aria-label="Close assistant"
                >
                  <IoClose size={20} />
                </button>
              </div>
            </header>

            <div className="assistant-messages" id={listId}>
              {messages.map((m, index) => (
                <motion.div
                  key={m.id}
                  className={`assistant-row assistant-row--${m.from}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: index > messages.length - 2 ? 0.04 : 0 }}
                >
                  {m.from === "bot" && (
                    <span className="assistant-bubble-avatar" aria-hidden="true">
                      JL
                    </span>
                  )}
                  <div className={`assistant-bubble assistant-bubble--${m.from}`}>
                    <MessageBody text={m.text} from={m.from} />
                  </div>
                </motion.div>
              ))}
              {typing && (
                <motion.div
                  className="assistant-row assistant-row--bot"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <span className="assistant-bubble-avatar" aria-hidden="true">
                    JL
                  </span>
                  <div className="assistant-bubble assistant-bubble--bot assistant-typing" aria-label="Assistant is typing">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="assistant-typing-dot"
                        animate={{ y: [0, -5, 0], opacity: [0.45, 1, 0.45] }}
                        transition={{ repeat: Infinity, duration: 0.85, delay: i * 0.14 }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
              <div ref={endRef} />
            </div>

            <AnimatePresence>
              {showQuickPrompts && (
                <motion.div
                  className="assistant-quick"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <p className="assistant-quick-label">Quick asks</p>
                  <div className="assistant-quick-grid">
                    {QUICK_PROMPTS.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        className="assistant-quick-chip"
                        onClick={() => send(item.query)}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <form
              className="assistant-compose"
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, contact…"
                className="assistant-input"
                autoComplete="off"
                aria-label="Message"
                disabled={typing}
              />
              <motion.button
                type="submit"
                className="assistant-send"
                disabled={!input.trim() || typing}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                aria-label="Send message"
              >
                <IoSend size={17} />
              </motion.button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className={`assistant-fab${open ? " assistant-fab--open" : ""}`}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.8, type: "spring", stiffness: 260, damping: 18 }}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label={open ? "Close portfolio assistant" : "Open portfolio assistant"}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
      >
        {!open && (
          <motion.span
            className="assistant-fab-ring"
            aria-hidden="true"
            animate={{ scale: [1, 1.35], opacity: [0.45, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
          />
        )}
        {open ? <IoClose size={26} /> : <IoChatbubbleEllipses size={26} />}
        {!open && <span className="assistant-fab-label">Ask AI</span>}
      </motion.button>
    </div>
  );
}