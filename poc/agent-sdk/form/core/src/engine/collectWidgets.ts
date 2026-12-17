import type { BaseWidgetConfig, PanelConfig } from '../types';

export const collectWidgets = (panels: PanelConfig[]): BaseWidgetConfig[] => {
  let widgets: BaseWidgetConfig[] = [];
  panels.forEach((panel) => {
    if (panel.widgets) {
      widgets = [...widgets, ...panel.widgets];
    }
    if (panel.panels) {
      widgets = [...widgets, ...collectWidgets(panel.panels)];
    }
  });
  return widgets;
};
