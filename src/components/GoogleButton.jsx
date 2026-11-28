import { useEffect, useRef, useState } from "react";
import { api } from "@/lib/api";
import { useTheme } from "@/context/ThemeContext";

// Loads Google's official sign-in button. It renders nothing until the server says a Client ID is set,
// so the site keeps working normally before Google sign-in is configured.
let scriptPromise = null;
function loadGoogleScript() {
  if (window.google?.accounts?.id) return Promise.resolve();
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://accounts.google.com/gsi/client";
      s.async = true;
      s.onload = resolve;
      s.onerror = () => { scriptPromise = null; reject(new Error("Google script failed to load")); };
      document.head.appendChild(s);
    });
  }
  return scriptPromise;
}

let configPromise = null;
// Which sign-in options the server has switched on (Google Client ID, GitHub).
export function getAuthConfig() {
  if (!configPromise) {
    configPromise = api.get("/config").then((r) => r.data || {}).catch(() => ({}));
  }
  return configPromise;
}
function getClientId() {
  return getAuthConfig().then((c) => c.google_client_id || null);
}

export default function GoogleButton({ onCredential, text = "continue_with", showDivider = false, disabled = false, note = null }) {
  const ref = useRef(null);
  const cb = useRef(onCredential);
  cb.current = onCredential;
  const [ready, setReady] = useState(false);
  const { theme } = useTheme?.() || {};

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const clientId = await getClientId();
      if (!clientId || cancelled) return;
      try {
        await loadGoogleScript();
      } catch {
        return;
      }
      if (cancelled || !ref.current) return;
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: (resp) => resp?.credential && cb.current(resp.credential),
        ux_mode: "popup",
      });
      ref.current.innerHTML = "";
      window.google.accounts.id.renderButton(ref.current, {
        type: "standard",
        theme: theme === "light" ? "outline" : "filled_black",
        size: "large",
        shape: "rectangular",
        text,
        logo_alignment: "center",
        width: Math.min(ref.current.offsetWidth || 360, 400),
      });
      setReady(true);
    })();
    return () => { cancelled = true; };
  }, [theme, text]);

  return (
    <div className={ready ? "" : "hidden"} data-testid="google-signin">
      <div
        ref={ref}
        className={`w-full flex justify-center min-h-[44px] transition-opacity ${disabled ? "opacity-40 pointer-events-none select-none" : ""}`}
        aria-disabled={disabled}
      />
      {note && <p className="text-xs text-center mt-2" style={{ color: "var(--pf-muted)" }}>{note}</p>}
      {showDivider && (
        <div className="flex items-center gap-3 my-5 text-xs pf-mono uppercase" style={{ color: "var(--pf-muted)" }}>
          <span className="h-px flex-1" style={{ background: "var(--pf-rule)" }} />
          or with email
          <span className="h-px flex-1" style={{ background: "var(--pf-rule)" }} />
        </div>
      )}
    </div>
  );
}
