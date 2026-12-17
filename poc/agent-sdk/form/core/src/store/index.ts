import { configureStore } from '@reduxjs/toolkit';
import formReducer from './formSlice';

export const createFormStore = () =>
  configureStore({
    reducer: {
      form: formReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: [
            'form/setValue',
            'form/setValues',
            'form/replaceValues',
            'form/setError',
          ],
          ignoredPaths: ['form.values'],
        },
      }),
  });

export type FormStore = ReturnType<typeof createFormStore>;
export type FormRootState = ReturnType<FormStore['getState']>;
export type FormDispatch = FormStore['dispatch'];

export {
  setValue,
  setValues,
  replaceValues,
  setError,
  setTouched,
  setLoading,
  setDataSource,
  resetWidget,
  resetAll,
} from './formSlice';
