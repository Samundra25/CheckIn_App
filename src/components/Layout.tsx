import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
} from 'react-native';
import { useResponsive } from '../hooks/useResponsive';

interface Props {
  step: number;
  subtitle: string;
  children: React.ReactNode;
}

export default function Layout({ step, subtitle, children }: Props) {
  const { isPhone, fs, sp } = useResponsive();

  const translateX = useRef(new Animated.Value(80)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    translateX.setValue(80);
    opacity.setValue(0);

    Animated.parallel([
      Animated.timing(translateX, {
        toValue: 0,
        duration: 350,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 350,
        useNativeDriver: true,
      }),
    ]).start();
  }, [step]);

  return (
    <View style={[styles.card, { width: isPhone ? '95%' : '85%' }]}>

      <View style={[styles.header, { padding: sp(30, 20) }]}>
        <View style={{ flex: 1, marginRight: 10 }}>
          <Text style={[styles.headerTitle, { fontSize: fs(18, 14) }]}>
            PATIENT CHECK-IN
          </Text>
          <Text style={[styles.headerSub, { fontSize: fs(16, 12) }]}>
            {subtitle}
          </Text>
        </View>

        <View style={styles.progress}>
          {[1, 2, 3].map((i) => (
            <View
              key={i}
              style={[
                styles.progressBar,
                i <= step && styles.activeBar,
                { width: isPhone ? 28 : 40, height: isPhone ? 6 : 8 },
              ]}
            />
          ))}
        </View>
      </View>

      <View style={styles.bodyContainer}>
        <Animated.View
          style={[
            styles.body,
            {
              padding: sp(40, 20),
              transform: [{ translateX }],
              opacity,
            },
          ]}
        >
          {children}
        </Animated.View>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    overflow: 'hidden',
    alignSelf: 'center',
  },
  header: {
    backgroundColor: '#E2E8F0',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: { fontWeight: '800', color: '#2563EB' },
  headerSub: { marginTop: 5, color: '#64748B' },
  progress: { flexDirection: 'row', gap: 8 },
  progressBar: { borderRadius: 10, backgroundColor: '#CBD5E1' },
  activeBar: { backgroundColor: '#2563EB' },
  bodyContainer: { overflow: 'hidden' },
  body: {},
});