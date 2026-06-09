"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import PortalLayout from "@/components/ui/PortalLayout";
import {
  User, MapPin, Plane, Tag, Hash,
  ArrowRight, ArrowLeft, Check, Info,
  Phone, Mail, Barcode, CircleCheck,
  MessageCircle, ShieldCheck,
} from "lucide-react";

/* ─────────────────────────────────────────
   SCHEMA
 ───────────────────────────────────────── */
const schema = z.object({
  firstName:            z.string().min(1, "Required"),
  lastName:             z.string().min(1, "Required"),
  emailAddress:         z.string().email("Enter a valid email"),
  mobilePhone:          z.string().min(7, "Required"),
  localPhone:           z.string().optional(),
  permanentPhone:       z.string().optional(),
  addressLine1:         z.string().min(1, "Required"),
  city:                 z.string().min(1, "Required"),
  state:                z.string().min(1, "Required"),
  zipCode:              z.string().min(1, "Required"),
  country:              z.string().min(1, "Required"),
  airportCode:          z.string().min(2, "Required").max(5),
  airlineCode:          z.string().min(1, "Required").max(5),
  claimReferenceNumber: z.string().min(1, "Required"),
  deliveryRemarks:      z.string().optional(),
  tagID:                z.string().optional(),
  colorCode:            z.string().optional(),
  typeCode:             z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

type StepFieldKey = keyof FormValues;
const stepFields: Record<number, StepFieldKey[]> = {
  1: ["firstName", "lastName", "emailAddress", "mobilePhone"],
  2: ["addressLine1", "city", "state", "zipCode", "country"],
  3: ["airportCode", "airlineCode", "claimReferenceNumber"],
  4: [],
};

/* ─────────────────────────────────────────
   STEP CONFIG
 ───────────────────────────────────────── */
const STEPS = [
  { n: 1, label: "Recipient",         title: "Recipient information",  sub: "Contact details for the package recipient",       Icon: User    },
  { n: 2, label: "Delivery address",  title: "Delivery address",       sub: "Physical destination for courier handoff",        Icon: MapPin  },
  { n: 3, label: "Flight & claim",    title: "Flight & claim details", sub: "Origin flight and airline baggage reference",     Icon: Plane   },
  { n: 4, label: "Package ID",        title: "Package identification", sub: "Optional physical bag identifiers & order review",Icon: Tag     },
];

/* ─────────────────────────────────────────
   UI HELPERS
 ───────────────────────────────────────── */
const inp = (err?: boolean) =>
  `w-full px-3 py-2 rounded-lg border bg-muted/60 text-[13px] text-foreground input-focus placeholder:text-muted-foreground/40 ${
    err ? "border-destructive" : "border-border-strong"
  }`;
const inpIcon = (err?: boolean) => `${inp(err)} pl-8`;

function F({
  label, required, hint, error, children,
}: {
  label: string; required?: boolean; hint?: string; error?: string; children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium text-muted-foreground">
          {label}{required && <span className="text-destructive ml-0.5">*</span>}
        </span>
        {hint && <span className="text-[10px] text-muted-foreground/50">{hint}</span>}
      </div>
      {children}
      {error && (
        <span className="text-[10px] text-destructive flex items-center gap-1">
          <Info className="w-3 h-3 flex-shrink-0" />{error}
        </span>
      )}
    </div>
  );
}

function InsetBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="bg-muted/40 border border-border rounded-xl p-4 flex flex-col gap-4">
      <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest">{label}</p>
      {children}
    </div>
  );
}

function Banner({ color, icon: Icon, children }: { color: "blue" | "amber"; icon: React.ElementType; children: React.ReactNode }) {
  const cls = color === "blue"
    ? "bg-[var(--blue-bg)] border-[var(--blue-border)] text-[var(--blue-text)]"
    : "bg-[var(--amber-bg)] border-[var(--amber-border)] text-[var(--amber-text)]";
  return (
    <div className={`flex items-start gap-2.5 p-3 rounded-lg border text-[12px] leading-relaxed ${cls}`}>
      <Icon className="w-4 h-4 flex-shrink-0 mt-0.5" />
      <span>{children}</span>
    </div>
  );
}

function SideStep({
  n, label, status, onClick,
}: { n: number; label: string; status: "active" | "done" | "future"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left w-full transition-all border ${
        status === "active"
          ? "bg-card border-border-strong"
          : status === "done"
          ? "border-transparent hover:bg-muted/40"
          : "border-transparent hover:bg-muted/30"
      }`}
    >
      <div
        className={`w-6 h-6 rounded-full border flex items-center justify-center text-[11px] font-medium flex-shrink-0 transition-all ${
          status === "active"
            ? "bg-primary border-primary text-primary-foreground"
            : status === "done"
            ? "bg-[var(--blue-bg)] border-[var(--blue-border)] text-[var(--blue-text)]"
            : "border-border-strong text-muted-foreground/40"
        }`}
      >
        {status === "done" ? <Check className="w-3 h-3 stroke-[2.5]" /> : n}
      </div>
      <span
        className={`text-[12px] font-medium transition-colors ${
          status === "active"
            ? "text-foreground"
            : status === "done"
            ? "text-[var(--blue-text)]"
            : "text-muted-foreground/40"
        }`}
      >
        {label}
      </span>
    </button>
  );
}

/* ─────────────────────────────────────────
   PAGE
 ───────────────────────────────────────── */
export default function CreateOrderPage() {
  const [step, setStep]         = useState(1);
  const [maxStep, setMaxStep]   = useState(1);
  const [submitting, setSubmit] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register, handleSubmit, trigger, getValues,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: {
      firstName: "", lastName: "", emailAddress: "", mobilePhone: "",
      localPhone: "", permanentPhone: "", addressLine1: "", city: "",
      state: "", zipCode: "", country: "US", airportCode: "",
      airlineCode: "", claimReferenceNumber: "", deliveryRemarks: "",
      tagID: "", colorCode: "", typeCode: "",
    },
  });

  const next = async () => {
    const ok = await trigger(stepFields[step]);
    if (ok && step < 4) {
      const nextStep = step + 1;
      setStep(nextStep);
      if (nextStep > maxStep) {
        setMaxStep(nextStep);
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  const prev = () => { if (step > 1) { setStep(s => s - 1); window.scrollTo({ top: 0, behavior: "smooth" }); } };

  const onSubmit = async (_: FormValues) => {
    setSubmit(true);
    await new Promise(r => setTimeout(r, 1400));
    setIsSubmitted(true);
    setSubmit(false);
  };

  const onInvalid = (formErrors: import("react-hook-form").FieldErrors<FormValues>) => {
    const errorFields = Object.keys(formErrors) as StepFieldKey[];
    if (errorFields.length > 0) {
      const firstErrorField = errorFields[0];
      for (const [stepNum, fields] of Object.entries(stepFields)) {
        if (fields.includes(firstErrorField)) {
          setStep(Number(stepNum));
          window.scrollTo({ top: 0, behavior: "smooth" });
          break;
        }
      }
    }
  };

  const stepStatus = (n: number) =>
    n < step ? "done" : n === step ? "active" : "future";

  /* ── Success ── */
  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="max-w-sm w-full bg-card border border-[var(--green-border)] rounded-2xl p-10 text-center shadow-sm flex flex-col items-center gap-5 animate-[fadeInUp_0.35s_ease]">
          <div className="w-14 h-14 rounded-full bg-[var(--green-bg)] border border-[var(--green-border)] flex items-center justify-center">
            <CircleCheck className="w-7 h-7 text-[var(--green-text)]" />
          </div>
          <div>
            <p className="text-[10px] font-medium text-[var(--green-text)] uppercase tracking-widest mb-2">Order created</p>
            <h2 className="text-[20px] font-bold tracking-tight mb-2">Delivery order submitted</h2>
            <p className="text-[12px] text-muted-foreground leading-relaxed">
              Your order has been received. A BDO reference will be generated by Supabase and made visible to the dispatch team.
            </p>
          </div>
          <div className="flex gap-2.5 w-full">
            <button
              onClick={() => { setIsSubmitted(false); setStep(1); setMaxStep(1); }}
              className="flex-1 bg-primary hover:bg-primary-hover text-primary-foreground py-2.5 rounded-xl text-[12px] font-semibold transition-all cursor-pointer"
            >
              New order
            </button>
            <button
              onClick={() => (window.location.href = "/dashboard")}
              className="flex-1 border border-border-strong text-foreground py-2.5 rounded-xl text-[12px] font-semibold hover:bg-muted/50 transition-all cursor-pointer"
            >
              Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <PortalLayout activeNavItemId="create-order" title="Create Order">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:grid md:grid-cols-[196px_1fr] gap-6 items-start">
          
          {/* Stepper indicator */}
          <div className="flex md:flex flex-row md:flex-col gap-1.5 md:gap-1 w-full md:w-auto overflow-x-auto md:overflow-visible sticky top-0 md:top-5 bg-background md:bg-transparent py-3 md:py-0 z-10 md:z-auto border-b md:border-b-0 border-border">
            {STEPS.map(({ n, label }) => (
              <React.Fragment key={n}>
                <div className="flex-1 md:flex-initial min-w-[120px] md:min-w-0">
                  <SideStep
                    n={n}
                    label={label}
                    status={stepStatus(n)}
                    onClick={() => { if (n <= maxStep) setStep(n); }}
                  />
                </div>
              </React.Fragment>
            ))}
          </div>

          {/* Form card wrapper */}
          <form onSubmit={handleSubmit(onSubmit, onInvalid)} className="w-full">
            <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
              
              {/* Step Card header */}
              {(() => {
                const s = STEPS[step - 1];
                return (
                  <div className="flex items-center gap-3 px-5 py-4 border-b border-border bg-muted/20">
                    <div className="w-8 h-8 rounded-lg bg-[var(--blue-bg)] border border-[var(--blue-border)] flex items-center justify-center text-[var(--blue-text)] flex-shrink-0">
                      <s.Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className="text-[14px] font-semibold tracking-tight">{s.title}</h2>
                      <p className="text-[11px] text-muted-foreground mt-0.5">{s.sub}</p>
                    </div>
                    <div className="ml-auto md:hidden">
                      <span className="text-[11px] font-medium text-muted-foreground">{step}/{STEPS.length}</span>
                    </div>
                  </div>
                );
              })()}

              {/* Wizard Content Body */}
              <div className="p-5 flex flex-col gap-4">

                {/* Step 1: Recipient */}
                {step === 1 && (
                  <>
                    <Banner color="blue" icon={Info}>
                      Enter the details of the person receiving the delivered baggage. Their mobile will receive automated SMS delivery updates.
                    </Banner>
                    <div className="grid grid-cols-2 gap-3">
                      <F label="First name" required error={errors.firstName?.message}>
                        <div className="relative">
                          <User className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground/40 pointer-events-none" />
                          <input className={inpIcon(!!errors.firstName)} type="text" placeholder="Sandra" {...register("firstName")} />
                        </div>
                      </F>
                      <F label="Last name" required error={errors.lastName?.message}>
                        <input className={inp(!!errors.lastName)} type="text" placeholder="Aguero" {...register("lastName")} />
                      </F>
                    </div>
                    <F label="Email address" required hint="Delivery notifications" error={errors.emailAddress?.message}>
                      <div className="relative">
                        <Mail className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground/40 pointer-events-none" />
                        <input className={inpIcon(!!errors.emailAddress)} type="email" placeholder="aguero.sandy@gmail.com" {...register("emailAddress")} />
                      </div>
                    </F>
                    <div className="grid grid-cols-3 gap-3">
                      <F label="Mobile" required hint="SMS updates" error={errors.mobilePhone?.message}>
                        <div className="relative">
                          <Phone className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground/40 pointer-events-none" />
                          <input className={inpIcon(!!errors.mobilePhone)} type="tel" placeholder="6784643177" {...register("mobilePhone")} />
                        </div>
                      </F>
                      <F label="Local phone">
                        <div className="relative">
                          <Phone className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground/40 pointer-events-none" />
                          <input className={inpIcon()} type="tel" placeholder="Local" {...register("localPhone")} />
                        </div>
                      </F>
                      <F label="Alt. phone">
                        <div className="relative">
                          <Phone className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground/40 pointer-events-none" />
                          <input className={inpIcon()} type="tel" placeholder="Alternate" {...register("permanentPhone")} />
                        </div>
                      </F>
                    </div>
                  </>
                )}

                {/* Step 2: Address */}
                {step === 2 && (
                  <>
                    <Banner color="blue" icon={MapPin}>
                      Enter the physical delivery destination — the address where the courier will hand off the package.
                    </Banner>
                    <F label="Street address" required error={errors.addressLine1?.message}>
                      <div className="relative">
                        <MapPin className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground/40 pointer-events-none" />
                        <input className={inpIcon(!!errors.addressLine1)} type="text" placeholder="2965 Riverbend Drive" {...register("addressLine1")} />
                      </div>
                    </F>
                    <div className="grid grid-cols-4 gap-3">
                      <div className="col-span-2">
                        <F label="City" required error={errors.city?.message}>
                          <input className={inp(!!errors.city)} type="text" placeholder="Snellville" {...register("city")} />
                        </F>
                      </div>
                      <F label="State" required error={errors.state?.message}>
                        <input className={inp(!!errors.state)} type="text" placeholder="GA" {...register("state")} />
                      </F>
                      <F label="Zip" required error={errors.zipCode?.message}>
                        <input className={inp(!!errors.zipCode)} type="text" placeholder="30078" {...register("zipCode")} />
                      </F>
                    </div>
                    <F label="Country" required error={errors.country?.message}>
                      <select className={inp(!!errors.country)} {...register("country")}>
                        <option value="US">United States (US)</option>
                        <option value="CA">Canada (CA)</option>
                        <option value="GB">United Kingdom (GB)</option>
                        <option value="NG">Nigeria (NG)</option>
                        <option value="GH">Ghana (GH)</option>
                        <option value="JM">Jamaica (JM)</option>
                        <option value="TT">Trinidad &amp; Tobago (TT)</option>
                        <option value="BB">Barbados (BB)</option>
                        <option value="BS">Bahamas (BS)</option>
                      </select>
                    </F>
                  </>
                )}

                {/* Step 3: Flight & Claim */}
                {step === 3 && (
                  <>
                    <Banner color="amber" icon={Plane}>
                      Enter the inbound flight origin and the airline&apos;s issued claim reference for cross-system baggage lookup.
                    </Banner>
                    <InsetBlock label="Flight origin">
                      <div className="grid grid-cols-2 gap-3">
                        <F label="Airport code" required hint="e.g. ATL, JFK" error={errors.airportCode?.message}>
                          <div className="relative">
                            <Plane className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground/40 pointer-events-none" />
                            <input
                              className={`${inpIcon(!!errors.airportCode)} font-mono uppercase text-[12px]`}
                              type="text" placeholder="ATL" maxLength={5}
                              {...register("airportCode", { onChange: e => e.target.value = e.target.value.toUpperCase() })}
                            />
                          </div>
                        </F>
                        <F label="Airline code" required hint="e.g. B6, DL" error={errors.airlineCode?.message}>
                          <input
                            className={`${inp(!!errors.airlineCode)} font-mono uppercase text-[12px]`}
                            type="text" placeholder="B6" maxLength={5}
                            {...register("airlineCode", { onChange: e => e.target.value = e.target.value.toUpperCase() })}
                          />
                        </F>
                      </div>
                    </InsetBlock>
                    <InsetBlock label="Baggage claim">
                      <F label="Claim reference number" required hint="Airline's reference" error={errors.claimReferenceNumber?.message}>
                        <div className="relative">
                          <Hash className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground/40 pointer-events-none" />
                          <input
                            className={`${inpIcon(!!errors.claimReferenceNumber)} font-mono text-[12px]`}
                            type="text" placeholder="ATLB632365959"
                            {...register("claimReferenceNumber")}
                          />
                        </div>
                      </F>
                      <F label="Delivery remarks" hint="Passed to driver's app">
                        <div className="relative">
                          <MessageCircle className="absolute left-2.5 top-3 w-3.5 h-3.5 text-muted-foreground/40 pointer-events-none" />
                          <textarea
                            rows={2}
                            className={`${inpIcon()} resize-none`}
                            placeholder="e.g. CALL WHEN NEAR — gate code 4521"
                            {...register("deliveryRemarks")}
                          />
                        </div>
                      </F>
                    </InsetBlock>
                  </>
                )}

                {/* Step 4: Package ID + Review */}
                {step === 4 && (() => {
                  const values = getValues();
                  return (
                    <>
                      <div className="grid grid-cols-3 gap-3">
                        <F label="Tag / barcode ID" hint="Physical bag tag">
                          <div className="relative">
                            <Barcode className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground/40 pointer-events-none" />
                            <input className={`${inpIcon()} font-mono text-[12px]`} type="text" placeholder="0881545827" {...register("tagID")} />
                          </div>
                        </F>
                        <F label="Colour code" hint="e.g. GN, RD">
                          <input className={`${inp()} font-mono text-[12px] uppercase`} type="text" placeholder="GN" maxLength={4} {...register("colorCode")} />
                        </F>
                        <F label="Type code" hint="e.g. 22R">
                          <input className={`${inp()} font-mono text-[12px] uppercase`} type="text" placeholder="22R" maxLength={6} {...register("typeCode")} />
                        </F>
                      </div>

                      {/* Order review table */}
                      <div className="border-t border-border pt-4 mt-1">
                        <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest mb-3">Order review</p>
                        <div className="flex flex-col divide-y divide-border">
                          {[
                            { label: "Recipient",      value: `${values.firstName} ${values.lastName}` },
                            { label: "Email",          value: values.emailAddress },
                            { label: "Mobile",         value: values.mobilePhone },
                            { label: "Address",        value: [values.addressLine1, values.city, `${values.state} ${values.zipCode}`].filter(Boolean).join(", ") },
                            { label: "Flight origin",  value: `${values.airportCode} / ${values.airlineCode}`, mono: true },
                            { label: "Claim ref.",     value: values.claimReferenceNumber, mono: true },
                          ].map(({ label, value, mono }) => (
                            <div key={label} className="flex items-start gap-4 py-2.5">
                              <span className="text-[11px] font-medium text-muted-foreground w-28 flex-shrink-0">{label}</span>
                              <span className={`text-[12px] text-foreground ${mono ? "font-mono" : ""}`}>{value || "—"}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* System-generated strip */}
                      <div className="flex items-center gap-2.5 bg-[var(--blue-bg)] border border-[var(--blue-border)] rounded-lg px-4 py-3 text-[11px] text-[var(--blue-text)]">
                        <ShieldCheck className="w-4 h-4 flex-shrink-0" />
                        <span>
                          Auto-generated on submission:{" "}
                          {["BDO number", "created_at", "delivery_charges"].map(chip => (
                            <span key={chip} className="inline-flex items-center bg-[var(--blue-border)] rounded px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--blue-text)] mx-0.5">
                              {chip}
                            </span>
                          ))}
                        </span>
                      </div>
                    </>
                  );
                })()}

              </div>

              {/* Navigation footer */}
              <div className="flex items-center justify-between px-5 py-4 border-t border-border bg-muted/10">
                <button
                  type="button"
                  onClick={prev}
                  disabled={step === 1}
                  className="flex items-center gap-1.5 px-4 py-2 border border-border-strong rounded-xl text-[12px] font-medium text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-all disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back
                </button>

                <div className="flex items-center gap-1.5">
                  {STEPS.map(({ n }) => (
                    <div
                      key={n}
                      className={`h-1 rounded-full transition-all duration-300 ${
                        n === step ? "w-5 bg-primary" : n < step ? "w-1 bg-primary/30" : "w-1 bg-border-strong"
                      }`}
                    />
                  ))}
                </div>

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={next}
                    className="flex items-center gap-1.5 px-5 py-2 bg-primary hover:bg-primary-hover text-primary-foreground rounded-xl text-[12px] font-medium transition-all active:scale-[0.98] cursor-pointer"
                  >
                    Next
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex items-center gap-1.5 px-5 py-2 bg-[var(--green-text)] hover:opacity-90 text-white rounded-xl text-[12px] font-medium transition-all active:scale-[0.98] disabled:opacity-50 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <div className="w-3.5 h-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                        Submitting…
                      </>
                    ) : (
                      <>
                        <CircleCheck className="w-3.5 h-3.5" />
                        Submit order
                      </>
                    )}
                  </button>
                )}
              </div>

            </div>
          </form>

        </div>
      </div>
    </PortalLayout>
  );
}