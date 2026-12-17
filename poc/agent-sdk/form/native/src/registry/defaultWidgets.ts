import { widgetRegistry } from './WidgetRegistry';
import {
  TextField,
  NumberField,
  BooleanField,
  SelectField,
  DateField,
} from '../widgets';

let registered = false;

export const registerMvpWidgets = () => {
  if (registered) return;
  widgetRegistry.register({ widget: 'text', component: TextField });
  widgetRegistry.register({ widget: 'number', component: NumberField });
  widgetRegistry.register({ widget: 'boolean', component: BooleanField });
  widgetRegistry.register({ widget: 'select', component: SelectField });
  widgetRegistry.register({ widget: 'date', component: DateField });
  registered = true;
};
