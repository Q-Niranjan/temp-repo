import type { ReactNode } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { FieldContext } from '@form-core';

export interface FieldChromeProps {
  field: FieldContext;
  children: ReactNode;
}

export const FieldChrome = ({ field, children }: FieldChromeProps) => {
  const label = field.config['widget-label'];
  const help = field.config['widget-data-helptext'];
  const showError = field.touched && field.error.length > 0;

  return (
    <View style={styles.wrap}>
      {label ? (
        <Text style={styles.label}>
          {label}
          {field.isRequired ? <Text style={styles.required}> *</Text> : null}
        </Text>
      ) : null}
      {children}
      {help && !showError ? <Text style={styles.help}>{help}</Text> : null}
      {showError ? <Text style={styles.error}>{field.error[0]}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    width: '100%',
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#344054',
    marginBottom: 6,
  },
  required: {
    color: '#D92D20',
  },
  help: {
    marginTop: 4,
    fontSize: 12,
    color: '#667085',
  },
  error: {
    marginTop: 4,
    fontSize: 12,
    color: '#D92D20',
  },
});
