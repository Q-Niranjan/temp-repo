# Farmer Register — Conditional Rendering

Farmer register tab and related section slice files.

Conditional rules are `widget-data-options.actions[]` entries with `action` + `condition`. `column-visible-in-table` is excluded.

## Cross-section

- **File:** `farmer-tab-section.json` · **Section:** `farmer_gps_location` · **Other section:** `farmer_import_information`

```json
[
  {
    "widget-id": "farmer_latitude",
    "widget": "number",
    "widget-label": "farmer_pinned_latitude",
    "widget-data-options": {
      "actions": [
        {
          "action": "require",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.import_source",
            "operator": "empty"
          }
        }
      ]
    }
  }
]
```

## Section-wise conditional rendering

### File: `farmer-tab-section.json`

- Cross-section rules: 1
- Cross-tab rules: 0
- Sections: 10
- Sections with conditions: 8
- Condition rules: 50

#### farmer_gps_location

`section_id`: `farmer_gps_location` · `mnemonic`: `farmer_gps_location`

- **Condition rules:** 4
- **Actions:** `disable`×4

**Condition JSON (this section only):**

```json
[
  {
    "widget-id": "enumerator_latitude",
    "widget": "number",
    "widget-label": "enumerator_latitude",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.enumerator_latitude",
            "value": "__never__",
            "operator": "notEquals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "enumerator_longitude",
    "widget": "number",
    "widget-label": "enumerator_longitude",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.enumerator_longitude",
            "value": "__never__",
            "operator": "notEquals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "enumerator_altitude",
    "widget": "number",
    "widget-label": "enumerator_altitude",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.enumerator_altitude",
            "value": "__never__",
            "operator": "notEquals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "enumerator_accuracy",
    "widget": "number",
    "widget-label": "enumerator_accuracy",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.enumerator_accuracy",
            "value": "__never__",
            "operator": "notEquals"
          }
        }
      ]
    }
  }
]
```

#### farmer_identity

`section_id`: `farmer_identity` · `mnemonic`: `farmer_identity`

- **Condition rules:** 15
- **Actions:** `disable`×11, `require`×2, `show`×2

**Condition JSON (this section only):**

```json
[
  {
    "widget-id": "foundational_id",
    "widget": "oan-fayda-id",
    "widget-label": "fayda_fin",
    "widget-data-options": {
      "actions": [
        {
          "action": "show",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.has_national_id",
            "value": true,
            "operator": "equals"
          }
        },
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.last_authentication_status",
            "value": "SUCCESS",
            "operator": "equals"
          }
        },
        {
          "action": "require",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.fin",
            "operator": "empty"
          }
        }
      ]
    }
  },
  {
    "widget-id": "rid",
    "widget": "text",
    "widget-label": "fayda_rid",
    "widget-data-options": {
      "actions": [
        {
          "action": "show",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.has_national_id",
            "value": false,
            "operator": "equals"
          }
        },
        {
          "action": "require",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.has_national_id",
            "value": false,
            "operator": "equals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "national_id_foundational_id_expiry_date",
    "widget": "date",
    "widget-label": "foundational_id_expiry_date",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.foundational_id_expiry_date",
            "value": "__never__",
            "operator": "notEquals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "national_id_foundational_id_status",
    "widget": "text",
    "widget-label": "foundational_id_status",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.foundational_id_status",
            "value": "__never__",
            "operator": "notEquals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "national_id_fayda_validated",
    "widget": "select",
    "widget-label": "fayda_validated",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.fayda_validated",
            "value": "__never__",
            "operator": "notEquals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "national_id_foundational_id_description",
    "widget": "text",
    "widget-label": "foundational_id_description",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.foundational_id_description",
            "value": "__never__",
            "operator": "notEquals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "national_id_fayda_response",
    "widget": "text",
    "widget-label": "fayda_response",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.fayda_response",
            "value": "__never__",
            "operator": "notEquals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "national_id_rid_expiry_date",
    "widget": "date",
    "widget-label": "rid_expiry_date",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.rid_expiry_date",
            "value": "__never__",
            "operator": "notEquals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "national_id_rid_status",
    "widget": "text",
    "widget-label": "rid_status",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.rid_status",
            "value": "__never__",
            "operator": "notEquals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "national_id_rid_validated",
    "widget": "select",
    "widget-label": "rid_validated",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.rid_validated",
            "value": "__never__",
            "operator": "notEquals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "national_id_rid_description",
    "widget": "text",
    "widget-label": "rid_description",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.rid_description",
            "value": "__never__",
            "operator": "notEquals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "national_id_rid_response",
    "widget": "text",
    "widget-label": "rid_response",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.rid_response",
            "value": "__never__",
            "operator": "notEquals"
          }
        }
      ]
    }
  }
]
```

#### farmer_ids

`section_id`: `farmer_ids` · `mnemonic`: `farmer_ids`

- **Condition rules:** 3
- **Actions:** `disable`×3

**Condition JSON (this section only):**

```json
[
  {
    "widget-id": "pula_id",
    "widget": "text",
    "widget-label": "pula_id",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.pula_id",
            "value": "__never__",
            "operator": "notEquals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "ids_odk_farmer_id",
    "widget": "text",
    "widget-label": "ids_farmer_odk_ack_id",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.odk_farmer_id",
            "value": "__never__",
            "operator": "notEquals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "odk_member_id",
    "widget": "text",
    "widget-label": "ids_member_odk_ack_id",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.odk_member_id",
            "value": "__never__",
            "operator": "notEquals"
          }
        }
      ]
    }
  }
]
```

#### farmer_import_information

`section_id`: `farmer_import_information` · `mnemonic`: `farmer_import_information`

- **Condition rules:** 2
- **Actions:** `disable`×2

**Condition JSON (this section only):**

```json
[
  {
    "widget-id": "import_source",
    "widget": "text",
    "widget-label": "import_source",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.import_source",
            "value": "__never__",
            "operator": "notEquals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "import_information_sources",
    "widget": "text",
    "widget-label": "import_sources",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.import_sources",
            "value": "__never__",
            "operator": "notEquals"
          }
        }
      ]
    }
  }
]
```

#### farmer_location

`section_id`: `farmer_location` · `mnemonic`: `farmer_location`

- **Condition rules:** 1
- **Actions:** `require`×1

**Condition JSON (this section only):**

```json
[
  {
    "widget-id": "farmer_geo_hierarchy",
    "widget": "geo-hierarchy",
    "widget-label": "location_hierarchy",
    "widget-data-options": {
      "actions": [
        {
          "action": "require",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.other_woreda",
            "operator": "empty"
          }
        }
      ]
    }
  }
]
```

#### farmer_personal_information

`section_id`: `farmer_personal_details` · `mnemonic`: `farmer_personal_details`

- **Condition rules:** 19
- **Actions:** `disable`×9, `require`×7, `show`×3

**Condition JSON (this section only):**

```json
[
  {
    "widget-id": "first_name",
    "widget": "text",
    "widget-label": "first_name",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.last_authentication_status",
            "value": "SUCCESS",
            "operator": "equals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "middle_name",
    "widget": "text",
    "widget-label": "middle_name",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.last_authentication_status",
            "value": "SUCCESS",
            "operator": "equals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "last_name",
    "widget": "text",
    "widget-label": "last_name",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.last_authentication_status",
            "value": "SUCCESS",
            "operator": "equals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "gender",
    "widget": "select",
    "widget-label": "gender",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.last_authentication_status",
            "value": "SUCCESS",
            "operator": "equals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "birth_date",
    "widget": "date",
    "widget-label": "birth_date",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.last_authentication_status",
            "value": "SUCCESS",
            "operator": "equals"
          }
        },
        {
          "action": "require",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.knows_exact_birth_date",
            "value": true,
            "operator": "equals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "first_name_amharic",
    "widget": "text",
    "widget-label": "first_name",
    "widget-data-options": {
      "actions": [
        {
          "action": "require",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.local_language",
            "value": "Amharic",
            "operator": "equals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "father_name_amharic",
    "widget": "text",
    "widget-label": "middle_name",
    "widget-data-options": {
      "actions": [
        {
          "action": "require",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.local_language",
            "value": "Amharic",
            "operator": "equals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "grandfather_name_amharic",
    "widget": "text",
    "widget-label": "last_name",
    "widget-data-options": {
      "actions": [
        {
          "action": "require",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.local_language",
            "value": "Amharic",
            "operator": "equals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "birth_date_ec",
    "widget": "oan-ethiopian-twin",
    "widget-label": "birth_date_ec",
    "widget-data-options": {
      "actions": [
        {
          "action": "show",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.birth_date",
            "operator": "notEmpty"
          }
        }
      ]
    }
  },
  {
    "widget-id": "estimated_age",
    "widget": "number",
    "widget-label": "farmer_age",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.birth_date",
            "operator": "notEmpty"
          }
        },
        {
          "action": "require",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.knows_exact_birth_date",
            "value": false,
            "operator": "equals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "first_name_local",
    "widget": "text",
    "widget-label": "first_name",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.local_name_from_fayda",
            "value": true,
            "operator": "equals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "middle_name_local",
    "widget": "text",
    "widget-label": "middle_name",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.local_name_from_fayda",
            "value": true,
            "operator": "equals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "last_name_local",
    "widget": "text",
    "widget-label": "last_name",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.local_name_from_fayda",
            "value": true,
            "operator": "equals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "other_language",
    "widget": "text",
    "widget-label": "other_language",
    "widget-data-options": {
      "actions": [
        {
          "action": "show",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.mother_tongue",
            "value": "Other",
            "operator": "equals"
          }
        },
        {
          "action": "require",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.mother_tongue",
            "value": "Other",
            "operator": "equals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "other_local_language",
    "widget": "text",
    "widget-label": "other_local_language",
    "widget-data-options": {
      "actions": [
        {
          "action": "show",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.local_language",
            "value": "Other",
            "operator": "equals"
          }
        },
        {
          "action": "require",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.local_language",
            "value": "Other",
            "operator": "equals"
          }
        }
      ]
    }
  }
]
```

#### farmer_socio_economic_and_health

`section_id`: `farmer_socio_economic_health` · `mnemonic`: `farmer_socio_economic_health`

- **Condition rules:** 3
- **Actions:** `require`×2, `show`×1

**Condition JSON (this section only):**

```json
[
  {
    "widget-id": "source_of_income_other",
    "widget": "text",
    "widget-label": "source_of_income_other",
    "widget-data-options": {
      "actions": [
        {
          "action": "show",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.income_sources",
            "value": "other",
            "operator": "contains"
          }
        },
        {
          "action": "require",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.income_sources",
            "value": "other",
            "operator": "contains"
          }
        }
      ]
    }
  },
  {
    "widget-id": "livestock_types_owned",
    "widget": "multi-select",
    "widget-label": "livestock_types_owned",
    "widget-data-options": {
      "actions": [
        {
          "action": "require",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.farming_type",
            "value": "livestock_farming",
            "operator": "equals"
          }
        }
      ]
    }
  }
]
```

#### phone_numbers

`section_id`: `farmer_phones` · `mnemonic`: `farmer_phones`

- **Condition rules:** 2
- **Actions:** `show`×2

**Condition JSON (this section only):**

```json
[
  {
    "column-key": "phone_e164",
    "widget": "text",
    "widget-label": "phone_number_international",
    "widget-data-options": {
      "actions": [
        {
          "action": "show",
          "condition": {
            "field": "phone_e164",
            "operator": "notEmpty"
          }
        }
      ]
    }
  },
  {
    "column-key": "date_collected",
    "widget": "date",
    "widget-label": "date_collected",
    "widget-data-options": {
      "actions": [
        {
          "action": "show",
          "condition": {
            "field": "date_collected",
            "operator": "notEmpty"
          }
        }
      ]
    }
  }
]
```

<details>
<summary>Sections without conditions</summary>

- farmer_consent (`farmer_consent`)
- farmer_header (`farmer_header`)

</details>

### File: `farmer-household.json`

- Cross-section rules: 0
- Cross-tab rules: 0
- Sections: 1
- Sections with conditions: 1
- Condition rules: 3

#### farmer_household_lookup

`section_id`: `farmer_household_lookup` · `mnemonic`: `farmer_household_lookup`

- **Condition rules:** 3
- **Actions:** `require`×1, `show`×2

**Condition JSON (this section only):**

```json
[
  {
    "widget-id": "relationship_to_head",
    "widget": "select",
    "widget-label": "relationship_with_household_head",
    "widget-data-options": {
      "actions": [
        {
          "action": "show",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.is_household_head",
            "value": false,
            "operator": "equals"
          }
        },
        {
          "action": "require",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.link_internal_record_id",
            "operator": "notEmpty"
          }
        }
      ]
    }
  },
  {
    "widget-id": "household_lookup",
    "widget": "register-lookup",
    "widget-label": "household",
    "widget-data-options": {
      "actions": [
        {
          "action": "show",
          "condition": {
            "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.is_household_head",
            "value": false,
            "operator": "equals"
          }
        }
      ]
    }
  }
]
```

### File: `farmer-land.json`

- Cross-section rules: 0
- Cross-tab rules: 0
- Sections: 2
- Sections with conditions: 1
- Condition rules: 4

#### farmer_lands

`section_id`: `farmer_lands` · `mnemonic`: `farmer_lands`

- **Condition rules:** 4
- **Actions:** `require`×4

**Condition JSON (this section only):**

```json
[
  {
    "column-key": "land_kebele",
    "widget": "parent-lookup",
    "widget-label": "land_kebele",
    "widget-data-options": {
      "actions": [
        {
          "action": "require",
          "condition": {
            "field": "other_land_kebele",
            "operator": "empty"
          }
        }
      ]
    }
  },
  {
    "column-key": "land_id",
    "widget": "text",
    "widget-label": "land_id",
    "widget-data-options": {
      "actions": [
        {
          "action": "require",
          "condition": {
            "field": "land_ownership_type",
            "value": "owner",
            "operator": "equals"
          }
        }
      ]
    }
  },
  {
    "column-key": "land_size",
    "widget": "number",
    "widget-label": "land_size",
    "widget-data-options": {
      "actions": [
        {
          "action": "require",
          "condition": {
            "field": "land_ownership_type",
            "value": "owner",
            "operator": "equals"
          }
        }
      ]
    }
  },
  {
    "column-key": "certificate_storage_id",
    "widget": "parent-lookup",
    "widget-label": "land_certificate",
    "widget-data-options": {
      "actions": [
        {
          "action": "require",
          "condition": {
            "field": "land_ownership_type",
            "value": "n",
            "operator": "contains"
          }
        }
      ]
    }
  }
]
```

<details>
<summary>Sections without conditions</summary>

- land_summary (`farmer_land_summary`)

</details>

### File: `farmer-crop.json`

- Cross-section rules: 0
- Cross-tab rules: 0
- Sections: 1
- Sections with conditions: 1
- Condition rules: 1

#### farmer_crops

`section_id`: `farmer_crops` · `mnemonic`: `farmer_crops`

- **Condition rules:** 1
- **Actions:** `show`×1

**Condition JSON (this section only):**

```json
[
  {
    "column-key": "disease_type",
    "widget": "multi-select",
    "widget-label": "disease_type",
    "widget-data-options": {
      "actions": [
        {
          "action": "show",
          "condition": {
            "field": "is_diseased",
            "value": true,
            "operator": "equals"
          }
        }
      ]
    }
  }
]
```

### File: `farmer-livestock.json`

- Cross-section rules: 0
- Cross-tab rules: 0
- Sections: 1
- Sections with conditions: 1
- Condition rules: 1

#### farmer_livestocks

`section_id`: `farmer_livestock` · `mnemonic`: `farmer_livestock`

- **Condition rules:** 1
- **Actions:** `show`×1

**Condition JSON (this section only):**

```json
[
  {
    "column-key": "disease_type",
    "widget": "multi-select",
    "widget-label": "disease_type",
    "widget-data-options": {
      "actions": [
        {
          "action": "show",
          "condition": {
            "field": "is_diseased",
            "value": true,
            "operator": "equals"
          }
        }
      ]
    }
  }
]
```

### File: `farmer-farminput.json`

- Cross-section rules: 0
- Cross-tab rules: 0
- Sections: 1
- Sections with conditions: 1
- Condition rules: 4

#### farmer_farm_inputs

`section_id`: `farmer_farm_inputs` · `mnemonic`: `farmer_farm_inputs`

- **Condition rules:** 4
- **Actions:** `show`×4

**Condition JSON (this section only):**

```json
[
  {
    "column-key": "amount_fertilizer_utilized",
    "widget": "number",
    "widget-label": "amount_fertilizer_utilized",
    "widget-data-options": {
      "actions": [
        {
          "action": "show",
          "condition": {
            "field": "fertilizer_use",
            "value": true,
            "operator": "equals"
          }
        }
      ]
    }
  },
  {
    "column-key": "amount_pesticide_utilized",
    "widget": "number",
    "widget-label": "amount_pesticide_utilized",
    "widget-data-options": {
      "actions": [
        {
          "action": "show",
          "condition": {
            "field": "pesticide_use",
            "value": true,
            "operator": "equals"
          }
        }
      ]
    }
  },
  {
    "column-key": "amount_insecticide_utilized",
    "widget": "number",
    "widget-label": "amount_insecticide_utilized",
    "widget-data-options": {
      "actions": [
        {
          "action": "show",
          "condition": {
            "field": "insecticide_use",
            "value": true,
            "operator": "equals"
          }
        }
      ]
    }
  },
  {
    "column-key": "amount_improved_seed_utilized",
    "widget": "number",
    "widget-label": "amount_improved_seed_utilized",
    "widget-data-options": {
      "actions": [
        {
          "action": "show",
          "condition": {
            "field": "improved_seed_use",
            "value": true,
            "operator": "equals"
          }
        }
      ]
    }
  }
]
```

### File: `farmer-membership.json`

- Cross-section rules: 0
- Cross-tab rules: 0
- Sections: 1
- Sections with conditions: 1
- Condition rules: 6

#### farmer_memberships

`section_id`: `farmer_membership` · `mnemonic`: `farmer_membership`

- **Condition rules:** 6
- **Actions:** `show`×6

**Condition JSON (this section only):**

```json
[
  {
    "widget-id": "primary_cooperative_name",
    "widget": "select",
    "widget-label": "primary_cooperative_name",
    "widget-data-options": {
      "actions": [
        {
          "action": "show",
          "condition": {
            "field": "495f251c-83a5-4025-a307-1925712c9d0b.is_primary_cooperative_member",
            "value": true,
            "operator": "equals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "other_primary_cooperative",
    "widget": "text",
    "widget-label": "other_primary_cooperative",
    "widget-data-options": {
      "actions": [
        {
          "action": "show",
          "condition": {
            "field": "495f251c-83a5-4025-a307-1925712c9d0b.primary_cooperative_name",
            "value": "Other PC",
            "operator": "equals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "cooperative_union_name",
    "widget": "select",
    "widget-label": "cooperative_union_name",
    "widget-data-options": {
      "actions": [
        {
          "action": "show",
          "condition": {
            "field": "495f251c-83a5-4025-a307-1925712c9d0b.is_cooperative_union_member",
            "value": true,
            "operator": "equals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "other_coop_union",
    "widget": "text",
    "widget-label": "other_coop_union",
    "widget-data-options": {
      "actions": [
        {
          "action": "show",
          "condition": {
            "field": "495f251c-83a5-4025-a307-1925712c9d0b.cooperative_union_name",
            "value": "Other CU",
            "operator": "equals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "primary_commodity",
    "widget": "select",
    "widget-label": "primary_commodity",
    "widget-data-options": {
      "actions": [
        {
          "action": "show",
          "condition": {
            "field": "495f251c-83a5-4025-a307-1925712c9d0b.is_farmer_cluster_member",
            "value": true,
            "operator": "equals"
          }
        }
      ]
    }
  },
  {
    "widget-id": "farmer_cluster_role",
    "widget": "select",
    "widget-label": "farmer_cluster_role",
    "widget-data-options": {
      "actions": [
        {
          "action": "show",
          "condition": {
            "field": "495f251c-83a5-4025-a307-1925712c9d0b.is_farmer_cluster_member",
            "value": true,
            "operator": "equals"
          }
        }
      ]
    }
  }
]
```

### File: `farmer-enumerator.json`

- Cross-section rules: 0
- Cross-tab rules: 0
- Sections: 1
- Sections with conditions: 0
- Condition rules: 0

_No sections with conditional rendering in this file._

<details>
<summary>Sections without conditions</summary>

- enumerator (`farmer_enumerator`)

</details>
