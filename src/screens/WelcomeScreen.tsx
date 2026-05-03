import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useResponsive } from '../hooks/useResponsive';
import { useClinicStore } from '../store/clinicStore';

export default function WelcomeScreen() {
  const navigation = useNavigation<any>();
  const { isPhone, fs, sp } = useResponsive();
  const branding = useClinicStore(s => s.branding);
  const booking = useClinicStore(s => s.booking);

  const headline = booking?.kioskHeadline ?? 'Welcome to Our Clinic';
  const subheadline = booking?.kioskSubheadline ?? 'Please check in using the form below.';
  const primaryColor = branding?.primaryColor ?? '#2563EB';
  const logoUrl = branding?.logoUrl ?? null;
  const clinicName = branding?.name ?? 'Medical Center';

  return (
    <View style={styles.container}>

      {/* ✅ Logo from API */}
      {logoUrl ? (
        <Image
          source={{ uri: logoUrl }}
          style={{
            width: isPhone ? 180 : 280,
            height: isPhone ? 80 : 120,
            marginBottom: sp(40, 24),
          }}
          resizeMode="contain"
        />
      ) : (
        <Text style={{
          fontSize: 60,
          marginBottom: sp(40, 24),
        }}>
          {branding?.emoji ?? '🏥'}
        </Text>
      )}

      {/* ✅ Headline from API */}
      <Text style={{
        fontSize: fs(48, 28),
        fontWeight: '800',
        color: '#0F172A',
        textAlign: 'center',
        marginBottom: sp(20, 12),
      }}>
        {headline}
      </Text>

      {/* ✅ Subheadline from API */}
      <Text style={{
        fontSize: fs(22, 16),
        color: '#64748B',
        textAlign: 'center',
        marginBottom: sp(40, 24),
        paddingHorizontal: sp(40, 20),
      }}>
        {subheadline}
      </Text>

      {/* ✅ Primary color from API */}
      <TouchableOpacity
        style={{
          backgroundColor: primaryColor,
          paddingHorizontal: sp(60, 40),
          paddingVertical: sp(20, 14),
          borderRadius: 16,
        }}
        onPress={() => navigation.navigate('CheckIn')}
      >
        <Text style={{
          color: '#fff',
          fontSize: fs(22, 17),
          fontWeight: '700',
        }}>
          Start Check-In
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E6EBF4',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
});