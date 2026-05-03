import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useResponsive } from '../hooks/useResponsive';

type InputProps = {
  label: string;
  placeholder: string;
  value: string;
  isActive?: boolean;
  onFocus?: () => void;
  hasError?: boolean;
};

export default function Input({
  label,
  placeholder,
  value,
  isActive = false,
  onFocus,
  hasError = false,
}: InputProps) {
  const { fs, sp, isPhone } = useResponsive();

  return (
    <View style={{ flex: 1 }}>
      <Text style={{
        marginBottom: sp(10, 8),
        fontSize: fs(14, 12),
        fontWeight: '600',
        color: '#374151',
      }}>
        {label}
      </Text>
      <TouchableOpacity
        onPress={onFocus}
        activeOpacity={0.8}
        style={{
          borderWidth: 2,
          borderColor: hasError ? 'red' : isActive ? '#2563EB' : '#CBD5E1',
          borderRadius: isPhone ? 8 : 12,
          paddingHorizontal: sp(16, 12),
          height: sp(56, 44),
          justifyContent: 'center',
          backgroundColor: isActive ? '#EFF6FF' : '#fff',
        }}
      >
        <Text style={{
          fontSize: fs(16, 14),
          color: value ? '#0F172A' : '#94A3B8',
        }}>
          {value || placeholder}
          {isActive && <Text style={{ color: '#2563EB' }}>|</Text>}
        </Text>
      </TouchableOpacity>
    </View>
  );
}