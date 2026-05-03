import { create } from 'zustand';
import {
  CheckInData,
  AppointmentType,
  PatientInfo,
  AddressInfo,
  InsuranceInfo,
  PharmacyInfo,
  MedicalHistory,
  ConsentInfo,
  PaymentInfo,
  FormErrors,
} from '../types/checkin.types';

interface CheckInState {
  currentStep: number;
  data: CheckInData;
  errors: FormErrors;
  isLoading: boolean;

  setCurrentStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  setAppointmentType: (type: AppointmentType) => void;
  updatePatient: (info: Partial<PatientInfo>) => void;
  updateAddress: (info: Partial<AddressInfo>) => void;
  updateInsurance: (info: Partial<InsuranceInfo>) => void;
  updatePharmacy: (info: Partial<PharmacyInfo>) => void;
  updateMedicalHistory: (info: Partial<MedicalHistory>) => void;
  updateConsent: (info: Partial<ConsentInfo>) => void;
  updatePayment: (info: Partial<PaymentInfo>) => void;
  setErrors: (errors: FormErrors) => void;
  clearErrors: () => void;
  setLoading: (val: boolean) => void;
  submitCheckIn: () => Promise<void>;
  resetAll: () => void;
}

const initialData: CheckInData = {
  appointmentType: null,
  patient: {
    firstName: '',
    lastName: '',
    middleName: '',
    dateOfBirth: '',
    phone: '',
    email: '',
    gender: '',
  },
  address: {
    street1: '',
    street2: '',
    city: '',
    state: '',
    zip: '',
  },
  insurance: {
    hasInsurance: true,
    provider: '',
    memberId: '',
    groupNumber: '',
    policyHolder: '',
    relationship: 'self',
  },
  pharmacy: {
    name: '',
    phone: '',
    address: '',
  },
  medicalHistory: {
    allergies: [],
    medications: '',
    conditions: [],
    reasonForVisit: '',
  },
  consent: {
    hipaaConsent: false,
    treatmentConsent: false,
    financialConsent: false,
    signature: '',
  },
  payment: {
    copayAmount: 30,
    paymentMethod: 'skip',
  },
};

export const useCheckInStore = create<CheckInState>((set, get) => ({
  currentStep: 1,
  data: { ...initialData },
  errors: {},
  isLoading: false,

  setCurrentStep: (step) => set({ currentStep: step }),
  nextStep: () => {
    const { currentStep } = get();
    if (currentStep < 10) set({ currentStep: currentStep + 1, errors: {} });
  },
  prevStep: () => {
    const { currentStep } = get();
    if (currentStep > 1) set({ currentStep: currentStep - 1, errors: {} });
  },

  setAppointmentType: (type) =>
    set((s) => ({ data: { ...s.data, appointmentType: type } })),

  updatePatient: (info) =>
    set((s) => ({
      data: { ...s.data, patient: { ...s.data.patient, ...info } },
    })),

  updateAddress: (info) =>
    set((s) => ({
      data: { ...s.data, address: { ...s.data.address, ...info } },
    })),

  updateInsurance: (info) =>
    set((s) => ({
      data: { ...s.data, insurance: { ...s.data.insurance, ...info } },
    })),

  updatePharmacy: (info) =>
    set((s) => ({
      data: { ...s.data, pharmacy: { ...s.data.pharmacy, ...info } },
    })),

  updateMedicalHistory: (info) =>
    set((s) => ({
      data: {
        ...s.data,
        medicalHistory: { ...s.data.medicalHistory, ...info },
      },
    })),

  updateConsent: (info) =>
    set((s) => ({
      data: { ...s.data, consent: { ...s.data.consent, ...info } },
    })),

  updatePayment: (info) =>
    set((s) => ({
      data: { ...s.data, payment: { ...s.data.payment, ...info } },
    })),

  setErrors: (errors) => set({ errors }),
  clearErrors: () => set({ errors: {} }),
  setLoading: (val) => set({ isLoading: val }),

  submitCheckIn: async () => {
    set({ isLoading: true });
    await new Promise((r) => setTimeout(r, 2000));
    set({ isLoading: false });
  },

  resetAll: () =>
    set({ currentStep: 1, data: { ...initialData }, errors: {}, isLoading: false }),
}));