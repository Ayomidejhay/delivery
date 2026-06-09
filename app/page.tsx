"use client";

import React from "react";
import useAuthRedirect from "@/hooks/use-auth-redirect";
import LoadingScreen from "@/components/ui/LoadingScreen";

export default function RootPage() {
  // Rely on redirect hook to guide the visitor to their appropriate screen
  const { isLoading } = useAuthRedirect();

  return <LoadingScreen />;
}
