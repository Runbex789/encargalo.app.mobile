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

const registerSchema = z.object({
  name: z
    .string()
    .min(1, 'El nombre es requerido')
    .min(2, 'Mínimo 2 caracteres'),
  sur_name: z
    .string()
    .min(1, 'El apellido es requerido')
    .min(2, 'Mínimo 2 caracteres'),
  phone_number: z
    .string()
    .min(1, 'El teléfono es requerido')
    .regex(/^\d+$/, 'Solo números')
    .min(10, 'Mínimo 10 dígitos'),
  password: z
    .string()
    .min(1, 'La contraseña es requerida')
    .min(6, 'Mínimo 6 caracteres'),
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
      sur_name: '',
      phone_number: '',
      password: '',
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setIsLoading(true);
    setServerError(null);
    try {
      const data = await register({
        name: values.name,
        sur_name: values.sur_name,
        phone_number: '+57' + values.phone_number,
        password: values.password,
      });
      await setUser(data.user);
      router.replace(ROUTES.HOME);
    } catch (error) {
      if (error instanceof AxiosError) {
        const status = error.response?.status;
        const body = error.response?.data as ApiErrorResponse | undefined;
        if (status === 422) {
          if (body?.errors) {
            const fieldMap: Partial<Record<keyof RegisterFormValues, string>> = {
              name: 'name',
              sur_name: 'sur_name',
              phone_number: 'phone_number',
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
