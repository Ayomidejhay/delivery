"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useProfile, useUpdateProfile } from "@/hooks/use-company";
import PortalLayout from "@/components/ui/PortalLayout";
import { CompanyProfile } from "@/context/mock-db";
import {
  Building2,
  MapPin,
  UserCheck,
  Sliders,
  FileText,
  ChevronDown,
  ChevronUp,
  UploadCloud,
  Edit3,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

/* ─────────────────────────────────────────
   SCHEMA
 ───────────────────────────────────────── */
const editProfileSchema = z.object({
  pl_vendor_number: z.string().min(1, "PL Vendor Number is required"),
  delivery_company_name: z.string().min(1, "Delivery Company Name is required"),
  co_delivery_company_name: z.string().min(1, "c/o Delivery Company Name is required"),
  payment_currency: z.string().optional(),
  
  delivery_company_address: z.string().min(1, "Company Address is required"),
  zip_code_1: z.string().min(1, "Zip Code is required"),
  city_1: z.string().min(1, "City is required"),
  state_1: z.string().min(1, "State is required"),
  county_1: z.string().optional(),
  phone_1: z.string().min(1, "Phone Number is required"),
  fax_1: z.string().optional(),
  mobile_phone_1: z.string().min(1, "Mobile Phone is required"),
  contact_title_1: z.string().optional(),
  contact_first_name_1: z.string().min(1, "Contact First Name is required"),
  contact_last_name_1: z.string().min(1, "Contact Last Name is required"),
  position_1: z.string().optional(),
  email_address: z.string().min(1, "Email Address is required"),
  office_hours: z.string().optional(),
  after_hours_contact: z.string().optional(),
  after_hours_phone: z.string().optional(),
  
  delivery_service_name: z.string().optional(),
  co_delivery_service_name: z.string().optional(),
  delivery_service_address: z.string().optional(),
  zip_code_2: z.string().optional(),
  city_2: z.string().optional(),
  state_2: z.string().optional(),
  phone_2: z.string().optional(),
  fax_2: z.string().optional(),
  mobile_phone_2: z.string().optional(),
  
  contact_title_2: z.string().min(1, "Officer Title is required"),
  contact_first_name_2: z.string().min(1, "Officer First Name is required"),
  contact_last_name_2: z.string().min(1, "Officer Last Name is required"),
  position_2: z.string().min(1, "Officer Position is required"),
  
  fuel_adjustment_applicable: z.enum(["Yes", "No"]),
  accept_scan: z.enum(["Yes", "No"]),
  receive_dispatch_center_scan: z.enum(["Yes", "No"]),
  leave_dispatch_center_scan: z.enum(["Yes", "No"]),
  minority_mbe: z.enum(["Yes", "No"]),
  small_owned_sba: z.enum(["Yes", "No"]),
  woman_owned_wbe: z.enum(["Yes", "No"]),
  veteran_owned_vosb: z.enum(["Yes", "No"]),
  disabled_veteran_dvbe: z.enum(["Yes", "No"]),
  
  year_company_established: z.string().optional(),
  year_company_incorporated: z.string().optional(),
  formula_for_fuel_adjustment: z.string().optional(),
  fuel_base: z.string().optional(),
  fuel_current: z.string().optional(),
  date_of_incorporation: z.string().optional(),
  state_of_incorporation: z.string().optional(),
  comments: z.string().min(1, "Comments are required"),
});

type EditProfileFormValues = z.infer<typeof editProfileSchema>;

/* ─────────────────────────────────────────
   PURE UI HELPERS
 ───────────────────────────────────────── */
const inputCls = (hasError?: boolean) =>
  `w-full px-3.5 py-2.5 rounded-xl border bg-muted/60 text-[13px] input-focus placeholder:text-muted-foreground/50 transition-all ${
    hasError ? "border-destructive" : "border-border-strong"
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

function Accordion({
  icon: Icon,
  title,
  open,
  onToggle,
  children,
}: {
  icon: React.ElementType;
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button type="button" onClick={onToggle} className="accordion-header">
        <span className="flex items-center gap-2">
          <Icon className="w-3.5 h-3.5 text-primary" />
          {title}
        </span>
        {open ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
      </button>
      {open && (
        <div className="p-4 bg-card flex flex-col gap-4 animate-[fadeInUp_0.2s_ease]">
          {children}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   PAGE COMPONENT
 ───────────────────────────────────────── */
export default function ProfilePage() {
  const { data: profile } = useProfile();
  const updateProfileMutation = useUpdateProfile();

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [tempLogoUrl, setTempLogoUrl] = useState("");
  const [logoUploading, setLogoUploading] = useState(false);
  const [toast, setToast] = useState<{ text: string; type: "success" | "error" } | null>(null);

  const [openSections, setOpenSections] = useState({
    primary: true,
    address: false,
    officer: false,
    operations: false,
    extra: false,
  });

  const toggleSection = (key: keyof typeof openSections) =>
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

  const showToast = (text: string, type: "success" | "error" = "success") => {
    setToast({ text, type });
    setTimeout(() => setToast(null), 4000);
  };

  const {
    register: registerProfile,
    handleSubmit: handleSubmitProfile,
    reset: resetProfileForm,
    watch: watchProfile,
    formState: { errors: profileErrors },
  } = useForm<EditProfileFormValues>({
    resolver: zodResolver(editProfileSchema),
    values: profile
      ? {
          pl_vendor_number: profile.pl_vendor_number,
          delivery_company_name: profile.delivery_company_name,
          co_delivery_company_name: profile.co_delivery_company_name,
          payment_currency: profile.payment_currency ?? "",
          delivery_company_address: profile.delivery_company_address,
          zip_code_1: profile.zip_code_1,
          city_1: profile.city_1,
          state_1: profile.state_1,
          county_1: profile.county_1 ?? "",
          phone_1: profile.phone_1,
          fax_1: profile.fax_1 ?? "",
          mobile_phone_1: profile.mobile_phone_1,
          contact_title_1: profile.contact_title_1 ?? "",
          contact_first_name_1: profile.contact_first_name_1,
          contact_last_name_1: profile.contact_last_name_1,
          position_1: profile.position_1 ?? "",
          email_address: profile.email_address,
          office_hours: profile.office_hours ?? "",
          after_hours_contact: profile.after_hours_contact ?? "",
          after_hours_phone: profile.after_hours_phone ?? "",
          delivery_service_name: profile.delivery_service_name ?? "",
          co_delivery_service_name: profile.co_delivery_service_name ?? "",
          delivery_service_address: profile.delivery_service_address ?? "",
          zip_code_2: profile.zip_code_2 ?? "",
          city_2: profile.city_2 ?? "",
          state_2: profile.state_2 ?? "",
          phone_2: profile.phone_2 ?? "",
          fax_2: profile.fax_2 ?? "",
          mobile_phone_2: profile.mobile_phone_2 ?? "",
          contact_title_2: profile.contact_title_2,
          contact_first_name_2: profile.contact_first_name_2,
          contact_last_name_2: profile.contact_last_name_2,
          position_2: profile.position_2,
          fuel_adjustment_applicable: profile.fuel_adjustment_applicable,
          accept_scan: profile.accept_scan,
          receive_dispatch_center_scan: profile.receive_dispatch_center_scan,
          leave_dispatch_center_scan: profile.leave_dispatch_center_scan,
          minority_mbe: profile.minority_mbe,
          small_owned_sba: profile.small_owned_sba,
          woman_owned_wbe: profile.woman_owned_wbe,
          veteran_owned_vosb: profile.veteran_owned_vosb,
          disabled_veteran_dvbe: profile.disabled_veteran_dvbe,
          year_company_established: profile.year_company_established ?? "",
          year_company_incorporated: profile.year_company_incorporated ?? "",
          formula_for_fuel_adjustment: profile.formula_for_fuel_adjustment ?? "",
          fuel_base: profile.fuel_base ?? "",
          fuel_current: profile.fuel_current ?? "",
          date_of_incorporation: profile.date_of_incorporation ?? "",
          state_of_incorporation: profile.state_of_incorporation ?? "",
          comments: profile.comments,
        }
      : undefined,
  });

  const onProfileSubmit = (data: EditProfileFormValues) => {
    updateProfileMutation.mutate(
      {
        ...data,
        logo_url: tempLogoUrl === "__REMOVED__" ? "" : tempLogoUrl || profile?.logo_url || "",
      } as unknown as Partial<CompanyProfile>,
      {
        onSuccess: () => {
          setIsEditingProfile(false);
          showToast("Company profile updated successfully!");
        },
        onError: () => showToast("Failed to update profile.", "error"),
      }
    );
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogoUploading(true);
    const reader = new FileReader();
    reader.onloadend = () => {
      setTimeout(() => {
        setTempLogoUrl(reader.result as string);
        setLogoUploading(false);
        showToast("Logo staged. Click 'Save Changes' to commit.");
      }, 900);
    };
    reader.readAsDataURL(file);
  };

  if (!profile) return null;

  return (
    <PortalLayout activeNavItemId="profile" title="Company Profile">
      <div className="flex flex-col gap-6 animate-[fadeInUp_0.25s_ease]">
        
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

        <div className="bg-card border border-border rounded-2xl p-6 md:p-7 shadow-sm flex flex-col gap-6">
          
          {/* Header row */}
          <div className="flex justify-between items-start pb-4 border-b border-border">
            <div>
              <h3 className="text-[15px] font-bold text-foreground">Company Profile Management</h3>
              <p className="text-[12px] text-muted-foreground mt-0.5">
                Update corporate identity, address mappings, and scan settings.
              </p>
            </div>
            {!isEditingProfile && (
              <button
                onClick={() => { setTempLogoUrl(""); setIsEditingProfile(true); }}
                className="flex items-center gap-1.5 border border-border-strong rounded-xl text-[12px] font-semibold px-3.5 py-2 hover:bg-muted/50 transition-all text-foreground cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                Edit Profile
              </button>
            )}
          </div>

          {isEditingProfile ? (
            /* ── Edit form ── */
            <form onSubmit={handleSubmitProfile(onProfileSubmit)} className="flex flex-col gap-4">

              {/* Logo uploader */}
              <div className="flex flex-col sm:flex-row items-center gap-4 bg-muted/30 p-4 rounded-xl border border-border">
                <div className="w-16 h-16 rounded-xl border border-border bg-card flex items-center justify-center overflow-hidden relative flex-shrink-0">
                  {tempLogoUrl && tempLogoUrl !== "__REMOVED__" ? (
                    <img src={tempLogoUrl} alt="Staged logo" className="w-full h-full object-contain p-0.5" />
                  ) : tempLogoUrl !== "__REMOVED__" && profile.logo_url ? (
                    <img src={profile.logo_url} alt="Logo" className="w-full h-full object-contain p-0.5" />
                  ) : (
                    <Building2 className="w-6 h-6 text-muted-foreground" />
                  )}
                  {logoUploading && (
                    <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
                      <div className="w-4 h-4 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
                    </div>
                  )}
                </div>
                <div className="flex flex-col gap-1 text-center sm:text-left">
                  <span className="text-[11px] font-bold text-foreground/80 tracking-wide uppercase">Brand Logo</span>
                  <div className="flex items-center gap-2 mt-1 justify-center sm:justify-start">
                    <label className="flex items-center gap-1.5 border border-border rounded-xl text-[11px] font-semibold px-3 py-1.5 bg-card hover:bg-muted transition-all cursor-pointer">
                      <UploadCloud className="w-3.5 h-3.5" />
                      Select Image
                      <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} disabled={logoUploading} />
                    </label>
                    {(tempLogoUrl ? tempLogoUrl !== "__REMOVED__" : !!profile.logo_url) && (
                      <button
                        type="button"
                        onClick={() => {
                          setTempLogoUrl("__REMOVED__");
                          showToast("Logo removal staged. Click 'Save Changes' to commit.");
                        }}
                        className="flex items-center gap-1 border border-destructive/20 text-destructive rounded-xl text-[11px] font-semibold px-3 py-1.5 bg-destructive/10 hover:bg-destructive/20 transition-all cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Accordion 1: Primary Corporate Info */}
              <Accordion icon={Building2} title="1. Primary Corporate Info" open={openSections.primary} onToggle={() => toggleSection("primary")}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="PL Vendor Number *" error={profileErrors.pl_vendor_number?.message}>
                    <input type="text" className={inputCls(!!profileErrors.pl_vendor_number)} {...registerProfile("pl_vendor_number")} />
                  </FormField>
                  <FormField label="Payment Currency" error={profileErrors.payment_currency?.message}>
                    <input type="text" className={inputCls()} {...registerProfile("payment_currency")} />
                  </FormField>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="Delivery Company Name *" error={profileErrors.delivery_company_name?.message}>
                    <input type="text" className={inputCls(!!profileErrors.delivery_company_name)} {...registerProfile("delivery_company_name")} />
                  </FormField>
                  <FormField label="c/o Delivery Company Name *" error={profileErrors.co_delivery_company_name?.message}>
                    <input type="text" className={inputCls(!!profileErrors.co_delivery_company_name)} {...registerProfile("co_delivery_company_name")} />
                  </FormField>
                </div>
              </Accordion>

              {/* Accordion 2: Address & Primary Contact Info */}
              <Accordion icon={MapPin} title="2. Address & Primary Contact Info" open={openSections.address} onToggle={() => toggleSection("address")}>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <FormField label="Street Address *" error={profileErrors.delivery_company_address?.message}>
                      <input type="text" className={inputCls(!!profileErrors.delivery_company_address)} {...registerProfile("delivery_company_address")} />
                    </FormField>
                  </div>
                  <FormField label="Zip Code *" error={profileErrors.zip_code_1?.message}>
                    <input type="text" className={inputCls(!!profileErrors.zip_code_1)} {...registerProfile("zip_code_1")} />
                  </FormField>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <FormField label="City *" error={profileErrors.city_1?.message}>
                    <input type="text" className={inputCls(!!profileErrors.city_1)} {...registerProfile("city_1")} />
                  </FormField>
                  <FormField label="State *" error={profileErrors.state_1?.message}>
                    <input type="text" className={inputCls(!!profileErrors.state_1)} {...registerProfile("state_1")} />
                  </FormField>
                  <FormField label="County" error={profileErrors.county_1?.message}>
                    <input type="text" className={inputCls()} {...registerProfile("county_1")} />
                  </FormField>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <FormField label="HQ Telephone *" error={profileErrors.phone_1?.message}>
                    <input type="text" className={inputCls(!!profileErrors.phone_1)} {...registerProfile("phone_1")} />
                  </FormField>
                  <FormField label="Mobile Phone Number *" error={profileErrors.mobile_phone_1?.message}>
                    <input type="text" className={inputCls(!!profileErrors.mobile_phone_1)} {...registerProfile("mobile_phone_1")} />
                  </FormField>
                  <FormField label="Fax Number" error={profileErrors.fax_1?.message}>
                    <input type="text" className={inputCls()} {...registerProfile("fax_1")} />
                  </FormField>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <FormField label="Title" error={profileErrors.contact_title_1?.message}>
                    <input type="text" className={inputCls()} placeholder="Mr., Ms." {...registerProfile("contact_title_1")} />
                  </FormField>
                  <FormField label="Contact First Name *" error={profileErrors.contact_first_name_1?.message}>
                    <input type="text" className={inputCls(!!profileErrors.contact_first_name_1)} {...registerProfile("contact_first_name_1")} />
                  </FormField>
                  <FormField label="Contact Last Name *" error={profileErrors.contact_last_name_1?.message}>
                    <input type="text" className={inputCls(!!profileErrors.contact_last_name_1)} {...registerProfile("contact_last_name_1")} />
                  </FormField>
                  <FormField label="Position" error={profileErrors.position_1?.message}>
                    <input type="text" className={inputCls()} placeholder="Manager" {...registerProfile("position_1")} />
                  </FormField>
                </div>
                <FormField label="Administrative Email(s) *" error={profileErrors.email_address?.message}>
                  <input type="text" className={inputCls(!!profileErrors.email_address)} {...registerProfile("email_address")} />
                </FormField>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <FormField label="Office Hours" error={profileErrors.office_hours?.message}>
                    <input type="text" className={inputCls()} placeholder="e.g. 8:00 AM - 5:00 PM" {...registerProfile("office_hours")} />
                  </FormField>
                  <FormField label="After Hours Contact" error={profileErrors.after_hours_contact?.message}>
                    <input type="text" className={inputCls()} {...registerProfile("after_hours_contact")} />
                  </FormField>
                  <FormField label="After Hours Phone" error={profileErrors.after_hours_phone?.message}>
                    <input type="text" className={inputCls()} {...registerProfile("after_hours_phone")} />
                  </FormField>
                </div>
              </Accordion>

              {/* Accordion 3: Secondary Representative & Service Details */}
              <Accordion icon={UserCheck} title="3. Secondary Representative & Service" open={openSections.officer} onToggle={() => toggleSection("officer")}>
                <p className="text-[10px] font-bold uppercase tracking-wider text-primary mb-1">Secondary Contact / Principal Officer</p>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <FormField label="Officer Title *" error={profileErrors.contact_title_2?.message}>
                    <input type="text" className={inputCls(!!profileErrors.contact_title_2)} placeholder="Mr., Ms." {...registerProfile("contact_title_2")} />
                  </FormField>
                  <FormField label="Officer First Name *" error={profileErrors.contact_first_name_2?.message}>
                    <input type="text" className={inputCls(!!profileErrors.contact_first_name_2)} {...registerProfile("contact_first_name_2")} />
                  </FormField>
                  <FormField label="Officer Last Name *" error={profileErrors.contact_last_name_2?.message}>
                    <input type="text" className={inputCls(!!profileErrors.contact_last_name_2)} {...registerProfile("contact_last_name_2")} />
                  </FormField>
                  <FormField label="Officer Position *" error={profileErrors.position_2?.message}>
                    <input type="text" className={inputCls(!!profileErrors.position_2)} placeholder="Principal Officer" {...registerProfile("position_2")} />
                  </FormField>
                </div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mt-3 mb-1">Secondary Delivery Service (Optional)</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="Delivery Service Name" error={profileErrors.delivery_service_name?.message}>
                    <input type="text" className={inputCls()} {...registerProfile("delivery_service_name")} />
                  </FormField>
                  <FormField label="c/o Delivery Service Name" error={profileErrors.co_delivery_service_name?.message}>
                    <input type="text" className={inputCls()} {...registerProfile("co_delivery_service_name")} />
                  </FormField>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <FormField label="Service Address" error={profileErrors.delivery_service_address?.message}>
                      <input type="text" className={inputCls()} {...registerProfile("delivery_service_address")} />
                    </FormField>
                  </div>
                  <FormField label="Service Zip Code" error={profileErrors.zip_code_2?.message}>
                    <input type="text" className={inputCls()} {...registerProfile("zip_code_2")} />
                  </FormField>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <FormField label="Service City" error={profileErrors.city_2?.message}>
                    <input type="text" className={inputCls()} {...registerProfile("city_2")} />
                  </FormField>
                  <FormField label="Service State" error={profileErrors.state_2?.message}>
                    <input type="text" className={inputCls()} {...registerProfile("state_2")} />
                  </FormField>
                  <FormField label="Service Phone" error={profileErrors.phone_2?.message}>
                    <input type="text" className={inputCls()} {...registerProfile("phone_2")} />
                  </FormField>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="Service Fax" error={profileErrors.fax_2?.message}>
                    <input type="text" className={inputCls()} {...registerProfile("fax_2")} />
                  </FormField>
                  <FormField label="Service Mobile" error={profileErrors.mobile_phone_2?.message}>
                    <input type="text" className={inputCls()} {...registerProfile("mobile_phone_2")} />
                  </FormField>
                </div>
              </Accordion>

              {/* Accordion 4: Operational Settings & Classifications */}
              <Accordion icon={Sliders} title="4. Operational Settings & Status" open={openSections.operations} onToggle={() => toggleSection("operations")}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                  {[
                    { name: "fuel_adjustment_applicable", label: "Fuel Adjustment Applicable?" },
                    { name: "accept_scan", label: "Accept Scan?" },
                    { name: "receive_dispatch_center_scan", label: "Receive Dispatch Center Scan?" },
                    { name: "leave_dispatch_center_scan", label: "Leave Dispatch Center Scan?" },
                    { name: "minority_mbe", label: "Minority Owned Business (MBE)?" },
                    { name: "small_owned_sba", label: "Small Owned Business (SBA)?" },
                    { name: "woman_owned_wbe", label: "Woman Owned Business (WBE)?" },
                    { name: "veteran_owned_vosb: veteran_owned_vosb", label: "Veteran Owned Business (VOSB)?", dbName: "veteran_owned_vosb" },
                    { name: "disabled_veteran_dvbe: disabled_veteran_dvbe", label: "Disabled Veteran Owned (DVBE)?", dbName: "disabled_veteran_dvbe" },
                  ].map(({ name, label, dbName }) => {
                    const fieldName = (dbName || name) as keyof EditProfileFormValues;
                    return (
                      <div key={name} className="flex items-center justify-between p-2.5 rounded-xl border border-border bg-muted/20">
                        <span className="text-[12px] font-medium text-foreground">{label}</span>
                        <div className="flex gap-2 flex-shrink-0">
                          {["Yes", "No"].map((option) => (
                            <label
                              key={option}
                              className={`px-3 py-1.5 text-[11px] font-bold border rounded-lg cursor-pointer transition-all ${
                                watchProfile(fieldName) === option
                                  ? "bg-primary border-primary text-primary-foreground shadow"
                                  : "bg-card border-border hover:bg-muted text-muted-foreground"
                              }`}
                            >
                              <input type="radio" value={option} className="hidden" {...registerProfile(fieldName)} />
                              {option}
                            </label>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Accordion>

              {/* Accordion 5: Extra Corporate Records & Comments */}
              <Accordion icon={FileText} title="5. Extra Corporate Records & Comments" open={openSections.extra} onToggle={() => toggleSection("extra")}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="Year Established" error={profileErrors.year_company_established?.message}>
                    <input type="text" className={inputCls()} placeholder="e.g. 2008" {...registerProfile("year_company_established")} />
                  </FormField>
                  <FormField label="Year Incorporated" error={profileErrors.year_company_incorporated?.message}>
                    <input type="text" className={inputCls()} placeholder="e.g. 2010" {...registerProfile("year_company_incorporated")} />
                  </FormField>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <FormField label="Formula For Fuel Adjustment" error={profileErrors.formula_for_fuel_adjustment?.message}>
                      <input type="text" className={inputCls()} placeholder="Formula string" {...registerProfile("formula_for_fuel_adjustment")} />
                    </FormField>
                  </div>
                  <FormField label="Fuel Base Rate" error={profileErrors.fuel_base?.message}>
                    <input type="text" className={inputCls()} placeholder="e.g. 1.10" {...registerProfile("fuel_base")} />
                  </FormField>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <FormField label="Fuel Current Rate" error={profileErrors.fuel_current?.message}>
                    <input type="text" className={inputCls()} placeholder="e.g. 1.25" {...registerProfile("fuel_current")} />
                  </FormField>
                  <FormField label="Date of Incorporation" error={profileErrors.date_of_incorporation?.message}>
                    <input type="text" className={inputCls()} placeholder="MM/DD/YYYY" {...registerProfile("date_of_incorporation")} />
                  </FormField>
                  <FormField label="State of Incorporation" error={profileErrors.state_of_incorporation?.message}>
                    <input type="text" className={inputCls()} placeholder="GA" {...registerProfile("state_of_incorporation")} />
                  </FormField>
                </div>
                <FormField label="Comments / Internal Logs *" error={profileErrors.comments?.message}>
                  <textarea rows={4} className={`${inputCls(!!profileErrors.comments)} resize-none`} placeholder="Enter operational notes here..." {...registerProfile("comments")} />
                </FormField>
              </Accordion>

              {/* Form submit/reset action buttons */}
              <div className="flex justify-end gap-3 mt-2 border-t border-border pt-4">
                <button
                  type="button"
                  onClick={() => {
                    resetProfileForm();
                    setTempLogoUrl("");
                    setIsEditingProfile(false);
                    showToast("Profile edits discarded.");
                  }}
                  className="px-4 py-2.5 border border-border-strong rounded-xl text-[12px] font-semibold text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-all cursor-pointer"
                >
                  Discard Changes
                </button>
                <button
                  type="submit"
                  disabled={updateProfileMutation.isPending}
                  className="px-5 py-2.5 bg-primary hover:bg-primary-hover text-primary-foreground rounded-xl text-[12px] font-bold transition-all shadow hover:shadow-md disabled:opacity-50 flex items-center gap-1.5 cursor-pointer"
                >
                  {updateProfileMutation.isPending && (
                    <div className="w-3.5 h-3.5 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" />
                  )}
                  Save Changes
                </button>
              </div>

            </form>
          ) : (
            /* ── Static View Panel ── */
            <div className="flex flex-col gap-6 bg-muted/15 p-5 rounded-2xl border border-border/60">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-3">Brand Identity</p>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl border border-border bg-white flex items-center justify-center p-1 relative overflow-hidden flex-shrink-0">
                      {profile.logo_url ? (
                        <img src={profile.logo_url} alt="Logo" className="w-full h-full object-contain p-0.5" />
                      ) : (
                        <Building2 className="w-6 h-6 text-muted-foreground" />
                      )}
                    </div>
                    <div>
                      <p className="text-[13px] font-bold">{profile.delivery_company_name}</p>
                      <p className="text-[11px] text-muted-foreground">PL Vendor: {profile.pl_vendor_number}</p>
                      {profile.payment_currency && <p className="text-[10px] text-primary font-semibold mt-0.5">Currency: {profile.payment_currency}</p>}
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-3">Primary Representative</p>
                  <p className="text-[13px] font-bold">{profile.contact_title_1} {profile.contact_first_name_1} {profile.contact_last_name_1}</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">{profile.position_1 || "Corporate Contact"}</p>
                  <p className="text-[11px] text-muted-foreground truncate">{profile.email_address}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-5 border-t border-border/80">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2">Primary Address</p>
                  <div className="text-[11px] text-muted-foreground flex flex-col leading-relaxed">
                    <span>{profile.delivery_company_address}</span>
                    <span>{profile.city_1}, {profile.state_1} {profile.zip_code_1}</span>
                    {profile.county_1 && <span>County: {profile.county_1}</span>}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2">HQ Telephones</p>
                  <div className="text-[11px] text-muted-foreground flex flex-col leading-relaxed">
                    <span>HQ: {profile.phone_1}</span>
                    <span>Mobile: {profile.mobile_phone_1}</span>
                    {profile.fax_1 && <span>Fax: {profile.fax_1}</span>}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2">Secondary Officer</p>
                  <div className="text-[11px] text-muted-foreground flex flex-col leading-relaxed">
                    <span>{profile.contact_title_2} {profile.contact_first_name_2} {profile.contact_last_name_2}</span>
                    <span className="font-semibold text-primary">{profile.position_2}</span>
                  </div>
                </div>
              </div>

              {profile.comments && (
                <div className="pt-5 border-t border-border/80">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2.5">Corporate Logs / Notes</p>
                  <pre className="text-[11.5px] text-muted-foreground font-mono leading-relaxed whitespace-pre-wrap bg-card border border-border/80 p-4 rounded-xl shadow-inner">
                    {profile.comments}
                  </pre>
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </PortalLayout>
  );
}
