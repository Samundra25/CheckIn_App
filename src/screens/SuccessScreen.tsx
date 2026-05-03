import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';
import { useResponsive } from '../hooks/useResponsive';

export default function SuccessScreen({ route, navigation }: any) {
  const { isPhone, fs, sp } = useResponsive();

  const ticketNumber = route?.params?.ticketNumber ?? '—';
  const firstName = route?.params?.firstName ?? 'Patient';

  return (
    <View style={styles.container}>

      <Image
        source={require('../../assets/altmed-logo.png')}
        style={{
          width: isPhone ? 130 : 180,
          height: isPhone ? 55 : 80,
          marginBottom: sp(40, 24),
        }}
        resizeMode="contain"
      />

      {/* Green checkmark */}
      <View style={{
        width: isPhone ? 70 : 100,
        height: isPhone ? 70 : 100,
        borderRadius: isPhone ? 35 : 50,
        backgroundColor: '#22C55E',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: sp(30, 20),
      }}>
        <Text style={{
          fontSize: isPhone ? 34 : 50,
          color: '#fff',
          fontWeight: '800',
        }}>
          ✓
        </Text>
      </View>

      <Text style={{
        fontSize: fs(36, 24),
        fontWeight: '800',
        color: '#0F172A',
        textAlign: 'center',
        marginBottom: sp(16, 10),
      }}>
        Check-In Successful!
      </Text>

      <Text style={{
        fontSize: fs(18, 14),
        color: '#64748B',
        textAlign: 'center',
        marginBottom: sp(40, 24),
      }}>
        Welcome, {firstName}. You have been added to the queue.
      </Text>

      {/* Ticket box */}
      <View style={{
        backgroundColor: '#2563EB',
        borderRadius: 20,
        paddingVertical: sp(30, 20),
        paddingHorizontal: sp(60, 40),
        alignItems: 'center',
        marginBottom: sp(30, 20),
      }}>
        <Text style={{
          color: '#BFDBFE',
          fontSize: fs(14, 11),
          fontWeight: '600',
          letterSpacing: 2,
          marginBottom: 10,
        }}>
          YOUR TICKET NUMBER
        </Text>
        <Text style={{
          color: '#fff',
          fontSize: fs(56, 40),
          fontWeight: '900',
          letterSpacing: 4,
        }}>
          {ticketNumber}
        </Text>
      </View>

      <Text style={{
        fontSize: fs(16, 13),
        color: '#64748B',
        textAlign: 'center',
        marginBottom: sp(40, 24),
      }}>
        Please have a seat. You will be called shortly.
      </Text>

      <TouchableOpacity
        style={{
          backgroundColor: '#2563EB',
          paddingHorizontal: sp(60, 40),
          paddingVertical: sp(18, 12),
          borderRadius: 16,
        }}
        onPress={() => navigation.navigate('Welcome')}
      >
        <Text style={{
          color: '#fff',
          fontSize: fs(20, 16),
          fontWeight: '700',
        }}>
          Done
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