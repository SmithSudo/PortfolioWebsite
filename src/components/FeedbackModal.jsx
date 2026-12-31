import React, { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const MAX_CONTENT_LENGTH = 2000;
const AUTO_CLOSE_MS = 1800;

export const FeedbackModal = ({ isOpen, onClose }) => {
  const [type, setType] = useState('suggestion');
  const [authorName, setAuthorName] = useState('');
  const [content, setContent] = useState('');
  const [website, setWebsite] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const titleId = useId();
  const nameId = useId();
  const messageId = useId();
  const websiteId = useId();

  const panelRef = useRef(null);
  const timerRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const isOpenRef = useRef(isOpen);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    isOpenRef.current = isOpen;
    if (!isOpen) {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      setSubmitted(false);
      setError('');
      return undefined;
    }

    const previousActive = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      if (previousActive && typeof previousActive.focus === 'function') {
        previousActive.focus();
      }
    };
  }, [isOpen]);

  if (!isOpen || typeof document === 'undefined') return null;

  const handleClose = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    onClose?.();
  };

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      handleClose();
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const trimmedContent = content.trim();
    if (trimmedContent.length < 2) {
      setError('Please enter at least 2 characters.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    let deviceLogId = null;
    try {
      deviceLogId = Number(sessionStorage.getItem('device_log_id')) || null;
    } catch {
      deviceLogId = null;
    }

    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type,
          authorName,
          content,
          website,
          deviceLogId,
        }),
      });

      if (!response.ok) {
        let errorMessage = 'Could not send note. Please try again.';
        try {
          const data = await response.json();
          if (typeof data?.error === 'string' && data.error.trim().length > 0) {
            errorMessage = data.error;
          }
        } catch {
          // Keep generic fallback message.
        }
        if (isOpenRef.current) {
          setError(errorMessage);
        }
        return;
      }

      setType('suggestion');
      setAuthorName('');
      setContent('');
      setWebsite('');
      setError('');

      if (!isOpenRef.current) return;

      setSubmitted(true);
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        onCloseRef.current?.();
      }, AUTO_CLOSE_MS);
    } catch {
      if (isOpenRef.current) {
        setError('Could not send note. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/65 backdrop-blur-md"
      onClick={handleBackdropClick}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="feedback-modal-card relative w-full max-w-md max-h-[90svh] overflow-y-auto rounded-t-2xl sm:rounded-xl bg-[#0B0D12]/90 backdrop-blur-xl border border-b-0 sm:border-b border-white/10 p-5 sm:p-7 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] sm:pb-7 text-white font-body-md shadow-2xl shadow-black/60 focus:outline-none"
      >
        <div
          aria-hidden="true"
          className="feedback-modal-control mx-auto mb-3 h-1 w-10 rounded-full bg-white/20 sm:hidden"
        />
        <div className="flex items-center justify-between gap-4 mb-5 sm:mb-6">
          <h2
            id={titleId}
            className="text-lg font-semibold tracking-tight text-white"
          >
            Leave a Note
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close feedback modal"
            className="feedback-modal-control inline-flex items-center justify-center w-10 h-10 sm:w-8 sm:h-8 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0055FF]"
          >
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              className="w-4 h-4"
              aria-hidden="true"
            >
              <path d="M4 4l8 8M12 4l-8 8" />
            </svg>
          </button>
        </div>

        {submitted ? (
          <button
            type="button"
            onClick={handleClose}
            className="feedback-modal-control w-full py-10 px-4 flex flex-col items-center justify-center gap-3 rounded-lg text-center hover:bg-white/[0.03] transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0055FF]"
          >
            <span
              aria-hidden="true"
              className="feedback-modal-control inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0055FF]/20 text-[#60A5FA]"
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.85"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
              >
                <path d="M4.5 10.5l3.5 3.5 7.5-8" />
              </svg>
            </span>
            <p className="text-sm font-medium text-white/90">
              Note received — thanks.
            </p>
          </button>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div
              role="group"
              aria-label="Note type"
              className="feedback-modal-control grid grid-cols-2 gap-1 bg-white/5 p-1 rounded-lg border border-white/[0.06]"
            >
              {[
                { value: 'suggestion', label: 'Suggestion' },
                { value: 'comment', label: 'Comment' },
              ].map((option) => {
                const active = type === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setType(option.value)}
                    className={`feedback-modal-control min-h-[44px] sm:min-h-0 py-2 px-3 rounded-md text-sm font-medium transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0055FF] ${
                      active
                        ? 'bg-[#0055FF]/20 text-[#60A5FA]'
                        : 'text-white/55 hover:text-white/90 hover:bg-white/[0.04]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor={nameId}
                className="text-xs font-medium text-white/60"
              >
                Name <span className="text-white/35 font-normal">(optional)</span>
              </label>
              <input
                id={nameId}
                name="authorName"
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Anonymous"
                maxLength={60}
                autoComplete="name"
                className="feedback-modal-control w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/10 text-base sm:text-sm text-white placeholder:text-white/30 transition-colors duration-150 focus:border-[#0055FF]/70 focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor={messageId}
                  className="text-xs font-medium text-white/60"
                >
                  Message
                </label>
                <span className="text-[11px] tabular-nums text-white/35">
                  {content.length}/{MAX_CONTENT_LENGTH}
                </span>
              </div>
              <textarea
                id={messageId}
                name="content"
                required
                minLength={2}
                maxLength={MAX_CONTENT_LENGTH}
                rows={4}
                value={content}
                onChange={(e) => {
                  setContent(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Share a thought, bug, or suggestion..."
                className="feedback-modal-control w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/10 text-base sm:text-sm text-white placeholder:text-white/30 resize-none leading-relaxed transition-colors duration-150 focus:border-[#0055FF]/70 focus:outline-none"
              />
            </div>

            <input
              id={websiteId}
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="sr-only pointer-events-none"
            />

            {error ? (
              <p
                role="alert"
                className="feedback-modal-control px-3.5 py-2.5 rounded-lg bg-red-500/10 border border-red-400/25 text-xs text-red-200"
              >
                {error}
              </p>
            ) : null}

            <div className="flex items-center justify-end pt-1">
              <button
                type="submit"
                disabled={isSubmitting}
                className="feedback-modal-control w-full sm:w-auto min-h-[44px] sm:min-h-0 px-5 py-2.5 rounded-lg bg-[#0055FF] hover:bg-[#1A66FF] text-white text-sm font-medium transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#0055FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055FF]"
              >
                {isSubmitting ? 'Sending...' : 'Send'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body
  );
};

export default FeedbackModal;
