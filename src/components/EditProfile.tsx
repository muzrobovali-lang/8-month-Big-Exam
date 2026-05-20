import React, { useState, useRef, useEffect } from "react";
import type { ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import { instance } from "../lib/axios";
import { ENDPOINTS } from "../config/enpoints";
import { useProfile } from "../providers/ProfileContext";

import {
  LayoutDashboard,
  UserRoundPen,
  LockKeyhole,
  LibraryBig,
  Heart,
  Camera,
  Save,
  X,
} from "lucide-react";

interface ProfileFormData {
  fullName: string;
  username: string;
  email: string;
  phone: string;
  bio: string;
  country: string;
  avatar: string | null;
}

type FormErrors = Partial<Record<keyof ProfileFormData, string>>;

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

const Field = ({
  label,
  id,
  error,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  children: React.ReactNode;
}) => (
  <div className="flex flex-col gap-1.5">
    <label htmlFor={id} className="text-sm font-semibold text-[#1F2F28]">
      {label}
    </label>
    {children}
    {error && <p className="text-xs text-red-500 font-medium">{error}</p>}
  </div>
);

const EditProfile: React.FC = () => {
  const navigate = useNavigate();
  const { profile, updateProfile } = useProfile();
  const fileRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<ProfileFormData>(() => ({
    fullName: profile.fullName,
    username: profile.username,
    email: profile.email,
    phone: profile.phone,
    bio: profile.bio,
    country: profile.country,
    avatar: profile.avatar ?? null,
  }));

  // keep local form in sync if profile changes elsewhere
  useEffect(() => {
    setForm({
      fullName: profile.fullName,
      username: profile.username,
      email: profile.email,
      phone: profile.phone,
      bio: profile.bio,
      country: profile.country,
      avatar: profile.avatar ?? null,
    });
  }, [profile]);

  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [toast, setToast] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const e: FormErrors = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required";
    if (!form.username.trim()) e.username = "Username is required";
    if (!form.email.trim()) {
      e.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      e.email = "Invalid email format";
    }
    return e;
  };

  const handleChange = (
    field: keyof ProfileFormData,
    value: string | null,
  ): void => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev: ProgressEvent<FileReader>) => {
      handleChange("avatar", ev.target?.result as string);
    };
    reader.readAsDataURL(file);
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

      const res = await instance.put(ENDPOINTS["profile"], form, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res && res.data) updateProfile(res.data);
      else updateProfile(form);

      setToast("Profile updated successfully");
      setTimeout(() => {
        setToast(null);
        navigate("/profile");
      }, 1200);
    } catch (err: any) {
      // map server validation errors if present
      if (err?.response?.data?.errors) {
        const serverErrors = err.response.data.errors as Record<string, any>;
        const mapped: FormErrors = {};
        Object.entries(serverErrors).forEach(([k, v]) => {
          if (k in form) mapped[k as keyof ProfileFormData] = String(v);
        });
        setErrors(mapped);
      } else if (err?.response?.data?.message) {
        setToast(String(err.response.data.message));
      } else if (err.message === "Not authenticated") {
        setToast("You must be signed in to update profile");
      } else {
        console.error(err);
        setToast("Failed to update profile");
      }
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field: keyof ProfileFormData): string =>
    `w-full px-4 py-3 border rounded-2xl text-sm text-[#1F2F28] bg-white 
     focus:outline-none focus:ring-2 transition-all font-medium
     ${
       errors[field]
         ? "border-red-300 focus:ring-red-100"
         : "border-[#EFE7DA] focus:ring-[#D9E5DC] focus:border-[#A8C5B0]"
     }`;

  return (
    <div className="min-h-screen bg-[#FBF7F0]/60 pt-10 pb-20">
      <div className="max-w-300 mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12">
          <aside className="w-full lg:w-72 flex flex-col items-center">
            <div className="w-32 h-32 rounded-full bg-[#D9E5DC] flex items-center justify-center text-[#1F2F28] text-4xl font-bold border-4 border-white shadow-md mb-4 overflow-hidden">
              {form.avatar ? (
                <img
                  src={form.avatar}
                  alt="avatar"
                  className="w-full h-full object-cover"
                />
              ) : (
                form.fullName[0] || "B"
              )}
            </div>
            <h2 className="text-2xl font-bold text-[#1F2F28]">
              {form.fullName || "Behruz"}
            </h2>
            <p className="text-sm text-gray-400 mb-8 font-medium">
              Member since 2024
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
                active
                onClick={() => navigate("/profile/edit")}
              />
              <SidebarItem
                icon={<LockKeyhole size={20} />}
                label="Change Password"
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
                Edit Profile
              </h1>
              <p className="text-gray-500 font-medium">
                Update your personal information
              </p>
            </header>

            <div className="mb-8">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="w-24 h-24 rounded-full border-2 border-dashed border-[#C5D9C9] bg-[#F0F7F1] hover:bg-[#D9E5DC] transition-all flex flex-col items-center justify-center gap-1 overflow-hidden group"
              >
                {form.avatar ? (
                  <img
                    src={form.avatar}
                    alt="preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <>
                    <Camera
                      size={22}
                      className="text-[#A8C5B0] group-hover:text-[#1F2F28] transition-colors"
                    />
                    <span className="text-xs text-[#A8C5B0] group-hover:text-[#1F2F28] transition-colors font-medium">
                      Upload
                    </span>
                  </>
                )}
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarChange}
              />
            </div>

            <div className="bg-white rounded-[28px] border border-[#EFE7DA] shadow-sm p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <Field label="Full name" id="fullName" error={errors.fullName}>
                  <input
                    id="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => handleChange("fullName", e.target.value)}
                    className={inputClass("fullName")}
                    placeholder="Your full name"
                  />
                </Field>

                <Field label="Username" id="username" error={errors.username}>
                  <input
                    id="username"
                    type="text"
                    value={form.username}
                    onChange={(e) => handleChange("username", e.target.value)}
                    className={inputClass("username")}
                    placeholder="username"
                  />
                </Field>

                <Field label="Email address" id="email" error={errors.email}>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className={inputClass("email")}
                    placeholder="you@example.com"
                  />
                </Field>

                <Field label="Phone" id="phone" error={errors.phone}>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    className={inputClass("phone")}
                    placeholder="+998 90 000 0000"
                  />
                </Field>
              </div>

              <div className="mb-6">
                <Field label="Bio" id="bio" error={errors.bio}>
                  <textarea
                    id="bio"
                    value={form.bio}
                    onChange={(e) => handleChange("bio", e.target.value)}
                    rows={4}
                    className={`${inputClass("bio")} resize-none`}
                    placeholder="Tell something about yourself…"
                  />
                </Field>
              </div>

              <div className="mb-8 max-w-sm">
                <Field label="Country" id="country" error={errors.country}>
                  <input
                    id="country"
                    type="text"
                    value={form.country}
                    onChange={(e) => handleChange("country", e.target.value)}
                    className={inputClass("country")}
                    placeholder="Country"
                  />
                </Field>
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
                      Saving…
                    </>
                  ) : (
                    <>
                      <Save size={16} />
                      Save Changes
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/profile")}
                  className="flex items-center gap-2 px-6 py-3 border border-[#EFE7DA] text-sm font-bold text-gray-500 rounded-2xl hover:bg-[#FBF7F0] transition-all active:scale-95"
                >
                  <X size={16} />
                  Cancel
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#1F2F28] text-white px-5 py-3.5 rounded-2xl shadow-2xl animate-slide-up">
          <span className="flex items-center justify-center w-6 h-6 bg-emerald-500 rounded-full">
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
          </span>
          <span className="text-sm font-semibold">
            Profile updated successfully!
          </span>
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

export default EditProfile;
