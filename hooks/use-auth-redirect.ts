"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAccount, useAuthState } from "./use-company";

export function useAuthRedirect() {
  const router = useRouter();
  const pathname = usePathname();
  const { data: isAuthenticated, isLoading: authStateLoading } = useAuthState();
  const { data: account, isLoading: accountLoading } = useAccount();

  const isLoading = authStateLoading || (isAuthenticated && accountLoading);

  useEffect(() => {
    if (isLoading) return;

    const publicPages = ["/login", "/register"];
    const isPublicPage = publicPages.includes(pathname);

    // 1. Handle Unauthenticated Users
    if (!isAuthenticated) {
      if (!isPublicPage) {
        router.replace("/login");
      }
      return;
    }

    // Authenticated users must wait for account details
    if (!account) return;

    // 2. Handle redirects according to account status
    if (account.status === "pending") {
      if (pathname !== "/awaiting-approval") {
        router.replace("/awaiting-approval");
      }
    } else if (account.status === "rejected") {
      if (pathname !== "/application-rejected") {
        router.replace("/application-rejected");
      }
    } else if (account.status === "suspended") {
      if (pathname !== "/account-suspended") {
        router.replace("/account-suspended");
      }
    } else if (account.status === "approved") {
      if (!account.profile_completed) {
        if (pathname !== "/complete-profile") {
          router.replace("/complete-profile");
        }
      } else {
        // Profile is completed, if they try to access status pages or auth pages, redirect to dashboard
        const restrictedPages = [
          "/login",
          "/register",
          "/awaiting-approval",
          "/application-rejected",
          "/account-suspended",
          "/complete-profile"
        ];
        if (restrictedPages.includes(pathname) || pathname === "/") {
          router.replace("/dashboard");
        }
      }
    }
  }, [isAuthenticated, account, isLoading, pathname, router]);

  // Determine authorization to render content for the current pathname
  const isAuthorized = (): boolean => {
    if (isLoading) return false;

    const publicPages = ["/login", "/register"];
    const isPublicPage = publicPages.includes(pathname);

    if (!isAuthenticated) {
      return isPublicPage;
    }

    if (!account) return false;

    switch (account.status) {
      case "pending":
        return pathname === "/awaiting-approval";
      case "rejected":
        return pathname === "/application-rejected";
      case "suspended":
        return pathname === "/account-suspended";
      case "approved":
        if (!account.profile_completed) {
          return pathname === "/complete-profile";
        }
        // Approved and profile completed users can access all non-restricted pages
        const restrictedPages = [
          "/login",
          "/register",
          "/awaiting-approval",
          "/application-rejected",
          "/account-suspended",
          "/complete-profile",
        ];
        return !restrictedPages.includes(pathname);
      default:
        return false;
    }
  };

  return {
    isLoading,
    isAuthorized: isAuthorized(),
    account,
    isAuthenticated,
  };
}
export default useAuthRedirect;
