import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2, ShieldAlert } from "lucide-react";
import AuthLayout from "@/components/AuthLayout";
import { api } from "@/api/client";
import { useAuth } from "@/lib/AuthContext";

const DISCORD_CLIENT_ID = "1523261220017279046";

function getRedirectUri() {
  return `${window.location.origin}/connect`;
}

const DiscordMark = ({ className }) => (
  <svg className={className} width="20" height="15" viewBox="0 0 71 55" fill="currentColor" aria-hidden="true">
    <path d="M60.1 4.9A58.5 58.5 0 0045.4.2a.2.2 0 00-.2.1 40.8 40.8 0 00-1.8 3.7 54 54 0 00-16.2 0A37.3 37.3 0 0025.4.3a.2.2 0 00-.2-.1 58.4 58.4 0 00-14.7 4.6.2.2 0 00-.1.1C1.5 18.7-.9 32 .3 45.2v.1a58.7 58.7 0 0017.9 9.1.2.2 0 00.3-.1 42 42 0 003.6-5.9.2.2 0 00-.1-.3 38.7 38.7 0 01-5.5-2.7.2.2 0 01-.1-.4l1.1-.9a.2.2 0 01.2 0 41.9 41.9 0 0035.6 0 .2.2 0 01.2 0l1.1.9a.2.2 0 01-.1.4 36.4 36.4 0 01-5.5 2.7.2.2 0 00-.1.3 47.2 47.2 0 003.6 5.9.2.2 0 00.3.1A58.5 58.5 0 0070.7 45.3v-.1C72.1 30.1 68.1 16.9 60.2 5a.2.2 0 00-.1-.1zM23.7 37.1c-3.5 0-6.4-3.2-6.4-7.1s2.8-7.1 6.4-7.1 6.5 3.2 6.4 7.1c0 3.9-2.8 7.1-6.4 7.1zm23.6 0c-3.5 0-6.4-3.2-6.4-7.1s2.8-7.1 6.4-7.1 6.5 3.2 6.4 7.1c0 3.9-2.8 7.1-6.4 7.1z" />
  </svg>
);

export default function Connect() {
  const navigate = useNavigate();
  const { checkUserAuth } = useAuth();
  const [status, setStatus] = useState("idle"); // idle | connecting | denied | error
  const [deniedUser, setDeniedUser] = useState("");
  const [error, setError] = useState("");

  const startDiscord = () => {
    const redirectUri = getRedirectUri();
    const oauthUrl =
      `https://discord.com/oauth2/authorize?client_id=${DISCORD_CLIENT_ID}` +
      `&response_type=code&redirect_uri=${encodeURIComponent(redirectUri)}&scope=identify`;
    window.location.href = oauthUrl;
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");
    if (!code) return;

    // Strip the code so a refresh doesn't reuse it
    window.history.replaceState({}, "", window.location.pathname);

    const run = async () => {
      setStatus("connecting");
      setError("");
      try {
        await api.post("/auth/discord/login", { code, redirectUri: getRedirectUri() });
        await checkUserAuth();
        navigate("/", { replace: true });
      } catch (requestError) {
        if (requestError?.payload?.code === "not_whitelisted") {
          setDeniedUser(requestError.payload.discordUsername || "");
          setStatus("denied");
        } else {
          setError(requestError.message || "Failed to connect Discord");
          setStatus("error");
        }
      }
    };
    run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (status === "denied") {
    return (
      <AuthLayout title="ACCESS DENIED" subtitle="cider.wtf" hideTabs>
        <div className="border border-[#5d2323] bg-[#150d0d] p-6">
          <div className="flex items-center gap-3 text-[#e58b8b]">
            <ShieldAlert className="h-6 w-6 shrink-0" />
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.14em]">
              User not whitelisted
            </p>
          </div>
          <p className="mt-4 text-[13px] leading-relaxed text-[#8b9bb9]">
            {deniedUser ? (
              <>
                <span className="text-[#e6ebf5]">{deniedUser}</span> is connected, but this
                Discord account is not on the whitelist. Contact an administrator to request access.
              </>
            ) : (
              <>This Discord account is not on the whitelist. Contact an administrator to request access.</>
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={startDiscord}
          className="mt-5 flex w-full items-center justify-center gap-2 border border-[#223052] bg-[#10162a] px-4 py-3 text-[12px] font-bold uppercase tracking-[0.16em] text-[#aab8d4] transition-colors hover:bg-[#141d33] hover:text-white"
        >
          <DiscordMark className="text-[#5c82c4]" />
          Try a different account
        </button>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="CONNECT" subtitle="cider.wtf" hideTabs>
      <p className="mb-8 text-[13px] leading-relaxed text-[#8b9bb9]">
        Authenticate with Discord to continue. Access is granted to whitelisted members only —
        no registration required.
      </p>

      {error && (
        <div className="mb-5 border border-[#5d2323] bg-[#150d0d] px-4 py-3 text-sm text-[#e58b8b]">
          {error}
        </div>
      )}

      {status === "connecting" ? (
        <div className="flex items-center justify-center gap-3 border border-[#1b2740] bg-[#070a14] px-4 py-6 text-[13px] font-medium uppercase tracking-[0.14em] text-[#8b9bb9]">
          <Loader2 className="h-4 w-4 animate-spin text-[#5c82c4]" />
          Verifying whitelist...
        </div>
      ) : (
        <button
          type="button"
          onClick={startDiscord}
          className="flex w-full items-center justify-center gap-3 border border-[#5c82c4] bg-[#5c82c4] px-4 py-3.5 text-[14px] font-black uppercase tracking-[0.12em] text-[#05070e] transition-colors hover:bg-[#6f92d0]"
        >
          <DiscordMark className="" />
          Connect Discord
        </button>
      )}

      <div className="mt-8 flex items-center gap-3">
        <span className="h-px flex-1 bg-[#16203a]" />
        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#4a5878]">Cider</span>
        <span className="h-px flex-1 bg-[#16203a]" />
      </div>
    </AuthLayout>
  );
}
