// "use client";

// import React from "react";
// import { useAuthRedirect } from "@/hooks/use-auth-redirect";
// import { useLogout } from "@/hooks/use-company";
// import LoadingScreen from "@/components/ui/LoadingScreen";
// import { ShieldX, LogOut, PhoneCall } from "lucide-react";

// export default function AccountSuspendedPage() {
//   const { isAuthorized, isLoading, account } = useAuthRedirect();
//   const logoutMutation = useLogout();

//   if (isLoading) {
//     return <LoadingScreen />;
//   }

//   // Verify access authorization
//   if (!isAuthorized) {
//     return <LoadingScreen />;
//   }

//   return (
//     <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-6 relative overflow-hidden transition-colors duration-200">
//       {/* Background decoration */}
//       <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-amber-500/5 blur-[100px] pointer-events-none"></div>
//       <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-slate-500/5 blur-[100px] pointer-events-none"></div>

//       <div className="w-full max-w-lg relative z-10">
//         <div className="border border-amber-200/50 dark:border-amber-950/20 bg-card rounded-2xl p-8 md:p-10 shadow-lg text-center flex flex-col items-center gap-6 animate-fade-in-up">
          
//           {/* Suspension icon */}
//           <div className="flex items-center justify-center w-16 h-16 rounded-full bg-amber-100 dark:bg-amber-950/20 text-amber-600">
//             <ShieldX className="w-10 h-10" />
//           </div>

//           {/* Details */}
//           <div className="flex flex-col gap-2">
//             <span className="text-xs font-semibold text-amber-600 uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded-full w-fit mx-auto">
//               Account Frozen
//             </span>
//             <h1 className="text-2xl font-extrabold tracking-tight mt-2 text-card-foreground">
//               Account Has Been Suspended
//             </h1>
//             <p className="text-sm font-medium text-muted-foreground mt-1">
//               Company: <span className="text-foreground font-semibold">{account?.company_name}</span>
//             </p>
//           </div>

//           <div className="w-full border-t border-border my-1"></div>

//           {/* Notice Copy */}
//           <div className="flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground/90 max-w-sm">
//             <p>
//               Your account has been suspended. Please contact support.
//             </p>
//             <p className="text-xs text-muted-foreground/60">
//               For security reasons, your access to operations, shipments, and profiles is temporarily restricted. Please contact your account representative directly.
//             </p>
//           </div>

//           {/* Actions */}
//           <div className="grid grid-cols-2 gap-3 w-full mt-4">
//             <button
//               onClick={() => window.location.href = "mailto:compliance@apexglobal.com?subject=Suspended%20Account%20Inquiry"}
//               className="flex items-center justify-center gap-2 border border-border hover:bg-muted/45 text-foreground py-3 px-4 rounded-xl text-sm font-semibold transition-all hover:shadow-sm active:scale-[0.98]"
//             >
//               <PhoneCall className="w-4 h-4 text-primary" />
//               <span>Contact Support</span>
//             </button>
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
//           ApexPortal &bull; Compliance Security Desk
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
import { ShieldX, LogOut, PhoneCall } from "lucide-react";

export default function AccountSuspendedPage() {
  const { isAuthorized, isLoading, account } = useAuthRedirect();
  const logoutMutation = useLogout();

  if (isLoading) return <LoadingScreen />;
  if (!isAuthorized) return <LoadingScreen />;

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-6 relative overflow-hidden transition-colors duration-200">
      <div className="pointer-events-none absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-amber-500/5 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-slate-500/5 blur-[100px]" />

      <div className="w-full max-w-[440px] relative z-10">
        <div className="bg-card border border-[var(--amber-border)] rounded-2xl p-10 shadow-lg text-center flex flex-col items-center gap-6 animate-[fadeInUp_0.35s_ease]">

          <div className="flex items-center justify-center w-[64px] h-[64px] rounded-full bg-[var(--amber-bg)] border-2 border-[var(--amber-border)] text-[var(--amber-text)]">
            <ShieldX className="w-9 h-9" />
          </div>

          <div className="flex flex-col items-center gap-2">
            <span className="status-badge status-badge-amber">Account Frozen</span>
            <h1 className="text-[22px] font-bold tracking-tight text-card-foreground mt-1">
              Account Has Been Suspended
            </h1>
            <p className="text-[13px] text-muted-foreground">
              Company:{" "}
              <span className="text-foreground font-semibold">{account?.company_name}</span>
            </p>
          </div>

          <hr className="w-full border-t border-border" />

          <div className="flex flex-col gap-3 text-[13px] text-muted-foreground max-w-xs">
            <p>Your account has been suspended. Please contact your account representative directly.</p>
            <p className="text-[11px] bg-muted/50 border border-border rounded-xl px-3.5 py-2.5">
              For security reasons, access to operations, shipments, and profiles is temporarily
              restricted.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 w-full">
            <button
              onClick={() =>
                (window.location.href =
                  "mailto:compliance@apexglobal.com?subject=Suspended%20Account%20Inquiry")
              }
              className="flex items-center justify-center gap-2 border border-border-strong hover:bg-muted/50 text-foreground py-3 px-4 rounded-xl text-[13px] font-semibold transition-all active:scale-[0.98]"
            >
              <PhoneCall className="w-4 h-4 text-primary" />
              Contact Support
            </button>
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
          ApexPortal &bull; Compliance Security Desk
        </p>
      </div>
    </div>
  );
}