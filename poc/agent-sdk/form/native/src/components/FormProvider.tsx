import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from 'react';
import { Provider } from 'react-redux';
import {
  createFormStore,
  setValues,
  type DataSourceRequestHandler,
  type FormStore,
} from '@form-core';
import { View, StyleSheet } from 'react-native';

export interface FormProviderProps {
  store?: FormStore;
  dataSourceRequestHandler?: DataSourceRequestHandler;
  schemaData?: Record<string, any>;
  children: ReactNode;
}

const FormContext = createContext<{
  dataSourceRequestHandler?: DataSourceRequestHandler;
  schemaData?: Record<string, any>;
}>({
  dataSourceRequestHandler: undefined,
  schemaData: undefined,
});

export const useFormContext = () => useContext(FormContext);

export const FormProvider = ({
  store,
  dataSourceRequestHandler,
  schemaData,
  children,
}: FormProviderProps) => {
  const formStore = useMemo(() => store || createFormStore(), [store]);

  const contextValue = useMemo(
    () => ({
      dataSourceRequestHandler,
      schemaData,
    }),
    [dataSourceRequestHandler, schemaData]
  );

  useEffect(() => {
    if (schemaData) {
      formStore.dispatch(setValues(schemaData));
    }
  }, [schemaData, formStore]);

  return (
    <Provider store={formStore}>
      <FormContext.Provider value={contextValue}>
        <View style={styles.root}>{children}</View>
      </FormContext.Provider>
    </Provider>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
