# APIS Official System Specification

**Product:** Academic Performance Intelligence System (APIS)  
**Repository:** LilrichyBlacking/APIS  
**Specification status:** Approved requirements baseline

## 1. Departments
- Arts
- Engineering Science
- Medical Science
- Commercial

## 2. Student identity and profiles
- Use the existing student ID supplied by the institution as the permanent identifier.
- Do not generate replacement IDs.
- Student IDs must be unique, including across archived profiles.
- Student profiles contain student ID, name, active department, results, assessment count, average, grade, eligibility and ranking information.

## 3. Assessment and score model
- One assessment event may contain results for multiple subjects.
- An assessment event is identified by its assessment name and date (or a stable assessment ID).
- Each score row belongs to one student, one assessment event and one subject.
- Reject duplicate student + assessment + subject entries.
- Accept different maximum marks, including /20, /50 and /100.
- Validate that maximum score is greater than zero and raw score is between zero and maximum score, inclusive.
- Missing scores are absent data, never zero.
- Import new results append-only. Do not overwrite existing results during normal imports.
- Corrections are director-authorised and must be recorded in an audit history.

## 4. Calculations
- Convert each raw score to percentage: (raw score / maximum score) × 100.
- First calculate the mean of a student's valid subject percentages within each assessment event. That event-level mean is the student's percentage for that assessment.
- Overall student average is the arithmetic mean of the student's event-level assessment percentages. Each assessment event therefore has equal weight, even when assessments contain different numbers of subjects.
- Subject average is calculated separately as the arithmetic mean of that student's valid percentages in the subject across distinct assessment events.
- Assessment count is the number of distinct assessment events in which the student has at least one valid result.
- Department average is the arithmetic mean of eligible students' overall averages.
- Preserve full precision for calculations and tie comparisons; display averages to two decimal places.

## 5. Grading
| Grade | Range | Description |
|---|---:|---|
| A | 80–100 | Excellent |
| B | 70–<80 | Very Good |
| C | 60–<70 | Good |
| D | 50–<60 | Pass |
| F | <50 | Fail |

## 6. Eligibility and rankings
- Overall ranking eligibility requires at least three distinct assessment events.
- Students below the threshold still have their available averages and grades displayed, but are marked **Insufficient Assessments** and are not ranked.
- Departmental rankings use eligible students in the selected department.
- Subject rankings require at least three distinct assessment events containing a valid result for that subject.
- Publish the top five students in each department and top five students in every subject, plus the overall institutional ranking.
- **Tie policy: shared positions.** Students with exactly equal full-precision averages share a position. The next position is skipped (for example: 1, 1, 3). Do not break ties by assessment count or alphabetically.
- Bottom 10 means the ten lowest-ranked eligible students. Students who are not yet eligible must not be presented as bottom performers.

## 7. Performance intelligence
- Student profiles show subject averages and grades, strongest and weakest subjects, assessment participation, overall average, grade, eligibility and rank where eligible.
- The system identifies subject strengths and weaknesses and offers evidence-based intervention suggestions.
- Department reports show participation, department average, subject patterns, top performers and low performers.
- Avoid implying a causal diagnosis from marks alone; recommendations are academic support suggestions for staff review.

## 8. Department transfers
- When a student changes department, archive the old department profile and its historical results for director-only historical reference.
- Create a fresh active profile in the new department using the same existing student ID.
- Old results must not contribute to the new profile's average, assessment count, eligibility, departmental/subject rankings or overall ranking.
- The student must complete three new distinct assessments in the new department to regain ranking eligibility.
- Archived data is retained; it is not permanently deleted.

## 9. Import, export and reports
- Support importing Google Sheets CSV exports.
- Support adding new assessment results repeatedly without overwriting prior records.
- Validate missing columns, unknown student IDs, invalid departments, invalid marks and duplicates; provide a row-level import report.
- Support exporting student and results data and creating full backups.
- Provide downloadable/printable PDF reports for individual students, departments and the institution.
- Backups and student records must not be committed to the source-code repository.

## 10. Access control and privacy
- Management functions and identifiable student records are director-only.
- Public-facing information, if enabled, is limited to non-identifying institutional statistics.
- A browser-only prototype or client-side password prompt is not genuine secure director-only access.
- Production deployment requires authenticated accounts, server-side authorisation, protected database storage, secure backups and audit logging.
- Do not publish real student data, passwords, tokens or backups in this repository.

## 11. Required application areas
Dashboard; student register and profiles; assessment creation and score entry; CSV import/export; overall, department and subject rankings; bottom-10 intervention report; department and subject analytics; transfer archive; score correction/audit history; PDF reports; settings; backup/restore.

## 12. Acceptance tests
1. A 17/20 score becomes 85.00%.
2. A 42/50 score becomes 84.00%.
3. Multiple subjects in one assessment count as one assessment event for eligibility.
4. Two assessment events do not qualify; three distinct events do.
5. A missing score is not included as zero.
6. A duplicate student + assessment + subject row is rejected.
7. Score below zero, above maximum, or maximum at/below zero is rejected.
8. Equal averages share positions and subsequent positions are skipped.
9. A student below the eligibility threshold is not ranked or included in the bottom 10.
10. Department average is calculated from eligible students' overall averages.
11. A department transfer archives old results and starts the new active profile with zero new assessments and no inherited average.
12. Editing a result updates calculations and leaves an audit entry.
13. CSV import appends valid new records and reports rejected rows without silently replacing existing results.
