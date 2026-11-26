"use client";
import { useAuth } from "@/context/AuthContext";
import useGet from "@/app/(hooks)/useGet";
import ProfileForm from "./complete-profile/ProfileForm";
import Loading from "@/app/(components)/Loading";

export default function Page() {
  const { user, isLoggedIn, loading } = useAuth();
  const { data: profile, isLoading } = useGet("users/me", ["user_profile", user?.id], {
    enabled: !loading && isLoggedIn,
  });
  if (!loading && !isLoggedIn) return null;
  return (
    <div className="mx-auto py-10 max-w-4xl container">
      {loading || isLoading ?
        <Loading /> 
        :
        <ProfileForm user={profile} />}
    </div>
  );
}
