"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function ProtectedRoute({ children, requiredRole }) {
  const router = useRouter();
  const { isLoggedIn, loading, role } = useAuth();
  const hasAccess = isLoggedIn && (!requiredRole || role === requiredRole);

  useEffect(() => {
    if (!loading && !hasAccess) {
      router.replace("/Home");
    }
  }, [hasAccess, loading, router]);

  if (loading || !hasAccess) {
    return null;
  }

  return children;
}
