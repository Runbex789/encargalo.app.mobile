import { AxiosError } from "axios";
import { router } from "expo-router";
import { useState } from "react";

import { ROUTES } from "../../../constants/routes";
import { signIn } from "../services/authService";
import useAuthStore from "../store/useAuthStore";
import type { ApiErrorResponse } from "../types/auth.types";

export function useSignIn() {
  const setUser = useAuthStore((s) => s.setUser);
  const [step, setStep] = useState<1 | 2>(1);
  const [phone, setPhone] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  function submitPhone(value: string) {
    const cleaned = value.replace(/\s/g, "");
    setPhone(cleaned);
    setStep(2);
  }

  async function submitPassword(password: string) {
    setIsLoading(true);
    try {
      const user = await signIn("+57" + phone, password);
      await setUser(user);
      router.replace(ROUTES.HOME);
    } catch (err) {
      setStep(1);
      setToastMessage(resolveError(err));
    } finally {
      setIsLoading(false);
    }
  }

  function clearToast() {
    setToastMessage(null);
  }

  return {
    step,
    setStep,
    phone,
    isLoading,
    toastMessage,
    clearToast,
    submitPhone,
    submitPassword,
  };
}

function resolveError(err: unknown): string {
  if (err instanceof AxiosError) {
    const status = err.response?.status;
    const body = err.response?.data as ApiErrorResponse | undefined;

    if (status === 401 && body?.message) {
      return body?.message;
    }
    if (status === 422) {
      return "El número o contraseña no son correctos, intenta de nuevo";
    }
    if (status !== undefined && status >= 500) {
      return "Algo salió mal de nuestro lado, intenta en un momento";
    }
    if (!err.response) {
      return "Sin conexión. Revisa tu internet e intenta de nuevo";
    }
  }
  return "Ocurrió un error inesperado, intenta de nuevo";
}
