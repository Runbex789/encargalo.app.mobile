import { AxiosError } from "axios";
import { router } from "expo-router";
import { useState } from "react";
import { z } from "zod";

import { ROUTES } from "../../../constants/routes";
import { register, signIn } from "../services/authService";
import useAuthStore from "../store/useAuthStore";
import type { ApiErrorResponse } from "../types/auth.types";

const nameSchema = z
  .string()
  .min(3, "Mínimo 3 caracteres")
  .regex(/^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]+$/, "Solo letras y espacios");

const phoneSchema = z
  .string()
  .regex(/^\d{10}$/, "Debe tener exactamente 10 dígitos");

const passwordSchema = z
  .string()
  .min(8, "Mínimo 8 caracteres")
  .regex(/[A-Z]/, "Debe contener al menos 1 letra mayúscula");

export function useRegister() {
  const setUser = useAuthStore((s) => s.setUser);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [direction, setDirection] = useState<"forward" | "backward">("forward");
  const [name, setName] = useState("");
  const [surName, setSurName] = useState("");
  const [phone, setPhone] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  function nextStep(value: string) {
    if (step === 1) {
      const result = nameSchema.safeParse(value.trim());
      if (!result.success) {
        setToastMessage(result.error.issues[0].message);
        return;
      }
      setName(value.trim());
    } else if (step === 2) {
      const result = nameSchema.safeParse(value.trim());
      if (!result.success) {
        setToastMessage(result.error.issues[0].message);
        return;
      }
      setSurName(value.trim());
    } else if (step === 3) {
      const cleaned = value.replace(/\s/g, "");
      const result = phoneSchema.safeParse(cleaned);
      if (!result.success) {
        setToastMessage(result.error.issues[0].message);
        return;
      }
      setPhone(cleaned);
    }
    setDirection("forward");
    setStep((s) => (s < 4 ? ((s + 1) as 1 | 2 | 3 | 4) : s));
  }

  function prevStep() {
    setDirection("backward");
    setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3 | 4) : s));
  }

  async function submitRegister(password: string) {
    const result = passwordSchema.safeParse(password);
    if (!result.success) {
      setToastMessage(result.error.issues[0].message);
      return;
    }
    setIsLoading(true);
    try {
      await register({
        name,
        sur_name: surName,
        phone: "+57" + phone,
        password,
        birthday_date: "2000-02-20",
      });
      try {
        const user = await signIn("+57" + phone, password);
        await setUser(user);
      } catch {
        setToastMessage("Cuenta creada. Por favor inicia sesión.");
        setTimeout(() => router.replace(ROUTES.SIGN_IN), 1500);
      }
    } catch (err) {
      setDirection("backward");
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
    direction,
    isLoading,
    toastMessage,
    clearToast,
    nextStep,
    prevStep,
    submitRegister,
  };
}

function resolveError(err: unknown): string {
  if (err instanceof AxiosError) {
    const status = err.response?.status;
    const body = err.response?.data as ApiErrorResponse | undefined;
    if (status === 409) {
      return "Este número ya tiene una cuenta, intenta iniciar sesión";
    }
    if (status === 422) {
      return body?.message ?? "Revisa que todos los datos estén correctos";
    }
    if (status !== undefined && status >= 500) {
      return "Algo salió mal, intenta en un momento";
    }
    if (!err.response) {
      return "Sin conexión. Revisa tu internet";
    }
  }
  return "Ocurrió un error inesperado, intenta de nuevo";
}
