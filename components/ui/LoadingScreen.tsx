// "use client";

// import React from "react";

// export default function LoadingScreen() {
//   return (
//     <div className="fixed inset-0 flex flex-col items-center justify-center bg-background text-foreground z-50">
//       <div className="relative flex flex-col items-center gap-4">
//         {/* Modern high-end loader with light blue accents */}
//         <div className="relative w-16 h-16">
//           <div className="absolute inset-0 rounded-full border-4 border-blue-100 dark:border-blue-950/35"></div>
//           <div className="absolute inset-0 rounded-full border-4 border-t-primary border-r-transparent border-b-transparent border-l-transparent animate-spin"></div>
//           <div className="absolute inset-2 rounded-full border-4 border-blue-50/50 dark:border-blue-900/10"></div>
//           <div className="absolute inset-2 rounded-full border-4 border-t-blue-400 dark:border-t-blue-500 border-r-transparent border-b-transparent border-l-transparent animate-spin [animation-duration:1.5s]"></div>
//         </div>
//         <div className="flex flex-col items-center mt-4 text-center">
//           <h2 className="text-sm font-semibold tracking-wider uppercase text-muted-foreground/80 animate-pulse">
//             Client Portal
//           </h2>
//           <p className="text-xs text-muted-foreground/60 mt-1">Securing connection...</p>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import React from "react";
import { ShieldCheck } from "lucide-react";

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-background text-foreground z-50">
      <div className="flex flex-col items-center gap-6">

        {/* Logo mark */}
        <div className="flex items-center gap-3 mb-2">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 text-primary">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <span className="text-lg font-bold tracking-tight text-foreground">
            Apex<span className="text-primary">Portal</span>
          </span>
        </div>

        {/* Dual-ring spinner */}
        <div className="relative w-14 h-14">
          {/* Outer track */}
          <div className="absolute inset-0 rounded-full border-[3px] border-border" />
          {/* Outer spin */}
          <div className="absolute inset-0 rounded-full border-[3px] border-t-primary border-r-transparent border-b-transparent border-l-transparent animate-spin" />
          {/* Inner track */}
          <div className="absolute inset-[7px] rounded-full border-2 border-border" />
          {/* Inner spin (slower) */}
          <div
            className="absolute inset-[7px] rounded-full border-2 border-t-primary/50 border-r-transparent border-b-transparent border-l-transparent animate-spin"
            style={{ animationDuration: "1.6s" }}
          />
        </div>

        {/* Caption */}
        <div className="flex flex-col items-center gap-1 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground animate-pulse">
            Securing connection…
          </p>
        </div>

      </div>
    </div>
  );
}