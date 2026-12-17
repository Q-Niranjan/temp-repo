import { TextInput, StyleSheet } from 'react-native';
import type { BaseWidgetConfig, FieldContext } from '@form-core';
import { FieldChrome } from './FieldChrome';

export interface NumberFieldProps {
  config: BaseWidgetConfig;
  field: FieldContext;
}

export const NumberField = ({ field }: NumberFieldProps) => {
  const placeholder = field.config['widget-data-placeholder'];
  const disabled = !field.isEnabled;
  const display =
    field.value === null || field.value === undefined ? '' : String(field.value);

  return (
    <FieldChrome field={field}>
      <TextInput
        style={[styles.input, disabled && styles.disabled]}
        value={display}
        onChangeText={(text) => {
          if (text === '' || text === '-') {
            field.onChange(text === '' ? '' : text);
            return;
          }
          const num = Number(text);
          field.onChange(Number.isNaN(num) ? text : num);
        }}
        onBlur={field.onBlur}
        editable={!disabled}
        keyboardType="decimal-pad"
        placeholder={placeholder}
        placeholderTextColor="#98A2B3"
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
