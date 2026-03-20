import { zodResolver } from "@hookform/resolvers/zod";
import { AxiosError } from "axios";
import { router } from "expo-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { ROUTES } from "../../../constants/routes";
import { signIn } from "../services/authService";
import useAuthStore from "../store/useAuthStore";
import type { ApiErrorResponse } from "../types/auth.types";

const signInSchema = z.object({
  phone_number: z
    .string()
    .min(1, "El teléfono es requerido")
    .regex(/^\d+$/, "Solo números")
    .min(10, "Mínimo 10 dígitos"),
  password: z
    .string()
    .min(1, "La contraseña es requerida")
    .min(6, "Mínimo 6 caracteres"),
});

type SignInFormValues = z.infer<typeof signInSchema>;

export function useSignIn() {
  const setUser = useAuthStore((s) => s.setUser);
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { phone_number: "", password: "" },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setIsLoading(true);
    setServerError(null);
    try {
      const user = await signIn("+57" + values.phone_number, values.password);
      await setUser(user);
      router.replace(ROUTES.HOME);
    } catch (error) {
      console.log(error);
      if (error instanceof AxiosError) {
        const status = error.response?.status;
        const body = error.response?.data as ApiErrorResponse | undefined;
        if (status === 401) {
          setServerError("Teléfono o contraseña incorrectos");
        } else if (status === 422 && body?.message) {
          setServerError(body.message);
        } else {
          setServerError("Ocurrió un error. Intenta de nuevo.");
        }
      } else {
        setServerError("Ocurrió un error. Intenta de nuevo.");
      }
    } finally {
      setIsLoading(false);
    }
  });

  return { form, onSubmit, isLoading, serverError };
}
