import { useCallback, useEffect, useMemo, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  type BaseWidgetConfig,
  type DataSourceRequestHandler,
  type FieldContext,
  type FormRootState,
  evaluateWidgetConditions,
  getSchemaDataSource,
  getStaticDataSource,
  getWidgetValue,
  hasVisibilityRules,
  setDataSource,
  setError,
  setLoading,
  setTouched,
  setValue,
  setValues,
  setWidgetValue,
  shouldEnableWidget,
  shouldShowWidget,
  transformDataSourceOptions,
  validateWidget,
} from '@form-core';
import { useFormContext } from '../components/FormProvider';

export interface UseBaseFieldOptions {
  config: BaseWidgetConfig;
  dataSourceRequestHandler?: DataSourceRequestHandler;
  schemaData?: Record<string, any>;
  onValueChange?: (widgetId: string, value: any) => void;
}

const EMPTY_ERRORS: string[] = [];
const EMPTY_DATA_SOURCE: any[] = [];

export const useBaseField = (options: UseBaseFieldOptions): FieldContext => {
  const { config, dataSourceRequestHandler: propHandler, schemaData, onValueChange } = options;
  const dispatch = useDispatch();
  const context = useFormContext();
  const widgetId = config['widget-id'];

  const dataSourceRequestHandler = propHandler || context.dataSourceRequestHandler;
  void dataSourceRequestHandler; // API sources deferred in POC

  const values = useSelector((state: FormRootState) => state.form.values);
  const errors = useSelector(
    (state: FormRootState) => state.form.errors[widgetId] ?? EMPTY_ERRORS
  );
  const touched = useSelector(
    (state: FormRootState) => state.form.touched[widgetId] || false
  );
  const loading = useSelector(
    (state: FormRootState) => state.form.loading[widgetId] || false
  );
  const dataSourceOptions = useSelector(
    (state: FormRootState) => state.form.dataSources[widgetId] ?? EMPTY_DATA_SOURCE
  );

  const isLayoutWidget = config['widget-type'] === 'layout';
  const userHasSetValueRef = useRef(false);
  const valuesRef = useRef(values);

  useEffect(() => {
    valuesRef.current = values;
  }, [values]);

  const extractValueFromObject = useCallback((obj: any): any => {
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
      return obj;
    }
    if ('value' in obj) return obj.value;
    if ('id' in obj) return obj.id;
    if ('label' in obj) return obj.label;
    if ('name' in obj) return obj.name;
    return undefined;
  }, []);

  const currentValue = useMemo(() => {
    if (isLayoutWidget) {
      return undefined;
    }

    let value = config['widget-data-path']
      ? getWidgetValue(values, config['widget-data-path'], widgetId)
      : values[widgetId];

    if (value === undefined) {
      value = values[widgetId];
    }

    if (value !== null && value !== undefined && typeof value === 'object' && !Array.isArray(value)) {
      value = extractValueFromObject(value);
    }

    if (userHasSetValueRef.current) {
      return value;
    }

    if (value === null) {
      return null;
    }

    return value !== undefined ? value : config['widget-data-default'];
  }, [values, config, widgetId, isLayoutWidget, extractValueFromObject]);

  const resolveIsRequired = useCallback(
    (currentValues: Record<string, any>) => {
      if (isLayoutWidget || config['widget-readonly']) {
        return false;
      }
      return evaluateWidgetConditions(
        config['widget-data-options'],
        currentValues,
        config['widget-required'] ?? false
      ).required;
    },
    [config, isLayoutWidget]
  );

  const handleChange = useCallback(
    (newValue: any, validate: boolean = true) => {
      const currentValues = valuesRef.current;
      const existing =
        currentValues[widgetId] !== undefined
          ? currentValues[widgetId]
          : getWidgetValue(currentValues, config['widget-data-path'], widgetId);

      if (existing === newValue) {
        return;
      }

      if (newValue !== config['widget-data-default'] || userHasSetValueRef.current) {
        userHasSetValueRef.current = true;
      }

      if (!config['widget-data-path']) {
        dispatch(setValue({ widgetId, value: newValue }));
      } else {
        const currentValuesWithUpdate = {
          ...valuesRef.current,
          [widgetId]: newValue,
        };
        const updatedValues = setWidgetValue(
          currentValuesWithUpdate,
          config['widget-data-path'],
          widgetId,
          newValue
        );
        dispatch(setValues(updatedValues));
      }

      if (validate) {
        const validationErrors = validateWidget(
          newValue,
          config['widget-data-validation'],
          resolveIsRequired(currentValues)
        );
        dispatch(setError({ widgetId, errors: validationErrors }));
      }

      onValueChange?.(widgetId, newValue);
    },
    [config, widgetId, dispatch, onValueChange, resolveIsRequired]
  );

  const handleBlur = useCallback(() => {
    dispatch(setTouched({ widgetId, touched: true }));
    const latestValues = valuesRef.current;
    const validationErrors = validateWidget(
      currentValue,
      config['widget-data-validation'],
      resolveIsRequired(latestValues)
    );
    dispatch(setError({ widgetId, errors: validationErrors }));
  }, [currentValue, config, widgetId, dispatch, resolveIsRequired]);

  const getFieldValue = useCallback(
    (path: string) => getWidgetValue(values, path, ''),
    [values]
  );

  const isVisible = useMemo(() => {
    if (isLayoutWidget && !hasVisibilityRules(config['widget-data-options'])) {
      return true;
    }
    return shouldShowWidget(config['widget-data-options'], values);
  }, [config['widget-data-options'], values, isLayoutWidget]);

  const isEnabled = useMemo(() => {
    if (isLayoutWidget) return true;
    if (config['widget-readonly']) return false;
    return shouldEnableWidget(config['widget-data-options'], values);
  }, [config['widget-readonly'], config['widget-data-options'], values, isLayoutWidget]);

  const isRequired = useMemo(
    () => resolveIsRequired(values),
    [resolveIsRequired, values]
  );

  const dataSource = config['widget-data-source'];
  const resolvedSchemaData = schemaData || context.schemaData;
  const schemaDataKey = useMemo(
    () => (resolvedSchemaData ? JSON.stringify(resolvedSchemaData) : ''),
    [resolvedSchemaData]
  );
  const staticOptionsKey =
    dataSource?.type === 'static' ? JSON.stringify(dataSource.options ?? []) : '';
  const configKey = `${widgetId}-${dataSource?.type || 'none'}-${staticOptionsKey}`;

  useEffect(() => {
    if (!dataSource) return;
    if (dataSource.type !== 'static' && dataSource.type !== 'schema') {
      return;
    }

    dispatch(setLoading({ widgetId, loading: true }));
    try {
      let data: any[] = [];
      if (dataSource.type === 'static') {
        data = getStaticDataSource(dataSource);
      } else {
        data = getSchemaDataSource(dataSource, resolvedSchemaData || {});
      }
      const transformed = transformDataSourceOptions(
        data,
        dataSource.type === 'schema' ? dataSource.valueKey : undefined,
        dataSource.type === 'schema' ? dataSource.labelKey : undefined
      );
      dispatch(setDataSource({ widgetId, data: transformed }));
    } finally {
      dispatch(setLoading({ widgetId, loading: false }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [configKey, schemaDataKey, widgetId, dispatch]);

  useEffect(() => {
    if (isLayoutWidget) return;
    if (
      !userHasSetValueRef.current &&
      config['widget-data-default'] !== undefined &&
      currentValue === undefined
    ) {
      handleChange(config['widget-data-default'], false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLayoutWidget]);

  return {
    widgetId,
    value: currentValue,
    formattedValue: currentValue,
    error: errors,
    touched,
    loading,
    isVisible,
    isEnabled,
    isRequired,
    onChange: handleChange,
    onBlur: handleBlur,
    setError: (errs: string[]) => dispatch(setError({ widgetId, errors: errs })),
    getFieldValue,
    dataSourceOptions,
    config,
  };
};
