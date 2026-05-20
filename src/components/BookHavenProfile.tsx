import { useState, useRef } from "react";
import type { ReactNode, ChangeEvent } from "react";

interface Activity {
  id: number;
  text: string;
  time: string;
  quote: string | null;
}

interface Stats {
  booksRead: number;
  favorites: number;
  reviewsWritten: number;
}

interface Profile {
  fullName: string;
  username: string;
  email: string;
  phone: string;
  bio: string;
  country: string;
  memberSince: string;
  avatar: string | null;
  stats: Stats;
  recentActivity: Activity[];
}

interface ProfileFormData {
  fullName: string;
  username: string;
  email: string;
  phone: string;
  bio: string;
  country: string;
  avatar: string | null;
}

type PageId =
  | "overview"
  | "editProfile"
  | "changePassword"
  | "myBooks"
  | "favorites";

interface NavItem {
  id: PageId;
  label: string;
  icon: string;
}

interface StatCard {
  icon: string;
  label: string;
  value: number;
  color: string;
  bg: string;
}

interface Book {
  title: string;
  author: string;
  status: "Read" | "Reading" | "Wishlist";
}

type BadgeMap = Record<Book["status"], string>;

type FormErrors = Partial<Record<keyof ProfileFormData, string>>;

const initialProfile: Profile = {
  fullName: "Behruz",
  username: "behruz_dev",
  email: "behruz@example.com",
  phone: "+998 90 123 4567",
  bio: "Avid reader passionate about literature and storytelling.",
  country: "Uzbekistan",
  memberSince: "2024",
  avatar: null,
  stats: { booksRead: 47, favorites: 12, reviewsWritten: 23 },
  recentActivity: [
    {
      id: 1,
      text: 'You reviewed "The Midnight Library"',
      time: "2 days ago",
      quote: '"An incredible book that makes you think…"',
    },
    {
      id: 2,
      text: 'You added "Atomic Habits" to favorites',
      time: "5 days ago",
      quote: null,
    },
  ],
};

const icons: Record<string, string> = {
  overview:
    "M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 3a4 4 0 1 0 8 0 4 4 0 0 0-8 0",
  edit: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z",
  lock: "M19 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2zM7 11V7a5 5 0 0 1 10 0v4",
  books:
    "M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z",
  heart:
    "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z",
  book: "M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z",
  star: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z",
  camera:
    "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  cart: "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0",
  bell: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0",
  check: "M20 6L9 17l-5-5",
  x: "M18 6 6 18M6 6l12 12",
  chevron: "M6 9l6 6 6-6",
};

interface IconProps {
  d: string;
  size?: number;
  stroke?: string;
  fill?: string;
  strokeWidth?: number;
  className?: string;
}

function Icon({
  d,
  size = 20,
  stroke = "currentColor",
  fill = "none",
  strokeWidth = 1.6,
  className = "",
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={d} />
    </svg>
  );
}

interface ToastProps {
  message: string;
  onClose: () => void;
}

function Toast({ message, onClose }: ToastProps) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-gray-900 text-white px-4 py-3 rounded-xl shadow-2xl animate-slide-up">
      <span className="flex items-center justify-center w-6 h-6 bg-emerald-500 rounded-full shrink-0">
        <Icon d={icons.check} size={14} strokeWidth={2.5} />
      </span>
      <span className="text-sm font-medium">{message}</span>
      <button
        onClick={onClose}
        className="ml-2 opacity-60 hover:opacity-100 transition-opacity"
      >
        <Icon d={icons.x} size={16} />
      </button>
    </div>
  );
}

interface NavbarProps {
  profile: Profile;
}

function Navbar({ profile }: NavbarProps) {
  return (
    <header className="bg-[#faf8f5] border-b border-stone-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center gap-6">
        <div
          className="flex items-center gap-2 font-semibold text-gray-800 text-lg mr-2"
          style={{ fontFamily: "'Georgia', serif" }}
        >
          <span className="text-emerald-600 text-xl">✒</span>
          BookHaven
        </div>

        <div className="flex-1 max-w-sm relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            className="w-full pl-9 pr-4 py-1.5 bg-white border border-stone-200 rounded-full text-sm text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            placeholder="Search books, authors, genres..."
          />
        </div>

        <nav className="flex items-center gap-6 text-sm font-medium text-gray-600">
          {["Books", "Authors", "Favorites"].map((link) => (
            <a
              key={link}
              href="#"
              className="hover:text-gray-900 transition-colors"
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <button className="relative p-1.5 text-gray-500 hover:text-gray-700 transition-colors">
            <Icon d={icons.cart} size={20} />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-400 rounded-full" />
          </button>
          <button className="relative p-1.5 text-gray-500 hover:text-gray-700 transition-colors">
            <Icon d={icons.bell} size={20} />
            <span className="absolute top-0 right-0 w-2 h-2 bg-amber-400 rounded-full" />
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-stone-200 bg-white text-sm font-medium text-gray-700 hover:bg-stone-50 transition-colors">
            <span className="w-6 h-6 rounded-full bg-stone-200 flex items-center justify-center text-xs font-bold text-gray-600">
              {profile.fullName[0]}
            </span>
            {profile.fullName}
            <Icon d={icons.chevron} size={14} className="text-gray-400" />
          </button>
        </div>
      </div>
    </header>
  );
}

interface SidebarProps {
  profile: Profile;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

function Sidebar({ profile, activePage, onNavigate }: SidebarProps) {
  const navItems: NavItem[] = [
    { id: "overview", label: "Overview", icon: icons.overview },
    { id: "editProfile", label: "Edit Profile", icon: icons.edit },
    { id: "changePassword", label: "Change Password", icon: icons.lock },
    { id: "myBooks", label: "My Books", icon: icons.books },
    { id: "favorites", label: "Favorites", icon: icons.heart },
  ];

  return (
    <aside className="w-56 shrink-0">
      <div className="flex flex-col items-center mb-6">
        <div className="w-20 h-20 rounded-full bg-stone-200 flex items-center justify-center text-2xl font-bold text-gray-500 mb-3 overflow-hidden">
          {profile.avatar ? (
            <img
              src={profile.avatar}
              alt={`${profile.fullName} avatar`}
              className="w-full h-full object-cover"
            />
          ) : (
            profile.fullName[0]
          )}
        </div>
        <p className="font-semibold text-gray-800">{profile.fullName}</p>
        <p className="text-xs text-gray-400 mt-0.5">
          Member since {profile.memberSince}
        </p>
      </div>

      <nav className="flex flex-col gap-0.5">
        {navItems.map((item) => {
          const active = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left w-full ${
                active
                  ? "bg-[#dde8e0] text-gray-800"
                  : "text-gray-500 hover:bg-stone-100 hover:text-gray-700"
              }`}
            >
              <Icon d={item.icon} size={17} strokeWidth={1.7} />
              {item.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

interface OverviewPageProps {
  profile: Profile;
}

function OverviewPage({ profile }: OverviewPageProps) {
  const statCards: StatCard[] = [
    {
      icon: icons.book,
      label: "Books Read",
      value: profile.stats.booksRead,
      color: "text-blue-400",
      bg: "bg-blue-50",
    },
    {
      icon: icons.heart,
      label: "Favorites",
      value: profile.stats.favorites,
      color: "text-red-400",
      bg: "bg-red-50",
    },
    {
      icon: icons.star,
      label: "Reviews Written",
      value: profile.stats.reviewsWritten,
      color: "text-amber-400",
      bg: "bg-amber-50",
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Overview</h1>
      <p className="text-sm text-gray-400 mb-6">
        Your reading journey at a glance
      </p>

      <div className="grid grid-cols-3 gap-4 mb-8">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="bg-[#f0ebe4] rounded-2xl p-6 flex flex-col items-center gap-2"
          >
            <div
              className={`w-11 h-11 rounded-2xl ${card.bg} flex items-center justify-center`}
            >
              <Icon
                d={card.icon}
                size={22}
                className={card.color}
                strokeWidth={1.8}
              />
            </div>
            <p className="text-3xl font-bold text-gray-800">{card.value}</p>
            <p className="text-sm text-gray-400">{card.label}</p>
          </div>
        ))}
      </div>

      <div>
        <h2 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b border-stone-200">
          Recent Activity
        </h2>
        <div className="flex flex-col gap-3">
          {profile.recentActivity.map((activity) => (
            <div
              key={activity.id}
              className="bg-white border border-stone-100 rounded-2xl p-4 flex gap-4 items-start"
            >
              <div className="w-9 h-9 rounded-full bg-stone-200 flex items-center justify-center text-sm font-bold text-gray-600 shrink-0 mt-0.5">
                {profile.fullName[0]}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800">
                  {activity.text}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">{activity.time}</p>
                {activity.quote && (
                  <p className="text-sm text-gray-500 mt-1.5 italic">
                    {activity.quote}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface FieldProps {
  label: string;
  id: string;
  error?: string;
  children: ReactNode;
}

function Field({ label, id, error, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-gray-600">
        {label}
      </label>
      {children}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

interface EditProfilePageProps {
  profile: Profile;
  onSave: (data: ProfileFormData) => void;
}

function EditProfilePage({ profile, onSave }: EditProfilePageProps) {
  const [form, setForm] = useState<ProfileFormData>({
    fullName: profile.fullName,
    username: profile.username,
    email: profile.email,
    phone: profile.phone,
    bio: profile.bio,
    country: profile.country,
    avatar: profile.avatar,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState<boolean>(false);
  const fileRef = useRef<HTMLInputElement>(null);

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
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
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
    // Simulate API/DB call — real loyihada bu yerga fetch/axios qo'shing
    await new Promise<void>((resolve) => setTimeout(resolve, 800));
    setLoading(false);
    onSave(form);
  };

  const handleCancel = (): void => {
    setForm({
      fullName: profile.fullName,
      username: profile.username,
      email: profile.email,
      phone: profile.phone,
      bio: profile.bio,
      country: profile.country,
      avatar: profile.avatar,
    });
    setErrors({});
  };

  const inputClass = (field: keyof ProfileFormData): string =>
    `w-full px-3 py-2.5 border rounded-xl text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 transition-all ${
      errors[field]
        ? "border-red-300 focus:ring-red-100"
        : "border-stone-200 focus:ring-emerald-100 focus:border-emerald-300"
    }`;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Edit Profile</h1>
      <p className="text-sm text-gray-400 mb-7">
        Update your personal information
      </p>

      <div className="mb-8">
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="w-24 h-24 rounded-full border-2 border-dashed border-stone-300 bg-stone-50 hover:bg-stone-100 hover:border-emerald-300 transition-all flex flex-col items-center justify-center gap-1 overflow-hidden group"
        >
          {form.avatar ? (
            <img
              src={form.avatar}
              alt="Profile preview"
              className="w-full h-full object-cover"
            />
          ) : (
            <>
              <Icon
                d={icons.camera}
                size={22}
                className="text-gray-400 group-hover:text-emerald-500 transition-colors"
              />
              <span className="text-xs text-gray-400 group-hover:text-emerald-500 transition-colors">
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

      <div className="grid grid-cols-2 gap-5 mb-5">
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

      <div className="mb-5">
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
          className="flex items-center gap-2 px-6 py-2.5 bg-gray-800 hover:bg-gray-900 disabled:opacity-60 text-white text-sm font-semibold rounded-xl transition-all shadow-sm active:scale-95"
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
            "Save Changes"
          )}
        </button>
        <button
          type="button"
          onClick={handleCancel}
          className="px-5 py-2.5 border border-stone-200 text-sm font-medium text-gray-600 rounded-xl hover:bg-stone-50 transition-all active:scale-95"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

interface PasswordForm {
  current: string;
  next: string;
  confirm: string;
}

function ChangePasswordPage() {
  const [form, setForm] = useState<PasswordForm>({
    current: "",
    next: "",
    confirm: "",
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [saved, setSaved] = useState<boolean>(false);

  const mismatch =
    form.next.length > 0 &&
    form.confirm.length > 0 &&
    form.next !== form.confirm;

  const handleSave = async (): Promise<void> => {
    if (!form.current || !form.next || !form.confirm || mismatch) return;
    setLoading(true);
    await new Promise<void>((resolve) => setTimeout(resolve, 700));
    setLoading(false);
    setSaved(true);
    setForm({ current: "", next: "", confirm: "" });
    setTimeout(() => setSaved(false), 3000);
  };

  const fields: Array<{ key: keyof PasswordForm; label: string }> = [
    { key: "current", label: "Current password" },
    { key: "next", label: "New password" },
    { key: "confirm", label: "Confirm new password" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Change Password</h1>
      <p className="text-sm text-gray-400 mb-7">Keep your account secure</p>
      <div className="max-w-md flex flex-col gap-5">
        {fields.map(({ key, label }) => (
          <div key={key}>
            <label className="text-sm font-medium text-gray-600 block mb-1.5">
              {label}
            </label>
            <input
              type="password"
              value={form[key]}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, [key]: e.target.value }))
              }
              className="w-full px-3 py-2.5 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-100 focus:border-emerald-300"
            />
          </div>
        ))}
        {mismatch && (
          <p className="text-xs text-red-500 -mt-3">Passwords do not match</p>
        )}
        <button
          type="button"
          onClick={handleSave}
          disabled={loading}
          className="self-start px-6 py-2.5 bg-gray-800 hover:bg-gray-900 text-white text-sm font-semibold rounded-xl transition-all disabled:opacity-60"
        >
          {loading ? "Saving…" : saved ? "✓ Saved!" : "Update Password"}
        </button>
      </div>
    </div>
  );
}

function MyBooksPage() {
  const books: Book[] = [
    { title: "The Midnight Library", author: "Matt Haig", status: "Read" },
    { title: "Atomic Habits", author: "James Clear", status: "Reading" },
    { title: "1984", author: "George Orwell", status: "Read" },
    { title: "Dune", author: "Frank Herbert", status: "Wishlist" },
  ];

  const badgeMap: BadgeMap = {
    Read: "bg-emerald-100 text-emerald-700",
    Reading: "bg-blue-100 text-blue-700",
    Wishlist: "bg-amber-100 text-amber-700",
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-1">My Books</h1>
      <p className="text-sm text-gray-400 mb-6">Your personal reading shelf</p>
      <div className="flex flex-col gap-3">
        {books.map((book) => (
          <div
            key={book.title}
            className="bg-white border border-stone-100 rounded-2xl p-4 flex items-center gap-4"
          >
            <div className="w-10 h-14 bg-stone-200 rounded-lg shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-800 truncate">
                {book.title}
              </p>
              <p className="text-sm text-gray-400">{book.author}</p>
            </div>
            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full ${
                badgeMap[book.status]
              }`}
            >
              {book.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface FavoritesPageProps {
  profile: Profile;
}

function FavoritesPage({ profile }: FavoritesPageProps) {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Favorites</h1>
      <p className="text-sm text-gray-400 mb-6">Books you love the most</p>
      <div className="bg-[#f0ebe4] rounded-2xl p-8 flex flex-col items-center justify-center gap-3">
        <Icon
          d={icons.heart}
          size={40}
          className="text-red-300"
          fill="#fecaca"
        />
        <p className="font-semibold text-gray-700 text-lg">
          {profile.stats.favorites} favorite books
        </p>
        <p className="text-sm text-gray-400 text-center">
          Your curated collection of beloved reads.
        </p>
      </div>
    </div>
  );
}

export default function BookHavenProfile() {
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [activePage, setActivePage] = useState<PageId>("overview");
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string): void => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleSaveProfile = (formData: ProfileFormData): void => {
    setProfile((prev) => ({
      ...prev,
      fullName: formData.fullName,
      username: formData.username,
      email: formData.email,
      phone: formData.phone,
      bio: formData.bio,
      country: formData.country,
      avatar: formData.avatar,
    }));
    showToast("Profile updated successfully!");
    setActivePage("overview");
  };

  const renderPage = (): ReactNode => {
    switch (activePage) {
      case "overview":
        return <OverviewPage profile={profile} />;
      case "editProfile":
        return (
          <EditProfilePage
            key="editProfile"
            profile={profile}
            onSave={handleSaveProfile}
          />
        );
      case "changePassword":
        return <ChangePasswordPage />;
      case "myBooks":
        return <MyBooksPage />;
      case "favorites":
        return <FavoritesPage profile={profile} />;
      default:
        return <OverviewPage profile={profile} />;
    }
  };

  return (
    <div
      className="min-h-screen bg-[#faf8f5]"
      style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif" }}
    >
      <Navbar profile={profile} />

      <main className="max-w-5xl mx-auto px-6 py-10 flex gap-10">
        <Sidebar
          profile={profile}
          activePage={activePage}
          onNavigate={setActivePage}
        />
        <div className="flex-1 min-w-0">{renderPage()}</div>
      </main>

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');
        @keyframes slide-up {
          from { transform: translateY(16px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        .animate-slide-up { animation: slide-up 0.25s ease-out; }
      `}</style>
    </div>
  );
}
