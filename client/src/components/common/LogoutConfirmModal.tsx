import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { LogOut, ShieldCheck } from "lucide-react";

type LogoutConfirmModalProps = {
  open: boolean;
  loading: boolean;
  onCancel: () => void;
  onConfirm: () => void | Promise<void>;
};

const LogoutConfirmModal = ({
  open,
  loading,
  onCancel,
  onConfirm,
}: LogoutConfirmModalProps) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const cancelButtonRef = useRef<HTMLButtonElement>(null);
  const confirmButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    cancelButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !loading) {
        onCancel();
      }

      if (event.key === "Tab") {
        const focusableButtons = [
          cancelButtonRef.current,
          confirmButtonRef.current,
        ].filter((button) => button && !button.disabled);
        const firstButton = focusableButtons[0];
        const lastButton = focusableButtons[focusableButtons.length - 1];

        if (!firstButton || !lastButton) {
          event.preventDefault();
          dialogRef.current?.focus();
        } else if (
          event.shiftKey &&
          document.activeElement === firstButton
        ) {
          event.preventDefault();
          lastButton.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === lastButton
        ) {
          event.preventDefault();
          firstButton.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [loading, onCancel, open]);

  useEffect(() => {
    if (!open) return;

    if (loading) {
      dialogRef.current?.focus();
    } else {
      cancelButtonRef.current?.focus();
    }
  }, [loading, open]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !loading) {
          onCancel();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="logout-confirm-title"
        aria-describedby="logout-confirm-description"
        aria-busy={loading}
        tabIndex={-1}
        className="w-full max-w-md rounded-3xl border border-slate-100 bg-white p-7 shadow-2xl shadow-slate-950/20 outline-none sm:p-8"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
          <ShieldCheck size={28} aria-hidden="true" />
        </div>

        <h2
          id="logout-confirm-title"
          className="mt-5 text-2xl font-bold tracking-tight text-slate-900"
        >
          Log out of your account?
        </h2>
        <p
          id="logout-confirm-description"
          className="mt-2 text-sm leading-6 text-slate-600"
        >
          You'll need to sign in again to access your placement workspace.
        </p>

        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            ref={cancelButtonRef}
            type="button"
            disabled={loading}
            onClick={onCancel}
            className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            ref={confirmButtonRef}
            type="button"
            disabled={loading}
            onClick={() => void onConfirm()}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <LogOut size={17} aria-hidden="true" />
            {loading ? "Logging out..." : "Log out"}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default LogoutConfirmModal;
