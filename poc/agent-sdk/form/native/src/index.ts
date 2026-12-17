export {
  createFormStore,
  setValue,
  setValues,
  replaceValues,
  setError,
  setTouched,
  setLoading,
  setDataSource,
  resetWidget,
  resetAll,
  collectWidgets,
  validateSection,
  getFormDataFromStore,
  getFormDataForSections,
  listSectionWidgets,
  WIDGET_TYPES_MVP,
  createDefaultWidgetConfig,
  getWidgetCategory,
  isMvpWidgetType,
  getValueByPath,
  setValueByPath,
  getWidgetValue,
  setWidgetValue,
  validateWidget,
  shouldShowWidget,
  shouldEnableWidget,
  shouldRequireWidget,
  evaluateCondition,
  evaluateWidgetConditions,
  getStaticDataSource,
  getSchemaDataSource,
  transformDataSourceOptions,
} from '@form-core';

export type {
  UISchema,
  SectionConfig,
  PanelConfig,
  BaseWidgetConfig,
  DataSourceRequestHandler,
  DataSource,
  FieldContext,
  FormStore,
  FormRootState,
  FormDispatch,
  WidgetTypeMvp,
  WidgetValidation,
  WidgetOptions,
  WidgetState,
  WidgetValue,
  ParseableSchema,
} from '@form-core';

export { FormProvider, useFormContext } from './components/FormProvider';
export type { FormProviderProps } from './components/FormProvider';
export { WidgetRenderer } from './components/WidgetRenderer';
export { PanelRenderer } from './components/PanelRenderer';
export { SectionRenderer } from './components/SectionRenderer';
export { SectionsContainer } from './components/SectionsContainer';
export type { FormHandle, SectionsContainerProps } from './components/SectionsContainer';

export { useBaseField } from './hooks/useBaseField';
export type { UseBaseFieldOptions } from './hooks/useBaseField';

export { widgetRegistry } from './registry/WidgetRegistry';
export type { WidgetRegistryEntry, WidgetComponent } from './registry/WidgetRegistry';
export { registerMvpWidgets } from './registry/defaultWidgets';

export * from './widgets';

import { registerMvpWidgets } from './registry/defaultWidgets';
registerMvpWidgets();
