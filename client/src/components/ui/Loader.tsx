
import { useEffect, useState } from "react";

interface LoaderProps {
  size?: "sm" | "md" | "lg";
  fullScreen?: boolean;
  text?: string;
}

const loadingMessages = [
  "Checking your session...",
  "Verifying your identity...",
  "Fetching your profile...",
  "Preparing your workspace...",
];

const Loader = ({
  size = "md",
  fullScreen = false,
  text,
}: LoaderProps) => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setMessageIndex((current) => (current + 1) % loadingMessages.length);
    }, 2500);

    return () => window.clearInterval(interval);
  }, []);

  const imageSizes = {
    sm: "h-32",
    md: "h-44",
    lg: "h-56",
  };

  const displayText = text || loadingMessages[messageIndex];

  return (
    <div
      className={`
        flex items-center justify-center
        ${fullScreen
          ? "fixed inset-0 z-50 min-h-screen"
          : "min-h-[70vh] w-full"}
        overflow-hidden
        bg-gradient-to-br from-indigo-50 via-white to-violet-100
        px-4 py-8
      `}
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-violet-300/40 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-100/40 blur-3xl" />
      </div>

      {/* Main loader card */}
      <div className="relative w-full max-w-md animate-[fadeIn_0.6s_ease-out]">

        <div className="
          rounded-[2rem]
          border border-white/80
          bg-white/75
          p-6 shadow-[0_20px_70px_-20px_rgba(79,70,229,0.25)]
          backdrop-blur-xl
          sm:p-9
        ">

          {/* Branding */}
          <div className="mb-4 flex items-center justify-center gap-2">
            <div className="
              flex h-10 w-10 items-center justify-center
              rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600
              text-white shadow-lg shadow-indigo-300/50
            ">
              <span className="text-lg font-black">P</span>
            </div>

            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
                PMS
              </h1>
              <p className="text-[10px] font-medium tracking-[0.15em] text-slate-500">
                PLACEMENT MANAGEMENT SYSTEM
              </p>
            </div>
          </div>

          {/* Mascot */}
          <div className="relative mx-auto flex items-center justify-center">
            <div className="absolute h-40 w-40 rounded-full bg-indigo-200/40 blur-2xl" />

            <img
              src="/pms-loader-mascot.png"
              alt="Friendly PMS robot working on your session"
              className={`
                relative z-10 w-full object-contain
                ${imageSizes[size]}
                animate-[float_3s_ease-in-out_infinite]
              `}
            />
          </div>

          {/* Loading message */}
          <div className="mt-3 text-center">
            <h2 className="
              text-xl font-extrabold tracking-tight text-slate-900
              sm:text-2xl
            ">
              {displayText}
            </h2>

            <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-500">
              Almost there! Our little robot is preparing your personalized
              placement workspace.
            </p>
          </div>

          {/* Animated progress bar */}
          <div className="mt-7">
            <div className="
              h-2.5 overflow-hidden rounded-full
              bg-indigo-100 shadow-inner
            ">
              <div className="
                h-full w-[40%] rounded-full
                bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500
                animate-[loading_1.8s_ease-in-out_infinite]
                shadow-[0_0_15px_rgba(99,102,241,0.5)]
              " />
            </div>
          </div>

          {/* Footer */}
          <div className="mt-6 flex items-center justify-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            <p className="text-xs font-medium text-slate-500">
              Secure <span className="mx-1">•</span>
              Fast <span className="mx-1">•</span>
              Reliable
            </p>
          </div>

          <p className="mt-4 text-center text-xs text-indigo-400">
            Please wait while we get things ready ✨
          </p>
        </div>
      </div>

      {/* Component animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-9px); }
        }

        @keyframes loading {
          0% { transform: translateX(-110%); }
          100% { transform: translateX(270%); }
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Loader;
