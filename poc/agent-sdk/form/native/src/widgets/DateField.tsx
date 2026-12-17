import { TextInput, StyleSheet } from 'react-native';
import type { BaseWidgetConfig, FieldContext } from '@form-core';
import { FieldChrome } from './FieldChrome';

export interface DateFieldProps {
  config: BaseWidgetConfig;
  field: FieldContext;
}

/** POC: Gregorian ISO date string (YYYY-MM-DD) via text input. */
export const DateField = ({ field }: DateFieldProps) => {
  const disabled = !field.isEnabled;
  const placeholder =
    field.config['widget-data-placeholder'] || 'YYYY-MM-DD';

  return (
    <FieldChrome field={field}>
      <TextInput
        style={[styles.input, disabled && styles.disabled]}
        value={field.value != null ? String(field.value) : ''}
        onChangeText={(text) => field.onChange(text)}
        onBlur={field.onBlur}
        editable={!disabled}
        placeholder={placeholder}
        placeholderTextColor="#98A2B3"
        autoCapitalize="none"
        autoCorrect={false}
      />
    </FieldChrome>
  );
};

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#D0D5DD',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#101828',
    backgroundColor: '#FFFFFF',
  },
  disabled: {
    backgroundColor: '#F2F4F7',
    color: '#667085',
  },
});
