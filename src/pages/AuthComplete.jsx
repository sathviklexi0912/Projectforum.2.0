import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";

/* GitHub sends people back here with a login token in the URL fragment. We store it, clear the URL, and move on. */
export default function AuthComplete() {
  const { acceptToken } = useAuth();
  const navigate = useNavigate();
  const done = useRef(false);

  useEffect(() => {
    if (done.current) return;
    done.current = true;
    const params = new URLSearchParams(window.location.hash.slice(1));
    const token = params.get("token");
    const isNew = params.get("new") === "1";
    window.history.replaceState(null, "", "/auth/complete");
    if (!token) {
      navigate("/login", { replace: true });
      return;
    }
    acceptToken(token)
      .then(() => {
        if (isNew) {
          toast.success("Account created. Add a few details so people can find you.");
          navigate("/edit-profile?welcome=1", { replace: true });
        } else {
          toast.success("Logged in successfully!");
          navigate("/dashboard", { replace: true });
        }
      })
      .catch(() => {
        toast.error("Sign-in failed. Please try again.");
        navigate("/login", { replace: true });
      });
  }, [acceptToken, navigate]);

  return (
    <div className="min-h-screen grid place-items-center text-sm" style={{ color: "var(--pf-muted)" }}>
      Signing you in…
    </div>
  );
}
