import React from 'react';
import type { BaseWidgetConfig, FieldContext } from '@form-core';

export type WidgetComponent = React.ComponentType<{
  config: BaseWidgetConfig;
  field: FieldContext;
}>;

export interface WidgetRegistryEntry {
  widget: string;
  component: WidgetComponent;
  defaultProps?: Record<string, any>;
}

class WidgetRegistry {
  private widgets: Map<string, WidgetRegistryEntry> = new Map();

  register(entry: WidgetRegistryEntry): void {
    this.widgets.set(entry.widget, entry);
  }

  registerMany(entries: WidgetRegistryEntry[]): void {
    entries.forEach((entry) => this.register(entry));
  }

  get(widgetName: string): WidgetRegistryEntry | undefined {
    return this.widgets.get(widgetName);
  }

  has(widgetName: string): boolean {
    return this.widgets.has(widgetName);
  }

  getAll(): WidgetRegistryEntry[] {
    return Array.from(this.widgets.values());
  }

  unregister(widgetName: string): boolean {
    return this.widgets.delete(widgetName);
  }

  clear(): void {
    this.widgets.clear();
  }

  render(
    config: BaseWidgetConfig,
    field: FieldContext,
    fallback?: WidgetComponent
  ): React.ReactNode {
    const entry = this.get(config.widget);
    if (!entry) {
      if (fallback) {
        return React.createElement(fallback, { config, field });
      }
      console.warn(`Widget "${config.widget}" is not registered`);
      return null;
    }

    return React.createElement(entry.component, {
      config,
      field,
      ...entry.defaultProps,
    });
  }
}

export const widgetRegistry = new WidgetRegistry();
