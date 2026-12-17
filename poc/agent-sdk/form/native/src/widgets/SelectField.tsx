import { useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  FlatList,
  Text,
  View,
  StyleSheet,
} from 'react-native';
import type { BaseWidgetConfig, FieldContext } from '@form-core';
import { FieldChrome } from './FieldChrome';

export interface SelectFieldProps {
  config: BaseWidgetConfig;
  field: FieldContext;
}

export const SelectField = ({ field }: SelectFieldProps) => {
  const [open, setOpen] = useState(false);
  const disabled = !field.isEnabled;
  const placeholder = field.config['widget-data-placeholder'] || 'Select…';

  const options = field.dataSourceOptions;

  const selectedLabel = useMemo(() => {
    const match = options.find((opt) => opt.value === field.value);
    return match?.label;
  }, [options, field.value]);

  return (
    <FieldChrome field={field}>
      <Pressable
        style={[styles.trigger, disabled && styles.disabled]}
        onPress={() => {
          if (!disabled) setOpen(true);
        }}
        accessibilityRole="button"
      >
        <Text style={selectedLabel ? styles.value : styles.placeholder}>
          {selectedLabel || placeholder}
        </Text>
        <Text style={styles.chevron}>▾</Text>
      </Pressable>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>
              {field.config['widget-label'] || 'Select'}
            </Text>
            <FlatList
              data={options}
              keyExtractor={(item, index) => `${String(item.value)}-${index}`}
              renderItem={({ item }) => {
                const selected = item.value === field.value;
                return (
                  <Pressable
                    style={[styles.option, selected && styles.optionSelected]}
                    onPress={() => {
                      field.onChange(item.value);
                      setOpen(false);
                      field.onBlur();
                    }}
                  >
                    <Text style={styles.optionLabel}>{item.label}</Text>
                  </Pressable>
                );
              }}
              ListEmptyComponent={
                <Text style={styles.empty}>No options available</Text>
              }
            />
          </View>
        </Pressable>
      </Modal>
    </FieldChrome>
  );
};

const styles = StyleSheet.create({
  trigger: {
    borderWidth: 1,
    borderColor: '#D0D5DD',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
  },
  disabled: {
    backgroundColor: '#F2F4F7',
  },
  value: {
    fontSize: 15,
    color: '#101828',
    flex: 1,
  },
  placeholder: {
    fontSize: 15,
    color: '#98A2B3',
    flex: 1,
  },
  chevron: {
    color: '#667085',
    marginLeft: 8,
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(16, 24, 40, 0.4)',
    justifyContent: 'flex-end',
  },
  sheet: {
    maxHeight: '60%',
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingTop: 12,
    paddingBottom: 24,
  },
  sheetTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#101828',
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  option: {
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  optionSelected: {
    backgroundColor: '#F2F4F7',
  },
  optionLabel: {
    fontSize: 15,
    color: '#101828',
  },
  empty: {
    padding: 16,
    color: '#667085',
  },
});
