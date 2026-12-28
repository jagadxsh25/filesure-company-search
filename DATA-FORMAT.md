# Company data format

Each record in `data/companies.json` represents one row from the supplied CSV:

```json
{
  "id": 1,
  "name": "Example Company Private Limited",
  "cin": "U12345TN2020PTC123456",
  "state": "Tamil Nadu",
  "status": "Active",
  "incorporationDate": "2020-04-15",
  "oldNames": ["Example Earlier Name Private Limited"],
  "paidUpCapitalInr": 123456
}
```

The source CSV fields are mapped as follows:
- `company_number` → `cin`
- `name` → `name`
- `old_name` → `oldNames` (empty when the CSV cell is blank)
- `state` → `state`
- `incorporated` → `incorporationDate`
- `status` → `status`
- `paid_up_capital_inr` → `paidUpCapitalInr`
