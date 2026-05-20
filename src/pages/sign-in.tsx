import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLogin } from "../hooks/api/useLogin";
import Spinner2 from "../components/Spinner";

import "../assets/sign-up.png";
const bookImage =
  "https://em-content.zobj.net/source/apple/391/books_1f4da.png";

const LeafIcon = () => (
  <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
    <path
      d="M8 26C8 26 10 18 18 14C26 10 28 4 28 4C28 4 28 14 22 20C16 26 8 26 8 26Z"
      fill="#4CAF50"
    />
    <path
      d="M14 28C14 28 12 22 16 18"
      stroke="#2E7D32"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 48 48">
    <path
      fill="#EA4335"
      d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
    />
    <path
      fill="#4285F4"
      d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
    />
    <path
      fill="#FBBC05"
      d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
    />
    <path
      fill="#34A853"
      d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.35-8.16 2.35-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
    />
  </svg>
);

const EyeIcon = () => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = () => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

export default function BookHavenLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPass, setShowPass] = useState(false);

  const navigate = useNavigate();
  const { mutateAsync, isPending, isError } = useLogin();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await mutateAsync({ email, password });
      navigate("/");
    } catch {}
  };

  return (
    <div className="flex min-h-screen">
      <div
        className="
          hidden lg:flex flex-col items-center justify-center
          w-1/2 relative overflow-hidden
          bg-linear-to-br from-[#1a4a3a] via-[#1e5c47] to-[#0f3028]
        "
      >
        <div className="absolute top-20 left-20 w-72 h-72 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute bottom-1.5 right-15 w-60 h-60 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute top-1/3 right-10 w-40 h-40 rounded-full bg-emerald-400/10 blur-2xl" />

        <div className="relative z-10 flex flex-col items-center text-center px-10 gap-8">
          <div
            className="
              relative p-1 rounded-xl
             bg-linear-to-br from-fuchsia-500 via-pink-500 to-purple-500
              shadow-2xl shadow-fuchsia-900/40
            "
          >
            <div className="bg-[#1a4a3a]/60 backdrop-blur-sm rounded-lg p-6">
              <img
                src={bookImage}
                alt="Books illustration"
                className="w-40 h-40 object-contain drop-shadow-xl"
              />
            </div>
            <div className="absolute inset-0 rounded-xl bg-fuchsia-500/20 blur-xl -z-10 scale-110" />
          </div>

          <div className="flex flex-col gap-3">
            <h1 className="text-4xl font-bold text-white tracking-tight font-serif">
              Welcome Back
            </h1>
            <p className="text-base text-white/60 max-w-xs leading-relaxed">
              Discover your next favorite book from our curated collection of
              timeless literature.
            </p>
          </div>

          <div className="flex gap-2 mt-2">
            <span className="w-2 h-2 rounded-full bg-fuchsia-400 opacity-80" />
            <span className="w-2 h-2 rounded-full bg-white/30" />
            <span className="w-2 h-2 rounded-full bg-white/30" />
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center w-full lg:w-1/2 bg-[#f5f0e8] px-8 py-12">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-2 mb-2">
            <LeafIcon />
            <span className="text-2xl font-bold font-serif text-gray-900 tracking-tight">
              BookHaven
            </span>
          </div>

          <p className="text-sm text-gray-500 mb-8">Sign in to your account</p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-700">
                Email address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="
                  w-full px-4 py-2.5 text-sm rounded-md bg-white
                  border border-gray-200 text-gray-900
                  placeholder-gray-400
                  focus:outline-none focus:border-[#1a3c2e] focus:ring-2 focus:ring-[#1a3c2e]/20
                  transition
                "
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-700">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="
                    w-full px-4 py-2.5 pr-11 text-sm rounded-md bg-white
                    border border-gray-200 text-gray-900
                    focus:outline-none focus:border-[#1a3c2e] focus:ring-2 focus:ring-[#1a3c2e]/20
                    transition
                  "
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
                >
                  {showPass ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <div
                  onClick={() => setRememberMe(!rememberMe)}
                  className={`
                    w-4.25 h-4.25 rounded shrink-0 flex items-center justify-center
                    border transition cursor-pointer
                    ${
                      rememberMe
                        ? "bg-[#1a3c2e] border-[#1a3c2e]"
                        : "bg-white border-gray-300"
                    }
                  `}
                >
                  {rememberMe && (
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M2 6L5 9L10 3"
                        stroke="white"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>
                <span className="text-sm text-gray-600">Remember me</span>
              </label>

              <button
                type="button"
                className="text-sm text-gray-500 hover:text-gray-800 transition"
              >
                Forgot password?
              </button>
            </div>
            {isError && (
              <p className="text-sm text-red-500 text-center">
                {" "}
                Email yoki parol noto'g'ri.
              </p>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="w-full py-3 mt-1 rounded-md bg-[#1a3c2e] hover:bg-[#153322] active:scale-[0.99] text-white text-sm font-semibold tracking-wide transition-all duration-150 shadow-md shadow-[#1a3c2e]/30 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isPending ? <Spinner2 /> : "Sign In"}
            </button>
          </form>

          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400">or continue with</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <button
            type="button"
            onClick={() => {}}
            className="
              w-full flex items-center justify-center gap-3 py-2.5
              bg-white border border-gray-200 rounded-md
              text-sm font-medium text-gray-700
              hover:bg-gray-50 hover:border-gray-300
              transition shadow-sm
            "
          >
            <GoogleIcon />
            Continue with Google
          </button>

          <p className="mt-6 text-center text-sm text-gray-500">
            Don't have an account?{" "}
            <button
              type="button"
              onClick={() => {}}
              className="font-semibold text-[#1a6b4a] hover:underline"
            >
              Create one
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
