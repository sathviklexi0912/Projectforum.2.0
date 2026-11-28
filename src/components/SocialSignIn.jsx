import { useEffect, useState } from "react";
import GoogleButton, { getAuthConfig } from "@/components/GoogleButton";

function GitHubMark() {
  return (
    <svg viewBox="0 0 16 16" className="w-[18px] h-[18px]" aria-hidden="true" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

/* Google + GitHub buttons with an "or with email" divider. Each only shows once it's switched on in the server settings. */
export default function SocialSignIn({ mode, onGoogleCredential, accepted = true, profileType = "student" }) {
  const [cfg, setCfg] = useState({});
  useEffect(() => { getAuthConfig().then(setCfg); }, []);
  const locked = mode === "signup" && !accepted;
  const anyEnabled = !!(cfg.google_client_id || cfg.github_enabled);
  const githubHref = `/api/auth/github/start?mode=${mode}${mode === "signup" ? `&terms=1&pt=${encodeURIComponent(profileType)}` : ""}`;

  if (!anyEnabled) return null;
  return (
    <div className="mb-1" data-testid="social-signin">
      <div className="space-y-2.5">
        {cfg.google_client_id && (
          <GoogleButton onCredential={onGoogleCredential} text={mode === "signup" ? "signup_with" : "signin_with"} disabled={locked} />
        )}
        {cfg.github_enabled && (
          <a
            href={locked ? undefined : githubHref}
            aria-disabled={locked}
            onClick={(e) => { if (locked) e.preventDefault(); }}
            className={`flex items-center justify-center gap-2.5 w-full max-w-[400px] mx-auto h-10 rounded-[4px] border text-sm font-medium transition-opacity ${locked ? "opacity-40 pointer-events-none select-none" : "hover:opacity-90"}`}
            style={{ background: "#24292f", color: "#ffffff", borderColor: "#24292f" }}
            data-testid="github-signin"
          >
            <GitHubMark />
            {mode === "signup" ? "Sign up with GitHub" : "Sign in with GitHub"}
          </a>
        )}
      </div>
      {locked && (
        <p className="text-xs text-center mt-2" style={{ color: "var(--pf-muted)" }}>
          Tick the Terms box at the bottom first to use Google or GitHub.
        </p>
      )}
      <div className="flex items-center gap-3 my-5 text-xs pf-mono uppercase" style={{ color: "var(--pf-muted)" }}>
        <span className="h-px flex-1" style={{ background: "var(--pf-rule)" }} />
        or with email
        <span className="h-px flex-1" style={{ background: "var(--pf-rule)" }} />
      </div>
    </div>
  );
}
