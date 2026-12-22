NEXUS AI - Candidate Portal + DSA Workflow Update

Open index.html in a modern browser. Keep all files in this folder together.

New Candidate Portal:
- Candidate profile and resume submission (PDF, DOCX, TXT)
- Browser-side resume text extraction using the existing PDF.js/Mammoth libraries
- Application confirmation and email-based status tracker
- Candidate progress through recruiter review and final decision

DSA-backed workflow:
- Array: shared candidate collection
- FIFO queue: screening order, first application received is processed first
- Max heap: prioritizes candidates by role-skill overlap score for recruiter review
- Hash map: email-based candidate lookup
- Linked list: chronological application stage history
- Existing Bubble Sort, Merge Sort, search, interview queue, heap and hash-table demos remain included

Workflow:
Candidate Portal submission -> resume parsing -> FIFO screening queue -> recruiter screening/matching -> shortlist -> Interview Studio -> recruiter final approval -> selection congratulations -> HR Portal offer/onboarding.

Important demo limitation:
This project currently stores candidate records and workflow state in browser LocalStorage. The Candidate Portal is a local demonstration, not a production public portal with secure candidate accounts or a shared server database. For real deployment, connect it to a backend, database, authentication and file-storage service, and enforce recruiter/HR access permissions server-side.
