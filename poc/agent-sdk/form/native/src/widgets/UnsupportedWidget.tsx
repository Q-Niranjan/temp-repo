import { Text, StyleSheet } from 'react-native';
import type { BaseWidgetConfig, FieldContext } from '@form-core';
import { FieldChrome } from './FieldChrome';

export interface UnsupportedWidgetProps {
  config: BaseWidgetConfig;
  field: FieldContext;
}

export const UnsupportedWidget = ({ config, field }: UnsupportedWidgetProps) => {
  if (!field.isVisible) return null;

  return (
    <FieldChrome field={field}>
      <Text style={styles.message}>
        Unsupported widget type: {config.widget}
      </Text>
    </FieldChrome>
  );
};

const styles = StyleSheet.create({
  message: {
    fontSize: 13,
    color: '#B54708',
    paddingVertical: 8,
    paddingHorizontal: 10,
    backgroundColor: '#FFFAEB',
    borderRadius: 6,
  },
});
