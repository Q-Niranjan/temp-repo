import type { BaseWidgetConfig } from '../types';

/** MVP widget types for the POC. */
export const WIDGET_TYPES_MVP = [
  'text',
  'number',
  'boolean',
  'select',
  'date',
] as const;

export type WidgetTypeMvp = (typeof WIDGET_TYPES_MVP)[number];

export function getWidgetCategory(
  widget: string
): 'input' | 'layout' | 'table' | 'group' {
  switch (widget) {
    case 'table':
    case 'dialog-table':
      return 'table';
    case 'profile':
    case 'header-section':
    case 'scores-display':
      return 'layout';
    default:
      return 'input';
  }
}

export function createDefaultWidgetConfig(widgetType: string): BaseWidgetConfig {
  const category = getWidgetCategory(widgetType);
  const config: BaseWidgetConfig = {
    widget: widgetType,
    'widget-id': `widget-${Date.now()}`,
    'widget-label': `New ${widgetType.replace(/-/g, ' ')} widget`,
    'widget-type': category,
  };

  if (category === 'input' || category === 'table') {
    config['widget-data-path'] = '';
  }

  if (category === 'table') {
    config['widget-data-columns'] = [];
  }

  return config;
}

export function isMvpWidgetType(widget: string): widget is WidgetTypeMvp {
  return (WIDGET_TYPES_MVP as readonly string[]).includes(widget);
}
