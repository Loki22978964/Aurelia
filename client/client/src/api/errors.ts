import axios from "axios";

/**
 * Turns an axios error from our API into a message we can show to the user.
 * Handles FluentValidation (400 with `errors`), our `{ message }` bodies (e.g. 409)
 * and falls back to a generic text.
 */
export const getApiErrorMessage = (error: unknown, fallback = "Щось пішло не так. Спробуйте пізніше."): string => {
  if (!axios.isAxiosError(error)) return fallback;

  const data = error.response?.data as
    | { message?: string; errors?: Record<string, string[]> }
    | undefined;

  if (data?.errors) {
    const first = Object.values(data.errors).flat()[0];
    if (first) return first;
  }

  if (data?.message) return data.message;

  if (error.response?.status === 403) return "Недостатньо прав для цієї дії.";
  if (error.response?.status === 404) return "Запис не знайдено. Можливо, його вже видалили.";

  return fallback;
};
