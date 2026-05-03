import * as SecureStore from 'expo-secure-store';

const CLINIC_ID_KEY = 'clinic_id';
const CLINIC_DATA_KEY = 'clinic_data';

// ✅ Save clinic ID permanently on device
export const saveClinicId = async (clinicId: string) => {
  await SecureStore.setItemAsync(CLINIC_ID_KEY, clinicId);
};

// ✅ Load clinic ID from device
export const loadClinicId = async (): Promise<string | null> => {
  return await SecureStore.getItemAsync(CLINIC_ID_KEY);
};

// ✅ Save full clinic settings on device
export const saveClinicData = async (data: any) => {
  await SecureStore.setItemAsync(CLINIC_DATA_KEY, JSON.stringify(data));
};

// ✅ Load full clinic settings from device
export const loadClinicData = async (): Promise<any | null> => {
  const raw = await SecureStore.getItemAsync(CLINIC_DATA_KEY);
  if (!raw) return null;
  return JSON.parse(raw);
};

// ✅ Clear clinic data (reset app)
export const clearClinicData = async () => {
  await SecureStore.deleteItemAsync(CLINIC_ID_KEY);
  await SecureStore.deleteItemAsync(CLINIC_DATA_KEY);
};