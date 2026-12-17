import {
  setError,
  setTouched,
  type FormDispatch,
} from '../store';
import type { SectionConfig } from '../types';
import {
  shouldEnableWidget,
  shouldRequireWidget,
  shouldShowWidget,
} from '../utils/conditions';
import { getWidgetValue } from '../utils/pathUtils';
import { validateWidget } from '../utils/validation';
import { collectWidgets } from './collectWidgets';

/**
 * Flat-widget section validation for the POC (no table / supporting-doc branches).
 */
export const validateSection = (
  section: SectionConfig,
  currentSchemaData: Record<string, any>,
  dispatch: FormDispatch,
  skipRequired: boolean = false
): boolean => {
  const allWidgets = collectWidgets(section.panels);
  let isValid = true;

  for (const widget of allWidgets) {
    const isVisible = shouldShowWidget(
      widget['widget-data-options'],
      currentSchemaData
    );
    if (!isVisible) continue;

    const isEnabled = shouldEnableWidget(
      widget['widget-data-options'],
      currentSchemaData
    );
    if (!isEnabled) continue;

    const widgetId = widget['widget-id'];
    const value = getWidgetValue(
      currentSchemaData,
      widget['widget-data-path'],
      widgetId
    );

    const isRequired = shouldRequireWidget(
      widget['widget-data-options'],
      currentSchemaData,
      widget['widget-required'] ?? false
    );

    const errors = validateWidget(
      value,
      widget['widget-data-validation'],
      isRequired,
      skipRequired
    );

    if (errors.length > 0) {
      isValid = false;
      dispatch(setTouched({ widgetId, touched: true }));
      dispatch(setError({ widgetId, errors }));
    } else {
      dispatch(setTouched({ widgetId, touched: false }));
      dispatch(setError({ widgetId, errors: [] }));
    }
  }

  return isValid;
};
