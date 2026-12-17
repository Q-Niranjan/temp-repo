import type { DataSourceRequestHandler, PanelConfig } from '@form-core';
import { View, StyleSheet } from 'react-native';
import { WidgetRenderer } from './WidgetRenderer';

export interface PanelRendererProps {
  panel: PanelConfig;
  dataSourceRequestHandler?: DataSourceRequestHandler;
  schemaData?: Record<string, any>;
  onValueChange?: (widgetId: string, value: any) => void;
}

export const PanelRenderer = ({
  panel,
  dataSourceRequestHandler,
  schemaData,
  onValueChange,
}: PanelRendererProps) => {
  const orientation = panel['panel-orientation'] || 'vertical';
  const nestedPanels = panel.panels || [];
  const widgets = panel.widgets || [];
  const isHorizontal = orientation === 'horizontal';

  return (
    <View
      style={[
        styles.panel,
        isHorizontal ? styles.horizontal : styles.vertical,
      ]}
      testID={`panel-${panel['panel-id']}`}
    >
      {nestedPanels.map((nested) => (
        <View key={nested['panel-id']} style={styles.nested}>
          <PanelRenderer
            panel={nested}
            dataSourceRequestHandler={dataSourceRequestHandler}
            schemaData={schemaData}
            onValueChange={onValueChange}
          />
        </View>
      ))}
      {widgets.map((widget) => (
        <WidgetRenderer
          key={widget['widget-id']}
          config={widget}
          dataSourceRequestHandler={dataSourceRequestHandler}
          schemaData={schemaData}
          onValueChange={onValueChange}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  panel: {
    width: '100%',
  },
  vertical: {
    flexDirection: 'column',
  },
  horizontal: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  nested: {
    flexGrow: 1,
    flexShrink: 1,
    minWidth: 0,
  },
});
