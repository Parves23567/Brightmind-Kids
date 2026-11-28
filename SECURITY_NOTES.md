# Child Safety & Security Notes

### 1. Zero External Advertisements & Zero Tracking
- Child Mode is strictly protected from third-party advertising networks, affiliate banners, and unvetted external web links.
- No analytics trackers collect personally identifiable information (PII) of children.

### 2. Parental Gate Security
- Switching from Child Mode to the Parent Portal requires passing the `ParentalGateModal` arithmetic challenge.
- Sensitive parental settings, daily screen time limits, and content management tools are only accessible behind this gate.

### 3. Server-Side Data Protection (`firestore.rules`)
- Default Deny policy for unauthorized requests.
- Children can only read approved and published learning materials.
- Parent accounts can only access progress records belonging to their registered child.

### 4. Safe AI Tutor Guardrails
- The AI Tutor (`AITutorModal.tsx`) operates under strict educational prompts.
- It is disabled by default unless explicitly granted permission in Parent Settings.
