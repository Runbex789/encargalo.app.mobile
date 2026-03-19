import { zodResolver } from '@hookform/resolvers/zod';
import { AxiosError } from 'axios';
import { router } from 'expo-router';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { ROUTES } from '../../../constants/routes';
import { register } from '../services/authService';
import useAuthStore from '../store/useAuthStore';
import type { ApiErrorResponse } from '../types/auth.types';

const registerSchema = z
  .object({
    name: z
      .string()
      .min(1, 'El nombre es requerido')
      .min(2, 'Mínimo 2 caracteres'),
    email: z.string().min(1, 'El email es requerido').email('Email inválido'),
    phone: z
      .string()
      .min(1, 'El teléfono es requerido')
      .regex(/^\d+$/, 'Solo números')
      .min(10, 'Mínimo 10 dígitos'),
    password: z
      .string()
      .min(1, 'La contraseña es requerida')
      .min(6, 'Mínimo 6 caracteres'),
    confirmPassword: z
      .string()
      .min(1, 'Confirma tu contraseña'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Las contraseñas no coinciden',
    path: ['confirmPassword'],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

export function useRegister() {
  const setUser = useAuthStore((s) => s.setUser);
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setIsLoading(true);
    setServerError(null);
    try {
      const data = await register({
        name: values.name,
        email: values.email,
        phone: values.phone,
        password: values.password,
        password_confirmation: values.confirmPassword,
      });
      await setUser(data.user);
      router.replace(ROUTES.HOME);
    } catch (error) {
      if (error instanceof AxiosError) {
        const status = error.response?.status;
        const body = error.response?.data as ApiErrorResponse | undefined;
        if (status === 422) {
          if (body?.errors) {
            const fieldMap: Partial<Record<keyof RegisterFormValues, string>> =
              {
                name: 'name',
                email: 'email',
                phone: 'phone',
                password: 'password',
              };
            let hasFieldError = false;
            for (const [apiField, formField] of Object.entries(fieldMap)) {
              const msgs = body.errors[apiField];
              if (msgs && msgs.length > 0) {
                form.setError(formField as keyof RegisterFormValues, {
                  message: msgs[0],
                });
                hasFieldError = true;
              }
            }
            if (!hasFieldError && body.message) {
              setServerError(body.message);
            }
          } else if (body?.message) {
            setServerError(body.message);
          }
        } else {
          setServerError('Ocurrió un error. Intenta de nuevo.');
        }
      } else {
        setServerError('Ocurrió un error. Intenta de nuevo.');
      }
    } finally {
      setIsLoading(false);
    }
  });

  return { form, onSubmit, isLoading, serverError };
}
