"use client";

import { createContext } from "react";
import { useAuth } from "./AuthContext";
import useGet from "@/app/(hooks)/useGet";

export const WishListContext = createContext(null);

export default function WishListProvider({ children }) {
  const { user, isLoggedIn, loading } = useAuth();
  const enabled = !loading && isLoggedIn;

  const { data, isLoading, refetch } = useGet(
    "wishlists/me",
    ["getWishlist", user?.id],
    { enabled, retry: false },
  );

  return (
    <WishListContext.Provider
      value={{
        wishlist: enabled ? data ?? [] : [],
        loading: enabled && isLoading,
        refetchWishlist: () => enabled ? refetch() : Promise.resolve(),
      }}
    >
      {children}
    </WishListContext.Provider>
  );
}
