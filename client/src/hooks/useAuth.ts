import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "wouter";

export function useAuth() {
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();

  const {
    data: user,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["/api/auth/user"],
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const logout = async () => {
    try {
      // Call the server logout endpoint
      await fetch("/api/logout", {
        method: "GET",
        credentials: "include",
      });

      // Clear all cached data
      queryClient.clear();

      // Redirect to home/landing page
      window.location.href = "/";
    } catch (error) {
      console.error("Logout error:", error);
      // Even if the server call fails, clear local state and redirect
      queryClient.clear();
      window.location.href = "/";
    }
  };

  const refreshUser = () => {
    queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
  };

  return {
    user,
    isLoading,
    isAuthenticated: !!user && !error,
    logout,
    refreshUser,
    error,
  };
}
