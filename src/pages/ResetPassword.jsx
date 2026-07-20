import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { AlertTriangle, Loader2, Lock } from "lucide-react";
import AuthLayout from "@/components/AuthLayout";
import { api } from "@/api/client";

export default function ResetPassword() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const resetToken = searchParams.get("token");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters long");
      return;
    }

    setLoading(true);
    try {
      await api.post("/auth/reset-password", { resetToken, newPassword });
      navigate("/login", { replace: true });
    } catch (requestError) {
      setError(requestError.message || "Could not reset password");
    } finally {
      setLoading(false);
    }
  };

  if (!resetToken) {
    return (
      <AuthLayout
        title="Invalid Token"
        subtitle="A password reset token is required."
        footer={
          <Link to="/forgot-password" className="text-[#c99a4b] transition-colors hover:text-white">
            Request a new reset link
          </Link>
        }
      >
        <div className="rounded-none border border-white/10 bg-[#0b0b0d] px-4 py-4 text-sm leading-6 text-[#9a9a9f]">
          <AlertTriangle className="mb-3 h-5 w-5 text-[#c99a4b]" />
          The reset link is missing its token. Generate a new one from the forgot-password screen.
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="New Password" subtitle="Set a fresh password for your Cider account.">
      {error && (
        <div className="mb-4 rounded-none border border-[#61333c] bg-[#211117] px-4 py-3 text-sm text-[#f0b8c1]">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <PasswordField
          label="New Password"
          value={newPassword}
          onChange={setNewPassword}
          placeholder="At least 8 characters"
        />
        <PasswordField
          label="Confirm Password"
          value={confirmPassword}
          onChange={setConfirmPassword}
          placeholder="Repeat the new password"
        />
        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center rounded-none border border-[#2c2c31] bg-[#131316] px-4 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-[#dcdce0] transition-colors hover:bg-[#1a1a1e] disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Resetting
            </>
          ) : (
            "Reset Password"
          )}
        </button>
      </form>
    </AuthLayout>
  );
}

function PasswordField({ label, value, onChange, placeholder }) {
  return (
    <div>
      <label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.28em] text-[#6d6d73]">{label}</label>
      <div className="relative">
        <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#55555c]" />
        <input
          type="password"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="w-full rounded-none border border-white/10 bg-[#080809] py-3 pl-11 pr-4 text-sm text-white placeholder:text-[#4a4a50] focus:border-[#c99a4b] focus:outline-none"
          required
        />
      </div>
    </div>
  );
}
