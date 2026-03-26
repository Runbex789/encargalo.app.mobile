import { router } from "expo-router";
import { useState } from "react";

import { ROUTES } from "../../../constants/routes";
import { logout as logoutService } from "../services/authService";
import useAuthStore from "../store/useAuthStore";

export function useLogout() {
  const logoutStore = useAuthStore((s) => s.logout);
  const [isLoading, setIsLoading] = useState(false);

  async function handleLogout() {
    setIsLoading(true);
    try {
      await logoutService();
    } catch {
      // Error de servidor: igual cerramos sesión localmente
    } finally {
      await logoutStore();
      router.replace(ROUTES.SIGN_IN);
      setIsLoading(false);
    }
  }

  return { handleLogout, isLoading };
}
