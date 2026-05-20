import React, {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

export interface ProfileData {
  fullName: string;
  username: string;
  email: string;
  phone: string;
  bio: string;
  country: string;
  avatar: string | null;
  memberSince: string;
}

interface ProfileContextType {
  profile: ProfileData;
  updateProfile: (data: Partial<ProfileData>) => void;
}

const defaultProfile: ProfileData = {
  fullName: "Behruz",
  username: "behruz_dev",
  email: "behruz@example.com",
  phone: "+998 90 123 4567",
  bio: "Avid reader passionate about literature and storytelling.",
  country: "Uzbekistan",
  avatar: null,
  memberSince: "2024",
};

const ProfileContext = createContext<ProfileContextType | null>(null);

export const ProfileProvider = ({ children }: { children: ReactNode }) => {
  const [profile, setProfile] = useState<ProfileData>(defaultProfile);

  const updateProfile = (data: Partial<ProfileData>): void => {
    setProfile((prev) => ({ ...prev, ...data }));
  };

  return (
    <ProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = (): ProfileContextType => {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error("useProfile must be used within ProfileProvider");
  return ctx;
};
