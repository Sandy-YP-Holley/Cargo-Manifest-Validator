# Cargo Manifest Validator 🚢 (Stricter Data Pipeline)

A highly robust, strict JavaScript data validation and transformation pipeline designed to audit cargo manifest structures before metrics normalization.

---

## 🧭 Strict Type Filtering Strategy

Unlike basic validation pipelines that rely on loose falsy logic (`!value`), this engine explicitly splits data anomalies into two distinct compliance buckets:

1. **Missing (`=== undefined`):** Triggered strictly when a required operational key is completely absent from the data payload structure.
2. **Invalid (`else if` type checking):** Triggered when a key exists but contains corrupted, null, negative, non-integer, or unmatched data primitives.

---
