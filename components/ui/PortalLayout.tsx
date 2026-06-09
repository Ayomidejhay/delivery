"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useAccount, useProfile, useLogout } from "@/hooks/use-company";
import { useAuthRedirect } from "@/hooks/use-auth-redirect";
import LoadingScreen from "@/components/ui/LoadingScreen";
import {
  LayoutDashboard,
  UserSquare2,
  Settings,
  Building2,
  LogOut,
  Menu,
  X,
  Sun,
  Moon,
  ShieldCheck,
  Package,
} from "lucide-react";

interface PortalLayoutProps {
  activeNavItemId: string;
  title: string;
  children: React.ReactNode;
}

function NavItem({
  id,
  label,
  icon: Icon,
  active,
  href,
}: {
  id: string;
  label: string;
  icon: React.ElementType;
  active: boolean;
  href: string;
}) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold w-full text-left transition-all ${
        active
          ? "bg-primary text-primary-foreground shadow-sm"
          : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
      }`}
    >
      <Icon className="w-4 h-4 flex-shrink-0" />
      {label}
    </Link>
  );
}

export default function PortalLayout({ activeNavItemId, title, children }: PortalLayoutProps) {
  const { isAuthorized, isLoading } = useAuthRedirect();
  const { data: account, isLoading: accountLoading } = useAccount();
  const { data: profile, isLoading: profileLoading } = useProfile();
  const logoutMutation = useLogout();

  const [themeMode, setThemeMode] = useState<"light" | "dark">(() => {
    if (typeof window !== "undefined") {
      return document.documentElement.classList.contains("dark") ? "dark" : "light";
    }
    return "light";
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleToggleTheme = () => {
    document.documentElement.classList.toggle("dark");
    setThemeMode((m) => (m === "light" ? "dark" : "light"));
  };

  if (isLoading || accountLoading || profileLoading) return <LoadingScreen />;
  if (!isAuthorized || !account || !profile) return <LoadingScreen />;

  const navItems = [
    { id: "overview", label: "Overview", icon: LayoutDashboard, href: "/dashboard" },
    { id: "profile", label: "Company Profile", icon: UserSquare2, href: "/profile" },
    { id: "create-order", label: "Create Order", icon: Package, href: "/order/create" },
    { id: "settings", label: "Settings", icon: Settings, href: "/settings" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row transition-colors duration-200">
      
      {/* ── Desktop Sidebar ── */}
      <aside className="hidden md:flex md:w-[220px] flex-col justify-between border-r border-border bg-card/80 backdrop-blur-sm p-5 sticky top-0 h-screen">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2.5 px-1">
            {/* <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 text-primary">
              <Building2 className="w-4 h-4" />
            </div> */}
            <span className="text-[15px] font-bold tracking-tight">
              Apex<span className="text-primary">Portal</span>
            </span>
          </div>

          <nav className="flex flex-col gap-1">
            {navItems.map(({ id, label, icon, href }) => (
              <NavItem
                key={id}
                id={id}
                label={label}
                icon={icon}
                active={id === activeNavItemId}
                href={href}
              />
            ))}
          </nav>
        </div>

        {/* Sidebar footer */}
        <div className="flex flex-col gap-3 border-t border-border pt-4">
          <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-muted/50">
            <div className="w-9 h-9 rounded-lg bg-muted border border-border flex items-center justify-center overflow-hidden flex-shrink-0">
              {profile.logo_url ? (
                <img src={profile.logo_url} alt="Logo" className="w-full h-full object-contain p-0.5" />
              ) : (
                <Building2 className="w-4 h-4 text-muted-foreground" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold truncate text-foreground">{account.company_name}</p>
              <p className="text-[10px] text-muted-foreground truncate">{account.email}</p>
            </div>
          </div>

          <button
            onClick={() => logoutMutation.mutate()}
            disabled={logoutMutation.isPending}
            className="flex items-center gap-2.5 w-full px-3.5 py-2.5 border border-border rounded-xl text-[12px] font-semibold text-muted-foreground hover:bg-destructive/8 hover:text-destructive hover:border-destructive/20 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* ── Mobile Header ── */}
      <header className="md:hidden flex justify-between items-center px-5 py-3.5 border-b border-border bg-card sticky top-0 z-30">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 text-primary">
            <Building2 className="w-4 h-4" />
          </div>
          <span className="text-[15px] font-bold tracking-tight">
            Apex<span className="text-primary">Portal</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleToggleTheme}
            className="p-2 border border-border rounded-lg bg-card hover:bg-muted text-muted-foreground hover:text-foreground transition-all"
            title="Toggle theme"
          >
            {themeMode === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 border border-border rounded-lg bg-card hover:bg-muted text-foreground transition-all"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* ── Mobile Menu Drawer ── */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-20 bg-background/95 backdrop-blur-md flex flex-col justify-between p-8 animate-[fadeInUp_0.25s_ease] mt-[57px]">
          <nav className="flex flex-col gap-2">
            {navItems.map(({ id, label, icon, href }) => (
              <NavItem
                key={id}
                id={id}
                label={label}
                icon={icon}
                active={id === activeNavItemId}
                href={href}
              />
            ))}
          </nav>
          <div className="flex flex-col gap-3 border-t border-border pt-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-muted border border-border flex items-center justify-center overflow-hidden">
                {profile.logo_url ? (
                  <img src={profile.logo_url} alt="Logo" className="w-full h-full object-contain p-0.5" />
                ) : (
                  <Building2 className="w-5 h-5 text-muted-foreground" />
                )}
              </div>
              <div>
                <p className="text-[13px] font-bold">{account.company_name}</p>
                <p className="text-[11px] text-muted-foreground">{account.email}</p>
              </div>
            </div>
            <button
              onClick={() => logoutMutation.mutate()}
              className="flex items-center justify-center gap-2 w-full bg-destructive/8 text-destructive border border-destructive/20 py-3.5 rounded-xl font-semibold text-[13px]"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      )}

      {/* ── Main Content Area ── */}
      <main className="flex-1 flex flex-col min-w-0">
        
        {/* Top bar header */}
        <header className="hidden md:flex justify-between items-center px-8 py-4 border-b border-border bg-card/40">
          <div>
            {/* <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">Commercial Portal</p> */}
            <h2 className="text-[17px] font-bold tracking-tight mt-0.5">{title}</h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleToggleTheme}
              className="p-2.5 border border-border rounded-xl bg-card hover:bg-muted text-muted-foreground hover:text-foreground transition-all"
              title="Toggle theme"
            >
              {themeMode === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
            <div className="status-badge status-badge-green">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified Partner
            </div>
          </div>
        </header>

        {/* Content Children */}
        <div className="flex-1 p-5 md:p-8 overflow-y-auto">
          {children}
        </div>
      </main>

    </div>
  );
}
