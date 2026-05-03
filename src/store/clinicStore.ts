import { create } from 'zustand';

interface ClinicBranding {
  name: string;
  logoUrl: string;
  primaryColor: string;
  secondaryColor: string;
  tertiaryColor: string;
  emoji: string;
  tagline: string;
}

interface ClinicBooking {
  kioskHeadline: string;
  kioskSubheadline: string;
  supportEmail: string;
  supportPhone: string;
}

interface VisitReason {
  id: string;
  label: string;
  value: string;
  active: boolean;
}

interface ClinicStore {
  clinicId: string | null;
  branding: ClinicBranding | null;
  booking: ClinicBooking | null;
  visitReasons: VisitReason[];
  insuranceProviders: string[];
  isSetup: boolean;

  setClinicData: (data: any) => void;
  setClinicId: (id: string) => void;
  reset: () => void;
}

export const useClinicStore = create<ClinicStore>((set) => ({
  clinicId: null,
  branding: null,
  booking: null,
  visitReasons: [],
  insuranceProviders: [],
  isSetup: false,

  setClinicData: (data: any) => set({
    clinicId: data.clinic?.id ?? null,
    branding: data.branding ?? null,
    booking: data.booking ?? null,
    visitReasons: data.visitReasons ?? [],
    insuranceProviders: data.insuranceProviders ?? [],
    isSetup: true,
  }),

  setClinicId: (id: string) => set({ clinicId: id }),

  reset: () => set({
    clinicId: null,
    branding: null,
    booking: null,
    visitReasons: [],
    insuranceProviders: [],
    isSetup: false,
  }),
}));