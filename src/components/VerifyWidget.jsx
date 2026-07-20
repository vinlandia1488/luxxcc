import React, { useEffect, useRef, useState } from "react";
import { Check, ShieldCheck } from "lucide-react";

/**
 * Cosmetic Turnstile-style verification widget.
 * Starts idle; when checked it runs a brief "Verifying..." state, then reports success.
 */
export default function VerifyWidget({ verified, onVerified }) {
  const [phase, setPhase] = useState("idle"); // idle | verifying | done
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const begin = () => {
    if (phase !== "idle") return;
    setPhase("verifying");
    timer.current = setTimeout(() => {
      setPhase("done");
      onVerified?.();
    }, 1200);
  };

  const active = verified || phase === "done";

  return (
    <div className="flex items-center justify-between border border-[#1b2740] bg-[#070a14] px-4 py-3.5">
      <button
        type="button"
        onClick={begin}
        disabled={phase !== "idle"}
        className="flex items-center gap-3 text-left"
        aria-pressed={active}
      >
        <span
          className={`flex h-5 w-5 items-center justify-center border transition-colors ${
            active
              ? "border-[#5c82c4] bg-[#5c82c4] text-[#05070e]"
              : "border-[#2c3d63] bg-[#0a0e1a]"
          }`}
        >
          {active ? (
            <Check size={13} strokeWidth={3} />
          ) : phase === "verifying" ? (
            <span className="h-3 w-3 animate-spin rounded-full border-2 border-[#2c3d63] border-t-[#5c82c4]" />
          ) : null}
        </span>
        <span className="text-[13px] font-medium text-[#aab8d4]">
          {active ? "Verified" : phase === "verifying" ? "Verifying..." : "I'm human"}
        </span>
      </button>
      <div className="flex items-center gap-1.5 text-[#4a5878]">
        <ShieldCheck size={16} className="text-[#5c82c4]" />
        <span className="font-mono text-[9px] font-bold uppercase tracking-[0.18em]">Secure</span>
      </div>
    </div>
  );
}
