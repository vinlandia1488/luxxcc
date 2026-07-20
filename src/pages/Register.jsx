import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Loader2, Eye, EyeOff } from "lucide-react";
import AuthLayout from "@/components/AuthLayout";
import VerifyWidget from "@/components/VerifyWidget";
import { api } from "@/api/client";
import { useAuth } from "@/lib/AuthContext";

export default function Register() {
  const navigate = useNavigate();
  const { checkUserAuth } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [licenseKey, setLicenseKey] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showLicense, setShowLicense] = useState(false);
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    if (!verified) {
      setError("Please complete verification");
      return;
    }

    setLoading(true);
    try {
      await api.post("/auth/register", {
        username,
        displayName: username,
        password,
        licenseKey,
      });
      await checkUserAuth();
      navigate("/", { replace: true });
    } catch (requestError) {
      setError(requestError.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="REGISTER"
      subtitle="cider.wtf"
      footer={
        <>
          <span className="uppercase tracking-[0.18em] text-[#7a89a6]">Member?</span>{" "}
          <Link to="/login" className="font-semibold text-white transition-colors hover:text-[#ccd6ea]">
            Login
          </Link>
        </>
      }
    >
      {error && (
        <div className="mb-5 border border-[#5d2323] bg-[#150d0d] px-4 py-3 text-sm text-[#e58b8b]">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="mb-2 block text-[12px] font-medium uppercase tracking-[0.16em] text-[#8b9bb9]">
            Username
          </label>
          <input
            type="text"
            autoComplete="username"
            autoFocus
            placeholder="Enter username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            className="cider-input text-[15px]"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-[12px] font-medium uppercase tracking-[0.16em] text-[#8b9bb9]">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Enter password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="cider-input pr-11 text-[15px]"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4a5878] transition-colors hover:text-white"
              tabIndex={-1}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-[12px] font-medium uppercase tracking-[0.16em] text-[#8b9bb9]">
            License Key <span className="text-[#5c82c4]">*</span>
          </label>
          <div className="relative">
            <input
              type={showLicense ? "text" : "password"}
              placeholder="Enter your license key"
              value={licenseKey}
              onChange={(event) => setLicenseKey(event.target.value)}
              className="cider-input pr-11 text-[15px]"
              required
            />
            <button
              type="button"
              onClick={() => setShowLicense((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4a5878] transition-colors hover:text-white"
              tabIndex={-1}
              aria-label={showLicense ? "Hide license key" : "Show license key"}
            >
              {showLicense ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        <VerifyWidget verified={verified} onVerified={() => setVerified(true)} />

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center border border-[#5c82c4] bg-[#5c82c4] px-4 py-3.5 text-[14px] font-black uppercase tracking-[0.1em] text-[#05070e] transition-colors hover:bg-[#6f92d0] disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Creating Account
            </>
          ) : (
            "Register"
          )}
        </button>
      </form>
    </AuthLayout>
  );
}
