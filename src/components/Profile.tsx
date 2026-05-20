import React from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  UserRoundPen,
  LockKeyhole,
  LibraryBig,
  Heart,
  Star,
  BookOpen,
} from "lucide-react";
import { useProfile } from "../providers/ProfileContext";

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const { profile } = useProfile();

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
                profile.fullName?.[0] || "B"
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
                active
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
                Overview
              </h1>
              <p className="text-gray-500 font-medium">
                Your reading journey at a glance
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <StatCard
                icon={<BookOpen size={28} className="text-blue-500" />}
                value="47"
                label="Books Read"
              />
              <StatCard
                icon={<Heart size={28} className="text-red-500" />}
                value="12"
                label="Favorites"
              />
              <StatCard
                icon={<Star size={28} className="text-amber-500" />}
                value="23"
                label="Reviews Written"
              />
            </div>

            <section>
              <h3 className="text-xl font-bold text-[#1F2F28] mb-6">
                Recent Activity
              </h3>
              <div className="bg-white p-6 rounded-[28px] border border-[#EFE7DA] shadow-sm">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#D9E5DC] flex items-center justify-center font-bold text-[#1F2F28]">
                    B
                  </div>
                  <div className="flex-1">
                    <p className="text-[#1F2F28] font-semibold">
                      You reviewed "The Midnight Library"
                    </p>
                    <p className="text-xs text-gray-400 mb-3 font-medium">
                      2 days ago
                    </p>
                    <p className="text-gray-600 text-sm leading-relaxed italic">
                      "An incredible book that makes you think..."
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
};

const SidebarItem = ({ icon, label, active = false, onClick }: any) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3.5 px-5 py-3.5 rounded-2xl transition-all font-medium text-sm cursor-pointer
    ${active ? "bg-[#D9E5DC] text-[#1F2F28]" : "text-gray-500 hover:bg-white hover:text-[#1F2F28]"}`}
  >
    {icon}
    <span>{label}</span>
  </button>
);

const StatCard = ({ icon, value, label }: any) => (
  <div className="bg-[#FBF7F0] p-8 rounded-4xl border border-[#EFE7DA] flex flex-col items-center shadow-sm">
    <div className="p-3 bg-white rounded-2xl mb-4 shadow-sm">{icon}</div>
    <span className="text-4xl font-black text-[#1F2F28] tracking-tight">
      {value}
    </span>
    <span className="text-gray-400 text-sm font-medium mt-1">{label}</span>
  </div>
);

export default Profile;
