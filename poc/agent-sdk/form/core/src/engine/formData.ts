import type { FormRootState, FormStore } from '../store';
import type { BaseWidgetConfig, SectionConfig } from '../types';
import { getWidgetValue } from '../utils/pathUtils';
import { collectWidgets } from './collectWidgets';

/** Snapshot of current form values from the store. */
export const getFormDataFromStore = (
  store: FormStore | { getState: () => FormRootState }
): Record<string, unknown> => {
  return { ...store.getState().form.values };
};

/** Collect widget values for the given sections (by data-path / widget-id). */
export const getFormDataForSections = (
  sections: SectionConfig[],
  values: Record<string, any>
): Record<string, unknown> => {
  const widgets = sections.flatMap((section) => collectWidgets(section.panels));
  const result: Record<string, unknown> = {};

  for (const widget of widgets) {
    const widgetId = widget['widget-id'];
    if (!widgetId) continue;
    result[widgetId] = getWidgetValue(values, widget['widget-data-path'], widgetId);
  }

  return result;
};

export const listSectionWidgets = (sections: SectionConfig[]): BaseWidgetConfig[] => {
  return sections.flatMap((section) => collectWidgets(section.panels));
};
