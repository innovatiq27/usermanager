"use client";

import { useState } from "react";
import { api, ApiError } from "@/app/lib/api";

interface LoginResponse {
  userId?: string;
  token?: string;
  message?: string;
}

interface LoginRequest {
  username: string;
  password: string;
}

interface LoginFormProps {
  onLoginSuccess: (user: { email: string; userId: string }) => void;
}

export default function LoginForm({ onLoginSuccess }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPending(true);
    setErrors({});

    const localErrors: Record<string, string[]> = {};

    if (!email) {
      localErrors.email = ["Email is required."];
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      localErrors.email = ["Please enter a valid email address."];
    }

    if (!password) {
      localErrors.password = ["Password is required."];
    } else if (password.length < 6) {
      localErrors.password = ["Password must be at least 6 characters."];
    }

    if (Object.keys(localErrors).length > 0) {
      setErrors(localErrors);
      setPending(false);
      return;
    }

    try {
      // Call the backend API login endpoint directly from client-side
      const result = await api.post<LoginResponse, LoginRequest>("/api/student/login", {
        username: email,
        password: password,
      });

      if (!result.success) {
        const localErrors: Record<string, string[]> = {};
        if (result.errors && result.errors.length > 0) {
          result.errors.forEach((err) => {
            localErrors[err.key] = err.value;
          });
        } else {
          localErrors._form = [result.message || "Login failed."];
        }
        setErrors(localErrors);
        setPending(false);
        return;
      }

      const userId = result.data?.userId || "user_12345";
      onLoginSuccess({ email, userId });
    } catch (error) {
      let errorMessage = "Invalid email or password.";

      if (error instanceof ApiError) {
        const apiError = error as ApiError<LoginResponse>;
        const resultData = apiError.data;
        if (resultData && typeof resultData === "object") {
          if (resultData.errors && resultData.errors.length > 0) {
            const localErrors: Record<string, string[]> = {};
            resultData.errors.forEach((err) => {
              localErrors[err.key] = err.value;
            });
            setErrors(localErrors);
            setPending(false);
            return;
          } else if (resultData.message) {
            errorMessage = resultData.message;
          }
        } else if (typeof resultData === "string" && resultData) {
          errorMessage = resultData;
        } else {
          errorMessage = `Login failed: ${error.statusText || error.message}`;
        }
      } else if (error instanceof Error) {
        errorMessage = error.message;
      }

      setErrors({
        _form: [errorMessage],
      });
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="w-full max-w-md space-y-8 px-4 sm:px-6">
      {/* Header */}
      <div className="text-center sm:text-left">
        <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
          Welcome back
        </h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Please enter your details to access your account.
        </p>
      </div>

      {/* Social Login Mockups */}
      <div className="grid grid-cols-2 gap-3 mt-6">
        <button
          type="button"
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 shadow-sm transition-all duration-200 hover:bg-zinc-50 hover:border-zinc-300 active:scale-98 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          {/* Google Icon SVG */}
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22c-.87-2.6-2.87-4.53-5.84-4.53z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              fill="#EA4335"
            />
          </svg>
          Google
        </button>

        <button
          type="button"
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 shadow-sm transition-all duration-200 hover:bg-zinc-50 hover:border-zinc-300 active:scale-98 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          {/* GitHub Icon SVG */}
          <svg className="h-5 w-5 fill-current text-zinc-900 dark:text-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.164 22 16.418 22 12c0-5.523-4.477-10-10-10z"
            />
          </svg>
          GitHub
        </button>
      </div>

      <div className="relative flex items-center justify-center my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-zinc-200 dark:border-zinc-800"></div>
        </div>
        <span className="relative bg-white px-4 text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:bg-black">
          Or continue with
        </span>
      </div>

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* General Form-level Error */}
        {errors._form && (
          <div className="rounded-xl bg-red-50 p-4 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50">
            <div className="flex">
              <svg className="h-5 w-5 text-red-600 dark:text-red-400 mr-2 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <p className="text-sm font-medium text-red-800 dark:text-red-300">
                {errors._form[0]}
              </p>
            </div>
          </div>
        )}

        {/* Email Input */}
        <div className="space-y-2">
          <label
            htmlFor="email"
            className="text-sm font-semibold text-zinc-700 dark:text-zinc-300"
          >
            Email address
          </label>
          <div className="relative">
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={pending}
              placeholder="name@company.com"
              className={`block w-full rounded-xl border px-4 py-3 text-sm shadow-sm transition-all duration-200 outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 dark:bg-zinc-900 dark:text-white ${
                errors.email
                  ? "border-red-300 focus:ring-red-500/20 focus:border-red-500 dark:border-red-900"
                  : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700"
              }`}
            />
            {errors.email && (
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </div>
          {errors.email && (
            <p className="text-xs text-red-600 dark:text-red-400 mt-1">
              {errors.email[0]}
            </p>
          )}
        </div>

        {/* Password Input */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="password"
              className="text-sm font-semibold text-zinc-700 dark:text-zinc-300"
            >
              Password
            </label>
            <a
              href="#"
              className="text-xs font-semibold text-violet-600 hover:text-violet-500 transition-colors"
              onClick={(e) => e.preventDefault()}
            >
              Forgot password?
            </a>
          </div>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={pending}
              placeholder="••••••••"
              className={`block w-full rounded-xl border px-4 py-3 text-sm shadow-sm transition-all duration-200 outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 dark:bg-zinc-900 dark:text-white pr-10 ${
                errors.password
                  ? "border-red-300 focus:ring-red-500/20 focus:border-red-500 dark:border-red-900"
                  : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700"
              }`}
            />
            {/* Show/Hide Toggle */}
            <button
              type="button"
              disabled={pending}
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors"
            >
              {showPassword ? (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              )}
            </button>
          </div>
          {errors.password && (
            <p className="text-xs text-red-600 dark:text-red-400 mt-1">
              {errors.password[0]}
            </p>
          )}
        </div>

        {/* Remember me checkbox */}
        <div className="flex items-center">
          <input
            id="remember-me"
            name="remember-me"
            type="checkbox"
            disabled={pending}
            className="h-4 w-4 rounded border-zinc-300 text-violet-600 focus:ring-violet-500 dark:border-zinc-800 dark:bg-zinc-900"
          />
          <label htmlFor="remember-me" className="ml-2 block text-sm text-zinc-700 dark:text-zinc-300">
            Remember me for 30 days
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={pending}
          className="flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:from-violet-500 hover:to-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg active:scale-98"
        >
          {pending ? (
            <>
              {/* Spinner SVG */}
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Signing in...
            </>
          ) : (
            "Sign In"
          )}
        </button>
      </form>
    </div>
  );
}

