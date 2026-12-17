import { Switch, View, Text, StyleSheet } from 'react-native';
import type { BaseWidgetConfig, FieldContext } from '@form-core';
import { FieldChrome } from './FieldChrome';

export interface BooleanFieldProps {
  config: BaseWidgetConfig;
  field: FieldContext;
}

export const BooleanField = ({ field }: BooleanFieldProps) => {
  const disabled = !field.isEnabled;
  const format = field.config['widget-data-format'];
  const trueLabel = format?.booleanTrueLabel || 'Yes';
  const falseLabel = format?.booleanFalseLabel || 'No';
  const checked = Boolean(field.value);

  return (
    <FieldChrome field={field}>
      <View style={styles.row}>
        <Switch
          value={checked}
          onValueChange={(next) => field.onChange(next)}
          disabled={disabled}
        />
        <Text style={styles.caption}>{checked ? trueLabel : falseLabel}</Text>
      </View>
    </FieldChrome>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  caption: {
    fontSize: 14,
    color: '#344054',
  },
});
