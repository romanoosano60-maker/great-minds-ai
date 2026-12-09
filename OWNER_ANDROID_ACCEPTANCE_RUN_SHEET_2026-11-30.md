# Great Minds AI — Owner Android & Account Acceptance Run Sheet

**Prepared:** 30 November 2026  
**Applies to:** Great Minds AI only  
**Purpose:** Turn the remaining owner-side acceptance work into a repeatable, evidence-based session.  
**Safety:** Use adult-controlled fictional test accounts and dummy learner profiles only. Do not enter real children's names, dates of birth, photos, school details or other personal data.

## Before testing

- [ ] Open the current GitHub Pages build only after the owner approves merging the draft PR.
- [ ] Confirm the page loads on the Android phone in portrait orientation.
- [ ] Use a stable Wi-Fi connection for the first pass; repeat network-sensitive checks on mobile data if appropriate.
- [ ] Prepare separate fictional accounts: Guardian A, Student A, Teacher A, Guardian B and Student B. Do not reuse the same login across roles.
- [ ] Record the date, device model, Android version, browser version and the exact page tested.
- [ ] Never paste passwords, access tokens, API keys or private learner data into screenshots or chat.

## Test sequence and pass criteria

### A. Home screen and navigation
- [ ] Open the home screen and confirm the rocket/children/teacher artwork and subject navigation appear without broken images.
- [ ] Open each of the three compact home/dashboard pages and return to the home screen.
- [ ] Open every visible subject tile, then use the page's return/home control.
- **Pass:** no blank page, freeze, accidental external redirect or broken local link; layout remains usable in portrait mode.

### B. Authentication and role separation
- [ ] Sign in as Guardian A, sign out, then sign in as Teacher A.
- [ ] Sign in as Student A in the intended supervised flow.
- [ ] Test password reset using a test mailbox controlled by the owner.
- [ ] Test sign-out and session expiry; confirm protected pages require a valid session.
- **Pass:** each role sees only its intended area; signing out removes access to protected screens; reset returns to the correct account.

### C. Learning content and audio
- [ ] In English, test alphabet audio, vocabulary audio, vowels, picture/word matching and a short quiz.
- [ ] Confirm A=apple, B=boy and C=cat picture matches are correct.
- [ ] Start audio, navigate away, and confirm speech stops; return and play again.
- [ ] Open one Mathematics and one Science activity and complete a short quiz.
- **Pass:** answers, score and feedback match the activity; audio starts/stops reliably; no mismatched learning image or stuck speech.

### D. Progress save and retry
- [ ] Complete one short quiz while signed in as Student A.
- [ ] Confirm the screen distinguishes a locally visible result from a server-confirmed cloud save.
- [ ] If safe to do so, briefly interrupt connectivity before a second test activity; restore connectivity and use the retry control.
- [ ] Sign out and sign in as Student B; verify Student A's queued result is not uploaded under Student B.
- [ ] Sign back in as Student A and verify only Student A's own eligible progress appears.
- **Pass:** cloud success is shown only after server confirmation; retries are idempotent; one account's queued data never crosses into another account.

### E. Guardian privacy boundary
- [ ] Link Guardian A to Student A through the intended consent flow.
- [ ] Verify Guardian A can view Student A's permitted progress.
- [ ] Sign in as Guardian B and verify Student A's progress is not visible.
- [ ] Verify an unrelated teacher or student cannot read Student A's private progress.
- **Pass:** linked guardian access works; unrelated accounts are denied. Record any unexpected access as a release-blocking security defect.

### F. Classroom and teacher workflow
- [ ] As Teacher A, create or open a test classroom using fictional data.
- [ ] Check the approval and guardian-consent state before adding a student.
- [ ] Assign a small test activity/homework item and submit it as Student A.
- [ ] Check teacher marking and the permitted guardian view.
- **Pass:** unapproved membership cannot expose learner information; only the authorized teacher and linked guardian see permitted records.

### G. AI Teacher
- [ ] Use a non-sensitive sample question while signed in with an eligible test account.
- [ ] Confirm an authenticated response arrives and the interface handles a timeout or quota response clearly.
- [ ] Sign in as an unrelated/unapproved account and confirm access is denied.
- **Pass:** no key is exposed in browser code or the page; unauthorized access is denied; failure states do not pretend an answer was generated.
- **Not yet a pass:** an active function status alone is not proof that the provider secret exists or that a real answer works.

### H. Classroom audio/video
- [ ] Only after separate-device setup and owner approval, test with two adult-controlled devices.
- [ ] Confirm camera and microphone start OFF.
- [ ] Confirm only the authorized teacher can start/end the session; guardian access is observer-only where configured.
- [ ] Test mute, leave, network interruption and cleanup.
- **Pass:** no unauthorized participant can join or control the session; camera/mic defaults and disconnect cleanup behave as specified.
- **Do not use real children for this test.**

### I. Storage, layout and accessibility
- [ ] Test a narrow phone viewport, keyboard open and page scroll.
- [ ] Check visible labels, focus order, button size and contrast.
- [ ] If possible, test with browser storage unavailable/full using a non-production test profile.
- **Pass:** the app gives a clear local-storage/cloud-save error and never claims data was saved when it was not.

### J. Account closure request
- [ ] Submit a request-only deletion test from an adult-controlled account.
- [ ] Confirm the request is recorded for manual review and the user sees accurate next steps.
- **Pass:** the app does not claim that the account or records were immediately deleted. Do not test by deleting a production account.

## Defect and evidence log

For each failed check, record:
- Test letter and step:
- Page URL or page name:
- Account role used (never include the email address):
- Expected result:
- Actual result:
- Device/browser and timestamp:
- Screenshot with personal information removed:
- Severity: blocker / high / medium / low:
- Reproduction steps:

## Release decision rules

- **Blocker:** cross-account data exposure, broken role boundary, secret exposure, unauthorized classroom access, or false cloud-save confirmation.
- **High:** login/recovery failure, progress loss or account-switch leakage, unsafe audio/video permissions, broken core learning navigation.
- **Medium/low:** cosmetic or non-critical content defects that do not affect safety, privacy or learning completion.
- Do not mark the project fully accepted until all critical tests pass on a real Android device and separate adult-controlled accounts.
- Do not merge, deploy backend functions, apply migrations, enable child messaging/AI voice, publish to an app store or use real learner data solely because this checklist exists.

## Current engineering evidence (separate from owner acceptance)

- Audit PR head at the latest package review: `cb6f2c926671edc2a35edff624c86082886e1eac`.
- Latest recorded GitHub Actions run: `46398886320` — success; the PR record reports 25 tests passed.
- Static checks passed for the PR head.
- The draft PR is not merged; the source correction is not live on GitHub Pages.
- Supabase function source drift and the unapplied guardian-consent rate-limit migration remain separate backend tasks.


## Focused follow-up checks — 9 December 2026

### AI Teacher voice playback (Android owner test)

- [ ] Open the AI Teacher page in Chrome on the Android phone.
- [ ] Leave Teaching language set to English first; ask a simple non-sensitive question and wait for the text answer.
- [ ] Tap **Read answer aloud**. Check whether audio starts and whether the status reports speaking, finished, or a specific error.
- [ ] Tap **Stop voice**, then tap **Hear phrase** in the language card. Confirm the phrase also plays.
- [ ] If no sound starts, open Android Settings → General management → Text-to-speech output (wording may vary by Android version). Confirm a speech engine is selected and install/enable an English voice; return to Chrome and repeat.
- [ ] If it still fails, report the exact status message shown on the AI Teacher page and whether the phrase or answer button failed. Do not send passwords, account emails or private learner data.
- **Pass:** both the greeting phrase and AI answer can be heard, Stop works, and navigating away stops speech. **Not yet passed:** source fallback is present but the owner's Android playback has not been verified.

### Geography 20-question practice progress

- [ ] Sign in using a fictional student test account and complete the 20-question Geography practice quiz.
- [ ] Confirm the result shows the final score and, when cloud save succeeds, a cloud-save confirmation.
- [ ] If cloud save is not confirmed, tap **Retry cloud save** and confirm the result is not double-counted.
- [ ] Restart the quiz only after the first attempt is finished; complete a new attempt and verify it records as a distinct attempt.
- **Pass:** each completed attempt is saved once to the currently authenticated student, and retry does not create a duplicate attempt.

These checks are pending owner-side Android/live-account acceptance. Automated CI does not perform them.


## Additional learning-activity checks — 9 December 2026

- [ ] Open **Advanced Learning**. Select Mathematics, English and Science separately. Complete the five-question check-in and confirm that the correct answers remain correct after answer choices move position.
- [ ] Open English More Lessons, Mathematics More Lessons, Science More Lessons, Computer Studies More Lessons and Social Studies More Lessons. Complete each short lesson quiz and confirm the answer feedback and score still match the original question.
- [ ] Open Encyclopedia and complete both the quick knowledge check and extended challenge. Confirm score feedback and retry behaviour.
- [ ] Open Reading & Writing, Creative Arts and Guided Research. Complete the extended challenge on each and confirm that the page displays cloud-save confirmation only when the helper confirms a save; otherwise use the retry control.
- [ ] Open Life Skills & Wellbeing. Confirm the eight-question check still works and its results remain on the device only, as the page's privacy notice states.
- [ ] Do not use real child details in any test. Use a designated owner-controlled test account and fictional learner information.

**Pass condition:** the changed option order does not change the correct-answer result or score; the page remains usable on Android; and cloud status is truthful. These are owner-side acceptance checks and are not covered by GitHub static tests.
