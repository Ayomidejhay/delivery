// "use client";

// import React, { useState, useRef } from "react";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import * as z from "zod";
// import { useUpdateProfile, useLogout } from "@/hooks/use-company";
// import { useAuthRedirect } from "@/hooks/use-auth-redirect";
// import LoadingScreen from "@/components/ui/LoadingScreen";
// import {
//   Building2,
//   MapPin,
//   ShieldCheck,
//   UploadCloud,
//   FileImage,
//   LogOut,
//   ChevronRight,
//   ChevronLeft,
//   Check,
//   AlertCircle,
//   Briefcase,
//   Sliders,
//   FileText,
//   UserCheck,
// } from "lucide-react";
// import { CompanyProfile } from "@/context/mock-db";

// // Complete Multi-step Form Schema
// const completeProfileSchema = z.object({
//   // Step 1: Primary Company Profile
//   pl_vendor_number: z.string().min(1, "PL Vendor Number is required"),
//   delivery_company_name: z.string().min(1, "Delivery Company Name is required"),
//   co_delivery_company_name: z.string().min(1, "c/o Delivery Company Name is required"),
//   payment_currency: z.string().optional(),

//   // Step 2: Primary Address & Contact Info
//   delivery_company_address: z.string().min(1, "Company Address is required"),
//   zip_code_1: z.string().min(1, "Zip Code is required"),
//   city_1: z.string().min(1, "City is required"),
//   state_1: z.string().min(1, "State is required"),
//   county_1: z.string().optional(),
//   phone_1: z.string().min(1, "Phone Number is required"),
//   fax_1: z.string().optional(),
//   mobile_phone_1: z.string().min(1, "Mobile Phone is required"),
//   contact_title_1: z.string().optional(),
//   contact_first_name_1: z.string().min(1, "Contact First Name is required"),
//   contact_last_name_1: z.string().min(1, "Contact Last Name is required"),
//   position_1: z.string().optional(),
//   email_address: z.string().min(1, "Email Address is required"),
//   office_hours: z.string().optional(),
//   after_hours_contact: z.string().optional(),
//   after_hours_phone: z.string().optional(),

//   // Step 3: Secondary Service & Officer Details
//   delivery_service_name: z.string().optional(),
//   co_delivery_service_name: z.string().optional(),
//   delivery_service_address: z.string().optional(),
//   zip_code_2: z.string().optional(),
//   city_2: z.string().optional(),
//   state_2: z.string().optional(),
//   phone_2: z.string().optional(),
//   fax_2: z.string().optional(),
//   mobile_phone_2: z.string().optional(),
  
//   contact_title_2: z.string().min(1, "Officer Title is required"),
//   contact_first_name_2: z.string().min(1, "Officer First Name is required"),
//   contact_last_name_2: z.string().min(1, "Officer Last Name is required"),
//   position_2: z.string().min(1, "Officer Position is required"),

//   // Step 4: Operational Settings & Classifications (Radio toggles)
//   fuel_adjustment_applicable: z.enum(["Yes", "No"]),
//   accept_scan: z.enum(["Yes", "No"]),
//   receive_dispatch_center_scan: z.enum(["Yes", "No"]),
//   leave_dispatch_center_scan: z.enum(["Yes", "No"]),
//   minority_mbe: z.enum(["Yes", "No"]),
//   small_owned_sba: z.enum(["Yes", "No"]),
//   woman_owned_wbe: z.enum(["Yes", "No"]),
//   veteran_owned_vosb: z.enum(["Yes", "No"]),
//   disabled_veteran_dvbe: z.enum(["Yes", "No"]),

//   // Step 5: Additional Records & Comments
//   year_company_established: z.string().optional(),
//   year_company_incorporated: z.string().optional(),
//   formula_for_fuel_adjustment: z.string().optional(),
//   fuel_base: z.string().optional(),
//   fuel_current: z.string().optional(),
//   date_of_incorporation: z.string().optional(),
//   state_of_incorporation: z.string().optional(),
//   comments: z.string().min(1, "Comments / Details are required"),
// });

// type CompleteProfileFormValues = z.infer<typeof completeProfileSchema>;

// // Field names grouped by step for sub-validation checks
// const stepFields: { [key: number]: (keyof CompleteProfileFormValues)[] } = {
//   1: ["pl_vendor_number", "delivery_company_name", "co_delivery_company_name", "payment_currency"],
//   2: ["delivery_company_address", "zip_code_1", "city_1", "state_1", "county_1", "phone_1", "fax_1", "mobile_phone_1", "contact_title_1", "contact_first_name_1", "contact_last_name_1", "position_1", "email_address", "office_hours", "after_hours_contact", "after_hours_phone"],
//   3: ["delivery_service_name", "co_delivery_service_name", "delivery_service_address", "zip_code_2", "city_2", "state_2", "phone_2", "fax_2", "mobile_phone_2", "contact_title_2", "contact_first_name_2", "contact_last_name_2", "position_2"],
//   4: ["fuel_adjustment_applicable", "accept_scan", "receive_dispatch_center_scan", "leave_dispatch_center_scan", "minority_mbe", "small_owned_sba", "woman_owned_wbe", "veteran_owned_vosb", "disabled_veteran_dvbe"],
//   5: ["year_company_established", "year_company_incorporated", "formula_for_fuel_adjustment", "fuel_base", "fuel_current", "date_of_incorporation", "state_of_incorporation", "comments"],
// };

// export default function CompleteProfilePage() {
//   const { isAuthorized, isLoading } = useAuthRedirect();
//   const updateProfileMutation = useUpdateProfile();
//   const logoutMutation = useLogout();

//   // Wizard state control
//   const [currentStep, setCurrentStep] = useState<number>(1);
//   const totalSteps = 5;

//   // Logo upload state
//   const [logoUrl, setLogoUrl] = useState<string>("");
//   const [logoName, setLogoName] = useState<string>("");
//   const [isUploading, setIsUploading] = useState<boolean>(false);
//   const [uploadError, setUploadError] = useState<string>("");
//   const [isVerified, setIsVerified] = useState<boolean>(false);
//   const fileInputRef = useRef<HTMLInputElement>(null);

//   const {
//     register,
//     handleSubmit,
//     trigger,
//     formState: { errors },
//   } = useForm<CompleteProfileFormValues>({
//     resolver: zodResolver(completeProfileSchema),
//     mode: "onTouched",
//     defaultValues: {
//       pl_vendor_number: "9000454292",
//       delivery_company_name: "Couriers United LLC",
//       co_delivery_company_name: "Rawking Holdings International Inc.",
//       payment_currency: "",

//       delivery_company_address: "3716 Ale Circle",
//       zip_code_1: "30344",
//       city_1: "Atlanta",
//       state_1: "GA",
//       county_1: "",
//       phone_1: "(571)835-5685",
//       fax_1: "",
//       mobile_phone_1: "(678)949-6823",
//       contact_title_1: "",
//       contact_first_name_1: "Richard",
//       contact_last_name_1: "Wooten",
//       position_1: "",
//       email_address: "couriersunitedllc@gmail.com, Rwooten@atlouriersunited.com",
//       office_hours: "",
//       after_hours_contact: "",
//       after_hours_phone: "",

//       delivery_service_name: "",
//       co_delivery_service_name: "",
//       delivery_service_address: "",
//       zip_code_2: "",
//       city_2: "",
//       state_2: "",
//       phone_2: "",
//       fax_2: "",
//       mobile_phone_2: "",

//       contact_title_2: "Mr.",
//       contact_first_name_2: "Cortez",
//       contact_last_name_2: "Onofre",
//       position_2: "Principal Officer",

//       fuel_adjustment_applicable: "No",
//       accept_scan: "No",
//       receive_dispatch_center_scan: "No",
//       leave_dispatch_center_scan: "No",
//       minority_mbe: "Yes",
//       small_owned_sba: "Yes",
//       woman_owned_wbe: "No",
//       veteran_owned_vosb: "No",
//       disabled_veteran_dvbe: "No",

//       year_company_established: "",
//       year_company_incorporated: "",
//       formula_for_fuel_adjustment: "",
//       fuel_base: "",
//       fuel_current: "",
//       date_of_incorporation: "",
//       state_of_incorporation: "",
//       comments: "updated - 6/3/25\nJAX\nDispatch number - 571-541-0048\nMGR: Lecander Sterling \"LB\" (571) 835-5685 \"BSO only\"\n\nATL\nDispatch: (770) 686-1294\nMGR: Robert - 770-349-9066",
//     },
//   });

//   const handleNextStep = async () => {
//     // Validate fields for the current step before advancing
//     const fieldsToValidate = stepFields[currentStep];
//     const isStepValid = await trigger(fieldsToValidate);
    
//     if (isStepValid) {
//       if (currentStep < totalSteps) {
//         setCurrentStep((prev) => prev + 1);
//         window.scrollTo({ top: 0, behavior: "smooth" });
//       }
//     }
//   };

//   const handlePrevStep = () => {
//     if (currentStep > 1) {
//       setCurrentStep((prev) => prev - 1);
//       window.scrollTo({ top: 0, behavior: "smooth" });
//     }
//   };

//   const handleLogoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     if (!file.type.startsWith("image/")) {
//       setUploadError("Only image files are allowed.");
//       return;
//     }

//     if (file.size > 2 * 1024 * 1024) {
//       setUploadError("Image must be smaller than 2MB.");
//       return;
//     }

//     setUploadError("");
//     setIsUploading(true);

//     const reader = new FileReader();
//     reader.onloadend = () => {
//       setTimeout(() => {
//         setLogoUrl(reader.result as string);
//         setLogoName(file.name);
//         setIsUploading(false);
//       }, 1000);
//     };
//     reader.readAsDataURL(file);
//   };

//   const onSubmit = (data: CompleteProfileFormValues) => {
//     updateProfileMutation.mutate({
//       ...data,
//       logo_url: logoUrl,
//     } as unknown as Partial<CompanyProfile>);
//   };

//   if (isLoading) {
//     return <LoadingScreen />;
//   }

//   if (!isAuthorized) {
//     return <LoadingScreen />;
//   }

//   // Step information helper
//   const stepsMeta = [
//     { number: 1, label: "Company Profile", icon: Building2 },
//     { number: 2, label: "Contact & Address", icon: MapPin },
//     { number: 3, label: "Representative", icon: UserCheck },
//     { number: 4, label: "Classifications", icon: Sliders },
//     { number: 5, label: "Verify & Submit", icon: FileText },
//   ];

//   return (
//     <div className="min-h-screen bg-background text-foreground py-10 px-4 md:px-8 relative overflow-hidden transition-colors duration-200">
      
//       {/* Ambient background blur */}
//       <div className="absolute top-0 right-0 w-[30vw] h-[30vh] rounded-full bg-blue-500/5 blur-[100px] pointer-events-none"></div>
//       <div className="absolute bottom-0 left-0 w-[30vw] h-[30vh] rounded-full bg-blue-400/5 blur-[100px] pointer-events-none"></div>

//       <div className="max-w-4xl mx-auto relative z-10 flex flex-col gap-8">
        
//         {/* Header Bar */}
//         <div className="flex justify-between items-center pb-5 border-b border-border">
//           <div className="flex items-center gap-3">
//             <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 text-primary">
//               <Building2 className="w-5.5 h-5.5" />
//             </div>
//             <div>
//               <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Verification Checklist</span>
//               <h1 className="text-lg font-bold tracking-tight text-foreground -mt-0.5">
//                 Complete Corporate Profile
//               </h1>
//             </div>
//           </div>
          
//           <button
//             onClick={() => logoutMutation.mutate()}
//             className="flex items-center gap-1.5 px-4.5 py-2.5 border border-border rounded-xl text-xs font-bold hover:bg-muted/40 transition-all text-muted-foreground hover:text-foreground"
//           >
//             <LogOut className="w-4 h-4" />
//             <span>Sign Out</span>
//           </button>
//         </div>

//         {/* Wizard Progress Stepper Indicator */}
//         <div className="bg-card border border-border rounded-2xl p-5 md:p-6 shadow-sm">
          
//           {/* Progress bar */}
//           <div className="w-full bg-muted h-1.5 rounded-full overflow-hidden mb-6 relative">
//             <div
//               className="bg-primary h-full transition-all duration-300 ease-out"
//               style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
//             ></div>
//           </div>

//           {/* Step Nodes */}
//           <div className="grid grid-cols-5 gap-1.5 sm:gap-4 select-none">
//             {stepsMeta.map((step) => {
//               const StepIcon = step.icon;
//               const isCompleted = step.number < currentStep;
//               const isActive = step.number === currentStep;

//               return (
//                 <div key={step.number} className="flex flex-col items-center text-center gap-2 flex-1">
//                   <div
//                     className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center border transition-all ${
//                       isCompleted
//                         ? "bg-primary/10 border-primary text-primary"
//                         : isActive
//                         ? "bg-primary border-primary text-primary-foreground shadow-sm"
//                         : "bg-background border-border text-muted-foreground/60"
//                     }`}
//                   >
//                     {isCompleted ? (
//                       <Check className="w-4.5 h-4.5 sm:w-5 sm:h-5 stroke-[3]" />
//                     ) : (
//                       <StepIcon className="w-4 h-4 sm:w-5 sm:h-5" />
//                     )}
//                   </div>
//                   <span
//                     className={`hidden sm:inline text-xs font-bold transition-all ${
//                       isActive ? "text-foreground font-extrabold" : isCompleted ? "text-primary" : "text-muted-foreground/60"
//                     }`}
//                   >
//                     {step.label}
//                   </span>
//                   <span className="sm:hidden text-[10px] font-extrabold">Step {step.number}</span>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* Main Form container */}
//         <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
//           {updateProfileMutation.isError && (
//             <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-sm font-semibold text-destructive flex gap-2.5 items-center animate-fade-in-up">
//               <AlertCircle className="w-5 h-5 flex-shrink-0" />
//               <span>Failed to submit profile. Please review the inputs and try again.</span>
//             </div>
//           )}

//           <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm min-h-[400px] flex flex-col justify-between">
            
//             {/* STEP 1: PRIMARY COMPANY PROFILE */}
//             {currentStep === 1 && (
//               <div className="flex flex-col gap-6 animate-fade-in-up">
                
//                 <div>
//                   <h2 className="text-xl font-bold tracking-tight">Step 1: Primary Company Profile</h2>
//                   <p className="text-xs text-muted-foreground mt-0.5">Define core business registration and PL vendor details.</p>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-border/80">
                  
//                   {/* Logo uploader */}
//                   <div className="md:col-span-1 flex flex-col gap-4">
//                     <span className="text-xs font-bold uppercase text-foreground/80 tracking-wider">Company Brand Logo</span>
//                     <div
//                       onClick={() => fileInputRef.current?.click()}
//                       className="border-2 border-dashed border-border hover:border-primary/40 rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:bg-muted/10 bg-muted/20"
//                     >
//                       <input
//                         ref={fileInputRef}
//                         type="file"
//                         accept="image/*"
//                         className="hidden"
//                         onChange={handleLogoFileChange}
//                       />
//                       {isUploading ? (
//                         <div className="w-6 h-6 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
//                       ) : logoUrl ? (
//                         <div className="flex flex-col items-center gap-3 w-full">
//                           <div className="w-20 h-20 bg-white border border-border p-1 rounded-xl flex items-center justify-center overflow-hidden">
//                             <img src={logoUrl} alt="Logo" className="max-w-full max-h-full object-contain" />
//                           </div>
//                           <span className="text-[10px] text-primary font-bold truncate max-w-full bg-primary/10 px-2 py-0.5 rounded flex items-center gap-1">
//                             <FileImage className="w-3.5 h-3.5" /> {logoName}
//                           </span>
//                           <button
//                             type="button"
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               setLogoUrl("");
//                               setLogoName("");
//                             }}
//                             className="text-[10px] text-destructive hover:underline font-bold"
//                           >
//                             Remove Logo
//                           </button>
//                         </div>
//                       ) : (
//                         <div className="flex flex-col items-center gap-2 text-muted-foreground">
//                           <UploadCloud className="w-8 h-8" />
//                           <span className="text-xs font-bold">Upload Logo</span>
//                         </div>
//                       )}
//                     </div>
//                     {uploadError && <span className="text-xs text-destructive text-center">{uploadError}</span>}
//                   </div>

//                   {/* Primary fields */}
//                   <div className="md:col-span-2 flex flex-col gap-4">
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
//                       {/* PL Vendor Number */}
//                       <div className="flex flex-col gap-1.5">
//                         <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">PL Vendor Number <span className="text-destructive">*</span></label>
//                         <input
//                           type="text"
//                           className={`w-full px-4 py-3 rounded-xl border bg-input/50 text-sm outline-none transition-all ${
//                             errors.pl_vendor_number ? "border-destructive" : "border-border focus:border-primary focus:bg-background focus:ring-1 focus:ring-primary"
//                           }`}
//                           placeholder="e.g. 9000454292"
//                           {...register("pl_vendor_number")}
//                         />
//                         {errors.pl_vendor_number && <span className="text-xs text-destructive">{errors.pl_vendor_number.message}</span>}
//                       </div>

//                       {/* Payment Currency */}
//                       <div className="flex flex-col gap-1.5">
//                         <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">Payment Currency <span className="text-muted-foreground/60">(Optional)</span></label>
//                         <input
//                           type="text"
//                           className="w-full px-4 py-3 rounded-xl border border-border bg-input/50 text-sm outline-none transition-all focus:border-primary focus:bg-background focus:ring-1 focus:ring-primary"
//                           placeholder="USD, EUR, etc."
//                           {...register("payment_currency")}
//                         />
//                       </div>
//                     </div>

//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                       {/* Delivery Company Name */}
//                       <div className="flex flex-col gap-1.5">
//                         <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">Delivery Company Name <span className="text-destructive">*</span></label>
//                         <input
//                           type="text"
//                           className={`w-full px-4 py-3 rounded-xl border bg-input/50 text-sm outline-none transition-all ${
//                             errors.delivery_company_name ? "border-destructive" : "border-border focus:border-primary focus:bg-background focus:ring-1 focus:ring-primary"
//                           }`}
//                           placeholder="e.g. Couriers United LLC"
//                           {...register("delivery_company_name")}
//                         />
//                         {errors.delivery_company_name && <span className="text-xs text-destructive">{errors.delivery_company_name.message}</span>}
//                       </div>

//                       {/* c/o Delivery Company Name */}
//                       <div className="flex flex-col gap-1.5">
//                         <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">c/o Delivery Company Name <span className="text-destructive">*</span></label>
//                         <input
//                           type="text"
//                           className={`w-full px-4 py-3 rounded-xl border bg-input/50 text-sm outline-none transition-all ${
//                             errors.co_delivery_company_name ? "border-destructive" : "border-border focus:border-primary focus:bg-background focus:ring-1 focus:ring-primary"
//                           }`}
//                           placeholder="e.g. Rawking Holdings International Inc."
//                           {...register("co_delivery_company_name")}
//                         />
//                         {errors.co_delivery_company_name && <span className="text-xs text-destructive">{errors.co_delivery_company_name.message}</span>}
//                       </div>
//                     </div>



//                   </div>
//                 </div>

//               </div>
//             )}

//             {/* STEP 2: PRIMARY CONTACT & ADDRESS */}
//             {currentStep === 2 && (
//               <div className="flex flex-col gap-6 animate-fade-in-up">
                
//                 <div>
//                   <h2 className="text-xl font-bold tracking-tight">Step 2: Primary Address & Contact Information</h2>
//                   <p className="text-xs text-muted-foreground mt-0.5">Specify primary business headquarters address, emails, and phone routes.</p>
//                 </div>

//                 <div className="flex flex-col gap-4 pt-4 border-t border-border/80">
                  
//                   {/* Address Grid */}
//                   <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                     <div className="sm:col-span-2 flex flex-col gap-1.5">
//                       <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">Street Address <span className="text-destructive">*</span></label>
//                       <input
//                         type="text"
//                         className={`w-full px-4 py-3 rounded-xl border bg-input/50 text-sm outline-none transition-all ${
//                           errors.delivery_company_address ? "border-destructive" : "border-border focus:border-primary focus:bg-background focus:ring-1 focus:ring-primary"
//                         }`}
//                         placeholder="3716 Ale Circle"
//                         {...register("delivery_company_address")}
//                       />
//                       {errors.delivery_company_address && <span className="text-xs text-destructive">{errors.delivery_company_address.message}</span>}
//                     </div>

//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">Zip Code <span className="text-destructive">*</span></label>
//                       <input
//                         type="text"
//                         className={`w-full px-4 py-3 rounded-xl border bg-input/50 text-sm outline-none transition-all ${
//                           errors.zip_code_1 ? "border-destructive" : "border-border focus:border-primary focus:bg-background focus:ring-1 focus:ring-primary"
//                         }`}
//                         placeholder="30344"
//                         {...register("zip_code_1")}
//                       />
//                       {errors.zip_code_1 && <span className="text-xs text-destructive">{errors.zip_code_1.message}</span>}
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">City <span className="text-destructive">*</span></label>
//                       <input
//                         type="text"
//                         className={`w-full px-4 py-3 rounded-xl border bg-input/50 text-sm outline-none transition-all ${
//                           errors.city_1 ? "border-destructive" : "border-border focus:border-primary focus:bg-background focus:ring-1 focus:ring-primary"
//                         }`}
//                         placeholder="Atlanta"
//                         {...register("city_1")}
//                       />
//                       {errors.city_1 && <span className="text-xs text-destructive">{errors.city_1.message}</span>}
//                     </div>

//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">State <span className="text-destructive">*</span></label>
//                       <input
//                         type="text"
//                         className={`w-full px-4 py-3 rounded-xl border bg-input/50 text-sm outline-none transition-all ${
//                           errors.state_1 ? "border-destructive" : "border-border focus:border-primary focus:bg-background focus:ring-1 focus:ring-primary"
//                         }`}
//                         placeholder="GA"
//                         {...register("state_1")}
//                       />
//                       {errors.state_1 && <span className="text-xs text-destructive">{errors.state_1.message}</span>}
//                     </div>

//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">County <span className="text-muted-foreground/60">(Optional)</span></label>
//                       <input
//                         type="text"
//                         className="w-full px-4 py-3 rounded-xl border border-border bg-input/50 text-sm outline-none transition-all focus:border-primary focus:bg-background focus:ring-1 focus:ring-primary"
//                         placeholder="Fulton"
//                         {...register("county_1")}
//                       />
//                     </div>
//                   </div>

//                   {/* Phone & Fax Grid */}
//                   <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">Telephone Phone <span className="text-destructive">*</span></label>
//                       <input
//                         type="text"
//                         className={`w-full px-4 py-3 rounded-xl border bg-input/50 text-sm outline-none transition-all ${
//                           errors.phone_1 ? "border-destructive" : "border-border focus:border-primary focus:bg-background focus:ring-1 focus:ring-primary"
//                         }`}
//                         placeholder="(555) 555-5555"
//                         {...register("phone_1")}
//                       />
//                       {errors.phone_1 && <span className="text-xs text-destructive">{errors.phone_1.message}</span>}
//                     </div>

//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">Mobile Phone Number <span className="text-destructive">*</span></label>
//                       <input
//                         type="text"
//                         className={`w-full px-4 py-3 rounded-xl border bg-input/50 text-sm outline-none transition-all ${
//                           errors.mobile_phone_1 ? "border-destructive" : "border-border focus:border-primary focus:bg-background focus:ring-1 focus:ring-primary"
//                         }`}
//                         placeholder="(555) 555-5555"
//                         {...register("mobile_phone_1")}
//                       />
//                       {errors.mobile_phone_1 && <span className="text-xs text-destructive">{errors.mobile_phone_1.message}</span>}
//                     </div>

//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">Fax Number <span className="text-muted-foreground/60">(Optional)</span></label>
//                       <input
//                         type="text"
//                         className="w-full px-4 py-3 rounded-xl border border-border bg-input/50 text-sm outline-none transition-all focus:border-primary focus:bg-background focus:ring-1 focus:ring-primary"
//                         placeholder="(555) 555-5555"
//                         {...register("fax_1")}
//                       />
//                     </div>
//                   </div>

//                   {/* Contact Person Step 1 */}
//                   <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-border/40 pt-4 mt-1">
//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">Contact First Name <span className="text-destructive">*</span></label>
//                       <input
//                         type="text"
//                         className={`w-full px-4 py-3 rounded-xl border bg-input/50 text-sm outline-none transition-all ${
//                           errors.contact_first_name_1 ? "border-destructive" : "border-border focus:border-primary focus:bg-background focus:ring-1 focus:ring-primary"
//                         }`}
//                         placeholder="Richard"
//                         {...register("contact_first_name_1")}
//                       />
//                       {errors.contact_first_name_1 && <span className="text-xs text-destructive">{errors.contact_first_name_1.message}</span>}
//                     </div>

//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">Contact Last Name <span className="text-destructive">*</span></label>
//                       <input
//                         type="text"
//                         className={`w-full px-4 py-3 rounded-xl border bg-input/50 text-sm outline-none transition-all ${
//                           errors.contact_last_name_1 ? "border-destructive" : "border-border focus:border-primary focus:bg-background focus:ring-1 focus:ring-primary"
//                         }`}
//                         placeholder="Wooten"
//                         {...register("contact_last_name_1")}
//                       />
//                       {errors.contact_last_name_1 && <span className="text-xs text-destructive">{errors.contact_last_name_1.message}</span>}
//                     </div>

//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">Email Address(es) <span className="text-destructive">*</span></label>
//                       <input
//                         type="text"
//                         className={`w-full px-4 py-3 rounded-xl border bg-input/50 text-sm outline-none transition-all ${
//                           errors.email_address ? "border-destructive" : "border-border focus:border-primary focus:bg-background focus:ring-1 focus:ring-primary"
//                         }`}
//                         placeholder="email@company.com"
//                         {...register("email_address")}
//                       />
//                       {errors.email_address && <span className="text-xs text-destructive">{errors.email_address.message}</span>}
//                     </div>
//                   </div>

//                   {/* Optionals Leftover */}
//                   <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">Office Hours <span className="text-muted-foreground/60">(Optional)</span></label>
//                       <input
//                         type="text"
//                         className="w-full px-4 py-3 rounded-xl border border-border bg-input/50 text-sm outline-none transition-all focus:border-primary"
//                         placeholder="e.g. 8:00 AM - 5:00 PM"
//                         {...register("office_hours")}
//                       />
//                     </div>

//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">After Hours Contact <span className="text-muted-foreground/60">(Optional)</span></label>
//                       <input
//                         type="text"
//                         className="w-full px-4 py-3 rounded-xl border border-border bg-input/50 text-sm outline-none transition-all focus:border-primary"
//                         placeholder="Contact name"
//                         {...register("after_hours_contact")}
//                       />
//                     </div>

//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">After Hours Phone <span className="text-muted-foreground/60">(Optional)</span></label>
//                       <input
//                         type="text"
//                         className="w-full px-4 py-3 rounded-xl border border-border bg-input/50 text-sm outline-none transition-all focus:border-primary"
//                         placeholder="Telephone"
//                         {...register("after_hours_phone")}
//                       />
//                     </div>
//                   </div>

//                 </div>

//               </div>
//             )}

//             {/* STEP 3: SECONDARY SERVICE & REPRESENTATIVE */}
//             {currentStep === 3 && (
//               <div className="flex flex-col gap-6 animate-fade-in-up">
                
//                 <div>
//                   <h2 className="text-xl font-bold tracking-tight">Step 3: Secondary Representative & Service details</h2>
//                   <p className="text-xs text-muted-foreground mt-0.5">Define corporate officer credentials and secondary business location routing if applicable.</p>
//                 </div>

//                 <div className="flex flex-col gap-4 pt-4 border-t border-border/80">
                  
//                   {/* Section 2 Officers (Required) */}
//                   <h3 className="text-xs font-bold uppercase text-primary tracking-widest mt-1">Secondary Contact / Principal Officer</h3>
//                   <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                    
//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">Title <span className="text-destructive">*</span></label>
//                       <input
//                         type="text"
//                         className={`w-full px-4 py-3 rounded-xl border bg-input/50 text-sm outline-none transition-all ${
//                           errors.contact_title_2 ? "border-destructive" : "border-border focus:border-primary focus:bg-background focus:ring-1 focus:ring-primary"
//                         }`}
//                         placeholder="Mr., Ms., Dr."
//                         {...register("contact_title_2")}
//                       />
//                       {errors.contact_title_2 && <span className="text-xs text-destructive">{errors.contact_title_2.message}</span>}
//                     </div>

//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">First Name <span className="text-destructive">*</span></label>
//                       <input
//                         type="text"
//                         className={`w-full px-4 py-3 rounded-xl border bg-input/50 text-sm outline-none transition-all ${
//                           errors.contact_first_name_2 ? "border-destructive" : "border-border focus:border-primary focus:bg-background focus:ring-1 focus:ring-primary"
//                         }`}
//                         placeholder="Cortez"
//                         {...register("contact_first_name_2")}
//                       />
//                       {errors.contact_first_name_2 && <span className="text-xs text-destructive">{errors.contact_first_name_2.message}</span>}
//                     </div>

//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">Last Name <span className="text-destructive">*</span></label>
//                       <input
//                         type="text"
//                         className={`w-full px-4 py-3 rounded-xl border bg-input/50 text-sm outline-none transition-all ${
//                           errors.contact_last_name_2 ? "border-destructive" : "border-border focus:border-primary focus:bg-background focus:ring-1 focus:ring-primary"
//                         }`}
//                         placeholder="Onofre"
//                         {...register("contact_last_name_2")}
//                       />
//                       {errors.contact_last_name_2 && <span className="text-xs text-destructive">{errors.contact_last_name_2.message}</span>}
//                     </div>

//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">Position <span className="text-destructive">*</span></label>
//                       <input
//                         type="text"
//                         className={`w-full px-4 py-3 rounded-xl border bg-input/50 text-sm outline-none transition-all ${
//                           errors.position_2 ? "border-destructive" : "border-border focus:border-primary focus:bg-background focus:ring-1 focus:ring-primary"
//                         }`}
//                         placeholder="Principal Officer"
//                         {...register("position_2")}
//                       />
//                       {errors.position_2 && <span className="text-xs text-destructive">{errors.position_2.message}</span>}
//                     </div>
//                   </div>

//                   {/* Section 2 Deliver Service (Optional) */}
//                   <h3 className="text-xs font-bold uppercase text-muted-foreground tracking-widest mt-4">Secondary Delivery Service <span className="text-[10px] lowercase font-normal">(Optional)</span></h3>
                  
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">Delivery Service Name</label>
//                       <input
//                         type="text"
//                         className="w-full px-4 py-3 rounded-xl border border-border bg-input/50 text-sm outline-none transition-all focus:border-primary"
//                         placeholder="Service subname"
//                         {...register("delivery_service_name")}
//                       />
//                     </div>
//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">c/o Delivery Service Name</label>
//                       <input
//                         type="text"
//                         className="w-full px-4 py-3 rounded-xl border border-border bg-input/50 text-sm outline-none transition-all focus:border-primary"
//                         placeholder="c/o details"
//                         {...register("co_delivery_service_name")}
//                       />
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                     <div className="sm:col-span-2 flex flex-col gap-1.5">
//                       <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">Service Address</label>
//                       <input
//                         type="text"
//                         className="w-full px-4 py-3 rounded-xl border border-border bg-input/50 text-sm outline-none transition-all focus:border-primary"
//                         placeholder="Street"
//                         {...register("delivery_service_address")}
//                       />
//                     </div>
//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">Zip Code</label>
//                       <input
//                         type="text"
//                         className="w-full px-4 py-3 rounded-xl border border-border bg-input/50 text-sm outline-none transition-all focus:border-primary"
//                         placeholder="e.g. 30344"
//                         {...register("zip_code_2")}
//                       />
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">City</label>
//                       <input
//                         type="text"
//                         className="w-full px-4 py-3 rounded-xl border border-border bg-input/50 text-sm outline-none transition-all focus:border-primary"
//                         placeholder="City"
//                         {...register("city_2")}
//                       />
//                     </div>
//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">State</label>
//                       <input
//                         type="text"
//                         className="w-full px-4 py-3 rounded-xl border border-border bg-input/50 text-sm outline-none transition-all focus:border-primary"
//                         placeholder="State"
//                         {...register("state_2")}
//                       />
//                     </div>
//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-xs font-bold text-foreground/80 uppercase tracking-wide">Phone</label>
//                       <input
//                         type="text"
//                         className="w-full px-4 py-3 rounded-xl border border-border bg-input/50 text-sm outline-none transition-all focus:border-primary"
//                         placeholder="Telephone"
//                         {...register("phone_2")}
//                       />
//                     </div>
//                   </div>

//                 </div>

//               </div>
//             )}

//             {/* STEP 4: OPERATIONAL SETTINGS & CLASSIFICATIONS */}
//             {currentStep === 4 && (
//               <div className="flex flex-col gap-6 animate-fade-in-up">
                
//                 <div>
//                   <h2 className="text-xl font-bold tracking-tight">Step 4: Operational Settings & Classifications</h2>
//                   <p className="text-xs text-muted-foreground mt-0.5">Toggle fuel structures, dispatch scanning rules, and socio-economic certifications.</p>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 pt-4 border-t border-border/80">
                  
//                   {/* Left block - Operational scan switches */}
//                   <div className="flex flex-col gap-4 bg-muted/20 p-5 rounded-2xl border border-border/40">
//                     <h3 className="text-xs font-bold uppercase tracking-wider text-primary mb-2">Scanning & Adjustments</h3>
                    
//                     {/* Fuel Adjustment */}
//                     <div className="flex items-center justify-between py-2 border-b border-border/30">
//                       <div className="flex flex-col">
//                         <span className="text-sm font-semibold">Fuel Adjustment Applicable</span>
//                         <span className="text-[10px] text-muted-foreground">Apply dynamic pricing based on fuel benchmarks</span>
//                       </div>
//                       <div className="flex gap-2">
//                         {["Yes", "No"].map((opt) => (
//                           <label key={opt} className="cursor-pointer">
//                             <input
//                               type="radio"
//                               value={opt}
//                               className="sr-only peer"
//                               {...register("fuel_adjustment_applicable")}
//                             />
//                             <span className="px-3.5 py-1.5 rounded-lg border text-xs font-bold border-border bg-background peer-checked:bg-primary peer-checked:text-primary-foreground peer-checked:border-primary transition-all inline-block select-none">
//                               {opt}
//                             </span>
//                           </label>
//                         ))}
//                       </div>
//                     </div>

//                     {/* Accept Scan */}
//                     <div className="flex items-center justify-between py-2 border-b border-border/30">
//                       <div className="flex flex-col">
//                         <span className="text-sm font-semibold">Accept Scan</span>
//                         <span className="text-[10px] text-muted-foreground">Mandate scan verification on parcel pick up</span>
//                       </div>
//                       <div className="flex gap-2">
//                         {["Yes", "No"].map((opt) => (
//                           <label key={opt} className="cursor-pointer">
//                             <input
//                               type="radio"
//                               value={opt}
//                               className="sr-only peer"
//                               {...register("accept_scan")}
//                             />
//                             <span className="px-3.5 py-1.5 rounded-lg border text-xs font-bold border-border bg-background peer-checked:bg-primary peer-checked:text-primary-foreground peer-checked:border-primary transition-all inline-block select-none">
//                               {opt}
//                             </span>
//                           </label>
//                         ))}
//                       </div>
//                     </div>

//                     {/* Receive Dispatch */}
//                     <div className="flex items-center justify-between py-2 border-b border-border/30">
//                       <div className="flex flex-col">
//                         <span className="text-sm font-semibold">Receive Dispatch Scan</span>
//                         <span className="text-[10px] text-muted-foreground">Scan at hub reception point</span>
//                       </div>
//                       <div className="flex gap-2">
//                         {["Yes", "No"].map((opt) => (
//                           <label key={opt} className="cursor-pointer">
//                             <input
//                               type="radio"
//                               value={opt}
//                               className="sr-only peer"
//                               {...register("receive_dispatch_center_scan")}
//                             />
//                             <span className="px-3.5 py-1.5 rounded-lg border text-xs font-bold border-border bg-background peer-checked:bg-primary peer-checked:text-primary-foreground peer-checked:border-primary transition-all inline-block select-none">
//                               {opt}
//                             </span>
//                           </label>
//                         ))}
//                       </div>
//                     </div>

//                     {/* Leave Dispatch */}
//                     <div className="flex items-center justify-between py-2">
//                       <div className="flex flex-col">
//                         <span className="text-sm font-semibold">Leave Dispatch Scan</span>
//                         <span className="text-[10px] text-muted-foreground">Scan on hub departure</span>
//                       </div>
//                       <div className="flex gap-2">
//                         {["Yes", "No"].map((opt) => (
//                           <label key={opt} className="cursor-pointer">
//                             <input
//                               type="radio"
//                               value={opt}
//                               className="sr-only peer"
//                               {...register("leave_dispatch_center_scan")}
//                             />
//                             <span className="px-3.5 py-1.5 rounded-lg border text-xs font-bold border-border bg-background peer-checked:bg-primary peer-checked:text-primary-foreground peer-checked:border-primary transition-all inline-block select-none">
//                               {opt}
//                             </span>
//                           </label>
//                         ))}
//                       </div>
//                     </div>

//                   </div>

//                   {/* Right block - socio-economic classifications */}
//                   <div className="flex flex-col gap-4 bg-muted/20 p-5 rounded-2xl border border-border/40 justify-between">
//                     <div>
//                       <h3 className="text-xs font-bold uppercase tracking-wider text-primary mb-2">Corporate Classifications</h3>
                      
//                       <div className="flex flex-col gap-3">
//                         {/* MBE */}
//                         <div className="flex items-center justify-between py-1.5 border-b border-border/20">
//                           <span className="text-xs font-semibold">Minority Business Enterprise (MBE)</span>
//                           <div className="flex gap-1">
//                             {["Yes", "No"].map((opt) => (
//                               <label key={opt} className="cursor-pointer">
//                                 <input type="radio" value={opt} className="sr-only peer" {...register("minority_mbe")} />
//                                 <span className="px-2.5 py-1 rounded border text-[10px] font-bold border-border bg-background peer-checked:bg-primary peer-checked:text-primary-foreground peer-checked:border-primary transition-all inline-block select-none">{opt}</span>
//                               </label>
//                             ))}
//                           </div>
//                         </div>

//                         {/* SBA */}
//                         <div className="flex items-center justify-between py-1.5 border-b border-border/20">
//                           <span className="text-xs font-semibold">Small Owned (SBA)</span>
//                           <div className="flex gap-1">
//                             {["Yes", "No"].map((opt) => (
//                               <label key={opt} className="cursor-pointer">
//                                 <input type="radio" value={opt} className="sr-only peer" {...register("small_owned_sba")} />
//                                 <span className="px-2.5 py-1 rounded border text-[10px] font-bold border-border bg-background peer-checked:bg-primary peer-checked:text-primary-foreground peer-checked:border-primary transition-all inline-block select-none">{opt}</span>
//                               </label>
//                             ))}
//                           </div>
//                         </div>

//                         {/* WBE */}
//                         <div className="flex items-center justify-between py-1.5 border-b border-border/20">
//                           <span className="text-xs font-semibold">Woman Owned (WBE)</span>
//                           <div className="flex gap-1">
//                             {["Yes", "No"].map((opt) => (
//                               <label key={opt} className="cursor-pointer">
//                                 <input type="radio" value={opt} className="sr-only peer" {...register("woman_owned_wbe")} />
//                                 <span className="px-2.5 py-1 rounded border text-[10px] font-bold border-border bg-background peer-checked:bg-primary peer-checked:text-primary-foreground peer-checked:border-primary transition-all inline-block select-none">{opt}</span>
//                               </label>
//                             ))}
//                           </div>
//                         </div>

//                         {/* VOSB */}
//                         <div className="flex items-center justify-between py-1.5 border-b border-border/20">
//                           <span className="text-xs font-semibold">Veteran Owned (VOSB)</span>
//                           <div className="flex gap-1">
//                             {["Yes", "No"].map((opt) => (
//                               <label key={opt} className="cursor-pointer">
//                                 <input type="radio" value={opt} className="sr-only peer" {...register("veteran_owned_vosb")} />
//                                 <span className="px-2.5 py-1 rounded border text-[10px] font-bold border-border bg-background peer-checked:bg-primary peer-checked:text-primary-foreground peer-checked:border-primary transition-all inline-block select-none">{opt}</span>
//                               </label>
//                             ))}
//                           </div>
//                         </div>

//                         {/* DVBE */}
//                         <div className="flex items-center justify-between py-1.5">
//                           <span className="text-xs font-semibold">Disabled Veteran (DVBE)</span>
//                           <div className="flex gap-1">
//                             {["Yes", "No"].map((opt) => (
//                               <label key={opt} className="cursor-pointer">
//                                 <input type="radio" value={opt} className="sr-only peer" {...register("disabled_veteran_dvbe")} />
//                                 <span className="px-2.5 py-1 rounded border text-[10px] font-bold border-border bg-background peer-checked:bg-primary peer-checked:text-primary-foreground peer-checked:border-primary transition-all inline-block select-none">{opt}</span>
//                               </label>
//                             ))}
//                           </div>
//                         </div>
//                       </div>

//                     </div>
//                   </div>

//                 </div>

//               </div>
//             )}

//             {/* STEP 5: ADDITIONAL RECORDS & COMMENTS */}
//             {currentStep === 5 && (
//               <div className="flex flex-col gap-6 animate-fade-in-up">
                
//                 <div>
//                   <h2 className="text-xl font-bold tracking-tight">Step 5: Additional Records & Comments</h2>
//                   <p className="text-xs text-muted-foreground mt-0.5">Submit corporate setup histories and administrative remarks for network activation.</p>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-border/80">
                  
//                   {/* Optionals Grid */}
//                   <div className="flex flex-col gap-4">
//                     <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">Establishment & Fuel formulas <span className="text-[10px] lowercase font-normal">(Optional)</span></h3>
                    
//                     <div className="grid grid-cols-2 gap-4">
//                       <div className="flex flex-col gap-1.5">
//                         <label className="text-xs font-bold text-foreground/80 uppercase">Year Established</label>
//                         <input
//                           type="text"
//                           className="w-full px-4 py-3 rounded-xl border border-border bg-input/50 text-sm outline-none focus:border-primary"
//                           placeholder="e.g. 2012"
//                           {...register("year_company_established")}
//                         />
//                       </div>
//                       <div className="flex flex-col gap-1.5">
//                         <label className="text-xs font-bold text-foreground/80 uppercase">Year Incorporated</label>
//                         <input
//                           type="text"
//                           className="w-full px-4 py-3 rounded-xl border border-border bg-input/50 text-sm outline-none focus:border-primary"
//                           placeholder="e.g. 2015"
//                           {...register("year_company_incorporated")}
//                         />
//                       </div>
//                     </div>

//                     <div className="grid grid-cols-3 gap-4">
//                       <div className="col-span-2 flex flex-col gap-1.5">
//                         <label className="text-xs font-bold text-foreground/80 uppercase">Fuel Formula</label>
//                         <input
//                           type="text"
//                           className="w-full px-4 py-3 rounded-xl border border-border bg-input/50 text-sm outline-none focus:border-primary"
//                           placeholder="Index reference"
//                           {...register("formula_for_fuel_adjustment")}
//                         />
//                       </div>
//                       <div className="flex flex-col gap-1.5">
//                         <label className="text-xs font-bold text-foreground/80 uppercase">Fuel Base</label>
//                         <input
//                           type="text"
//                           className="w-full px-4 py-3 rounded-xl border border-border bg-input/50 text-sm outline-none focus:border-primary"
//                           placeholder="$"
//                           {...register("fuel_base")}
//                         />
//                       </div>
//                     </div>

//                     <div className="grid grid-cols-2 gap-4">
//                       <div className="flex flex-col gap-1.5">
//                         <label className="text-xs font-bold text-foreground/80 uppercase">Date of Incorporation</label>
//                         <input
//                           type="text"
//                           className="w-full px-4 py-3 rounded-xl border border-border bg-input/50 text-sm outline-none focus:border-primary"
//                           placeholder="YYYY-MM-DD"
//                           {...register("date_of_incorporation")}
//                         />
//                       </div>
//                       <div className="flex flex-col gap-1.5">
//                         <label className="text-xs font-bold text-foreground/80 uppercase">State Incorporated</label>
//                         <input
//                           type="text"
//                           className="w-full px-4 py-3 rounded-xl border border-border bg-input/50 text-sm outline-none focus:border-primary"
//                           placeholder="GA, DE"
//                           {...register("state_of_incorporation")}
//                         />
//                       </div>
//                     </div>
//                   </div>

//                   {/* Required Comments Area */}
//                   <div className="flex flex-col gap-4">
//                     <label className="text-xs font-bold uppercase tracking-wider text-primary">Operational Comments & Directives <span className="text-destructive">*</span></label>
//                     <textarea
//                       rows={8}
//                       className={`w-full p-4 rounded-xl border bg-input/50 text-sm outline-none transition-all placeholder-muted-foreground/60 ${
//                         errors.comments ? "border-destructive" : "border-border focus:border-primary focus:bg-background focus:ring-1 focus:ring-primary"
//                       }`}
//                       placeholder="Input dispatch center details, manager routes, and shift remarks..."
//                       {...register("comments")}
//                     />
//                     {errors.comments && <span className="text-xs text-destructive font-semibold">{errors.comments.message}</span>}
//                   </div>

//                   {/* Verification Checkbox */}
//                   <div className="md:col-span-2 flex items-start gap-3 bg-primary/5 border border-primary/20 p-4 rounded-xl mt-2 select-none animate-fade-in-up">
//                     <input
//                       id="is_verified_chk"
//                       type="checkbox"
//                       className="mt-1 w-4 border-slate-300 rounded focus:ring-primary h-4 cursor-pointer text-primary"
//                       checked={isVerified}
//                       onChange={(e) => setIsVerified(e.target.checked)}
//                     />
//                     <label htmlFor="is_verified_chk" className="text-xs text-foreground/80 cursor-pointer font-medium leading-relaxed">
//                       I confirm that the above company details are accurate and complete, and I authorize ApexPortal to verify this information.
//                     </label>
//                   </div>

//                 </div>

//               </div>
//             )}

//             {/* Step Navigation Controls */}
//             <div className="flex justify-between items-center mt-8 pt-6 border-t border-border/80">
//               <button
//                 type="button"
//                 onClick={handlePrevStep}
//                 disabled={currentStep === 1}
//                 className="flex items-center gap-1.5 border border-border rounded-xl text-xs font-bold px-4 py-3.5 hover:bg-muted/40 transition-all text-foreground disabled:opacity-30 disabled:cursor-not-allowed select-none"
//               >
//                 <ChevronLeft className="w-4.5 h-4" />
//                 <span>Previous Step</span>
//               </button>

//               {currentStep < totalSteps ? (
//                 <button
//                   type="button"
//                   onClick={handleNextStep}
//                   className="flex items-center gap-1.5 bg-foreground text-background rounded-xl text-xs font-bold px-5 py-3.5 hover:bg-[#252525] dark:hover:bg-[#dfdfdf] transition-all select-none shadow hover:shadow-md"
//                 >
//                   <span>Continue</span>
//                   <ChevronRight className="w-4 h-4" />
//                 </button>
//               ) : (
//                 <button
//                   type="submit"
//                   disabled={updateProfileMutation.isPending || !isVerified}
//                   className="flex items-center gap-2 bg-primary text-primary-foreground rounded-xl text-xs font-bold px-6 py-3.5 hover:bg-primary-hover transition-all select-none shadow hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   {updateProfileMutation.isPending ? (
//                     <>
//                       <div className="w-4 h-4 rounded-full border-2 border-primary-foreground/35 border-t-primary-foreground animate-spin" />
//                       <span>Verifying & Saving...</span>
//                     </>
//                   ) : (
//                     <>
//                       <ShieldCheck className="w-4.5 h-4.5" />
//                       <span>Submit Corporate Profile</span>
//                     </>
//                   )}
//                 </button>
//               )}
//             </div>

//           </div>
//         </form>

//       </div>
//     </div>
//   );
// }


"use client";

import React, { useState, useRef } from "react";
import { useForm, UseFormRegister } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useUpdateProfile, useLogout } from "@/hooks/use-company";
import { useAuthRedirect } from "@/hooks/use-auth-redirect";
import LoadingScreen from "@/components/ui/LoadingScreen";
import {
  Building2,
  MapPin,
  ShieldCheck,
  UploadCloud,
  FileImage,
  LogOut,
  ChevronRight,
  ChevronLeft,
  Check,
  AlertCircle,
  Sliders,
  FileText,
  UserCheck,
} from "lucide-react";
import { CompanyProfile } from "@/context/mock-db";

/* ─────────── Schema ─────────── */
const completeProfileSchema = z.object({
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

type CompleteProfileFormValues = z.infer<typeof completeProfileSchema>;

const stepFields: { [key: number]: (keyof CompleteProfileFormValues)[] } = {
  1: ["pl_vendor_number", "delivery_company_name", "co_delivery_company_name", "payment_currency"],
  2: [
    "delivery_company_address","zip_code_1","city_1","state_1","county_1","phone_1","fax_1",
    "mobile_phone_1","contact_title_1","contact_first_name_1","contact_last_name_1",
    "position_1","email_address","office_hours","after_hours_contact","after_hours_phone",
  ],
  3: [
    "delivery_service_name","co_delivery_service_name","delivery_service_address","zip_code_2",
    "city_2","state_2","phone_2","fax_2","mobile_phone_2",
    "contact_title_2","contact_first_name_2","contact_last_name_2","position_2",
  ],
  4: [
    "fuel_adjustment_applicable","accept_scan","receive_dispatch_center_scan",
    "leave_dispatch_center_scan","minority_mbe","small_owned_sba","woman_owned_wbe",
    "veteran_owned_vosb","disabled_veteran_dvbe",
  ],
  5: [
    "year_company_established","year_company_incorporated","formula_for_fuel_adjustment",
    "fuel_base","fuel_current","date_of_incorporation","state_of_incorporation","comments",
  ],
};

/* ─────────── Input helper ─────────── */
function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-[0.06em]">
        {label}{" "}
        {required ? (
          <span className="text-destructive">*</span>
        ) : (
          <span className="text-muted-foreground/40 lowercase font-normal normal-case">(optional)</span>
        )}
      </label>
      {children}
      {error && (
        <span className="text-[11px] text-destructive font-medium animate-[fadeInUp_0.2s_ease]">
          {error}
        </span>
      )}
    </div>
  );
}

const inputCls = (hasError?: boolean) =>
  `w-full px-3.5 py-2.5 rounded-xl border bg-muted/60 text-[13px] input-focus placeholder:text-muted-foreground/50 transition-colors ${
    hasError ? "border-destructive" : "border-border-strong"
  }`;

/* ─────────── Strongly-typed yes/no field union ─────────── */
type YesNoField =
  | "fuel_adjustment_applicable"
  | "accept_scan"
  | "receive_dispatch_center_scan"
  | "leave_dispatch_center_scan"
  | "minority_mbe"
  | "small_owned_sba"
  | "woman_owned_wbe"
  | "veteran_owned_vosb"
  | "disabled_veteran_dvbe";

/* ─────────── Ops toggle row ─────────── */
function OpsRow({
  label,
  description,
  name,
  register,
}: {
  label: string;
  description: string;
  name: YesNoField;
  register: UseFormRegister<CompleteProfileFormValues>;
}) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-border last:border-b-0">
      <div>
        <p className="text-[13px] font-semibold text-foreground">{label}</p>
        <p className="text-[11px] text-muted-foreground">{description}</p>
      </div>
      <div className="flex gap-1.5">
        {(["Yes", "No"] as const).map((opt) => (
          <label key={opt} className="relative cursor-pointer">
            <input type="radio" value={opt} className="radio-pill" {...register(name)} />
            <span className="radio-pill-label">{opt}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

/* ─────────── Certification row ─────────── */
function CertRow({
  label,
  name,
  register,
}: {
  label: string;
  name: YesNoField;
  register: UseFormRegister<CompleteProfileFormValues>;
}) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-border last:border-b-0">
      <span className="text-[12px] font-semibold">{label}</span>
      <div className="flex gap-1">
        {(["Yes", "No"] as const).map((opt) => (
          <label key={opt} className="relative cursor-pointer">
            <input type="radio" value={opt} className="radio-pill" {...register(name)} />
            <span className="radio-pill-label" style={{ padding: "4px 10px" }}>{opt}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

/* ─────────── Page ─────────── */
export default function CompleteProfilePage() {
  const { isAuthorized, isLoading } = useAuthRedirect();
  const updateProfileMutation = useUpdateProfile();
  const logoutMutation = useLogout();

  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 5;

  const [logoUrl, setLogoUrl] = useState("");
  const [logoName, setLogoName] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [isVerified, setIsVerified] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm<CompleteProfileFormValues>({
    resolver: zodResolver(completeProfileSchema),
    mode: "onTouched",
    defaultValues: {
      pl_vendor_number: "9000454292",
      delivery_company_name: "Couriers United LLC",
      co_delivery_company_name: "Rawking Holdings International Inc.",
      payment_currency: "",
      delivery_company_address: "3716 Ale Circle",
      zip_code_1: "30344",
      city_1: "Atlanta",
      state_1: "GA",
      county_1: "",
      phone_1: "(571)835-5685",
      fax_1: "",
      mobile_phone_1: "(678)949-6823",
      contact_title_1: "",
      contact_first_name_1: "Richard",
      contact_last_name_1: "Wooten",
      position_1: "",
      email_address: "couriersunitedllc@gmail.com, Rwooten@atlouriersunited.com",
      office_hours: "",
      after_hours_contact: "",
      after_hours_phone: "",
      delivery_service_name: "",
      co_delivery_service_name: "",
      delivery_service_address: "",
      zip_code_2: "",
      city_2: "",
      state_2: "",
      phone_2: "",
      fax_2: "",
      mobile_phone_2: "",
      contact_title_2: "Mr.",
      contact_first_name_2: "Cortez",
      contact_last_name_2: "Onofre",
      position_2: "Principal Officer",
      fuel_adjustment_applicable: "No",
      accept_scan: "No",
      receive_dispatch_center_scan: "No",
      leave_dispatch_center_scan: "No",
      minority_mbe: "Yes",
      small_owned_sba: "Yes",
      woman_owned_wbe: "No",
      veteran_owned_vosb: "No",
      disabled_veteran_dvbe: "No",
      year_company_established: "",
      year_company_incorporated: "",
      formula_for_fuel_adjustment: "",
      fuel_base: "",
      fuel_current: "",
      date_of_incorporation: "",
      state_of_incorporation: "",
      comments:
        'updated - 6/3/25\nJAX\nDispatch number - 571-541-0048\nMGR: Lecander Sterling "LB" (571) 835-5685 "BSO only"\n\nATL\nDispatch: (770) 686-1294\nMGR: Robert - 770-349-9066',
    },
  });

  const handleNextStep = async () => {
    const isValid = await trigger(stepFields[currentStep]);
    if (isValid && currentStep < totalSteps) {
      setCurrentStep((s) => s + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((s) => s - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleLogoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) { setUploadError("Only image files are allowed."); return; }
    if (file.size > 2 * 1024 * 1024) { setUploadError("Image must be smaller than 2 MB."); return; }
    setUploadError("");
    setIsUploading(true);
    const reader = new FileReader();
    reader.onloadend = () => {
      setTimeout(() => {
        setLogoUrl(reader.result as string);
        setLogoName(file.name);
        setIsUploading(false);
      }, 900);
    };
    reader.readAsDataURL(file);
  };

  const onSubmit = (data: CompleteProfileFormValues) => {
    updateProfileMutation.mutate({ ...data, logo_url: logoUrl } as unknown as Partial<CompanyProfile>);
  };

  if (isLoading || !isAuthorized) return <LoadingScreen />;

  const stepsMeta = [
    { number: 1, label: "Company Profile", Icon: Building2 },
    { number: 2, label: "Contact & Address", Icon: MapPin },
    { number: 3, label: "Representative", Icon: UserCheck },
    { number: 4, label: "Classifications", Icon: Sliders },
    { number: 5, label: "Verify & Submit", Icon: FileText },
  ];

  const progressPct = ((currentStep - 1) / (totalSteps - 1)) * 100;

  return (
    <div className="min-h-screen bg-background text-foreground py-10 px-4 md:px-8 relative overflow-hidden transition-colors duration-200">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute top-0 right-0 w-[28vw] h-[28vh] rounded-full bg-blue-500/5 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 w-[28vw] h-[28vh] rounded-full bg-blue-400/5 blur-[100px]" />

      <div className="max-w-4xl mx-auto relative z-10 flex flex-col gap-6">

        {/* ── Top bar ── */}
        <div className="flex justify-between items-center pb-5 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 text-primary">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
                Verification Checklist
              </p>
              <h1 className="text-[17px] font-bold tracking-tight -mt-0.5">
                Complete Corporate Profile
              </h1>
            </div>
          </div>
          <button
            onClick={() => logoutMutation.mutate()}
            className="flex items-center gap-2 px-4 py-2.5 border border-border-strong rounded-xl text-[12px] font-semibold text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-all"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>

        {/* ── Stepper ── */}
        <div className="bg-card border border-border rounded-2xl p-5 md:p-6 shadow-sm">
          {/* Progress bar */}
          <div className="w-full bg-muted h-1.5 rounded-full overflow-hidden mb-6">
            <div
              className="bg-primary h-full rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {/* Step nodes */}
          <div className="grid grid-cols-5 gap-2 select-none">
            {stepsMeta.map(({ number, label, Icon }) => {
              const completed = number < currentStep;
              const active = number === currentStep;
              return (
                <div key={number} className="flex flex-col items-center text-center gap-2">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                      completed
                        ? "bg-primary/10 border-primary text-primary"
                        : active
                        ? "bg-primary border-primary text-primary-foreground shadow-sm"
                        : "bg-card border-border text-muted-foreground/50"
                    }`}
                  >
                    {completed ? (
                      <Check className="w-4 h-4 stroke-[2.5]" />
                    ) : (
                      <Icon className="w-4 h-4" />
                    )}
                  </div>
                  <span
                    className={`hidden sm:block text-[11px] font-semibold transition-all ${
                      active ? "text-foreground font-bold" : completed ? "text-primary" : "text-muted-foreground/50"
                    }`}
                  >
                    {label}
                  </span>
                  <span className="sm:hidden text-[10px] font-bold text-muted-foreground">
                    {number}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Form ── */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
          {updateProfileMutation.isError && (
            <div className="flex items-center gap-2.5 p-4 rounded-xl bg-destructive/8 border border-destructive/20 text-[13px] font-semibold text-destructive animate-[fadeInUp_0.3s_ease]">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              Failed to submit profile. Please review inputs and try again.
            </div>
          )}

          <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm min-h-[380px] flex flex-col justify-between gap-6">

            {/* ── STEP 1 ── */}
            {currentStep === 1 && (
              <div className="flex flex-col gap-6 animate-[fadeInUp_0.25s_ease]">
                <div>
                  <h2 className="text-[18px] font-bold tracking-tight">Step 1: Primary Company Profile</h2>
                  <p className="text-[12px] text-muted-foreground mt-1">Define core business registration and PL vendor details.</p>
                </div>
                <hr className="border-border" />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Logo uploader */}
                  <div className="md:col-span-1 flex flex-col gap-3">
                    <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-[0.06em]">Brand Logo</p>
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-border hover:border-primary/40 rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:bg-muted/20 bg-muted/40 min-h-[140px]"
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleLogoFileChange}
                      />
                      {isUploading ? (
                        <div className="w-6 h-6 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
                      ) : logoUrl ? (
                        <div className="flex flex-col items-center gap-3 w-full">
                          <div className="w-16 h-16 bg-card border border-border p-1 rounded-xl flex items-center justify-center overflow-hidden">
                            <img src={logoUrl} alt="Logo" className="max-w-full max-h-full object-contain" />
                          </div>
                          <span className="text-[10px] text-primary font-semibold truncate max-w-full bg-primary/10 px-2 py-0.5 rounded flex items-center gap-1">
                            <FileImage className="w-3 h-3" /> {logoName}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); setLogoUrl(""); setLogoName(""); }}
                            className="text-[10px] text-destructive hover:underline font-semibold"
                          >
                            Remove
                          </button>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-muted-foreground">
                          <UploadCloud className="w-7 h-7" />
                          <span className="text-[12px] font-semibold">Upload Logo</span>
                          <span className="text-[10px]">PNG, JPG &lt;2 MB</span>
                        </div>
                      )}
                    </div>
                    {uploadError && <p className="text-[11px] text-destructive text-center">{uploadError}</p>}
                  </div>

                  {/* Primary fields */}
                  <div className="md:col-span-2 flex flex-col gap-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field label="PL Vendor Number" required error={errors.pl_vendor_number?.message}>
                        <input type="text" className={inputCls(!!errors.pl_vendor_number)} placeholder="e.g. 9000454292" {...register("pl_vendor_number")} />
                      </Field>
                      <Field label="Payment Currency" error={undefined}>
                        <input type="text" className={inputCls()} placeholder="USD, EUR, etc." {...register("payment_currency")} />
                      </Field>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field label="Delivery Company Name" required error={errors.delivery_company_name?.message}>
                        <input type="text" className={inputCls(!!errors.delivery_company_name)} placeholder="Couriers United LLC" {...register("delivery_company_name")} />
                      </Field>
                      <Field label="c/o Delivery Company Name" required error={errors.co_delivery_company_name?.message}>
                        <input type="text" className={inputCls(!!errors.co_delivery_company_name)} placeholder="c/o Name" {...register("co_delivery_company_name")} />
                      </Field>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ── STEP 2 ── */}
            {currentStep === 2 && (
              <div className="flex flex-col gap-5 animate-[fadeInUp_0.25s_ease]">
                <div>
                  <h2 className="text-[18px] font-bold tracking-tight">Step 2: Primary Address &amp; Contact</h2>
                  <p className="text-[12px] text-muted-foreground mt-1">Specify headquarters address, emails, and phone routes.</p>
                </div>
                <hr className="border-border" />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <Field label="Street Address" required error={errors.delivery_company_address?.message}>
                      <input type="text" className={inputCls(!!errors.delivery_company_address)} placeholder="3716 Ale Circle" {...register("delivery_company_address")} />
                    </Field>
                  </div>
                  <Field label="Zip Code" required error={errors.zip_code_1?.message}>
                    <input type="text" className={inputCls(!!errors.zip_code_1)} placeholder="30344" {...register("zip_code_1")} />
                  </Field>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Field label="City" required error={errors.city_1?.message}>
                    <input type="text" className={inputCls(!!errors.city_1)} placeholder="Atlanta" {...register("city_1")} />
                  </Field>
                  <Field label="State" required error={errors.state_1?.message}>
                    <input type="text" className={inputCls(!!errors.state_1)} placeholder="GA" {...register("state_1")} />
                  </Field>
                  <Field label="County" error={undefined}>
                    <input type="text" className={inputCls()} placeholder="Fulton" {...register("county_1")} />
                  </Field>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Field label="Telephone" required error={errors.phone_1?.message}>
                    <input type="text" className={inputCls(!!errors.phone_1)} placeholder="(555) 555-5555" {...register("phone_1")} />
                  </Field>
                  <Field label="Mobile Phone" required error={errors.mobile_phone_1?.message}>
                    <input type="text" className={inputCls(!!errors.mobile_phone_1)} placeholder="(555) 555-5555" {...register("mobile_phone_1")} />
                  </Field>
                  <Field label="Fax" error={undefined}>
                    <input type="text" className={inputCls()} placeholder="(555) 555-5555" {...register("fax_1")} />
                  </Field>
                </div>

                <hr className="border-border" />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Field label="Contact First Name" required error={errors.contact_first_name_1?.message}>
                    <input type="text" className={inputCls(!!errors.contact_first_name_1)} placeholder="Richard" {...register("contact_first_name_1")} />
                  </Field>
                  <Field label="Contact Last Name" required error={errors.contact_last_name_1?.message}>
                    <input type="text" className={inputCls(!!errors.contact_last_name_1)} placeholder="Wooten" {...register("contact_last_name_1")} />
                  </Field>
                  <Field label="Email Address(es)" required error={errors.email_address?.message}>
                    <input type="text" className={inputCls(!!errors.email_address)} placeholder="email@company.com" {...register("email_address")} />
                  </Field>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Field label="Office Hours" error={undefined}>
                    <input type="text" className={inputCls()} placeholder="8:00 AM – 5:00 PM" {...register("office_hours")} />
                  </Field>
                  <Field label="After Hours Contact" error={undefined}>
                    <input type="text" className={inputCls()} placeholder="Contact name" {...register("after_hours_contact")} />
                  </Field>
                  <Field label="After Hours Phone" error={undefined}>
                    <input type="text" className={inputCls()} placeholder="Telephone" {...register("after_hours_phone")} />
                  </Field>
                </div>
              </div>
            )}

            {/* ── STEP 3 ── */}
            {currentStep === 3 && (
              <div className="flex flex-col gap-5 animate-[fadeInUp_0.25s_ease]">
                <div>
                  <h2 className="text-[18px] font-bold tracking-tight">Step 3: Secondary Representative</h2>
                  <p className="text-[12px] text-muted-foreground mt-1">Define corporate officer credentials and optional secondary service.</p>
                </div>
                <hr className="border-border" />

                <p className="text-[11px] font-bold uppercase tracking-wider text-primary">Principal Officer</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <Field label="Title" required error={errors.contact_title_2?.message}>
                    <input type="text" className={inputCls(!!errors.contact_title_2)} placeholder="Mr." {...register("contact_title_2")} />
                  </Field>
                  <Field label="First Name" required error={errors.contact_first_name_2?.message}>
                    <input type="text" className={inputCls(!!errors.contact_first_name_2)} placeholder="Cortez" {...register("contact_first_name_2")} />
                  </Field>
                  <Field label="Last Name" required error={errors.contact_last_name_2?.message}>
                    <input type="text" className={inputCls(!!errors.contact_last_name_2)} placeholder="Onofre" {...register("contact_last_name_2")} />
                  </Field>
                  <Field label="Position" required error={errors.position_2?.message}>
                    <input type="text" className={inputCls(!!errors.position_2)} placeholder="Principal Officer" {...register("position_2")} />
                  </Field>
                </div>

                <hr className="border-border" />
                <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Secondary Delivery Service <span className="normal-case font-normal text-muted-foreground/50">(optional)</span></p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Service Name" error={undefined}>
                    <input type="text" className={inputCls()} placeholder="Service subname" {...register("delivery_service_name")} />
                  </Field>
                  <Field label="c/o Service Name" error={undefined}>
                    <input type="text" className={inputCls()} placeholder="c/o details" {...register("co_delivery_service_name")} />
                  </Field>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-4">
                  <div className="col-span-2">
                    <Field label="Service Address" error={undefined}>
                      <input type="text" className={inputCls()} placeholder="Street" {...register("delivery_service_address")} />
                    </Field>
                  </div>
                  <Field label="City" error={undefined}>
                    <input type="text" className={inputCls()} placeholder="City" {...register("city_2")} />
                  </Field>
                  <Field label="State" error={undefined}>
                    <input type="text" className={inputCls()} placeholder="State" {...register("state_2")} />
                  </Field>
                  <Field label="Zip" error={undefined}>
                    <input type="text" className={inputCls()} placeholder="Zip" {...register("zip_code_2")} />
                  </Field>
                </div>
              </div>
            )}

            {/* ── STEP 4 ── */}
            {currentStep === 4 && (
              <div className="flex flex-col gap-5 animate-[fadeInUp_0.25s_ease]">
                <div>
                  <h2 className="text-[18px] font-bold tracking-tight">Step 4: Operational Settings &amp; Classifications</h2>
                  <p className="text-[12px] text-muted-foreground mt-1">Toggle fuel structures, dispatch scanning rules, and certifications.</p>
                </div>
                <hr className="border-border" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Scanning */}
                  <div className="bg-muted/40 border border-border rounded-xl p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-primary mb-3">Scanning &amp; Adjustments</p>
                    <OpsRow label="Fuel Adjustment Applicable" description="Dynamic pricing based on fuel benchmarks" name="fuel_adjustment_applicable" register={register} />
                    <OpsRow label="Accept Scan" description="Mandate scan verification on pickup" name="accept_scan" register={register} />
                    <OpsRow label="Receive Dispatch Scan" description="Scan at hub reception point" name="receive_dispatch_center_scan" register={register} />
                    <OpsRow label="Leave Dispatch Scan" description="Scan on hub departure" name="leave_dispatch_center_scan" register={register} />
                  </div>

                  {/* Classifications */}
                  <div className="bg-muted/40 border border-border rounded-xl p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-primary mb-3">Corporate Classifications</p>
                    <CertRow label="Minority Business (MBE)" name="minority_mbe" register={register} />
                    <CertRow label="Small Owned (SBA)" name="small_owned_sba" register={register} />
                    <CertRow label="Woman Owned (WBE)" name="woman_owned_wbe" register={register} />
                    <CertRow label="Veteran Owned (VOSB)" name="veteran_owned_vosb" register={register} />
                    <CertRow label="Disabled Veteran (DVBE)" name="disabled_veteran_dvbe" register={register} />
                  </div>
                </div>
              </div>
            )}

            {/* ── STEP 5 ── */}
            {currentStep === 5 && (
              <div className="flex flex-col gap-5 animate-[fadeInUp_0.25s_ease]">
                <div>
                  <h2 className="text-[18px] font-bold tracking-tight">Step 5: Additional Records &amp; Comments</h2>
                  <p className="text-[12px] text-muted-foreground mt-1">Submit corporate history and administrative remarks for network activation.</p>
                </div>
                <hr className="border-border" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Optional history */}
                  <div className="flex flex-col gap-4">
                    <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-[0.06em]">
                      Establishment &amp; Fuel Records <span className="normal-case font-normal text-muted-foreground/40">(optional)</span>
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <Field label="Year Established" error={undefined}>
                        <input type="text" className={inputCls()} placeholder="e.g. 2012" {...register("year_company_established")} />
                      </Field>
                      <Field label="Year Incorporated" error={undefined}>
                        <input type="text" className={inputCls()} placeholder="e.g. 2015" {...register("year_company_incorporated")} />
                      </Field>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="col-span-2">
                        <Field label="Fuel Formula" error={undefined}>
                          <input type="text" className={inputCls()} placeholder="Index reference" {...register("formula_for_fuel_adjustment")} />
                        </Field>
                      </div>
                      <Field label="Fuel Base" error={undefined}>
                        <input type="text" className={inputCls()} placeholder="$" {...register("fuel_base")} />
                      </Field>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <Field label="Date of Incorporation" error={undefined}>
                        <input type="text" className={inputCls()} placeholder="YYYY-MM-DD" {...register("date_of_incorporation")} />
                      </Field>
                      <Field label="State Incorporated" error={undefined}>
                        <input type="text" className={inputCls()} placeholder="GA, DE" {...register("state_of_incorporation")} />
                      </Field>
                    </div>
                  </div>

                  {/* Comments */}
                  <div className="flex flex-col gap-3">
                    <Field label="Operational Comments & Directives" required error={errors.comments?.message}>
                      <textarea
                        rows={8}
                        className={`${inputCls(!!errors.comments)} resize-y`}
                        placeholder="Dispatch center details, manager routes, shift remarks…"
                        {...register("comments")}
                      />
                    </Field>
                  </div>

                  {/* Verification checkbox */}
                  <div className="md:col-span-2 flex items-start gap-3 bg-primary/5 border border-primary/20 rounded-xl p-4 animate-[fadeInUp_0.2s_ease]">
                    <input
                      id="verify-chk"
                      type="checkbox"
                      className="mt-0.5 w-4 h-4 cursor-pointer accent-primary flex-shrink-0"
                      checked={isVerified}
                      onChange={(e) => setIsVerified(e.target.checked)}
                    />
                    <label htmlFor="verify-chk" className="text-[12px] text-muted-foreground cursor-pointer leading-relaxed">
                      I confirm that the above company details are accurate and complete, and I
                      authorize ApexPortal to verify this information.
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* ── Step navigation ── */}
            <div className="flex justify-between items-center pt-5 border-t border-border mt-2">
              <button
                type="button"
                onClick={handlePrevStep}
                disabled={currentStep === 1}
                className="flex items-center gap-1.5 border border-border-strong rounded-xl text-[12px] font-semibold px-4 py-2.5 hover:bg-muted/50 transition-all text-foreground disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>

              <span className="text-[12px] text-muted-foreground font-medium">
                Step {currentStep} of {totalSteps}
              </span>

              {currentStep < totalSteps ? (
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="flex items-center gap-1.5 bg-primary hover:bg-primary-hover text-primary-foreground rounded-xl text-[12px] font-semibold px-5 py-2.5 transition-all hover:shadow-[0_4px_12px_rgba(37,99,235,0.25)] active:scale-[0.99]"
                >
                  Continue
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={updateProfileMutation.isPending || !isVerified}
                  className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-primary-foreground rounded-xl text-[12px] font-semibold px-6 py-2.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_4px_12px_rgba(37,99,235,0.25)]"
                >
                  {updateProfileMutation.isPending ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" />
                      Verifying &amp; Saving…
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      Submit Corporate Profile
                    </>
                  )}
                </button>
              )}
            </div>

          </div>
        </form>
      </div>
    </div>
  );
}
