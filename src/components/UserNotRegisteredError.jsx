import React from "react";

const UserNotRegisteredError = () => (
  <div className="flex min-h-screen items-center justify-center bg-[#05070e] px-4">
    <div className="w-full max-w-md border border-[#1b2740] bg-[#0a0e1a] p-8">
      <h1 className="text-center font-mono text-2xl font-black uppercase tracking-[-0.02em] text-white">
        User Not Registered
      </h1>
      <p className="mt-4 text-center text-[13px] leading-relaxed text-[#8b9bb9]">
        Please connect your Discord before signing in.
      </p>
    </div>
  </div>
);

export default UserNotRegisteredError;
