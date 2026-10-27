import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { authApi } from "@/api/auth";
import { setCredentials } from "@/store/slices/authSlice";

export const LoginForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      // Викликаємо апі логіну
      const response = await authApi.login({ email, password });
      
      // Зберігаємо токен у Redux (відповідно до твого authSlice, який приймає string токен)
      dispatch(setCredentials(response.token));
      
      // Перенаправляємо на головну сторінку або в кабінет
      navigate("/");
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 401) {
        setError(err.response.data?.message ?? "Невірний email або пароль.");
      } else {
        setError("Не вдалося увійти. Спробуйте пізніше.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* EMAIL */}
      <div>
        <label
          htmlFor="login-email"
          className="block text-[10px] uppercase tracking-widest text-[#8C7A6B] font-medium mb-1.5"
        >
          Email *
        </label>
        <div className="relative">
          <Mail className="w-4 h-4 text-[#8C7A6B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="login-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full bg-[#0D0D0D] border border-[#2A241F] rounded-lg py-2.5 pl-10 pr-4 text-xs text-[#F5F0EA] placeholder-[#54483E] focus:outline-none focus:border-[#C5A880] transition-colors"
          />
        </div>
      </div>

      {/* ПАРОЛЬ */}
      <div>
        <label
          htmlFor="login-password"
          className="block text-[10px] uppercase tracking-widest text-[#8C7A6B] font-medium mb-1.5"
        >
          Пароль *
        </label>
        <div className="relative">
          <Lock className="w-4 h-4 text-[#8C7A6B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="login-password"
            type={showPassword ? "text" : "password"}
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full bg-[#0D0D0D] border border-[#2A241F] rounded-lg py-2.5 pl-10 pr-10 text-xs text-[#F5F0EA] placeholder-[#54483E] focus:outline-none focus:border-[#C5A880] transition-colors"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Сховати пароль" : "Показати пароль"}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8C7A6B] hover:text-[#F5F0EA] transition-colors"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* ВИВЕДЕННЯ ПОМИЛКИ */}
      {error && (
        <p role="alert" className="text-xs text-red-400">
          {error}
        </p>
      )}

      {/* КНОПКА САБМІТУ */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3 rounded-full bg-[#C5A880] text-[#0D0D0D] hover:bg-[#D4B78F] disabled:opacity-60 font-medium text-xs uppercase tracking-widest transition-all duration-300 mt-2"
      >
        {isLoading ? "ВХІД..." : "УВІЙТИ В КАБІНЕТ"}
      </button>
    </form>
  );
};