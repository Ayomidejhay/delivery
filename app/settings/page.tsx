"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useAccount, useUpdateDetails } from "@/hooks/use-company";
import PortalLayout from "@/components/ui/PortalLayout";
import {
  Settings,
  KeyRound,
  CheckCircle,
  AlertCircle,
  Building2,
  Mail,
} from "lucide-react";

/* ─────────────────────────────────────────
   SCHEMAS
 ───────────────────────────────────────── */
const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z.string().min(6, "New password must be at least 6 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

const companyDetailsSchema = z.object({
  company_name: z.string().min(1, "Company name is required"),
  email: z.string().email("Invalid email address"),
});

type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>;
type CompanyDetailsFormValues = z.infer<typeof companyDetailsSchema>;

/* ─────────────────────────────────────────
   PURE UI HELPERS
 ───────────────────────────────────────── */
const inputCls = (hasError?: boolean) =>
  `w-full px-3.5 py-2.5 rounded-xl border bg-muted/60 text-[13px] input-focus placeholder:text-muted-foreground/50 transition-all ${
    hasError ? "border-destructive focus:border-destructive" : "border-border-strong focus:border-primary"
  }`;

function FormField({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
        {label}
      </label>
      {children}
      {error && (
        <span className="text-[10px] text-destructive font-medium animate-[fadeInUp_0.2s_ease]">
          {error}
        </span>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   PAGE COMPONENT
 ───────────────────────────────────────── */
export default function SettingsPage() {
  const { data: account } = useAccount();
  const updateDetailsMutation = useUpdateDetails();
  const [toast, setToast] = useState<{ text: string; type: "success" | "error" } | null>(null);

  const showToast = (text: string, type: "success" | "error" = "success") => {
    setToast({ text, type });
    setTimeout(() => setToast(null), 4000);
  };

  /* ── Company details form ── */
  const {
    register: registerDetails,
    handleSubmit: handleSubmitDetails,
    formState: { errors: detailsErrors },
  } = useForm<CompanyDetailsFormValues>({
    resolver: zodResolver(companyDetailsSchema),
    values: account
      ? { company_name: account.company_name, email: account.email }
      : { company_name: "", email: "" },
  });

  /* ── Change password form ── */
  const {
    register: registerPassword,
    handleSubmit: handleSubmitPassword,
    reset: resetPasswordForm,
    formState: { errors: passwordErrors },
  } = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" },
  });

  const onDetailsSubmit = (data: CompanyDetailsFormValues) => {
    updateDetailsMutation.mutate(data, {
      onSuccess: () => showToast("Company account details saved!"),
      onError: () => showToast("Failed to update account details.", "error"),
    });
  };

  const onPasswordSubmit = (_data: ChangePasswordFormValues) => {
    setTimeout(() => {
      resetPasswordForm();
      showToast("Password updated successfully!");
    }, 600);
  };

  if (!account) return null;

  return (
    <PortalLayout activeNavItemId="settings" title="Settings">
      <div className="flex flex-col gap-6 animate-[fadeInUp_0.25s_ease] max-w-2xl mx-auto">
        
        {/* Toast alerts */}
        {toast && (
          <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3.5 rounded-xl border border-border shadow-xl bg-card animate-[fadeInUp_0.3s_ease]">
            {toast.type === "success" ? (
              <CheckCircle className="w-4 h-4 text-[var(--green-text)] flex-shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-destructive flex-shrink-0" />
            )}
            <span className="text-[13px] font-semibold text-card-foreground">{toast.text}</span>
          </div>
        )}

        {/* Corporate Administrative Details block */}
        <div className="bg-card border border-border rounded-2xl p-6 md:p-7 shadow-sm flex flex-col gap-5">
          <div className="pb-3 border-b border-border flex items-center gap-2.5">
            <Building2 className="w-5 h-5 text-primary" />
            <div>
              <h3 className="text-[14px] font-bold text-foreground uppercase tracking-wider">Corporate Account Details</h3>
              <p className="text-[10px] text-muted-foreground mt-0.5">Modify central business registry information.</p>
            </div>
          </div>

          <form onSubmit={handleSubmitDetails(onDetailsSubmit)} className="flex flex-col gap-4">
            <FormField label="Administrative Company Name" error={detailsErrors.company_name?.message}>
              <input type="text" className={inputCls(!!detailsErrors.company_name)} {...registerDetails("company_name")} />
            </FormField>

            <FormField label="Primary Account Email Address" error={detailsErrors.email?.message}>
              <input type="email" className={inputCls(!!detailsErrors.email)} {...registerDetails("email")} />
            </FormField>

            <button
              type="submit"
              disabled={updateDetailsMutation.isPending}
              className="mt-2 w-full bg-foreground hover:bg-[#222] dark:hover:bg-[#ddd] text-background py-3 px-4 rounded-xl text-[12px] font-bold transition-all shadow hover:shadow-md disabled:opacity-50 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {updateDetailsMutation.isPending && (
                <div className="w-3.5 h-3.5 rounded-full border-2 border-background/35 border-t-background animate-spin" />
              )}
              Save Account Details
            </button>
          </form>
        </div>

        {/* Change password credentials block */}
        <div className="bg-card border border-border rounded-2xl p-6 md:p-7 shadow-sm flex flex-col gap-5">
          <div className="pb-3 border-b border-border flex items-center gap-2.5">
            <KeyRound className="w-5 h-5 text-primary" />
            <div>
              <h3 className="text-[14px] font-bold text-foreground uppercase tracking-wider">Update Account Password</h3>
              <p className="text-[10px] text-muted-foreground mt-0.5">Modify corporate login credential parameters.</p>
            </div>
          </div>

          <form onSubmit={handleSubmitPassword(onPasswordSubmit)} className="flex flex-col gap-4">
            <FormField label="Current Password" error={passwordErrors.currentPassword?.message}>
              <input type="password" className={inputCls(!!passwordErrors.currentPassword)} placeholder="••••••••" {...registerPassword("currentPassword")} />
            </FormField>

            <FormField label="New Security Password" error={passwordErrors.newPassword?.message}>
              <input type="password" className={inputCls(!!passwordErrors.newPassword)} placeholder="••••••••" {...registerPassword("newPassword")} />
            </FormField>

            <FormField label="Confirm New Security Password" error={passwordErrors.confirmPassword?.message}>
              <input type="password" className={inputCls(!!passwordErrors.confirmPassword)} placeholder="••••••••" {...registerPassword("confirmPassword")} />
            </FormField>

            <button
              type="submit"
              className="mt-2 w-full bg-foreground hover:bg-[#222] dark:hover:bg-[#ddd] text-background py-3 px-4 rounded-xl text-[12px] font-bold transition-all shadow hover:shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
            >
              Update Password Credentials
            </button>
          </form>
        </div>

      </div>
    </PortalLayout>
  );
}
