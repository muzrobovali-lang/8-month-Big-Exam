import { useEffect, useRef, useState } from "react";
import Icon from "./ui/icon";
import { Link, useNavigate } from "react-router-dom";
import LogoutModal from "../components/Logout";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleConfirmLogout = () => {
    localStorage.removeItem("token");
    setIsModalOpen(false);
    navigate("/sign-in");
  };

  return (
    <header className="pt-3.5 bg-white border-b border-[#EFE7DA] pb-3 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-x-6">
          <Link to="/" className="flex items-center gap-2">
            <Icon.leaf />
            <Icon.logo />
          </Link>

          <form className="max-w-95 w-full hidden md:block">
            <label className="bg-[#FBF7F0] p-[10px_20px] rounded-[40px] flex items-center gap-3 w-full shadow-sm border border-[#EFE7DA]">
              <Icon.searchIcon />
              <input
                type="text"
                className="w-full text-base text-[#1F2F28] placeholder:text-[#7A7A7A] bg-transparent focus:outline-0"
                placeholder="Search books, authors, genres..."
              />
            </label>
          </form>

          <nav className="hidden lg:block">
            <ul className="flex gap-x-6 text-sm font-medium text-[#1F2F28]">
              <li>
                <Link
                  to="/books"
                  className="hover:text-green-700 transition-colors"
                >
                  Books
                </Link>
              </li>
              <li>
                <Link
                  to="/authors"
                  className="hover:text-green-700 transition-colors"
                >
                  Authors
                </Link>
              </li>
              <li>
                <Link
                  to="/favorites"
                  className="hover:text-green-700 transition-colors"
                >
                  Favorites
                </Link>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-x-5 ml-auto">
            <button
              type="button"
              className="relative cursor-pointer hover:opacity-70 transition-opacity"
            >
              <Icon.cart />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#FF3B30]"></span>
            </button>
            <button
              type="button"
              className="relative cursor-pointer hover:opacity-70 transition-opacity"
            >
              <Icon.bell />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#FF3B30]"></span>
            </button>

            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                className="flex items-center gap-x-2 bg-[#FBF7F0] rounded-full p-[6px_16px_6px_6px] cursor-pointer hover:shadow-sm border border-[#EFE7DA] transition-all"
              >
                <span className="w-9 h-9 rounded-full bg-[#D9E5DC] flex items-center justify-center text-[#1F2F28] font-bold text-base">
                  B
                </span>
                <span className="text-base font-medium text-[#1F2F28]">
                  Behruz
                </span>
                <span
                  className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                >
                  <Icon.chevronDown />
                </span>
              </button>

              {isOpen && (
                <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-xl border border-[#EFE7DA] p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <Link
                    to="/profile"
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-2.5 text-sm text-[#1F2F28] hover:bg-[#FBF7F0] rounded-xl transition-colors font-medium"
                  >
                    Profile
                  </Link>
                  <Link
                    to="/library"
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-2.5 text-sm text-[#1F2F28] hover:bg-[#FBF7F0] rounded-xl transition-colors font-medium"
                  >
                    My Library
                  </Link>
                  <Link
                    to="/profile/edit"
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-2.5 text-sm text-[#1F2F28] hover:bg-[#FBF7F0] rounded-xl transition-colors font-medium"
                  >
                    Settings
                  </Link>

                  <hr className="my-1 border-[#EFE7DA]" />

                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      setIsModalOpen(true);
                    }}
                    className="w-full text-left px-4 py-2.5 text-sm text-[#FF3B30] hover:bg-[#FFF5F5] rounded-xl cursor-pointer font-bold transition-colors"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <LogoutModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmLogout}
      />
    </header>
  );
};

export default Header;
