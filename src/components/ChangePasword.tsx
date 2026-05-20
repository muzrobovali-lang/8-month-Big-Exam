import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  UserRoundPen,
  LockKeyhole,
  LibraryBig,
  Heart,
  Eye,
  EyeOff,
} from "lucide-react";
import { useProfile } from "../providers/ProfileContext";
import { instance } from "../lib/axios";
import { ENDPOINTS } from "../config/enpoints";

interface PasswordForm {
  current: string;
  next: string;
  confirm: string;
}

type PasswordErrors = Partial<Record<keyof PasswordForm, string>>;

interface PasswordStrength {
  score: number; // 0-4
  label: string;
  hint: string;
  color: string;
  width: string;
}
const SidebarItem = ({
  icon,
  label,
  active = false,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
}) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3.5 px-5 py-3.5 rounded-2xl transition-all font-medium text-sm cursor-pointer
    ${
      active
        ? "bg-[#D9E5DC] text-[#1F2F28]"
        : "text-gray-500 hover:bg-white hover:text-[#1F2F28]"
    }`}
  >
    {icon}
    <span>{label}</span>
  </button>
);

const getStrength = (password: string): PasswordStrength => {
  if (!password) {
    return {
      score: 0,
      label: "",
      hint: "",
      color: "bg-gray-200",
      width: "w-0",
    };
  }

  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  const levels: Record<number, PasswordStrength> = {
    0: { score: 0, label: "", hint: "", color: "bg-gray-200", width: "w-0" },
    1: {
      score: 1,
      label: "Weak",
      hint: "Add uppercase letters and numbers",
      color: "bg-red-400",
      width: "w-1/4",
    },
    2: {
      score: 2,
      label: "Fair",
      hint: "Add numbers or special characters",
      color: "bg-amber-400",
      width: "w-2/4",
    },
    3: {
      score: 3,
      label: "Strong",
      hint: "Add a symbol for excellent strength",
      color: "bg-[#4A7C5E]",
      width: "w-3/4",
    },
    4: {
      score: 4,
      label: "Excellent",
      hint: "Great password!",
      color: "bg-emerald-500",
      width: "w-full",
    },
  };

  return levels[score] ?? levels[0];
};

const PasswordInput = ({
  id,
  value,
  placeholder,
  onChange,
  error,
  show,
  onToggle,
}: {
  id: string;
  value: string;
  placeholder: string;
  onChange: (v: string) => void;
  error?: string;
  show: boolean;
  onToggle: () => void;
}) => (
  <div className="relative">
    <input
      id={id}
      type={show ? "text" : "password"}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`w-full px-4 py-3 pr-11 border rounded-2xl text-sm text-[#1F2F28] bg-white
        font-medium focus:outline-none focus:ring-2 transition-all
        ${
          error
            ? "border-red-300 focus:ring-red-100"
            : "border-[#EFE7DA] focus:ring-[#D9E5DC] focus:border-[#A8C5B0]"
        }`}
    />
    <button
      type="button"
      onClick={onToggle}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
    >
      {show ? <EyeOff size={18} /> : <Eye size={18} />}
    </button>
    {error && (
      <p className="text-xs text-red-500 font-medium mt-1.5">{error}</p>
    )}
  </div>
);

const ChangePassword: React.FC = () => {
  const navigate = useNavigate();
  const { profile } = useProfile();

  const [form, setForm] = useState<PasswordForm>({
    current: "",
    next: "",
    confirm: "",
  });
  const [show, setShow] = useState({
    current: false,
    next: false,
    confirm: false,
  });
  const [errors, setErrors] = useState<PasswordErrors>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [toast, setToast] = useState<"success" | "error" | null>(null);

  const strength = getStrength(form.next);

  const validate = (): PasswordErrors => {
    const e: PasswordErrors = {};
    if (!form.current.trim()) e.current = "Current password is required";
    if (!form.next.trim()) e.next = "New password is required";
    else if (form.next.length < 8)
      e.next = "Password must be at least 8 characters";
    if (!form.confirm.trim()) e.confirm = "Please confirm your password";
    else if (form.next !== form.confirm) e.confirm = "Passwords do not match";
    return e;
  };

  const handleChange = (field: keyof PasswordForm, value: string): void => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const toggleShow = (field: keyof typeof show): void => {
    setShow((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSubmit = async (): Promise<void> => {
    const e = validate();
    if (Object.keys(e).length > 0) {
      setErrors(e);
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Not authenticated");

      await instance.put(
        ENDPOINTS["change-password"],
        { currentPassword: form.current, newPassword: form.next },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      setToast("success");
      setForm({ current: "", next: "", confirm: "" });
      setTimeout(() => {
        setToast(null);
        navigate("/profile");
      }, 2000);
    } catch (err: any) {
      // try to surface server message
      if (err?.response?.data?.message) {
        setErrors({ current: String(err.response.data.message) });
      } else {
        setToast("error");
        setTimeout(() => setToast(null), 3000);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = (): void => {
    setForm({ current: "", next: "", confirm: "" });
    setErrors({});
    navigate("/profile");
  };

  return (
    <div className="min-h-screen bg-[#FBF7F0]/60 pt-10 pb-20">
      <div className="max-w-300 mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12">
          <aside className="w-full lg:w-72 flex flex-col items-center">
            <div className="w-32 h-32 rounded-full bg-[#D9E5DC] flex items-center justify-center text-[#1F2F28] text-4xl font-bold border-4 border-white shadow-md mb-4 overflow-hidden">
              {profile.avatar ? (
                <img
                  src={profile.avatar}
                  alt="avatar"
                  className="w-full h-full object-cover"
                />
              ) : (
                profile.fullName[0] || "B"
              )}
            </div>
            <h2 className="text-2xl font-bold text-[#1F2F28]">
              {profile.fullName}
            </h2>
            <p className="text-sm text-gray-400 mb-8 font-medium">
              Member since {profile.memberSince}
            </p>

            <nav className="w-full space-y-1.5">
              <SidebarItem
                icon={<LayoutDashboard size={20} />}
                label="Overview"
                onClick={() => navigate("/profile")}
              />
              <SidebarItem
                icon={<UserRoundPen size={20} />}
                label="Edit Profile"
                onClick={() => navigate("/profile/edit")}
              />
              <SidebarItem
                icon={<LockKeyhole size={20} />}
                label="Change Password"
                active
                onClick={() => navigate("/profile/change-password")}
              />
              <SidebarItem
                icon={<LibraryBig size={20} />}
                label="My Books"
                onClick={() => {}}
              />
              <SidebarItem
                icon={<Heart size={20} />}
                label="Favorites"
                onClick={() => {}}
              />
            </nav>
          </aside>

          <main className="flex-1">
            <header className="mb-10">
              <h1 className="text-3xl font-bold text-[#1F2F28] mb-1">
                Change Password
              </h1>
              <p className="text-gray-500 font-medium">
                Keep your account secure with a strong password
              </p>
            </header>

            <div className="bg-white rounded-[28px] border border-[#EFE7DA] shadow-sm p-8 max-w-lg">
              <div className="mb-5">
                <label
                  htmlFor="current"
                  className="block text-sm font-semibold text-[#1F2F28] mb-1.5"
                >
                  Current password
                </label>
                <PasswordInput
                  id="current"
                  value={form.current}
                  placeholder="Enter current password"
                  onChange={(v) => handleChange("current", v)}
                  error={errors.current}
                  show={show.current}
                  onToggle={() => toggleShow("current")}
                />
              </div>

              <div className="mb-2">
                <label
                  htmlFor="next"
                  className="block text-sm font-semibold text-[#1F2F28] mb-1.5"
                >
                  New password
                </label>
                <PasswordInput
                  id="next"
                  value={form.next}
                  placeholder="Enter new password"
                  onChange={(v) => handleChange("next", v)}
                  error={errors.next}
                  show={show.next}
                  onToggle={() => toggleShow("next")}
                />
              </div>

              {form.next && (
                <div className="mb-5">
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${strength.color} ${strength.width}`}
                    />
                  </div>
                  <p className="text-xs text-gray-400 font-medium mt-1.5">
                    <span className="text-[#1F2F28]">{strength.label}</span>
                    {strength.hint && ` — ${strength.hint}`}
                  </p>
                </div>
              )}

              <div className="mb-8">
                <label
                  htmlFor="confirm"
                  className="block text-sm font-semibold text-[#1F2F28] mb-1.5"
                >
                  Confirm new password
                </label>
                <PasswordInput
                  id="confirm"
                  value={form.confirm}
                  placeholder="Re-enter new password"
                  onChange={(v) => handleChange("confirm", v)}
                  error={errors.confirm}
                  show={show.confirm}
                  onToggle={() => toggleShow("confirm")}
                />
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={loading}
                  className="flex items-center gap-2 px-7 py-3 bg-[#1F2F28] hover:bg-[#2d4238] disabled:opacity-60 text-white text-sm font-bold rounded-2xl transition-all shadow-sm active:scale-95"
                >
                  {loading ? (
                    <>
                      <svg
                        className="animate-spin w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                      </svg>
                      Updating…
                    </>
                  ) : (
                    "Update Password"
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-6 py-3 border border-[#EFE7DA] text-sm font-bold text-gray-500 rounded-2xl hover:bg-[#FBF7F0] transition-all active:scale-95"
                >
                  Cancel
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>

      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-2xl animate-slide-up text-white text-sm font-semibold
          ${toast === "success" ? "bg-[#1F2F28]" : "bg-red-600"}`}
        >
          <span
            className={`flex items-center justify-center w-6 h-6 rounded-full shrink-0 ${toast === "success" ? "bg-emerald-500" : "bg-red-400"}`}
          >
            {toast === "success" ? (
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6L9 17l-5-5" />
              </svg>
            ) : (
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            )}
          </span>
          {toast === "success"
            ? "Password updated successfully!"
            : "Something went wrong. Try again."}
        </div>
      )}

      <style>{`
        @keyframes slide-up {
          from { transform: translateY(16px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        .animate-slide-up { animation: slide-up 0.25s ease-out; }
      `}</style>
    </div>
  );
};

export default ChangePassword;
