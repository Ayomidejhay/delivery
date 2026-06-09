// "use client";

// import React from "react";
// import { useAuthRedirect } from "@/hooks/use-auth-redirect";
// import { useLogout } from "@/hooks/use-company";
// import LoadingScreen from "@/components/ui/LoadingScreen";
// import { XCircle, LogOut, HelpCircle, Mail } from "lucide-react";

// export default function ApplicationRejectedPage() {
//   const { isAuthorized, isLoading, account } = useAuthRedirect();
//   const logoutMutation = useLogout();

//   if (isLoading) {
//     return <LoadingScreen />;
//   }

//   // Ensure user is authorized to see this page
//   if (!isAuthorized) {
//     return <LoadingScreen />;
//   }

//   return (
//     <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-6 relative overflow-hidden transition-colors duration-200">
//       {/* Background decoration */}
//       <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-red-500/5 blur-[100px] pointer-events-none"></div>
//       <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-slate-500/5 blur-[100px] pointer-events-none"></div>

//       <div className="w-full max-w-lg relative z-10">
//         <div className="border border-red-200/55 dark:border-red-950/20 bg-card rounded-2xl p-8 md:p-10 shadow-lg text-center flex flex-col items-center gap-6 animate-fade-in-up">
          
//           {/* Error Banner */}
//           <div className="flex items-center justify-center w-16 h-16 rounded-full bg-red-100 dark:bg-red-950/20 text-red-500">
//             <XCircle className="w-10 h-10" />
//           </div>

//           {/* Details */}
//           <div className="flex flex-col gap-2">
//             <span className="text-xs font-semibold text-red-500 uppercase tracking-widest bg-red-500/10 px-3 py-1 rounded-full w-fit mx-auto">
//               Application Declined
//             </span>
//             <h1 className="text-2xl font-extrabold tracking-tight mt-2 text-card-foreground">
//               Registration Not Approved
//             </h1>
//             <p className="text-sm font-medium text-muted-foreground mt-1">
//               Company: <span className="text-foreground font-semibold">{account?.company_name}</span>
//             </p>
//           </div>

//           <div className="w-full border-t border-border my-1"></div>

//           {/* Notice Copy */}
//           <div className="flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground/90 w-full">
//             <p>
//               Your application was not approved. Please contact support for further information.
//             </p>

//             {/* Custom Rejection Reason block */}
//             <div className="text-left bg-muted/50 p-4 rounded-xl border border-border/70 flex flex-col gap-1.5">
//               <span className="text-xs font-bold uppercase text-foreground/80 tracking-wider">
//                 Decline Reason:
//               </span>
//               <p className="text-xs text-foreground/95 italic bg-background/50 p-2.5 rounded border border-border/30">
//                 {account?.rejection_reason || "No specific reason provided. Please request clarification via support."}
//               </p>
//             </div>
//           </div>

//           {/* Actions */}
//           <div className="grid grid-cols-2 gap-3 w-full mt-4">
//             <a
//               href="mailto:support@apexglobal.com?subject=ApexPortal%20Application%20Review"
//               className="flex items-center justify-center gap-2 border border-border hover:bg-muted/45 text-foreground py-3 px-4 rounded-xl text-sm font-semibold transition-all hover:shadow-sm active:scale-[0.98]"
//             >
//               <Mail className="w-4 h-4" />
//               <span>Email Support</span>
//             </a>
//             <button
//               onClick={() => logoutMutation.mutate()}
//               disabled={logoutMutation.isPending}
//               className="flex items-center justify-center gap-2 bg-foreground hover:bg-[#252525] dark:hover:bg-[#dfdfdf] text-background py-3 px-4 rounded-xl text-sm font-semibold transition-all hover:shadow-sm active:scale-[0.98] disabled:opacity-50"
//             >
//               <LogOut className="w-4 h-4" />
//               <span>Sign Out</span>
//             </button>
//           </div>

//         </div>

//         {/* Brand Signifier */}
//         <div className="text-center text-xs text-muted-foreground/50 mt-6">
//           ApexPortal &bull; Decline Appeal Desk
//         </div>
//       </div>
//     </div>
//   );
// }


"use client";

import React from "react";
import { useAuthRedirect } from "@/hooks/use-auth-redirect";
import { useLogout } from "@/hooks/use-company";
import LoadingScreen from "@/components/ui/LoadingScreen";
import { XCircle, LogOut, Mail } from "lucide-react";

export default function ApplicationRejectedPage() {
  const { isAuthorized, isLoading, account } = useAuthRedirect();
  const logoutMutation = useLogout();

  if (isLoading) return <LoadingScreen />;
  if (!isAuthorized) return <LoadingScreen />;

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-6 relative overflow-hidden transition-colors duration-200">
      <div className="pointer-events-none absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-red-500/5 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-slate-500/5 blur-[100px]" />

      <div className="w-full max-w-[440px] relative z-10">
        <div className="bg-card border border-[var(--red-border)] rounded-2xl p-10 shadow-lg text-center flex flex-col items-center gap-6 animate-[fadeInUp_0.35s_ease]">

          <div className="flex items-center justify-center w-[64px] h-[64px] rounded-full bg-[var(--red-bg)] border-2 border-[var(--red-border)] text-[var(--red-text)]">
            <XCircle className="w-9 h-9" />
          </div>

          <div className="flex flex-col items-center gap-2">
            <span className="status-badge status-badge-red">Application Declined</span>
            <h1 className="text-[22px] font-bold tracking-tight text-card-foreground mt-1">
              Registration Not Approved
            </h1>
            <p className="text-[13px] text-muted-foreground">
              Company:{" "}
              <span className="text-foreground font-semibold">{account?.company_name}</span>
            </p>
          </div>

          <hr className="w-full border-t border-border" />

          <div className="flex flex-col gap-4 w-full text-[13px] text-muted-foreground">
            <p>Your application was not approved. Please contact support for further information.</p>

            <div className="bg-muted/50 border border-border rounded-xl p-4 text-left flex flex-col gap-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                Decline Reason
              </p>
              <p className="text-[12px] text-foreground/90 italic bg-card p-3 rounded-lg border border-border">
                {account?.rejection_reason ?? "No specific reason provided. Please request clarification via support."}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 w-full">
            <a
              href="mailto:support@apexglobal.com?subject=ApexPortal%20Application%20Review"
              className="flex items-center justify-center gap-2 border border-border-strong hover:bg-muted/50 text-foreground py-3 px-4 rounded-xl text-[13px] font-semibold transition-all active:scale-[0.98]"
            >
              <Mail className="w-4 h-4" />
              Email Support
            </a>
            <button
              onClick={() => logoutMutation.mutate()}
              disabled={logoutMutation.isPending}
              className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-primary-foreground py-3 px-4 rounded-xl text-[13px] font-semibold transition-all active:scale-[0.98] disabled:opacity-50"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>

        </div>

        <p className="text-center text-[11px] text-muted-foreground/40 mt-5">
          ApexPortal &bull; Decline Appeal Desk
        </p>
      </div>
    </div>
  );
}