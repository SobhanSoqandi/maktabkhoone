"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

import { getAccessToken, getRefreshToken } from "@/app/(function)/getToken";
import { api, onAuthChange, refreshAccessToken } from "../../data/server";

function getAccessTokenPayload(token) {
  try {
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(payload));
  } catch {
    return null;
  }
}

function hasUsableAccessToken(token) {
  const exp = getAccessTokenPayload(token)?.exp;
  return typeof exp === "number" && exp * 1000 > Date.now();
}

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadUser = useCallback(async () => {
    if (!hasUsableAccessToken(getAccessToken()) && !getRefreshToken()) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      if (!hasUsableAccessToken(getAccessToken())) {
        try {
          await refreshAccessToken();
        } catch (error) {
          if ([400, 401, 403].includes(error.response?.status)) {
            localStorage.removeItem("access_token");
            localStorage.removeItem("refresh_token");
          }
          setUser(null);
          return;
        }
      }
      const res = await api.get("users/me");
      setUser(res.data);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        setUser(null);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const startup = setTimeout(loadUser, 0);
    const unsubscribe = onAuthChange(({ loggedIn }) => {
      if (!loggedIn) setUser(null);
    });

    return () => {
      clearTimeout(startup);
      unsubscribe();
    };
  }, [loadUser]);

  const logout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    setUser(null);
  };

  const role = user && hasUsableAccessToken(getAccessToken())
    ? getAccessTokenPayload(getAccessToken())?.role
    : null;

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        setUser,
        loading,
        loadUser,
        logout,
        isLoggedIn: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
