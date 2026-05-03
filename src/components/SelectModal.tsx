import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useResponsive } from '../hooks/useResponsive';

interface Option {
  label: string;
  value: string;
}

interface Props {
  visible: boolean;
  title: string;
  options: Option[];
  selectedValue: string;
  onSelect: (value: string) => void;
  onClose: () => void;
}

export default function SelectModal({
  visible,
  title,
  options,
  selectedValue,
  onSelect,
  onClose,
}: Props) {
  const { isPhone, fs, sp } = useResponsive();

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={[
          styles.modal,
          {
            width: isPhone ? '90%' : '50%',
            padding: sp(30, 20),
          }
        ]}>

          {/* Title */}
          <Text style={{
            fontSize: fs(22, 18),
            fontWeight: '800',
            color: '#0F172A',
            textAlign: 'center',
            marginBottom: sp(24, 16),
          }}>
            {title}
          </Text>

          {/* Options */}
          <ScrollView showsVerticalScrollIndicator={false}>
            {options.map((option) => {
              const isSelected = selectedValue === option.value;

              return (
                <TouchableOpacity
                  key={option.value}
                  onPress={() => {
                    onSelect(option.value);
                    onClose();
                  }}
                  style={[
                    styles.option,
                    {
                      backgroundColor: isSelected ? '#2563EB' : '#F1F5F9',
                      padding: sp(18, 14),
                      borderRadius: isPhone ? 10 : 14,
                      marginBottom: sp(10, 8),
                    },
                  ]}
                >
                  <Text style={{
                    fontSize: fs(18, 15),
                    fontWeight: '600',
                    color: isSelected ? '#fff' : '#0F172A',
                    textAlign: 'center',
                  }}>
                    {option.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Cancel */}
          <TouchableOpacity
            onPress={onClose}
            style={[
              styles.cancelBtn,
              {
                marginTop: sp(16, 12),
                padding: sp(16, 12),
              }
            ]}
          >
            <Text style={{
              fontSize: fs(18, 15),
              fontWeight: '600',
              color: '#64748B',
              textAlign: 'center',
            }}>
              Cancel
            </Text>
          </TouchableOpacity>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    backgroundColor: '#fff',
    borderRadius: 20,
    maxHeight: '70%',
  },
  option: {},
  cancelBtn: {
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
  },
});