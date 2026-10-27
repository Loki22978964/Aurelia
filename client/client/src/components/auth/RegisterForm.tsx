import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { User, Phone, Mail, Lock, Eye, EyeOff, Loader2 } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { authApi } from "@/api/auth";

const MIN_PASSWORD_LENGTH = 8;

const labelClass =
  "block text-[10px] uppercase tracking-widest text-[#8C7A6B] font-medium mb-1";
const inputClass =
  "w-full bg-[#0D0D0D] border border-[#2A241F] rounded-lg py-2.5 pl-10 text-xs text-[#F5F0EA] placeholder-[#54483E] focus:outline-none focus:border-[#C5A880] transition-colors";
const iconClass =
  "w-4 h-4 text-[#8C7A6B] absolute left-3.5 top-1/2 -translate-y-1/2";

export const RegisterForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Мутація з TanStack Query
  const {
    mutate: register,
    isPending,
    error: apiError,
  } = useMutation({
    mutationFn: authApi.register,
    onSuccess: (data) => {
      localStorage.setItem("token", data.token);
      window.location.href = "/";
    },
  });

  const handleChange =
    (field: keyof typeof formData) => (e: ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
      if (localError) setLocalError("");
    };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (formData.password.length < MIN_PASSWORD_LENGTH) {
      setLocalError(`Пароль має містити мінімум ${MIN_PASSWORD_LENGTH} символів`);
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setLocalError("Паролі не співпадають");
      return;
    }

    register(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5">
      <div>
        <label htmlFor="register-fullName" className={labelClass}>
          Повне ім'я *
        </label>
        <div className="relative">
          <User className={iconClass} />
          <input
            id="register-fullName"
            type="text"
            required
            autoComplete="name"
            value={formData.fullName}
            onChange={handleChange("fullName")}
            placeholder="наприклад, Анна Мельник"
            className={`${inputClass} pr-4`}
          />
        </div>
      </div>

      <div>
        <label htmlFor="register-phone" className={labelClass}>
          Номер телефону *
        </label>
        <div className="relative">
          <Phone className={iconClass} />
          <input
            id="register-phone"
            type="tel"
            required
            autoComplete="tel"
            value={formData.phone}
            onChange={handleChange("phone")}
            placeholder="+380"
            className={`${inputClass} pr-4`}
          />
        </div>
      </div>

      <div>
        <label htmlFor="register-email" className={labelClass}>
          Електронна пошта *
        </label>
        <div className="relative">
          <Mail className={iconClass} />
          <input
            id="register-email"
            type="email"
            required
            autoComplete="email"
            value={formData.email}
            onChange={handleChange("email")}
            placeholder="name@example.com"
            className={`${inputClass} pr-4`}
          />
        </div>
      </div>

      <div>
        <label htmlFor="register-password" className={labelClass}>
          Пароль *
        </label>
        <div className="relative">
          <Lock className={iconClass} />
          <input
            id="register-password"
            type={showPassword ? "text" : "password"}
            required
            minLength={MIN_PASSWORD_LENGTH}
            autoComplete="new-password"
            value={formData.password}
            onChange={handleChange("password")}
            placeholder={`Мінімум ${MIN_PASSWORD_LENGTH} символів`}
            className={`${inputClass} pr-10`}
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

      <div>
        <label htmlFor="register-confirmPassword" className={labelClass}>
          Підтвердження пароля *
        </label>
        <div className="relative">
          <Lock className={iconClass} />
          <input
            id="register-confirmPassword"
            type={showPassword ? "text" : "password"}
            required
            autoComplete="new-password"
            value={formData.confirmPassword}
            onChange={handleChange("confirmPassword")}
            placeholder="Повторіть пароль"
            className={`${inputClass} pr-4`}
          />
        </div>
      </div>

      {(localError || apiError) && (
        <p role="alert" className="text-xs text-red-400">
          {localError || "Помилка реєстрації. Перевірте введені дані."}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full py-3 rounded-full bg-[#C5A880] text-[#0D0D0D] hover:bg-[#D4B78F] font-medium text-xs uppercase tracking-widest transition-all duration-300 mt-3 flex items-center justify-center gap-2 disabled:opacity-50"
      >
        {isPending ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Реєстрація...
          </>
        ) : (
          "ЗАРЕЄСТРУВАТИСЯ"
        )}
      </button>
    </form>
  );
};