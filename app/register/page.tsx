// "use client";

// import React from "react";
// import Link from "next/link";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import * as z from "zod";
// import { useRegister } from "@/hooks/use-company";
// import { useAuthRedirect } from "@/hooks/use-auth-redirect";
// import LoadingScreen from "@/components/ui/LoadingScreen";
// import { ShieldCheck, Mail, Lock, Building, ArrowRight, Compass, Sparkles } from "lucide-react";

// // Form Validation Schema
// const registerSchema = z.object({
//   companyName: z.string().min(2, "Company name must be at least 2 characters"),
//   email: z.string().min(1, "Email is required").email("Invalid email address"),
//   password: z.string().min(6, "Password must be at least 6 characters"),
// });

// type RegisterFormValues = z.infer<typeof registerSchema>;

// export default function RegisterPage() {
//   const { isAuthorized, isLoading } = useAuthRedirect();
//   const registerMutation = useRegister();

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<RegisterFormValues>({
//     resolver: zodResolver(registerSchema),
//     defaultValues: {
//       companyName: "",
//       email: "",
//       password: "",
//     },
//   });

//   const onSubmit = (data: RegisterFormValues) => {
//     registerMutation.mutate({
//       companyName: data.companyName,
//       email: data.email,
//     });
//   };

//   // Show loader during state changes or redirects
//   if (isLoading || !isAuthorized) {
//     return <LoadingScreen />;
//   }

//   return (
//     <div className="min-h-screen flex bg-background text-foreground transition-colors duration-200">
//       {/* Left Pane - Branding Panel (Desktop Only) */}
//       <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between p-12 overflow-hidden bg-gradient-to-br from-blue-900 via-slate-900 to-black text-white">
//         {/* Glow Effects */}
//         <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] rounded-full bg-blue-500/20 blur-[120px] pointer-events-none"></div>
//         <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] rounded-full bg-blue-400/15 blur-[120px] pointer-events-none"></div>

//         {/* Top Section */}
//         <div className="flex items-center gap-3 relative z-10">
//           <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-50/10 border border-blue-500/20 backdrop-blur-md">
//             <ShieldCheck className="w-5 h-5 text-blue-400" />
//           </div>
//           <span className="text-xl font-bold tracking-tight text-white">
//             Apex<span className="text-blue-400">Portal</span>
//           </span>
//         </div>

//         {/* Middle Content */}
//         <div className="max-w-md relative z-10 my-auto flex flex-col gap-6">
//           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 border border-blue-500/20 text-blue-300 w-fit">
//             <Sparkles className="w-3.5 h-3.5" /> Corporate Account Sign Up
//           </div>
//           <h1 className="text-4xl font-extrabold tracking-tight leading-[1.1] text-white">
//             Join the ApexGlobal commercial network.
//           </h1>
//           <p className="text-base text-slate-300 leading-relaxed">
//             Create your company account, complete the corporate profile checklist, and submit for fast review. Gain immediate access to tracking, invoicing, and logistics.
//           </p>
//           <div className="flex gap-8 mt-4 border-t border-slate-800 pt-8">
//             <div>
//               <p className="text-2xl font-bold text-white">10k+</p>
//               <p className="text-xs text-slate-400 uppercase tracking-wider">Active Partners</p>
//             </div>
//             <div>
//               <p className="text-2xl font-bold text-white">24/7</p>
//               <p className="text-xs text-slate-400 uppercase tracking-wider">Support Operations</p>
//             </div>
//           </div>
//         </div>

//         {/* Footer info */}
//         <div className="flex items-center gap-2 text-xs text-slate-500 relative z-10">
//           <Compass className="w-4 h-4" />
//           <span>Powered by ApexGlobal Logistics Network</span>
//         </div>
//       </div>

//       {/* Right Pane - Form Panel */}
//       <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 py-12 md:px-16 lg:px-24 bg-background">
//         <div className="mx-auto w-full max-w-md flex flex-col gap-8">
          
//           {/* Header Mobile / Desktop Brand */}
//           <div className="flex flex-col gap-2">
//             <div className="flex items-center gap-2 lg:hidden mb-4">
//               <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 border border-primary/20">
//                 <ShieldCheck className="w-4.5 h-4.5 text-primary" />
//               </div>
//               <span className="text-lg font-bold tracking-tight">
//                 Apex<span className="text-primary">Portal</span>
//               </span>
//             </div>
//             <h2 className="text-3xl font-extrabold tracking-tight text-foreground">
//               Register Company
//             </h2>
//             <p className="text-sm text-muted-foreground">
//               Create an account for your business. Admin review takes under 2 hours.
//             </p>
//           </div>

//           {/* Form */}
//           <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
//             {registerMutation.isError && (
//               <div className="p-3.5 rounded-xl bg-destructive/10 border border-destructive/20 text-xs font-medium text-destructive animate-fade-in-up">
//                 Failed to create registration. Please try again or use another email.
//               </div>
//             )}

//             {/* Company Name Field */}
//             <div className="flex flex-col gap-1.5">
//               <label htmlFor="companyName" className="text-xs font-semibold text-foreground/80 tracking-wide uppercase">
//                 Company Name
//               </label>
//               <div className="relative">
//                 <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-muted-foreground">
//                   <Building className="w-4 h-4" />
//                 </span>
//                 <input
//                   id="companyName"
//                   type="text"
//                   className={`w-full pl-10 pr-4 py-3 rounded-xl border bg-input/50 text-sm outline-none transition-all placeholder-muted-foreground/60 ${
//                     errors.companyName
//                       ? "border-destructive focus:border-destructive focus:ring-1 focus:ring-destructive"
//                       : "border-border focus:border-primary focus:ring-1 focus:ring-primary focus:bg-background"
//                   }`}
//                   placeholder="Acme Logistics Corp"
//                   {...register("companyName")}
//                 />
//               </div>
//               {errors.companyName && (
//                 <span className="text-xs text-destructive font-medium mt-0.5 ml-1 animate-fade-in-up">
//                   {errors.companyName.message}
//                 </span>
//               )}
//             </div>

//             {/* Email Field */}
//             <div className="flex flex-col gap-1.5">
//               <label htmlFor="email" className="text-xs font-semibold text-foreground/80 tracking-wide uppercase">
//                 Company Email Address
//               </label>
//               <div className="relative">
//                 <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-muted-foreground">
//                   <Mail className="w-4 h-4" />
//                 </span>
//                 <input
//                   id="email"
//                   type="email"
//                   className={`w-full pl-10 pr-4 py-3 rounded-xl border bg-input/50 text-sm outline-none transition-all placeholder-muted-foreground/60 ${
//                     errors.email
//                       ? "border-destructive focus:border-destructive focus:ring-1 focus:ring-destructive"
//                       : "border-border focus:border-primary focus:ring-1 focus:ring-primary focus:bg-background"
//                   }`}
//                   placeholder="admin@acme.com"
//                   {...register("email")}
//                 />
//               </div>
//               {errors.email && (
//                 <span className="text-xs text-destructive font-medium mt-0.5 ml-1 animate-fade-in-up">
//                   {errors.email.message}
//                 </span>
//               )}
//             </div>

//             {/* Password Field */}
//             <div className="flex flex-col gap-1.5">
//               <label htmlFor="password" className="text-xs font-semibold text-foreground/80 tracking-wide uppercase">
//                 Password
//               </label>
//               <div className="relative">
//                 <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-muted-foreground">
//                   <Lock className="w-4 h-4" />
//                 </span>
//                 <input
//                   id="password"
//                   type="password"
//                   className={`w-full pl-10 pr-4 py-3 rounded-xl border bg-input/50 text-sm outline-none transition-all placeholder-muted-foreground/60 ${
//                     errors.password
//                       ? "border-destructive focus:border-destructive focus:ring-1 focus:ring-destructive"
//                       : "border-border focus:border-primary focus:ring-1 focus:ring-primary focus:bg-background"
//                   }`}
//                   placeholder="••••••••"
//                   {...register("password")}
//                 />
//               </div>
//               {errors.password && (
//                 <span className="text-xs text-destructive font-medium mt-0.5 ml-1 animate-fade-in-up">
//                   {errors.password.message}
//                 </span>
//               )}
//             </div>

//             {/* Submit Button */}
//             <button
//               type="submit"
//               disabled={registerMutation.isPending}
//               className="w-full flex items-center justify-center gap-2 mt-2 bg-primary hover:bg-primary-hover text-primary-foreground py-3.5 px-4 rounded-xl font-semibold text-sm transition-all focus:ring-2 focus:ring-primary/20 outline-none disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow active:scale-[0.99]"
//             >
//               {registerMutation.isPending ? (
//                 <>
//                   <div className="w-4 h-4 rounded-full border-2 border-primary-foreground/35 border-t-primary-foreground animate-spin" />
//                   <span>Submitting Application...</span>
//                 </>
//               ) : (
//                 <>
//                   <span>Create Account</span>
//                   <ArrowRight className="w-4 h-4" />
//                 </>
//               )}
//             </button>
//           </form>

//           {/* Login Trigger Footer */}
//           <div className="text-center text-sm text-muted-foreground">
//             Already registered your company?{" "}
//             <Link
//               href="/login"
//               className="font-semibold text-primary hover:text-primary-hover transition-colors"
//             >
//               Sign In
//             </Link>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }


"use client";

import React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRegister } from "@/hooks/use-company";
import { useAuthRedirect } from "@/hooks/use-auth-redirect";
import LoadingScreen from "@/components/ui/LoadingScreen";
import {
  ShieldCheck,
  Mail,
  Lock,
  Building,
  ArrowRight,
  Compass,
  AlertCircle,
  Briefcase,
} from "lucide-react";

const registerSchema = z.object({
  companyName: z.string().min(2, "Company name must be at least 2 characters"),
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const { isAuthorized, isLoading } = useAuthRedirect();
  const registerMutation = useRegister();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { companyName: "", email: "", password: "" },
  });

  const onSubmit = (data: RegisterFormValues) => {
    registerMutation.mutate({ companyName: data.companyName, email: data.email });
  };

  if (isLoading || !isAuthorized) return <LoadingScreen />;

  return (
    <div className="min-h-screen flex bg-background text-foreground transition-colors duration-200">

      {/* ── Left Branding Panel ── */}
      <div className="hidden lg:flex lg:w-[44%] relative flex-col justify-between p-10 overflow-hidden auth-brand-panel text-white">
        {/* Ambient glows */}
        <div className="pointer-events-none absolute -top-20 -left-20 w-72 h-72 rounded-full bg-blue-500/10 blur-[80px]" />
        <div className="pointer-events-none absolute -bottom-20 -right-16 w-64 h-64 rounded-full bg-blue-400/8 blur-[80px]" />

        {/* Logo and Brand */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex items-center justify-center w-[38px] h-[38px] rounded-xl bg-white text-black shadow-sm flex-shrink-0">
            <Briefcase className="w-5 h-5 text-slate-800" />
          </div>
          <div>
            <span className="text-[18px] font-bold tracking-tight text-white block leading-none">
              ApexPortal
            </span>
            <span className="text-[8px] font-bold tracking-[0.15em] text-white/40 uppercase mt-1 block">
              BAGGAGE, DELIVERED.
            </span>
          </div>
        </div>

        {/* Hero copy */}
        <div className="relative z-10 max-w-[270px] my-auto pt-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-white/10 border border-white/15 text-white/90 uppercase tracking-wider mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--green-text)] animate-pulse" />
            Partner Network
          </div>
          <h1 className="text-[34px] font-light leading-[1.15] tracking-tight text-white mb-4">
            Grow your reach.<br />
            <span className="text-blue-400 font-semibold">Let&apos;s deliver together.</span>
          </h1>
          <p className="text-[13px] text-white/50 leading-relaxed">
            Register your company to join our logistics network. Gain immediate access to automated courier coordination, dispatch tracking, and central dashboard tools.
          </p>
        </div>

        {/* Stats card at bottom */}
        <div className="relative z-10 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex items-center justify-between mt-auto">
          <div className="flex-1 text-center">
            <p className="text-[18px] font-bold text-white tracking-tight">240+</p>
            <p className="text-[9px] font-bold tracking-wider text-white/40 uppercase mt-0.5">Cities</p>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="flex-1 text-center">
            <p className="text-[18px] font-bold text-white tracking-tight">99.8%</p>
            <p className="text-[9px] font-bold tracking-wider text-white/40 uppercase mt-0.5">On-Time</p>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="flex-1 text-center">
            <p className="text-[18px] font-bold text-white tracking-tight">24/7</p>
            <p className="text-[9px] font-bold tracking-wider text-white/40 uppercase mt-0.5">Tracking</p>
          </div>
        </div>
      </div>

      {/* ── Right Form Panel ── */}
      <div className="flex-1 flex flex-col justify-center px-6 py-12 md:px-14 lg:px-20 bg-background">
        <div className="mx-auto w-full max-w-[380px]">

          {/* Mobile logo */}
          <div className="flex items-center gap-2.5 lg:hidden mb-8">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 text-primary">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <span className="text-[15px] font-bold tracking-tight">
              Apex<span className="text-primary">Portal</span>
            </span>
          </div>

          <h2 className="text-[26px] font-bold tracking-tight text-foreground mb-1.5">
            Register Company
          </h2>
          <p className="text-[13px] text-muted-foreground mb-8">
            Create an account for your business. Admin review takes under&nbsp;2&nbsp;hours.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">

            {registerMutation.isError && (
              <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-destructive/8 border border-destructive/20 text-[12px] font-medium text-destructive animate-[fadeInUp_0.3s_ease]">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                Failed to create registration. Please try again or use a different email.
              </div>
            )}

            {/* Company Name */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="companyName" className="text-[11px] font-semibold text-muted-foreground uppercase tracking-[0.06em]">
                Company Name
              </label>
              <div className="relative">
                <Building className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/60" />
                <input
                  id="companyName"
                  type="text"
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border bg-muted/60 text-[13px] input-focus placeholder:text-muted-foreground/50 ${
                    errors.companyName ? "border-destructive" : "border-border-strong"
                  }`}
                  placeholder="Acme Logistics Corp"
                  {...register("companyName")}
                />
              </div>
              {errors.companyName && (
                <span className="text-[11px] text-destructive font-medium ml-1 animate-[fadeInUp_0.2s_ease]">
                  {errors.companyName.message}
                </span>
              )}
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-[11px] font-semibold text-muted-foreground uppercase tracking-[0.06em]">
                Company Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/60" />
                <input
                  id="email"
                  type="email"
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border bg-muted/60 text-[13px] input-focus placeholder:text-muted-foreground/50 ${
                    errors.email ? "border-destructive" : "border-border-strong"
                  }`}
                  placeholder="admin@acme.com"
                  {...register("email")}
                />
              </div>
              {errors.email && (
                <span className="text-[11px] text-destructive font-medium ml-1 animate-[fadeInUp_0.2s_ease]">
                  {errors.email.message}
                </span>
              )}
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="text-[11px] font-semibold text-muted-foreground uppercase tracking-[0.06em]">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/60" />
                <input
                  id="password"
                  type="password"
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border bg-muted/60 text-[13px] input-focus placeholder:text-muted-foreground/50 ${
                    errors.password ? "border-destructive" : "border-border-strong"
                  }`}
                  placeholder="••••••••"
                  {...register("password")}
                />
              </div>
              {errors.password && (
                <span className="text-[11px] text-destructive font-medium ml-1 animate-[fadeInUp_0.2s_ease]">
                  {errors.password.message}
                </span>
              )}
            </div>

            <button
              type="submit"
              disabled={registerMutation.isPending}
              className="w-full flex items-center justify-center gap-2 mt-1 bg-primary hover:bg-primary-hover text-primary-foreground py-3 px-4 rounded-xl font-semibold text-[13px] transition-all duration-150 focus:ring-2 focus:ring-primary/20 outline-none disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-px hover:shadow-[0_4px_14px_rgba(37,99,235,0.28)] active:scale-[0.99]"
            >
              {registerMutation.isPending ? (
                <>
                  <div className="w-4 h-4 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" />
                  <span>Submitting Application…</span>
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-[13px] text-muted-foreground mt-6">
            Already registered your company?{" "}
            <Link href="/login" className="font-semibold text-primary hover:text-primary-hover transition-colors">
              Sign In
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}