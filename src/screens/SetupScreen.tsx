import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Image,
} from 'react-native';
import { useResponsive } from '../hooks/useResponsive';
import { fetchClinicSettings } from '../services/api';
import { saveClinicId, saveClinicData } from '../services/storage';
import { useClinicStore } from '../store/clinicStore';
import OnScreenKeyboard from '../components/OnScreenKeyboard';

export default function SetupScreen({ navigation }: any) {
  const { isPhone, fs, sp } = useResponsive();
  const setClinicData = useClinicStore(s => s.setClinicData);

  const [identifier, setIdentifier] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isActive, setIsActive] = useState(true);

  const handleKeyPress = useCallback((key: string) => {
    setIdentifier(prev => prev + key);
    setError('');
  }, []);

  const handleBackspace = useCallback(() => {
    setIdentifier(prev => prev.substring(0, prev.length - 1));
  }, []);

  const handleContinue = async () => {
    if (!identifier.trim()) {
      setError('Please enter a clinic identifier');
      return;
    }

    try {
      setLoading(true);
      setError('');

      // ✅ Call the settings API
      const data = await fetchClinicSettings(identifier.trim());

      if (!data || !data.clinic) {
        setError('Clinic not found. Please check the identifier and try again.');
        setLoading(false);
        return;
      }

      // ✅ Save to device permanently
      await saveClinicId(data.clinic.id);
      await saveClinicData(data);

      // ✅ Save to store
      setClinicData(data);

      setLoading(false);

      // ✅ Go to Welcome
      navigation.replace('Welcome');

    } catch (err: any) {
      setLoading(false);
      if (err?.response?.status === 404) {
        setError('Clinic not found. Please check the identifier.');
      } else {
        setError('Could not connect. Please check your internet connection.');
      }
    }
  };

  return (
    <View style={styles.screen}>

      {/* Top half — form */}
      <View style={styles.topSection}>

        {/* Logo placeholder */}
        <View style={styles.logoPlaceholder}>
          <Text style={{ fontSize: 40 }}>🏥</Text>
        </View>

        <Text style={{
          fontSize: fs(32, 22),
          fontWeight: '800',
          color: '#0F172A',
          textAlign: 'center',
          marginBottom: sp(10, 8),
        }}>
          Open Patient Kiosk
        </Text>

        <Text style={{
          fontSize: fs(18, 14),
          color: '#64748B',
          textAlign: 'center',
          marginBottom: sp(40, 24),
          paddingHorizontal: sp(40, 20),
        }}>
          Choose the clinic this self check-in tablet belongs to.
        </Text>

        {/* Input field */}
        <View style={{ width: isPhone ? '90%' : '50%', marginBottom: 16 }}>
          <Text style={{
            fontSize: fs(14, 12),
            fontWeight: '600',
            color: '#374151',
            marginBottom: 10,
          }}>
            CLINIC IDENTIFIER
          </Text>

          <Text style={{
            fontSize: fs(12, 10),
            color: '#94A3B8',
            marginBottom: 12,
          }}>
            clinic-id, slug, subdomain, or domain
          </Text>

          {/* Custom input display */}
          <TouchableOpacity
            onPress={() => setIsActive(true)}
            activeOpacity={0.8}
            style={[
              styles.inputBox,
              {
                borderColor: error ? 'red' : isActive ? '#2563EB' : '#CBD5E1',
                backgroundColor: isActive ? '#EFF6FF' : '#fff',
                height: sp(60, 48),
                borderRadius: isPhone ? 10 : 14,
                paddingHorizontal: sp(20, 14),
              }
            ]}
          >
            <Text style={{
              fontSize: fs(18, 15),
              color: identifier ? '#0F172A' : '#94A3B8',
            }}>
              {identifier || 'Enter clinic identifier'}
              {isActive && (
                <Text style={{ color: '#2563EB' }}>|</Text>
              )}
            </Text>
          </TouchableOpacity>

          {!!error && (
            <Text style={{ color: 'red', marginTop: 8, fontSize: fs(14, 12) }}>
              {error}
            </Text>
          )}
        </View>

        {/* Continue button */}
        <TouchableOpacity
          style={[
            styles.continueBtn,
            {
              paddingHorizontal: sp(60, 40),
              paddingVertical: sp(18, 14),
              backgroundColor: loading ? '#93B5F5' : '#2563EB',
              opacity: loading ? 0.8 : 1,
            }
          ]}
          onPress={handleContinue}
          disabled={loading}
        >
          {loading && <ActivityIndicator color="#fff" size="small" style={{ marginRight: 10 }} />}
          <Text style={{
            color: '#fff',
            fontSize: fs(20, 16),
            fontWeight: '700',
          }}>
            {loading ? 'Connecting...' : 'Continue'}
          </Text>
        </TouchableOpacity>

      </View>

      {/* Bottom — keyboard */}
      <OnScreenKeyboard
        onKeyPress={handleKeyPress}
        onBackspace={handleBackspace}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#E6EBF4',
  },
  topSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 40,
  },
  logoPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  inputBox: {
    borderWidth: 2,
    justifyContent: 'center',
  },
  continueBtn: {
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
});