import axios from 'axios';

const BASE_URL = 'https://checkin.altmedfirst.com/api';

// ✅ Fetch clinic public settings using clinic identifier
export const fetchClinicSettings = async (identifier: string) => {
  const response = await axios.get(
    `${BASE_URL}/settings/public`,
    {
      params: { clinicId: identifier },
    }
  );
  return response.data;
};

// ✅ Lookup patient
export const lookupPatient = async (
  firstName: string,
  lastName: string,
  dateOfBirth: string
) => {
  const response = await axios.post(
    `${BASE_URL}/lobby/kiosk/lookup`,
    { firstName, lastName, dateOfBirth }
  );
  return response.data;
};

// ✅ Check in patient
export const checkInPatient = async (data: {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  phone: string;
  email: string;
  address: string;
  reason: string;
  subReason: string;
  insurance: string;
  patientStatus: string;
  visitType: string;
}) => {
  const response = await axios.post(
    `${BASE_URL}/lobby/kiosk/checkin`,
    data
  );
  return response.data;
};