import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { LoginForm } from "@/components/auth/LoginForm";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { ArrowLeft, Sparkles } from "lucide-react";
import { useAppSelector } from "@/store/hooks";

export const AuthPage = () => {
  const [mode, setMode] = useState<"login" | "register">("login");
  const navigate = useNavigate();
  const location = useLocation();

  const { isAuthenticated, role } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      const from = (location.state as { from?: { pathname: string } })?.from?.pathname;

      if (from) {
        navigate(from, { replace: true });
      } else if (role === "Master") {
        navigate("/master/cabinet", { replace: true });
      } else if (role === "Admin") {
        navigate("/admin/cabinet", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    }
  }, [isAuthenticated, role, navigate, location]);

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#F5F0EA] flex flex-col items-center justify-center p-4 relative">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#8C7A6B] hover:text-[#C5A880] transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Повернутися на головну AURA BEAUTY
      </Link>

      <div className="w-12 h-12 rounded-xl bg-[#14110E] border border-[#2A241F] flex items-center justify-center text-[#C5A880] mb-4 shadow-lg">
        <Sparkles className="w-6 h-6" />
      </div>

      <div className="text-center mb-6">
        <h1 className="font-serif text-2xl sm:text-3xl text-[#F5F0EA] font-normal mb-1">
          {mode === "login" ? "Особистий кабінет" : "Створення акаунту"}
        </h1>
        <p className="text-[10px] sm:text-xs uppercase tracking-widest text-[#8C7A6B]">
          {mode === "login"
            ? "Увійдіть для перегляду та керування візитами"
            : "Приєднуйтесь до програми лояльності AURA"}
        </p>
      </div>

      <div className="w-full max-w-md bg-[#14110E] border border-[#2A241F] rounded-2xl p-6 sm:p-8 shadow-2xl">
        <div className="grid grid-cols-2 bg-[#0D0D0D] p-1 rounded-xl border border-[#2A241F] mb-6">
          <button
            type="button"
            onClick={() => setMode("login")}
            className={`py-2 text-xs font-medium rounded-lg transition-all duration-300 ${
              mode === "login"
                ? "bg-[#C5A880] text-[#0D0D0D] shadow-md"
                : "text-[#8C7A6B] hover:text-[#F5F0EA]"
            }`}
          >
            Вхід
          </button>
          <button
            type="button"
            onClick={() => setMode("register")}
            className={`py-2 text-xs font-medium rounded-lg transition-all duration-300 ${
              mode === "register"
                ? "bg-[#C5A880] text-[#0D0D0D] shadow-md"
                : "text-[#8C7A6B] hover:text-[#F5F0EA]"
            }`}
          >
            Реєстрація
          </button>
        </div>

        {mode === "login" ? <LoginForm /> : <RegisterForm />}

        <div className="mt-6 pt-4 border-t border-[#1E1914] text-center text-xs text-[#8C7A6B]">
          {mode === "login" ? (
            <>
              Ще не маєте особистого кабінету?{" "}
              <button
                type="button"
                onClick={() => setMode("register")}
                className="text-[#F5F0EA] font-semibold hover:underline"
              >
                Зареєструватися
              </button>
            </>
          ) : (
            <>
              Вже маєте акаунт в Aura?{" "}
              <button
                type="button"
                onClick={() => setMode("login")}
                className="text-[#F5F0EA] font-semibold hover:underline"
              >
                Увійти
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};