// "use client";

// import React from "react";
// import { useAuthRedirect } from "@/hooks/use-auth-redirect";
// import { useLogout } from "@/hooks/use-company";
// import LoadingScreen from "@/components/ui/LoadingScreen";
// import { Clock, ShieldAlert, LogOut, RefreshCw, CheckCircle2 } from "lucide-react";
// import { useQueryClient } from "@tanstack/react-query";
// import { queryKeys } from "@/hooks/use-company";

// export default function AwaitingApprovalPage() {
//   const { isAuthorized, isLoading, account } = useAuthRedirect();
//   const logoutMutation = useLogout();
//   const queryClient = useQueryClient();

//   const handleRefresh = async () => {
//     // Invalidate queries to trigger re-fetch and check if status changed
//     await queryClient.invalidateQueries({ queryKey: queryKeys.account });
//   };

//   if (isLoading) {
//     return <LoadingScreen />;
//   }

//   // Double check authorization, if not authorized to see this page, do not render
//   if (!isAuthorized) {
//     return <LoadingScreen />;
//   }

//   return (
//     <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-6 relative overflow-hidden transition-colors duration-200">
//       {/* Glow ambient background dots */}
//       <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-500/5 blur-[100px] pointer-events-none"></div>
//       <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-blue-400/5 blur-[100px] pointer-events-none"></div>

//       <div className="w-full max-w-lg relative z-10">
//         <div className="border border-border bg-card rounded-2xl p-8 md:p-10 shadow-lg text-center flex flex-col items-center gap-6 animate-fade-in-up">
          
//           {/* Circular Pending Graphic */}
//           <div className="relative flex items-center justify-center w-20 h-20">
//             {/* Spinning ring outer */}
//             <div className="absolute inset-0 rounded-full border-[3px] border-blue-500/10 dark:border-blue-500/5"></div>
//             <div className="absolute inset-0 rounded-full border-[3px] border-t-primary border-r-transparent border-b-transparent border-l-transparent animate-spin [animation-duration:3s]"></div>
            
//             {/* Inner Clock Icon */}
//             <div className="flex items-center justify-center w-14 h-14 rounded-full bg-accent/60 text-accent-foreground">
//               <Clock className="w-7 h-7 text-primary animate-pulse" />
//             </div>
//           </div>

//           {/* Details */}
//           <div className="flex flex-col gap-2">
//             <span className="text-xs font-semibold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-full w-fit mx-auto">
//               Pending Review
//             </span>
//             <h1 className="text-2xl font-extrabold tracking-tight mt-2 text-card-foreground">
//               Application Awaiting Approval
//             </h1>
//             <p className="text-sm font-medium text-muted-foreground mt-1">
//               Company: <span className="text-foreground font-semibold">{account?.company_name}</span>
//             </p>
//           </div>

//           <div className="w-full border-t border-border my-2"></div>

//           {/* Notice Copy */}
//           <div className="flex flex-col gap-3.5 text-sm leading-relaxed text-muted-foreground/90 max-w-sm">
//             <p>
//               Your registration is currently being reviewed. An administrator must approve your account before you can continue.
//             </p>
//             <p className="text-xs text-muted-foreground/60 flex items-center justify-center gap-1.5 bg-muted/40 p-2.5 rounded-lg border border-border/30">
//               <ShieldAlert className="w-4 h-4 text-amber-500 flex-shrink-0" />
//               Typical review completion time is under 2 hours.
//             </p>
//           </div>

//           {/* Actions */}
//           <div className="grid grid-cols-2 gap-3 w-full mt-4">
//             <button
//               onClick={handleRefresh}
//               className="flex items-center justify-center gap-2 border border-border hover:bg-muted/45 text-foreground py-3 px-4 rounded-xl text-sm font-semibold transition-all hover:shadow-sm active:scale-[0.98]"
//             >
//               <RefreshCw className="w-4 h-4" />
//               <span>Check Status</span>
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
//           ApexPortal &bull; Security Verified Corporate Workspace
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
import { Clock, ShieldAlert, LogOut, RefreshCw } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/hooks/use-company";

export default function AwaitingApprovalPage() {
  const { isAuthorized, isLoading, account } = useAuthRedirect();
  const logoutMutation = useLogout();
  const queryClient = useQueryClient();

  const handleRefresh = async () => {
    await queryClient.invalidateQueries({ queryKey: queryKeys.account });
  };

  if (isLoading) return <LoadingScreen />;
  if (!isAuthorized) return <LoadingScreen />;

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-6 relative overflow-hidden transition-colors duration-200">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-blue-500/5 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-blue-400/5 blur-[100px]" />

      <div className="w-full max-w-[440px] relative z-10">
        <div className="bg-card border border-[var(--blue-border)] rounded-2xl p-10 shadow-lg text-center flex flex-col items-center gap-6 animate-[fadeInUp_0.35s_ease]">

          {/* Animated ring icon */}
          <div className="relative flex items-center justify-center w-[72px] h-[72px]">
            <div className="absolute inset-0 rounded-full border-[3px] border-[var(--blue-border)]" />
            <div
              className="absolute inset-0 rounded-full border-[3px] border-t-primary border-r-transparent border-b-transparent border-l-transparent animate-spin"
              style={{ animationDuration: "3s" }}
            />
            <div className="flex items-center justify-center w-[52px] h-[52px] rounded-full bg-[var(--blue-bg)]">
              <Clock className="w-6 h-6 text-primary animate-pulse" />
            </div>
          </div>

          {/* Status badge + heading */}
          <div className="flex flex-col items-center gap-2">
            <span className="status-badge status-badge-blue">Pending Review</span>
            <h1 className="text-[22px] font-bold tracking-tight text-card-foreground mt-1">
              Application Awaiting Approval
            </h1>
            <p className="text-[13px] text-muted-foreground">
              Company:{" "}
              <span className="text-foreground font-semibold">{account?.company_name}</span>
            </p>
          </div>

          <hr className="w-full border-t border-border" />

          {/* Copy */}
          <div className="flex flex-col gap-3 text-[13px] text-muted-foreground max-w-xs">
            <p>
              Your registration is currently being reviewed. An administrator must approve your
              account before you can continue.
            </p>
            <div className="flex items-center gap-2.5 bg-muted/60 border border-border rounded-xl px-3.5 py-2.5 text-[11px]">
              <ShieldAlert className="w-4 h-4 text-amber-500 flex-shrink-0" />
              <span>Typical review completion time is under 2 hours.</span>
            </div>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-3 w-full">
            <button
              onClick={handleRefresh}
              className="flex items-center justify-center gap-2 border border-border-strong hover:bg-muted/50 text-foreground py-3 px-4 rounded-xl text-[13px] font-semibold transition-all active:scale-[0.98]"
            >
              <RefreshCw className="w-4 h-4" />
              Check Status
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
          ApexPortal &bull; Security Verified Corporate Workspace
        </p>
      </div>
    </div>
  );
}