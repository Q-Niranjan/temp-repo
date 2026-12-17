import type { DataSourceRequestHandler, SectionConfig } from '@form-core';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { PanelRenderer } from './PanelRenderer';

export interface SectionRendererProps {
  section: SectionConfig;
  expanded: boolean;
  onToggle: () => void;
  dataSourceRequestHandler?: DataSourceRequestHandler;
  schemaData?: Record<string, any>;
  onValueChange?: (widgetId: string, value: any) => void;
}

export const SectionRenderer = ({
  section,
  expanded,
  onToggle,
  dataSourceRequestHandler,
  schemaData,
  onValueChange,
}: SectionRendererProps) => {
  const title = section['section-title'] || section['section-id'];

  return (
    <View style={styles.section} testID={`section-${section['section-id']}`}>
      <Pressable onPress={onToggle} style={styles.header} accessibilityRole="button">
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.chevron}>{expanded ? '▾' : '▸'}</Text>
      </Pressable>
      {expanded ? (
        <View style={styles.body}>
          {(section.panels || []).map((panel) => (
            <PanelRenderer
              key={panel['panel-id']}
              panel={panel}
              dataSourceRequestHandler={dataSourceRequestHandler}
              schemaData={schemaData}
              onValueChange={onValueChange}
            />
          ))}
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#D0D5DD',
    borderRadius: 8,
    marginBottom: 12,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: '#F9FAFB',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#101828',
    flex: 1,
  },
  chevron: {
    fontSize: 16,
    color: '#667085',
    marginLeft: 8,
  },
  body: {
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
});
