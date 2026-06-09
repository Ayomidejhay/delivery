"use client";

import React from "react";
import { useAccount, useProfile } from "@/hooks/use-company";
import PortalLayout from "@/components/ui/PortalLayout";
import {
  Building2,
  Calendar,
  Phone,
  Smartphone,
  Mail,
  MapPin,
} from "lucide-react";

/* ─────────────────────────────────────────
   PURE UI HELPERS
 ───────────────────────────────────────── */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3">
      {children}
    </p>
  );
}

function InfoRow({ icon: Icon, text }: { icon: React.ElementType; text: string }) {
  return (
    <div className="flex items-center gap-2.5 text-[12px] text-muted-foreground">
      <Icon className="w-3.5 h-3.5 flex-shrink-0" />
      <span>{text}</span>
    </div>
  );
}

/* ─────────────────────────────────────────
   PAGE COMPONENT
 ───────────────────────────────────────── */
export default function DashboardPage() {
  const { data: account } = useAccount();
  const { data: profile } = useProfile();

  if (!account || !profile) return null;

  const registrationDate = new Date(account.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <PortalLayout activeNavItemId="overview" title="Overview">
      <div className="flex flex-col gap-5 animate-[fadeInUp_0.25s_ease]">

        {/* Profile header card */}
        <div className="bg-card border border-border rounded-2xl p-6 md:p-7 shadow-sm flex flex-col sm:flex-row items-start justify-between gap-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="w-[60px] h-[60px] rounded-2xl border border-border bg-[var(--blue-bg)] flex items-center justify-center overflow-hidden flex-shrink-0">
              {profile.logo_url ? (
                <img src={profile.logo_url} alt="Company Logo" className="w-full h-full object-contain p-1" />
              ) : (
                <Building2 className="w-7 h-7 text-[var(--blue-text)]" />
              )}
            </div>
            <div>
              <h3 className="text-[20px] font-bold tracking-tight text-card-foreground">
                {profile.delivery_company_name}
              </h3>
              <p className="text-[13px] font-semibold text-primary mt-0.5">
                c/o {profile.co_delivery_company_name}
              </p>
              <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground mt-1.5">
                <Calendar className="w-3.5 h-3.5" />
                Registered: {registrationDate}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start sm:items-end gap-1 bg-muted/50 p-3.5 rounded-xl border border-border">
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">PL Vendor Number</span>
            <span className="vendor-tag">{profile.pl_vendor_number}</span>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              label: "Primary Contact",
              value: `${profile.contact_first_name_1} ${profile.contact_last_name_1}`,
              sub: profile.email_address,
            },
            {
              label: "Secondary Officer",
              value: `${profile.contact_title_2} ${profile.contact_first_name_2} ${profile.contact_last_name_2}`,
              sub: profile.position_2,
            },
            {
              label: "Fuel Adjustment Info",
              value: `Applicable: ${profile.fuel_adjustment_applicable}`,
              sub: `Fuel Base: ${profile.fuel_base || "—"}`,
            },
          ].map(({ label, value, sub }) => (
            <div key={label} className="bg-card border border-border rounded-xl p-5 shadow-sm">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">{label}</p>
              <p className="text-[14px] font-semibold text-card-foreground leading-snug">{value}</p>
              <p className="text-[11px] text-muted-foreground mt-1 truncate">{sub}</p>
            </div>
          ))}
        </div>

        {/* Details block */}
        <div className="bg-card border border-border rounded-2xl p-6 md:p-7 shadow-sm">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest pb-4 border-b border-border mb-5">
            Corporate Details &amp; Location
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <SectionLabel>Business Details</SectionLabel>
              <div className="flex flex-col gap-2">
                <InfoRow icon={Phone} text={`HQ: ${profile.phone_1}`} />
                <InfoRow icon={Smartphone} text={`Mobile: ${profile.mobile_phone_1}`} />
                <InfoRow icon={Mail} text={profile.email_address} />
              </div>
            </div>
            <div>
              <SectionLabel>Physical Location</SectionLabel>
              <div className="flex items-start gap-2.5 text-[12px] text-muted-foreground">
                <MapPin className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                <div>
                  <p>{profile.delivery_company_address}</p>
                  <p>{profile.city_1}, {profile.state_1} {profile.zip_code_1}</p>
                  {profile.county_1 && <p>County: {profile.county_1}</p>}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-5 border-t border-border">
            <SectionLabel>Corporate Comments &amp; Instructions</SectionLabel>
            <pre className="text-[12px] text-muted-foreground leading-relaxed bg-muted/40 p-4 rounded-xl border border-border font-mono whitespace-pre-wrap">
              {profile.comments}
            </pre>
          </div>
        </div>

      </div>
    </PortalLayout>
  );
}
