import React from "react";

interface LogoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const LogoutModal: React.FC<LogoutModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="relative bg-white rounded-3xl p-8 shadow-2xl max-w-100 w-full transform transition-all animate-in fade-in zoom-in duration-200">
        <div className="flex flex-col items-center text-center">
          <span className="text-5xl mb-6" role="img" aria-label="waving hand">
            👋
          </span>

          <h2 className="text-[24px] font-bold text-gray-900 mb-3">
            Leaving so soon?
          </h2>

          <p className="text-gray-500 text-[16px] leading-relaxed mb-8">
            Are you sure you want to log out of your <br />
            <span className="font-medium text-gray-700">BookHaven</span>{" "}
            account?
          </p>

          <div className="flex gap-3 w-full">
            <button
              onClick={onClose}
              className="flex-1 py-3 px-6 bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[#374151] font-semibold rounded-xl transition-all active:scale-95"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 py-3 px-6 bg-[#C04834] hover:bg-[#A63D2B] text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-900/10 active:scale-95"
            >
              Yes, Log Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogoutModal;
