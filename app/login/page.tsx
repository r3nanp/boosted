"use client";

import { useEffect, useState } from "react";
import { redirect, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Mail, Loader2, ArrowRight } from "lucide-react";
import { useUser } from "@/lib/auth-context";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const { user, setUserInfo } = useUser();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Please enter your email");
      return;
    }

    // Basic email validation with better regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);

    try {
      setUserInfo(email);

      if (!email) {
        setError("Failed to sign in. Please try again.");
        setIsLoading(false);
        return;
      }

      router.push("/");
    } catch (err) {
      console.error("Login error:", err);
      setError("An unexpected error occurred. Please try again.");
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (user && !isLoading) {
      router.push("/");
    }
  }, [user, isLoading, router]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div
          className="rounded-3xl shadow-2xl p-8 sm:p-10"
          style={{ backgroundColor: "var(--dark-slate-gray)" }}
        >
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="text-6xl mb-4"
            >
              🚀
            </motion.div>
            <h1
              className="text-3xl sm:text-4xl font-bold mb-2"
              style={{ color: "var(--text-primary)" }}
            >
              Welcome to Boosted
            </h1>
            <p style={{ color: "var(--text-muted)" }}>
              Enter your email to access your todo list
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium mb-2"
                style={{ color: "var(--text-primary)" }}
              >
                Email Address
              </label>
              <div className="relative">
                <div
                  className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"
                  style={{ color: "var(--text-muted)" }}
                >
                  <Mail className="w-5 h-5" />
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-12 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:border-transparent transition-all"
                  style={{
                    backgroundColor: "var(--gunmetal)",
                    borderColor: "var(--cerulean)",
                    color: "var(--text-primary)",
                  }}
                  disabled={isLoading}
                  autoFocus
                />
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-xl"
                style={{
                  backgroundColor: "rgba(255, 100, 100, 0.1)",
                  color: "#ff6b6b",
                }}
              >
                <p className="text-sm">{error}</p>
              </motion.div>
            )}

            <motion.button
              type="submit"
              whileHover={{ scale: isLoading ? 1 : 1.02 }}
              whileTap={{ scale: isLoading ? 1 : 0.98 }}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                background: isLoading
                  ? "var(--dark-slate-gray)"
                  : "linear-gradient(135deg, var(--cerulean) 0%, var(--dark-slate-gray) 100%)",
                color: "var(--text-primary)",
              }}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Continue
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </motion.button>
          </form>

          <p
            className="text-sm text-center mt-6"
            style={{ color: "var(--text-muted)" }}
          >
            No password needed - just enter your email to get started
          </p>
        </div>
      </motion.div>
    </div>
  );
}
