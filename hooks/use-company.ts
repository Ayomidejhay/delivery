"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import {
  getMockAccount,
  getMockProfile,
  saveMockAccount,
  saveMockProfile,
  mockRegister,
  mockLogin,
  mockLogout,
  isAuthenticated,
  resetMockDB,
  CompanyStatus,
  CompanyAccount,
  CompanyProfile,
} from "@/context/mock-db";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const queryKeys = {
  account: ["companyAccount"] as const,
  profile: ["companyProfile"] as const,
  authState: ["authState"] as const,
};

// 1. Fetch Company Account Status
export function useAccount() {
  return useQuery({
    queryKey: queryKeys.account,
    queryFn: async (): Promise<CompanyAccount | null> => {
      await delay(300); // Simulate network latency
      return getMockAccount();
    },
    placeholderData: (prev) => prev,
  });
}

// 2. Fetch Company Profile
export function useProfile() {
  return useQuery({
    queryKey: queryKeys.profile,
    queryFn: async (): Promise<CompanyProfile | null> => {
      await delay(300);
      return getMockProfile();
    },
  });
}

// 3. Update Company Profile (Complete Profile)
export function useUpdateProfile() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: async (profileData: Partial<CompanyProfile>) => {
      await delay(800); // Deeper latency for saving simulation
      
      const currentAccount = getMockAccount();
      const currentProfile = getMockProfile();

      if (!currentAccount || !currentProfile) {
        throw new Error("No authenticated account found");
      }

      // Merge and save profile
      const updatedProfile: CompanyProfile = {
        ...currentProfile,
        ...profileData,
        updated_at: new Date().toISOString(),
      };
      saveMockProfile(updatedProfile);

      // Mark profile_completed = true in account
      const updatedAccount: CompanyAccount = {
        ...currentAccount,
        profile_completed: true,
        updated_at: new Date().toISOString(),
      };
      saveMockAccount(updatedAccount);

      return { account: updatedAccount, profile: updatedProfile };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.account });
      queryClient.invalidateQueries({ queryKey: queryKeys.profile });
      router.push("/dashboard");
    },
  });
}

// 4. Update Company Details (Settings Edit)
export function useUpdateDetails() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { company_name: string; email: string }) => {
      await delay(600);
      const currentAccount = getMockAccount();
      if (!currentAccount) throw new Error("No account found");

      const updatedAccount: CompanyAccount = {
        ...currentAccount,
        company_name: data.company_name,
        email: data.email,
        updated_at: new Date().toISOString(),
      };
      saveMockAccount(updatedAccount);
      return updatedAccount;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.account });
    },
  });
}

// 5. Update Account Status (Admin Sim via Control Panel)
export function useUpdateAccount() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (updates: Partial<CompanyAccount>) => {
      await delay(200);
      const currentAccount = getMockAccount();
      if (!currentAccount) throw new Error("No account found");

      const updatedAccount: CompanyAccount = {
        ...currentAccount,
        ...updates,
        updated_at: new Date().toISOString(),
      };
      saveMockAccount(updatedAccount);
      return updatedAccount;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.account });
      queryClient.invalidateQueries({ queryKey: queryKeys.profile });
    },
  });
}

// 6. Register Action
export function useRegister() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: async (data: { companyName: string; email: string }) => {
      await delay(600);
      return mockRegister(data.companyName, data.email);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.account });
      queryClient.invalidateQueries({ queryKey: queryKeys.profile });
      queryClient.invalidateQueries({ queryKey: queryKeys.authState });
      router.push("/awaiting-approval");
    },
  });
}

// 7. Login Action
export function useLogin() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: async (data: { email: string }) => {
      await delay(600);
      return mockLogin(data.email);
    },
    onSuccess: (account) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.account });
      queryClient.invalidateQueries({ queryKey: queryKeys.profile });
      queryClient.invalidateQueries({ queryKey: queryKeys.authState });

      // Redirect depending on account status
      if (account.status === "pending") {
        router.push("/awaiting-approval");
      } else if (account.status === "rejected") {
        router.push("/application-rejected");
      } else if (account.status === "suspended") {
        router.push("/account-suspended");
      } else if (account.status === "approved") {
        if (!account.profile_completed) {
          router.push("/complete-profile");
        } else {
          router.push("/dashboard");
        }
      }
    },
  });
}

// 8. Logout Action
export function useLogout() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: async () => {
      await delay(300);
      mockLogout();
    },
    onSuccess: () => {
      queryClient.setQueryData(queryKeys.account, null);
      queryClient.setQueryData(queryKeys.profile, null);
      queryClient.invalidateQueries({ queryKey: queryKeys.authState });
      router.push("/login");
    },
  });
}

// 9. Check Authenticated State Query
export function useAuthState() {
  return useQuery({
    queryKey: queryKeys.authState,
    queryFn: () => {
      return isAuthenticated();
    },
  });
}

// 10. Database Reset Action
export function useResetDB() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { status: CompanyStatus; profileCompleted: boolean }) => {
      await delay(200);
      resetMockDB(params.status, params.profileCompleted);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.account });
      queryClient.invalidateQueries({ queryKey: queryKeys.profile });
      queryClient.invalidateQueries({ queryKey: queryKeys.authState });
    },
  });
}
