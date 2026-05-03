import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  ScrollView,
  Image,
  StyleSheet,
} from 'react-native';
import Layout from '../components/Layout';
import Input from '../components/Input';
import OnScreenKeyboard from '../components/OnScreenKeyboard';
import SelectModal from '../components/SelectModal';
import { lookupPatient, checkInPatient } from '../services/api';
import { useResponsive } from '../hooks/useResponsive';
import { useClinicStore } from '../store/clinicStore';

const visitTypeOptions = [
  { label: 'Scheduled', value: 'SCHEDULED' },
  { label: 'Walk-In', value: 'WALK_IN' },
];

const subtitles: Record<number, string> = {
  1: 'Start with your basic information.',
  2: 'Tell us why you are visiting today.',
  3: 'Confirm your coverage details.',
};

type FieldName = 'first' | 'last' | 'dob' | 'phone' | 'email' | 'address';

export default function CheckInScreen({ navigation }: any) {
  const { isPhone, fs, sp } = useResponsive();

  // ✅ Get everything from clinic store
  const branding = useClinicStore(s => s.branding);
  const booking = useClinicStore(s => s.booking);
  const visitReasons = useClinicStore(s => s.visitReasons);
  const insuranceProviders = useClinicStore(s => s.insuranceProviders);

  // ✅ Build options from API data
  const reasonOptions = visitReasons
    .filter(r => r.active)
    .map(r => ({ label: r.label, value: r.value }));

  const coverageOptions = insuranceProviders.map(p => ({
    label: p,
    value: p,
  }));

  // ✅ Colors from branding
  const primaryColor = branding?.primaryColor ?? '#2563EB';
  const logoUrl = branding?.logoUrl ?? null;

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [fields, setFields] = useState({
    first: '',
    last: '',
    dob: '',
    phone: '',
    email: '',
    address: '',
  });

  const [reason, setReason] = useState('');
  const [coverage, setCoverage] = useState(insuranceProviders[0] ?? 'Self Pay');
  const [visitType, setVisitType] = useState('SCHEDULED');
  const [patientStatus, setPatientStatus] = useState('NEW');
  const [errors, setErrors] = useState<any>({});
  const [activeField, setActiveField] = useState<FieldName>('first');

  const [showReasonModal, setShowReasonModal] = useState(false);
  const [showCoverageModal, setShowCoverageModal] = useState(false);
  const [showVisitTypeModal, setShowVisitTypeModal] = useState(false);

  // ✅ Phone formatter
  const formatPhone = (raw: string) => {
    const digits = raw.replace(/\D/g, '').substring(0, 10);
    if (digits.length === 0) return '';
    if (digits.length <= 3) return `(${digits}`;
    if (digits.length <= 6)
      return `(${digits.substring(0, 3)}) ${digits.substring(3)}`;
    return `(${digits.substring(0, 3)}) ${digits.substring(3, 6)}-${digits.substring(6)}`;
  };

  // ✅ DOB formatter — auto adds /
  const formatDob = (raw: string) => {
    const digits = raw.replace(/\D/g, '').substring(0, 8);
    if (digits.length === 0) return '';
    if (digits.length <= 2) return digits;
    if (digits.length <= 4)
      return `${digits.substring(0, 2)}/${digits.substring(2)}`;
    return `${digits.substring(0, 2)}/${digits.substring(2, 4)}/${digits.substring(4)}`;
  };

  // ✅ On-screen keyboard key press
  const handleKeyPress = useCallback((key: string) => {
    if (!activeField) return;

    setFields((prev) => {
      let newValue = prev[activeField] + key;

      if (activeField === 'phone') {
        const rawDigits = newValue.replace(/\D/g, '');
        if (rawDigits.length > 10) return prev;
        newValue = formatPhone(newValue);
      }

      if (activeField === 'dob') {
        const rawDigits = newValue.replace(/\D/g, '');
        if (rawDigits.length > 8) return prev;
        newValue = formatDob(newValue);
      }

      return { ...prev, [activeField]: newValue };
    });

    setErrors((p: any) => ({ ...p, [activeField]: '' }));
  }, [activeField]);

  // ✅ On-screen keyboard backspace
  const handleBackspace = useCallback(() => {
    if (!activeField) return;

    setFields((prev) => {
      const raw = prev[activeField];

      if (activeField === 'phone' || activeField === 'dob') {
        const digits = raw.replace(/\D/g, '');
        const shorter = digits.substring(0, digits.length - 1);
        const newValue =
          activeField === 'phone'
            ? formatPhone(shorter)
            : formatDob(shorter);
        return { ...prev, [activeField]: newValue };
      }

      return { ...prev, [activeField]: raw.substring(0, raw.length - 1) };
    });
  }, [activeField]);

  // ✅ Get label from options
  const getLabel = (
    options: { label: string; value: string }[],
    value: string
  ) => {
    return options.find(o => o.value === value)?.label || '';
  };

  // ✅ Validate current step
  const validate = () => {
    const newErrors: any = {};

    if (step === 1) {
      if (!fields.first.trim()) newErrors.first = 'First name is required';
      if (!fields.last.trim()) newErrors.last = 'Last name is required';

      if (!fields.dob.trim()) {
        newErrors.dob = 'Date of birth is required';
      } else {
        const dobDigits = fields.dob.replace(/\D/g, '');
        if (dobDigits.length !== 8)
          newErrors.dob = 'Enter full date (MM/DD/YYYY)';
      }

      const phoneDigits = fields.phone.replace(/\D/g, '');
      if (!fields.phone.trim()) {
        newErrors.phone = 'Phone number is required';
      } else if (phoneDigits.length < 10) {
        newErrors.phone = 'Enter a valid phone number';
      }
    }

    if (step === 2) {
      if (!fields.email.trim()) {
        newErrors.email = 'Email is required';
      } else if (!/\S+@\S+\.\S+/.test(fields.email)) {
        newErrors.email = 'Enter a valid email';
      }
      if (!fields.address.trim()) newErrors.address = 'Address is required';
      if (!reason) newErrors.reason = 'Please select a reason';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ Convert MM/DD/YYYY to YYYY-MM-DD for API
  const dobToAPI = (dobStr: string) => {
    const digits = dobStr.replace(/\D/g, '');
    if (digits.length !== 8) return '';
    const mm = digits.substring(0, 2);
    const dd = digits.substring(2, 4);
    const yyyy = digits.substring(4, 8);
    return `${yyyy}-${mm}-${dd}`;
  };

  // ✅ Handle Next / Check In
  const handleNext = async () => {
    if (!validate()) return;

    // Step 1 — lookup patient
    if (step === 1) {
      try {
        setLoading(true);
        const result = await lookupPatient(
          fields.first,
          fields.last,
          dobToAPI(fields.dob)
        );

        if (result && result.patientId) {
          setPatientStatus('RETURNING');
          if (result.email) setFields(p => ({ ...p, email: result.email }));
          if (result.phone) setFields(p => ({ ...p, phone: result.phone }));
          if (result.address)
            setFields(p => ({ ...p, address: result.address }));
        } else {
          setPatientStatus('NEW');
        }

        setLoading(false);
        setActiveField('email');
        setStep(2);
      } catch {
        setLoading(false);
        setPatientStatus('NEW');
        setActiveField('email');
        setStep(2);
      }
      return;
    }

    // Step 2 — go to step 3
    if (step === 2) {
      setActiveField('first');
      setStep(3);
      return;
    }

    // Step 3 — submit check-in
    if (step === 3) {
      try {
        setLoading(true);

        const result = await checkInPatient({
          firstName: fields.first,
          lastName: fields.last,
          dateOfBirth: dobToAPI(fields.dob),
          phone: fields.phone,
          email: fields.email,
          address: fields.address,
          reason,
          subReason: '',
          insurance: coverage,
          patientStatus,
          visitType,
        });

        setLoading(false);
        navigation.navigate('Success', {
          ticketNumber: result.ticketNumber,
          firstName: fields.first,
        });
      } catch {
        setLoading(false);
        Alert.alert(
          'Check-In Failed',
          'Something went wrong. Please try again.'
        );
      }
    }
  };

  // ✅ Handle Back
  const handleBack = () => {
    setErrors({});
    if (step === 2) {
      setActiveField('first');
      setStep(1);
    } else if (step === 3) {
      setActiveField('email');
      setStep(2);
    }
  };

  // ✅ Row layout — side by side on iPad, stacked on iPhone
  const Row = ({ children }: { children: React.ReactNode }) => (
    <View
      style={{
        flexDirection: isPhone ? 'column' : 'row',
        gap: isPhone ? 12 : 20,
      }}
    >
      {children}
    </View>
  );

  const labelStyle = {
    marginBottom: sp(10, 8),
    fontSize: fs(14, 12),
    fontWeight: '600' as const,
    color: '#374151',
  };

  return (
    <View style={styles.screen}>

      {/* ✅ LOGO — from API branding or fallback to local */}
      {logoUrl ? (
        <Image
          source={{ uri: logoUrl }}
          style={{
            width: isPhone ? 100 : 160,
            height: isPhone ? 40 : 65,
            marginBottom: isPhone ? 8 : 16,
            alignSelf: 'center',
          }}
          resizeMode="contain"
        />
      ) : (
        <Image
          source={require('../../assets/altmed-logo.png')}
          style={{
            width: isPhone ? 100 : 160,
            height: isPhone ? 40 : 65,
            marginBottom: isPhone ? 8 : 16,
            alignSelf: 'center',
          }}
          resizeMode="contain"
        />
      )}

      {/* ✅ Form area */}
      <View style={{ flex: 1 }}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 10 }}
        >
          <Layout step={step} subtitle={subtitles[step]}>

            {/* ========== STEP 1 ========== */}
            {step === 1 && (
              <View style={{ gap: isPhone ? 10 : 0 }}>

                <Row>
                  <Input
                    label="FIRST NAME"
                    placeholder="Enter first name"
                    value={fields.first}
                    isActive={activeField === 'first'}
                    onFocus={() => setActiveField('first')}
                    hasError={!!errors.first}
                  />
                  <Input
                    label="LAST NAME"
                    placeholder="Enter last name"
                    value={fields.last}
                    isActive={activeField === 'last'}
                    onFocus={() => setActiveField('last')}
                    hasError={!!errors.last}
                  />
                </Row>

                {(!!errors.first || !!errors.last) && (
                  <View
                    style={{
                      flexDirection: isPhone ? 'column' : 'row',
                      gap: 20,
                    }}
                  >
                    <View style={{ flex: 1 }}>
                      {!!errors.first && (
                        <Text style={styles.error}>{errors.first}</Text>
                      )}
                    </View>
                    <View style={{ flex: 1 }}>
                      {!!errors.last && (
                        <Text style={styles.error}>{errors.last}</Text>
                      )}
                    </View>
                  </View>
                )}

                <Row>
                  <Input
                    label="DATE OF BIRTH"
                    placeholder="MM/DD/YYYY"
                    value={fields.dob}
                    isActive={activeField === 'dob'}
                    onFocus={() => setActiveField('dob')}
                    hasError={!!errors.dob}
                  />
                  <Input
                    label="PHONE"
                    placeholder="(555) 555-5555"
                    value={fields.phone}
                    isActive={activeField === 'phone'}
                    onFocus={() => setActiveField('phone')}
                    hasError={!!errors.phone}
                  />
                </Row>

                {(!!errors.dob || !!errors.phone) && (
                  <View
                    style={{
                      flexDirection: isPhone ? 'column' : 'row',
                      gap: 20,
                    }}
                  >
                    <View style={{ flex: 1 }}>
                      {!!errors.dob && (
                        <Text style={styles.error}>{errors.dob}</Text>
                      )}
                    </View>
                    <View style={{ flex: 1 }}>
                      {!!errors.phone && (
                        <Text style={styles.error}>{errors.phone}</Text>
                      )}
                    </View>
                  </View>
                )}

              </View>
            )}

            {/* ========== STEP 2 ========== */}
            {step === 2 && (
              <View style={{ gap: isPhone ? 10 : 0 }}>

                <Row>
                  <Input
                    label="EMAIL"
                    placeholder="name@example.com"
                    value={fields.email}
                    isActive={activeField === 'email'}
                    onFocus={() => setActiveField('email')}
                    hasError={!!errors.email}
                  />
                  <Input
                    label="ADDRESS"
                    placeholder="Enter address"
                    value={fields.address}
                    isActive={activeField === 'address'}
                    onFocus={() => setActiveField('address')}
                    hasError={!!errors.address}
                  />
                </Row>

                {(!!errors.email || !!errors.address) && (
                  <View
                    style={{
                      flexDirection: isPhone ? 'column' : 'row',
                      gap: 20,
                    }}
                  >
                    <View style={{ flex: 1 }}>
                      {!!errors.email && (
                        <Text style={styles.error}>{errors.email}</Text>
                      )}
                    </View>
                    <View style={{ flex: 1 }}>
                      {!!errors.address && (
                        <Text style={styles.error}>{errors.address}</Text>
                      )}
                    </View>
                  </View>
                )}

                {/* ✅ Reason from API */}
                <Text style={[labelStyle, { marginTop: isPhone ? 4 : 20 }]}>
                  REASON FOR VISIT
                </Text>
                <TouchableOpacity
                  onPress={() => setShowReasonModal(true)}
                  style={[
                    styles.selectBtn,
                    {
                      borderColor: errors.reason ? 'red' : '#CBD5E1',
                      height: sp(56, 44),
                      borderRadius: isPhone ? 8 : 12,
                      paddingHorizontal: sp(16, 12),
                    },
                  ]}
                >
                  <Text
                    style={{
                      fontSize: fs(16, 14),
                      color: reason ? '#0F172A' : '#94A3B8',
                    }}
                  >
                    {reason
                      ? getLabel(reasonOptions, reason)
                      : 'Tap to select reason'}
                  </Text>
                  <Text style={{ fontSize: fs(18, 14), color: '#94A3B8' }}>
                    ▼
                  </Text>
                </TouchableOpacity>

                {!!errors.reason && (
                  <Text style={styles.error}>{errors.reason}</Text>
                )}

              </View>
            )}

            {/* ========== STEP 3 ========== */}
            {step === 3 && (
              <View>

                {/* ✅ Coverage from API insurance providers */}
                <Text style={labelStyle}>COVERAGE TYPE</Text>
                <TouchableOpacity
                  onPress={() => setShowCoverageModal(true)}
                  style={[
                    styles.selectBtn,
                    {
                      height: sp(56, 44),
                      borderRadius: isPhone ? 8 : 12,
                      paddingHorizontal: sp(16, 12),
                      marginBottom: 20,
                    },
                  ]}
                >
                  <Text style={{ fontSize: fs(16, 14), color: '#0F172A' }}>
                    {coverage
                      ? getLabel(coverageOptions, coverage)
                      : 'Tap to select coverage'}
                  </Text>
                  <Text style={{ fontSize: fs(18, 14), color: '#94A3B8' }}>
                    ▼
                  </Text>
                </TouchableOpacity>

                <Text style={labelStyle}>VISIT TYPE</Text>
                <TouchableOpacity
                  onPress={() => setShowVisitTypeModal(true)}
                  style={[
                    styles.selectBtn,
                    {
                      height: sp(56, 44),
                      borderRadius: isPhone ? 8 : 12,
                      paddingHorizontal: sp(16, 12),
                    },
                  ]}
                >
                  <Text style={{ fontSize: fs(16, 14), color: '#0F172A' }}>
                    {getLabel(visitTypeOptions, visitType)}
                  </Text>
                  <Text style={{ fontSize: fs(18, 14), color: '#94A3B8' }}>
                    ▼
                  </Text>
                </TouchableOpacity>

              </View>
            )}

            {/* ========== BUTTONS ========== */}
            <View style={[styles.buttons, { marginTop: isPhone ? 12 : 24 }]}>
              {step > 1 && (
                <TouchableOpacity
                  style={[styles.backBtn, { padding: sp(16, 12) }]}
                  onPress={handleBack}
                  disabled={loading}
                >
                  <Text style={{ fontSize: fs(18, 15) }}>Back</Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity
                style={[
                  styles.nextBtn,
                  {
                    padding: sp(16, 12),
                    // ✅ Use clinic primary color
                    backgroundColor: loading ? '#93B5F5' : primaryColor,
                  },
                ]}
                onPress={handleNext}
                disabled={loading}
              >
                {loading && (
                  <ActivityIndicator
                    color="#fff"
                    size="small"
                    style={{ marginRight: 8 }}
                  />
                )}
                <Text style={{ color: '#fff', fontSize: fs(18, 15) }}>
                  {loading
                    ? step === 1
                      ? 'Looking up...'
                      : 'Checking in...'
                    : step === 3
                      ? 'Check In'
                      : 'Next'}
                </Text>
              </TouchableOpacity>
            </View>

          </Layout>
        </ScrollView>
      </View>

      {/* ✅ KEYBOARD — always visible on step 1 and 2 */}
      {step !== 3 && (
        <OnScreenKeyboard
          onKeyPress={handleKeyPress}
          onBackspace={handleBackspace}
        />
      )}

      {/* ✅ REASON MODAL — options from API */}
      <SelectModal
        visible={showReasonModal}
        title="Select Reason for Visit"
        options={reasonOptions}
        selectedValue={reason}
        onSelect={(val) => {
          setReason(val);
          setErrors((p: any) => ({ ...p, reason: '' }));
        }}
        onClose={() => setShowReasonModal(false)}
      />

      {/* ✅ COVERAGE MODAL — insurance providers from API */}
      <SelectModal
        visible={showCoverageModal}
        title="Select Coverage Type"
        options={coverageOptions}
        selectedValue={coverage}
        onSelect={setCoverage}
        onClose={() => setShowCoverageModal(false)}
      />

      {/* ✅ VISIT TYPE MODAL */}
      <SelectModal
        visible={showVisitTypeModal}
        title="Select Visit Type"
        options={visitTypeOptions}
        selectedValue={visitType}
        onSelect={setVisitType}
        onClose={() => setShowVisitTypeModal(false)}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#E6EBF4',
    paddingTop: 50,
  },
  error: {
    color: 'red',
    marginTop: 4,
    fontSize: 12,
  },
  selectBtn: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 20,
  },
  backBtn: {
    borderRadius: 12,
    backgroundColor: '#E2E8F0',
  },
  nextBtn: {
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
});