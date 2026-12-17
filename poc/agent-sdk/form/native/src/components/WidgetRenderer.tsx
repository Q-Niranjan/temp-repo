import type { BaseWidgetConfig, DataSourceRequestHandler } from '@form-core';
import { View, StyleSheet } from 'react-native';
import { useBaseField } from '../hooks/useBaseField';
import { widgetRegistry } from '../registry/WidgetRegistry';
import { useFormContext } from './FormProvider';
import { UnsupportedWidget } from '../widgets/UnsupportedWidget';

export interface WidgetRendererProps {
  config: BaseWidgetConfig;
  dataSourceRequestHandler?: DataSourceRequestHandler;
  schemaData?: Record<string, any>;
  onValueChange?: (widgetId: string, value: any) => void;
}

export const WidgetRenderer = ({
  config,
  dataSourceRequestHandler: propHandler,
  schemaData: propSchemaData,
  onValueChange,
}: WidgetRendererProps) => {
  const context = useFormContext();
  const dataSourceRequestHandler = propHandler || context.dataSourceRequestHandler;
  const schemaData = propSchemaData || context.schemaData;

  const field = useBaseField({
    config,
    dataSourceRequestHandler,
    schemaData,
    onValueChange,
  });

  if (!field.isVisible) {
    return null;
  }

  return (
    <View style={styles.container} testID={`widget-${field.widgetId}`}>
      {widgetRegistry.render(config, field, UnsupportedWidget)}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
});
