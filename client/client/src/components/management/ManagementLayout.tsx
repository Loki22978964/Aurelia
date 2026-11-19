import { Link, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { logout } from "@/store/slices/authSlice";
import type { ReactNode } from "react";

interface ManagementLayoutProps {
  children: ReactNode;
  title: string;
}

export const ManagementLayout = ({ children, title }: ManagementLayoutProps) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { name, role } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    // navigate() may return a Promise in React Router 7; we do not need to wait for it
    void navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#F5F0EA] flex flex-col font-sans">
      <header className="sticky top-0 z-40 bg-[#14110E]/90 backdrop-blur-md border-b border-[#2A241F] px-4 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link to="/" className="flex flex-col group focus:outline-none">
              <span className="font-luxury text-xl tracking-[0.2em] text-[#F5F0EA] group-hover:text-[#D4B08C] transition-colors uppercase font-medium">
                Aura
              </span>
              <span className="text-[8px] tracking-[0.3em] text-[#C5A880] uppercase -mt-1">
                Management
              </span>
            </Link>
            <div className="h-5 w-[1px] bg-[#2A241F] hidden sm:block" />
            <h1 className="text-xs font-semibold tracking-widest uppercase text-[#C5A880] hidden sm:block">
              {title}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2.5 text-xs bg-[#1A1612] px-3.5 py-1.5 rounded-full border border-[#2A241F]">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[#D4C8BE] font-medium">{name || "Користувач"}</span>
              <span className="text-[10px] uppercase px-2 py-0.5 rounded-full bg-[#C5A880]/10 text-[#C5A880] border border-[#C5A880]/30 font-medium">
                {role === "Master" ? "Майстер" : "Адмін"}
              </span>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="p-2 text-[#8C7A6B] hover:text-red-400 hover:bg-[#1A1612] rounded-full transition-colors focus:outline-none"
              title="Вийти"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
};