# Security and student-data handling

- Treat student IDs, names, scores, rankings and reports as confidential education records.
- Keep this repository free of real student records and exported data.
- Do not rely on client-side hiding or a JavaScript password as access control.
- Before production use, implement authenticated director accounts and server-side authorisation for every read and write operation.
- Restrict public views to aggregated, non-identifying statistics.
- Protect database and backup storage; use encrypted transport and appropriately managed secrets.
- Maintain audit records for score corrections, transfers, imports and administrative changes.
- Test access permissions and backup restoration before onboarding real student records.
