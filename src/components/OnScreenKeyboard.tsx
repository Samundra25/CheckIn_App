import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useResponsive } from '../hooks/useResponsive';

interface Props {
  onKeyPress: (key: string) => void;
  onBackspace: () => void;
}

export default function OnScreenKeyboard({ onKeyPress, onBackspace }: Props) {
  const { isPhone } = useResponsive();

  const keySize = isPhone ? 30 : 50;
  const keyFontSize = isPhone ? 13 : 19;
  const keyMargin = isPhone ? 2 : 3;

  const numberRow = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];

  const row1 = ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'];
  const row2 = ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'];
  const row3 = ['z', 'x', 'c', 'v', 'b', 'n', 'm'];

  const specialRow = ['@', '.', '-', '_', '/'];

  const renderKey = (key: string, customWidth?: number, bgColor?: string) => (
    <TouchableOpacity
      key={key}
      onPress={() => onKeyPress(key)}
      style={[
        styles.key,
        {
          width: customWidth || keySize,
          height: keySize,
          margin: keyMargin,
          borderRadius: isPhone ? 5 : 7,
          backgroundColor: bgColor || '#fff',
        },
      ]}
    >
      <Text style={{
        fontSize: keyFontSize,
        color: '#0F172A',
        fontWeight: '500',
      }}>
        {key}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={[
      styles.container,
      { padding: isPhone ? 4 : 8 }
    ]}>

      {/* Number row */}
      <View style={styles.row}>
        {numberRow.map((k) => renderKey(k))}
      </View>

      {/* Letter rows */}
      <View style={styles.row}>
        {row1.map((k) => renderKey(k))}
      </View>

      <View style={styles.row}>
        {row2.map((k) => renderKey(k))}
      </View>

      <View style={styles.row}>
        {row3.map((k) => renderKey(k))}
      </View>

      {/* Special characters + space + backspace */}
      <View style={styles.row}>
        {specialRow.map((k) => renderKey(k, undefined, '#F1F5F9'))}

        {/* Space */}
        <TouchableOpacity
          onPress={() => onKeyPress(' ')}
          style={[
            styles.key,
            {
              width: isPhone ? 100 : 180,
              height: keySize,
              margin: keyMargin,
              borderRadius: isPhone ? 5 : 7,
              backgroundColor: '#F1F5F9',
            },
          ]}
        >
          <Text style={{ fontSize: keyFontSize, color: '#64748B' }}>space</Text>
        </TouchableOpacity>

        {/* Backspace */}
        <TouchableOpacity
          onPress={onBackspace}
          style={[
            styles.key,
            {
              width: isPhone ? 56 : 80,
              height: keySize,
              margin: keyMargin,
              borderRadius: isPhone ? 5 : 7,
              backgroundColor: '#FEE2E2',
            },
          ]}
        >
          <Text style={{
            fontSize: keyFontSize,
            color: '#DC2626',
            fontWeight: '600',
          }}>
            ⌫
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#E2E8F0',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  key: {
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 1,
    elevation: 1,
  },
});