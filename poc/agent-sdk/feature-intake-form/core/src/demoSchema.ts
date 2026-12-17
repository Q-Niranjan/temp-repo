import type { IntakeUISchema } from './types';

export const DEMO_FORM_ID = 'demo-form';

export const DEMO_INTAKE_SCHEMA: IntakeUISchema = {
  sections: [
    {
      'section-id': 'personal',
      'section-title': 'Personal details',
      panels: [
        {
          'panel-id': 'personal-main',
          'panel-orientation': 'vertical',
          widgets: [
            {
              widget: 'text',
              'widget-id': 'full_name',
              'widget-label': 'Full name',
              'widget-required': true,
              'widget-data-path': 'person.full_name',
              'widget-data-placeholder': 'Enter full name',
            },
            {
              widget: 'date',
              'widget-id': 'dob',
              'widget-label': 'Date of birth',
              'widget-data-path': 'person.dob',
              'widget-data-placeholder': 'YYYY-MM-DD',
            },
            {
              widget: 'boolean',
              'widget-id': 'is_member',
              'widget-label': 'Existing member',
              'widget-data-path': 'person.is_member',
              'widget-data-default': false,
            },
          ],
        },
      ],
    },
    {
      'section-id': 'contact',
      'section-title': 'Contact',
      panels: [
        {
          'panel-id': 'contact-main',
          widgets: [
            {
              widget: 'text',
              'widget-id': 'phone',
              'widget-label': 'Phone number',
              'widget-required': true,
              'widget-data-path': 'contact.phone',
              'widget-data-placeholder': '+91 …',
            },
            {
              widget: 'text',
              'widget-id': 'email',
              'widget-label': 'Email',
              'widget-data-path': 'contact.email',
              'widget-data-placeholder': 'name@example.com',
              'widget-data-validation': { validationType: 'email' },
            },
          ],
        },
      ],
    },
    {
      'section-id': 'household',
      'section-title': 'Household',
      panels: [
        {
          'panel-id': 'household-main',
          widgets: [
            {
              widget: 'number',
              'widget-id': 'household_size',
              'widget-label': 'Household size',
              'widget-data-path': 'household.size',
              'widget-data-validation': { min: 1 },
            },
            {
              widget: 'select',
              'widget-id': 'region',
              'widget-label': 'Region',
              'widget-data-path': 'household.region',
              'widget-data-source': {
                type: 'static',
                options: [
                  { value: 'north', label: 'North' },
                  { value: 'south', label: 'South' },
                  { value: 'east', label: 'East' },
                  { value: 'west', label: 'West' },
                ],
              },
            },
          ],
        },
      ],
    },
    {
      'section-id': 'livelihood',
      'section-title': 'Livelihood',
      panels: [
        {
          'panel-id': 'livelihood-main',
          widgets: [
            {
              widget: 'select',
              'widget-id': 'occupation',
              'widget-label': 'Primary occupation',
              'widget-data-path': 'livelihood.occupation',
              'widget-data-source': {
                type: 'static',
                options: [
                  { value: 'farmer', label: 'Farmer' },
                  { value: 'wage_worker', label: 'Wage worker' },
                  { value: 'self_employed', label: 'Self-employed' },
                  { value: 'other', label: 'Other' },
                ],
              },
            },
            {
              widget: 'number',
              'widget-id': 'monthly_income',
              'widget-label': 'Monthly income',
              'widget-data-path': 'livelihood.monthly_income',
              'widget-data-validation': { min: 0 },
            },
          ],
        },
      ],
    },
    {
      'section-id': 'declaration',
      'section-title': 'Declaration',
      panels: [
        {
          'panel-id': 'declaration-main',
          widgets: [
            {
              widget: 'boolean',
              'widget-id': 'info_accurate',
              'widget-label': 'I confirm the information is accurate',
              'widget-required': true,
              'widget-data-path': 'declaration.info_accurate',
              'widget-data-default': false,
            },
            {
              widget: 'text',
              'widget-id': 'notes',
              'widget-label': 'Additional notes',
              'widget-data-path': 'declaration.notes',
              'widget-data-placeholder': 'Optional',
            },
          ],
        },
      ],
    },
  ],
};