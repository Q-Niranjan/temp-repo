import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector, useStore } from 'react-redux';
import { View, StyleSheet } from 'react-native';
import {
  type DataSourceRequestHandler,
  type FormRootState,
  type SectionConfig,
  getFormDataFromStore,
  shouldShowWidget,
  validateSection,
} from '@form-core';
import { useFormContext } from './FormProvider';
import { SectionRenderer } from './SectionRenderer';

export interface FormHandle {
  validate(): Promise<boolean>;
  getFormData(): Record<string, unknown>;
}

export interface SectionsContainerProps {
  sections: SectionConfig[];
  dataSourceRequestHandler?: DataSourceRequestHandler;
  schemaData?: Record<string, any>;
  onValueChange?: (widgetId: string, value: any) => void;
  onFormReady?: (handle: FormHandle) => void;
}

export const SectionsContainer = ({
  sections,
  dataSourceRequestHandler: propHandler,
  schemaData,
  onValueChange,
  onFormReady,
}: SectionsContainerProps) => {
  const store = useStore<FormRootState>();
  const dispatch = useDispatch();
  const { dataSourceRequestHandler: contextHandler } = useFormContext();
  const dataSourceRequestHandler = propHandler || contextHandler;

  const safeSections = sections ?? [];
  const widgetValues = useSelector((state: FormRootState) => state.form.values);

  const visibleSections = useMemo(
    () =>
      safeSections.filter((section) =>
        shouldShowWidget(section['section-data-options'], widgetValues)
      ),
    // Membership keyed by ids + option rules; avoid rebuild on every keystroke of unrelated fields.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      safeSections,
      safeSections
        .map((s) => s['section-id'])
        .join('\0'),
      JSON.stringify(
        safeSections.map((s) => s['section-data-options'] ?? null)
      ),
      // Re-evaluate when values that conditions may depend on change — use full values for correctness in POC.
      widgetValues,
    ]
  );

  const [expandedSectionId, setExpandedSectionId] = useState<string | null>(
    () => visibleSections[0]?.['section-id'] ?? null
  );

  useEffect(() => {
    if (
      expandedSectionId &&
      !visibleSections.some((s) => s['section-id'] === expandedSectionId)
    ) {
      setExpandedSectionId(visibleSections[0]?.['section-id'] ?? null);
    }
  }, [visibleSections, expandedSectionId]);

  const handleToggle = useCallback((sectionId: string) => {
    setExpandedSectionId((prev) => (prev === sectionId ? null : sectionId));
  }, []);

  const handleRef = useRef<FormHandle | null>(null);

  handleRef.current = {
    validate: async () => {
      const values = store.getState().form.values;
      let ok = true;
      for (const section of visibleSections) {
        const sectionOk = validateSection(section, values, dispatch, false);
        if (!sectionOk) ok = false;
      }
      return ok;
    },
    getFormData: () => getFormDataFromStore(store),
  };

  useEffect(() => {
    if (onFormReady && handleRef.current) {
      onFormReady(handleRef.current);
    }
  }, [onFormReady, visibleSections]);

  return (
    <View style={styles.container}>
      {visibleSections.map((section) => (
        <SectionRenderer
          key={section['section-id']}
          section={section}
          expanded={expandedSectionId === section['section-id']}
          onToggle={() => handleToggle(section['section-id'])}
          dataSourceRequestHandler={dataSourceRequestHandler}
          schemaData={schemaData}
          onValueChange={onValueChange}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
});
