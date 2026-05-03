export type RootStackParamList = {
  Welcome: undefined;
  AppointmentType: undefined;
  PatientLookup: undefined;
  VerifyIdentity: undefined;
  PersonalInfo: undefined;
  Insurance: undefined;
  Pharmacy: undefined;
  MedicalHistory: undefined;
  Consent: undefined;
  Payment: undefined;
  Confirmation: undefined;
};

export type AppointmentType =
  | 'new-patient'
  | 'returning'
  | 'walk-in'
  | 'telehealth';

export interface PatientInfo {
  firstName: string;
  lastName: string;
  middleName: string;
  dateOfBirth: string;
  phone: string;
  email: string;
  gender: string;
}

export interface AddressInfo {
  street1: string;
  street2: string;
  city: string;
  state: string;
  zip: string;
}

export interface InsuranceInfo {
  hasInsurance: boolean;
  provider: string;
  memberId: string;
  groupNumber: string;
  policyHolder: string;
  relationship: string;
}

export interface PharmacyInfo {
  name: string;
  phone: string;
  address: string;
}

export interface MedicalHistory {
  allergies: string[];
  medications: string;
  conditions: string[];
  reasonForVisit: string;
}

export interface ConsentInfo {
  hipaaConsent: boolean;
  treatmentConsent: boolean;
  financialConsent: boolean;
  signature: string;
}

export interface PaymentInfo {
  copayAmount: number;
  paymentMethod: 'card' | 'cash' | 'skip';
}

export interface CheckInData {
  appointmentType: AppointmentType | null;
  patient: PatientInfo;
  address: AddressInfo;
  insurance: InsuranceInfo;
  pharmacy: PharmacyInfo;
  medicalHistory: MedicalHistory;
  consent: ConsentInfo;
  payment: PaymentInfo;
}

export interface FormErrors {
  [key: string]: string;
}