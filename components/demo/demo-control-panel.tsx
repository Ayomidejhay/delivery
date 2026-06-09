"use client";

import React, { useState } from "react";
import { useAccount, useUpdateAccount, useResetDB, useLogout, queryKeys } from "@/hooks/use-company";
import { useQueryClient } from "@tanstack/react-query";
import { usePathname, useRouter } from "next/navigation";
import {
  Wrench,
  X,
  Settings,
  RefreshCw,
  UserCheck,
  UserX,
  Clock,
  Ban,
  ShieldCheck,
  HelpCircle,
  FileCode,
} from "lucide-react";
import { CompanyStatus } from "@/context/mock-db";

export default function DemoControlPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const { data: account } = useAccount();
  const updateAccountMutation = useUpdateAccount();
  const resetDBMutation = useResetDB();
  const logoutMutation = useLogout();
  const pathname = usePathname();
  const router = useRouter();
  const queryClient = useQueryClient();

  const [customReason, setCustomReason] = useState(
    account?.rejection_reason || "Incomplete business entity registration documentation."
  );

  const handleStatusChange = (status: CompanyStatus) => {
    const isApproved = status === "approved";
    // If setting to approved, keep profile completed status or default to false
    const profileCompleted = isApproved ? (account?.profile_completed ?? false) : false;
    
    updateAccountMutation.mutate({
      status,
      profile_completed: profileCompleted,
      rejection_reason: status === "rejected" ? customReason : null,
    });
  };

  const handleToggleProfileCompleted = () => {
    if (account?.status !== "approved") {
      // Force status to approved first
      updateAccountMutation.mutate({
        status: "approved",
        profile_completed: !account?.profile_completed,
      });
    } else {
      updateAccountMutation.mutate({
        profile_completed: !account?.profile_completed,
      });
    }
  };

  const handleReset = (status: CompanyStatus = "pending", profileCompleted = false) => {
    resetDBMutation.mutate(
      { status, profileCompleted },
      {
        onSuccess: () => {
          // If we reset, direct the user appropriately based on new status
          if (status === "pending") {
            router.push("/awaiting-approval");
          } else if (status === "approved") {
            if (profileCompleted) {
              router.push("/dashboard");
            } else {
              router.push("/complete-profile");
            }
          }
        },
      }
    );
  };

  const handleLogoutToggle = () => {
    if (account) {
      logoutMutation.mutate();
    } else {
      // Reset db and log back in
      handleReset("pending", false);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 font-sans select-none">
      {isOpen ? (
        <div className="w-80 bg-slate-900 border border-slate-800 text-white rounded-2xl shadow-2xl p-5 flex flex-col gap-4.5 animate-fade-in-up">
          
          {/* Header */}
          <div className="flex justify-between items-center pb-2.5 border-b border-slate-800">
            <div className="flex items-center gap-2 text-blue-400">
              <Wrench className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Demo Control Panel</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1 hover:bg-slate-800 rounded-lg transition-all"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* Quick Diagnostics */}
          <div className="flex flex-col gap-1 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80 text-[11px] text-slate-300 font-mono">
            <div className="flex justify-between">
              <span className="text-slate-500">Route path:</span>
              <span className="text-blue-300">{pathname}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Auth state:</span>
              <span className={account ? "text-emerald-400" : "text-amber-400"}>
                {account ? "Logged In" : "Signed Out"}
              </span>
            </div>
            {account && (
              <>
                <div className="flex justify-between">
                  <span className="text-slate-500">DB status:</span>
                  <span className="text-indigo-300 uppercase font-bold">{account.status}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Profile complete:</span>
                  <span className={account.profile_completed ? "text-emerald-400" : "text-amber-400"}>
                    {account.profile_completed ? "TRUE" : "FALSE"}
                  </span>
                </div>
              </>
            )}
          </div>

          {/* Account Status Switchers */}
          {account ? (
            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                Force Account Status
              </span>
              
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleStatusChange("pending")}
                  className={`flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-xs font-bold transition-all border ${
                    account.status === "pending"
                      ? "bg-blue-600 text-white border-blue-500 shadow-sm"
                      : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>Pending</span>
                </button>

                <button
                  onClick={() => handleStatusChange("approved")}
                  className={`flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-xs font-bold transition-all border ${
                    account.status === "approved"
                      ? "bg-emerald-600 text-white border-emerald-500 shadow-sm"
                      : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
                  }`}
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Approved</span>
                </button>

                <button
                  onClick={() => handleStatusChange("rejected")}
                  className={`flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-xs font-bold transition-all border ${
                    account.status === "rejected"
                      ? "bg-rose-600 text-white border-rose-500 shadow-sm"
                      : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
                  }`}
                >
                  <UserX className="w-3.5 h-3.5" />
                  <span>Rejected</span>
                </button>

                <button
                  onClick={() => handleStatusChange("suspended")}
                  className={`flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-xs font-bold transition-all border ${
                    account.status === "suspended"
                      ? "bg-amber-600 text-white border-amber-500 shadow-sm"
                      : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
                  }`}
                >
                  <Ban className="w-3.5 h-3.5" />
                  <span>Suspended</span>
                </button>
              </div>

              {/* Profile Completed Toggle */}
              <div className="flex items-center justify-between bg-slate-800/40 p-2.5 rounded-xl border border-slate-800/80 mt-1">
                <span className="text-xs text-slate-300 font-semibold">
                  Profile Completed
                </span>
                <button
                  onClick={handleToggleProfileCompleted}
                  className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out outline-none ${
                    account.profile_completed ? "bg-emerald-500" : "bg-slate-700"
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      account.profile_completed ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              {/* Custom Rejection Reason field */}
              {account.status === "rejected" && (
                <div className="flex flex-col gap-1.5 mt-1 bg-rose-950/20 border border-rose-900/40 p-3 rounded-xl animate-fade-in-up">
                  <label htmlFor="rejection_input" className="text-[10px] font-bold text-rose-300 uppercase tracking-wide">
                    Custom Decline Reason
                  </label>
                  <input
                    id="rejection_input"
                    type="text"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white outline-none focus:border-rose-500"
                    value={customReason}
                    onChange={(e) => {
                      setCustomReason(e.target.value);
                      updateAccountMutation.mutate({ rejection_reason: e.target.value });
                    }}
                  />
                </div>
              )}
            </div>
          ) : null}

          {/* Preset Resets / Logins */}
          <div className="flex flex-col gap-2.5 border-t border-slate-800 pt-3">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Database presets
            </span>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleReset("approved", true)}
                className="flex items-center justify-center gap-1.5 py-2 px-2 border border-slate-700 bg-slate-850 hover:bg-slate-800 text-slate-200 rounded-lg text-[11px] font-bold transition-all"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Reset Approved</span>
              </button>
              <button
                onClick={() => handleReset("pending", false)}
                className="flex items-center justify-center gap-1.5 py-2 px-2 border border-slate-700 bg-slate-850 hover:bg-slate-800 text-slate-200 rounded-lg text-[11px] font-bold transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5 text-blue-400" />
                <span>Reset Pending</span>
              </button>
            </div>

            <button
              onClick={handleLogoutToggle}
              className="w-full flex items-center justify-center gap-1.5 border border-slate-700 bg-slate-950/80 hover:bg-slate-900 text-slate-200 py-2.5 rounded-lg text-xs font-bold transition-all mt-1"
            >
              <span>{account ? "Force Logout" : "Simulate Login"}</span>
            </button>
          </div>

        </div>
      ) : (
        /* Floating Trigger Gear Button */
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 bg-slate-900 border border-slate-800 text-white rounded-full px-4 py-3 shadow-xl hover:shadow-2xl hover:bg-slate-850 transition-all cursor-pointer group"
        >
          <Settings className="w-4.5 h-4.5 text-blue-400 group-hover:rotate-45 transition-transform" />
          <span className="text-xs font-extrabold tracking-wider uppercase">Demo Tools</span>
          {account && (
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          )}
        </button>
      )}
    </div>
  );
}
