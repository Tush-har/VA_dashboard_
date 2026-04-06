import { useState, FormEvent, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Lock, Shield, Loader2 } from "lucide-react";
import FloatingInput from "./FloatingInput";
import { useLogin } from "@/hooks/use-api";

const LoginForm = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; api?: string }>({});
  const [capsLock, setCapsLock] = useState(false);

  const loginMutation = useLogin();

  const isDisabled = !email.trim() || !password.trim();

  useEffect(() => {
    const handler = (e: KeyboardEvent) => setCapsLock(e.getModifierState("CapsLock"));
    window.addEventListener("keydown", handler);
    window.addEventListener("keyup", handler);
    return () => {
      window.removeEventListener("keydown", handler);
      window.removeEventListener("keyup", handler);
    };
  }, []);

  const validate = () => {
    const e: typeof errors = {};
    if (!email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Enter a valid email address";
    if (!password.trim()) e.password = "Password is required";
    else if (password.length < 6) e.password = "Password must be at least 6 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    loginMutation.mutate(
      { email, password },
      {
        onSuccess: (data) => {
          if (data.token) {
            localStorage.setItem("auth_token", data.token);
            localStorage.setItem("auth_user", JSON.stringify(data.user));
          }
          navigate("/features");
        },
        onError: () => {
          setErrors({ api: "Invalid email or password. Please try again." });
        },
      }
    );
  };
  

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full max-w-md mx-auto lg:mx-0"
    >
      {/* Mobile branding */}
      <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "var(--gradient-primary)" }}>
          <Shield size={20} className="text-primary-foreground" />
        </div>
        <span className="text-lg font-semibold text-foreground">Trident</span>
      </div>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <Lock size={18} className="text-primary" />
          <h2 className="text-2xl font-bold text-foreground">Login</h2>
        </div>
        <p className="text-sm text-muted-foreground">
          Sign in to continue to Video Analytics
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <FloatingInput
          label="Email Address"
          type="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: undefined, api: undefined })); }}
          error={errors.email}
          autoComplete="email"
        />

        <div>
          <FloatingInput
            label="Password"
            isPassword
            value={password}
            onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: undefined, api: undefined })); }}
            error={errors.password}
            autoComplete="current-password"
          />
          {capsLock && (
            <p className="mt-1.5 text-xs text-accent flex items-center gap-1">
              ⚠ Caps Lock is on
            </p>
          )}
        </div>

        {errors.api && (
          <div className="px-3 py-2.5 rounded-lg bg-destructive/10 border border-destructive/30">
            <p className="text-xs text-destructive">{errors.api}</p>
          </div>
        )}

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer group">
            <div className="relative">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-4 h-4 rounded border border-border bg-input peer-checked:bg-primary peer-checked:border-primary transition-all duration-200 flex items-center justify-center">
                {remember && (
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4L3.5 6.5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary-foreground" />
                  </svg>
                )}
              </div>
            </div>
            <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors">
              Remember me
            </span>
          </label>
          {/* <button type="button" className="text-xs text-primary hover:text-primary-glow transition-colors duration-200">
            Forgot Password?
          </button> */}
        </div>

        <button
          type="submit"
          disabled={isDisabled || loginMutation.isPending}
          className="btn-primary-gradient w-full flex items-center justify-center gap-2 text-sm"
        >
          {loginMutation.isPending ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Authenticating...
            </>
          ) : (
            "Sign In"
          )}
        </button>
      </form>

      {/* Security badge */}
      <div className="mt-8 flex items-center justify-center gap-2">
        <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse-glow" />
        <span className="text-xs text-muted-foreground">
          Secure Access • Encrypted Connection
        </span>
      </div>

      {/* Footer */}
      <div className="mt-6 text-center">
        <p className="text-xs text-muted-foreground/60">
          © 2026 Trident Information Systems • v1.0.0
        </p>
      </div>
    </motion.div>
  );
};

export default LoginForm;
