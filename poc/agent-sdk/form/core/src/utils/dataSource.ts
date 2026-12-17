import type { DataSource } from '../types';
import { getValueByPath } from './pathUtils';

/** POC: static options only. */
export const getStaticDataSource = (
  dataSource: Extract<DataSource, { type: 'static' }>
): any[] => {
  return dataSource.options || [];
};

/** POC: schema path options only (no API). */
export const getSchemaDataSource = (
  dataSource: Extract<DataSource, { type: 'schema' }>,
  schemaData: Record<string, any>
): any[] => {
  const data = getValueByPath(schemaData, dataSource.path);
  return Array.isArray(data) ? data : [];
};

export const transformDataSourceOptions = (
  data: any[],
  valueKey?: string,
  labelKey?: string
): Array<{ value: any; label: string }> => {
  if (!valueKey || !labelKey) {
    return data.map((item) => {
      if (typeof item === 'object' && item !== null && 'value' in item && 'label' in item) {
        return item;
      }
      return { value: item, label: String(item) };
    });
  }

  return data.map((item) => {
    const value = item[valueKey];
    const label =
      item[labelKey] || item.name || item.label || item.mnemonic || String(value);
    return { value, label };
  });
};
