"use client";

export type CompanyStatus = "pending" | "approved" | "rejected" | "suspended";

export interface CompanyAccount {
  id: string;
  company_name: string;
  email: string;
  status: CompanyStatus;
  profile_completed: boolean;
  rejection_reason?: string | null;
  created_at: string;
  updated_at: string;
}

export interface CompanyProfile {
  id: string; // references company_accounts(id)
  logo_url?: string;
  created_at: string;
  updated_at: string;

  // Left Column - Required
  pl_vendor_number: string;
  delivery_company_name: string;
  co_delivery_company_name: string;
  delivery_company_address: string;
  zip_code_1: string;
  city_1: string;
  state_1: string;
  phone_1: string;
  mobile_phone_1: string;
  contact_first_name_1: string;
  contact_last_name_1: string;
  email_address: string; // Multiple emails comma-separated

  // Left Column - Optionals
  payment_currency?: string;
  county_1?: string;
  fax_1?: string;
  contact_title_1?: string;
  position_1?: string;
  office_hours?: string;
  after_hours_contact?: string;
  after_hours_phone?: string;

  // Column (2) - Optionals
  delivery_service_name?: string;
  co_delivery_service_name?: string;
  delivery_service_address?: string;
  zip_code_2?: string;
  city_2?: string;
  state_2?: string;
  phone_2?: string;
  fax_2?: string;
  mobile_phone_2?: string;

  // Column (2) - Required
  contact_title_2: string;
  contact_first_name_2: string;
  contact_last_name_2: string;
  position_2: string;

  // Operational Settings (Checkbox/Radios) - Required
  fuel_adjustment_applicable: "Yes" | "No";
  accept_scan: "Yes" | "No";
  receive_dispatch_center_scan: "Yes" | "No";
  leave_dispatch_center_scan: "Yes" | "No";
  minority_mbe: "Yes" | "No";
  small_owned_sba: "Yes" | "No";
  woman_owned_wbe: "Yes" | "No";
  veteran_owned_vosb: "Yes" | "No";
  disabled_veteran_dvbe: "Yes" | "No";

  // Bottom Left - Optionals
  year_company_established?: string;
  year_company_incorporated?: string;
  formula_for_fuel_adjustment?: string;
  fuel_base?: string;
  fuel_current?: string;
  date_of_incorporation?: string;
  state_of_incorporation?: string;

  // Bottom Middle - Required
  comments: string;
}

const STORAGE_KEYS = {
  ACCOUNT: "portal_mock_account",
  PROFILE: "portal_mock_profile",
  AUTH_USER: "portal_mock_auth_user",
  IS_INITIALIZED: "portal_mock_initialized",
};

// Default setup values
const DEFAULT_ACCOUNT: CompanyAccount = {
  id: "usr_mock_12345",
  company_name: "Couriers United LLC",
  email: "couriersunitedllc@gmail.com",
  status: "pending",
  profile_completed: false,
  rejection_reason: null,
  created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
  updated_at: new Date().toISOString(),
};

const DEFAULT_PROFILE: CompanyProfile = {
  id: "usr_mock_12345",
  logo_url: "",
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),

  // Screenshot Filled Data (Required)
  pl_vendor_number: "9000454292",
  delivery_company_name: "Couriers United LLC",
  co_delivery_company_name: "Rawking Holdings International Inc.",
  delivery_company_address: "3716 Ale Circle",
  zip_code_1: "30344",
  city_1: "Atlanta",
  state_1: "GA",
  phone_1: "(571)835-5685",
  mobile_phone_1: "(678)949-6823",
  contact_first_name_1: "Richard",
  contact_last_name_1: "Wooten",
  email_address: "couriersunitedllc@gmail.com, Rwooten@atlouriersunited.com",

  // Screenshot Unfilled Data (Optional / empty default)
  payment_currency: "",
  county_1: "",
  fax_1: "",
  contact_title_1: "",
  position_1: "",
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

  // Screenshot Section (2) Filled (Required)
  contact_title_2: "Mr.",
  contact_first_name_2: "Cortez",
  contact_last_name_2: "Onofre",
  position_2: "Principal Officer",

  // Screenshot Operational Settings (Required)
  fuel_adjustment_applicable: "No",
  accept_scan: "No",
  receive_dispatch_center_scan: "No",
  leave_dispatch_center_scan: "No",
  minority_mbe: "Yes",
  small_owned_sba: "Yes",
  woman_owned_wbe: "No",
  veteran_owned_vosb: "No",
  disabled_veteran_dvbe: "No",

  // Screenshot Bottom Left (Optional / empty default)
  year_company_established: "",
  year_company_incorporated: "",
  formula_for_fuel_adjustment: "",
  fuel_base: "",
  fuel_current: "",
  date_of_incorporation: "",
  state_of_incorporation: "",

  // Screenshot Comments (Required)
  comments: "updated - 6/3/25\nJAX\nDispatch number - 571-541-0048\nMGR: Lecander Sterling \"LB\" (571) 835-5685 \"BSO only\"\n\nATL\nDispatch: (770) 686-1294\nMGR: Robert - 770-349-9066",
};

// Safe access helper for SSR
const isBrowser = () => typeof window !== "undefined";

export function getMockAccount(): CompanyAccount | null {
  if (!isBrowser()) return null;
  
  // Initialize if not present
  if (!localStorage.getItem(STORAGE_KEYS.IS_INITIALIZED)) {
    resetMockDB();
  }
  
  const authUserId = localStorage.getItem(STORAGE_KEYS.AUTH_USER);
  if (!authUserId) return null;
  
  const data = localStorage.getItem(STORAGE_KEYS.ACCOUNT);
  return data ? JSON.parse(data) : null;
}

export function getMockProfile(): CompanyProfile | null {
  if (!isBrowser()) return null;
  
  const authUserId = localStorage.getItem(STORAGE_KEYS.AUTH_USER);
  if (!authUserId) return null;
  
  const data = localStorage.getItem(STORAGE_KEYS.PROFILE);
  return data ? JSON.parse(data) : null;
}

export function saveMockAccount(account: CompanyAccount): void {
  if (!isBrowser()) return;
  localStorage.setItem(STORAGE_KEYS.ACCOUNT, JSON.stringify(account));
  localStorage.setItem(STORAGE_KEYS.IS_INITIALIZED, "true");
}

export function saveMockProfile(profile: CompanyProfile): void {
  if (!isBrowser()) return;
  localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
}

export function resetMockDB(status: CompanyStatus = "pending", profileCompleted = false): void {
  if (!isBrowser()) return;
  
  const account: CompanyAccount = {
    ...DEFAULT_ACCOUNT,
    status,
    profile_completed: profileCompleted,
    rejection_reason: status === "rejected" ? "Incomplete business entity registration documentation." : null,
    updated_at: new Date().toISOString(),
  };
  
  const profile: CompanyProfile = {
    ...DEFAULT_PROFILE,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  localStorage.setItem(STORAGE_KEYS.ACCOUNT, JSON.stringify(account));
  localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  localStorage.setItem(STORAGE_KEYS.AUTH_USER, account.id);
  localStorage.setItem(STORAGE_KEYS.IS_INITIALIZED, "true");
}

export function mockRegister(companyName: string, email: string): CompanyAccount {
  if (!isBrowser()) throw new Error("Window is undefined");
  
  const newId = `usr_${Math.random().toString(36).substring(2, 9)}`;
  const newAccount: CompanyAccount = {
    id: newId,
    company_name: companyName,
    email: email,
    status: "pending",
    profile_completed: false,
    rejection_reason: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  
  const newProfile: CompanyProfile = {
    ...DEFAULT_PROFILE,
    id: newId,
    delivery_company_name: companyName,
    email_address: email,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  localStorage.setItem(STORAGE_KEYS.ACCOUNT, JSON.stringify(newAccount));
  localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(newProfile));
  localStorage.setItem(STORAGE_KEYS.AUTH_USER, newId);
  localStorage.setItem(STORAGE_KEYS.IS_INITIALIZED, "true");
  
  return newAccount;
}

export function mockLogin(email: string): CompanyAccount {
  if (!isBrowser()) throw new Error("Window is undefined");
  
  const existingAccount = localStorage.getItem(STORAGE_KEYS.ACCOUNT);
  
  if (existingAccount) {
    const parsed: CompanyAccount = JSON.parse(existingAccount);
    parsed.email = email;
    parsed.updated_at = new Date().toISOString();
    localStorage.setItem(STORAGE_KEYS.ACCOUNT, JSON.stringify(parsed));
    localStorage.setItem(STORAGE_KEYS.AUTH_USER, parsed.id);
    return parsed;
  } else {
    return mockRegister("Couriers United LLC", email);
  }
}

export function mockLogout(): void {
  if (!isBrowser()) return;
  localStorage.removeItem(STORAGE_KEYS.AUTH_USER);
}

export function isAuthenticated(): boolean {
  if (!isBrowser()) return false;
  return !!localStorage.getItem(STORAGE_KEYS.AUTH_USER);
}
