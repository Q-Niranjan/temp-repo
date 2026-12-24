# Household Intake — Conditional Rendering

Household ingestion pipeline form (`household_ingestion_intake`).

Conditional rules are `widget-data-options.actions[]` entries with `action` + `condition`. `column-visible-in-table` is excluded.

## Cross-section

_None._

## Section-wise conditional rendering

### File: `total-household-intake.json`

- Cross-section rules: 0
- Cross-tab rules: 0
- Sections: 4
- Sections with conditions: 1
- Condition rules: 3

#### household_members

`section_id`: `household_household_household_member_section_02` · `mnemonic`: `hh_members` · `tab`: `household_intake_tab`

- **Condition rules:** 3
- **Actions:** `disable`×1, `hide`×1, `show`×1

**Condition JSON (this section only):**

```json
[
  {
    "column-key": "relationship_to_the_head",
    "widget": "select",
    "widget-label": "relationship_to_the_head",
    "widget-data-options": {
      "actions": [
        {
          "action": "show",
          "condition": {
            "field": "is_head",
            "value": false,
            "operator": "equals"
          }
        },
        {
          "action": "hide",
          "condition": {
            "field": "is_head",
            "value": true,
            "operator": "equals"
          }
        }
      ]
    }
  },
  {
    "column-key": "odk_member_id",
    "widget": "text",
    "widget-label": "ids_member_odk_ack_id",
    "widget-data-options": {
      "actions": [
        {
          "action": "disable",
          "condition": {
            "field": "odk_member_id",
            "value": "__never__",
            "operator": "notEquals"
          }
        }
      ]
    }
  }
]
```

<details>
<summary>Sections without conditions</summary>

- household_information (`household_information`)
- household_location (`household_household_location_section_03`)
- household_other_farmers (`household_other_farmers`)

</details>
