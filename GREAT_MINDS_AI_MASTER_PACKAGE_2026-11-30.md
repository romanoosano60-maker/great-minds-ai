# Great Minds AI — Master Consolidated Package

**Audit date:** 30 November 2026  
**Repository:** `romanoosano60-maker/great-minds-ai`  
**Default branch snapshot checked:** `main` at `5e113b67ff1e2b921f671bbc2757353869c05dc8`  
**Purpose:** single entry point for the app, source modules, engineering documents, backend evidence, owner tests, safety gates and release decision.

> **Authority:** This document supersedes the 24 November consolidated completion package as the current status summary. Older dated files remain available as supporting evidence and history. Do not treat an older checkpoint as newer than this document.

## 1. Product baseline — preserve

- Keep the permanent colourful rocket home screen and current subject navigation.
- Keep the compact three-page home dashboard.
- Keep Student, Parent and Teacher areas distinct and protected.
- Preserve the existing picture library, picture stories, 3D graphics, learning games, rewards and certificate features.
- Keep Great Minds AI separate from Dubai Life and the AI e-book.
- Use fictional test data only until child privacy, guardian consent, security and owner acceptance gates are complete.
- Do not enable open child-to-child messaging or unverified AI voice features for a public child-focused release.

## 2. Repository inventory

The checked main-branch Git tree contains **223 tracked files**:
- 63 HTML pages;
- 99 SVG assets;
- 26 Markdown documents;
- 18 SQL files;
- 10 standalone JavaScript files;
- 3 Node test modules;
- 3 TypeScript Edge Function source files; and
- 1 GitHub Actions workflow.

The app is modular, not one giant HTML file. Keep subject pages, shared scripts, assets, SQL migrations, Edge Functions and documentation in their proper folders. The “one package” is one authoritative index and release handover, not a destructive merge of all source files into one file.

### Main product areas in source

- Home and navigation: `index.html`.
- Core learning: Mathematics, English, Vocabulary, Reading/Writing, Science, Social Studies, History, Geography, Home Science, Computer Studies and General Knowledge.
- Extensions: Discovery & Creativity, Life Skills & Wellbeing, Guided Research, Encyclopedia, Advanced Learning, Creative Arts, Picture Stories and other practice pages.
- Engagement: Learning Games, rewards, stars, certificates and local history.
- Accounts and supervision: login/recovery, Student Profile, Parent and Teacher dashboards, connected progress, homework and certificates.
- Classroom systems: classroom setup, international classroom pilot, secure network explanation, classroom call page and classroom call-token function.
- Backend: Supabase configuration, authenticated progress helper, SQL schema/migrations and three Edge Functions.

The presence of a page or button in the repository is not proof that its live interaction has passed a real-device test.

## 3. Current verification snapshot

### GitHub source checks and deployment — verified for main snapshot

Latest checked main commit: `5e113b67ff1e2b921f671bbc2757353869c05dc8`.

- Static repository checks run **45797240284**: completed successfully.
- The run executed the repository's three Node test modules: **20 tests passed, 0 failed**.
- Static audit: **63 HTML files**, **10 standalone JavaScript files**, **132 executable inline script blocks**, and **619 local href/src references** checked.
- Result: local references resolved and standalone/inline JavaScript parsed successfully.
- GitHub Pages build/deployment run **45797239881**: build, status-report and deploy jobs completed successfully.

These checks prove the configured tests and static repository checks passed for the named main commit and that its Pages workflow deployed. They do not prove every page works in a browser, that external services are reachable, or that Android, account, audio/video, RLS and legal tests passed.

### Source corrections prepared on the audit branch

Branch: `audit/consolidated-package-and-progress-id-fix-2026-11-30`.

A targeted caller audit found that `english.html` and `geography.html` had a fallback operation ID shaped like `gm-<timestamp>-<random>`. The shared progress helper validates operation IDs as UUIDs, so this fallback would be rejected on browsers where `crypto.randomUUID()` is unavailable.

- `english.html`: four fallback occurrences corrected.
- `geography.html`: two fallback occurrences corrected.
- The fallback now generates a UUID-formatted value consistent with the shared helper's validation.
- Added `scripts/progress-operation-id-callers.test.mjs` to guard UUID fallback format, shared helper UUID validation, and invocation of the Geography completion handler. A further code review found that Geography defined its completion/save handler but did not call it; the handler is now invoked when the final quiz question is completed, restoring the intended local-history and cloud-save attempt.
- The earlier audit PR-head run **46397220477** passed 23 tests. The latest branch now contains one additional regression test for the Geography handler and the corresponding source fix; its own CI run must pass before merge.
- These edits are on the audit branch only. They have **not** been merged or deployed. Merge and deployment remain separate owner-approved actions.

This is an idempotency identifier, not an authentication token. The fallback is not a substitute for cryptographic account authentication.

## 4. Supabase live snapshot — read-only recheck 30 November 2026

Project `ryuchmmnyjyldwouidyy`:
- Status: **ACTIVE_HEALTHY**.
- PostgreSQL: 17.11.
- Region: eu-west-2 (London).

### Active Edge Functions

| Function | Live version | Status | JWT verification | Source comparison |
|---|---:|---|---|---|
| `ai-teacher` | 9 | ACTIVE | On | Exact match with repository source at audit time |
| `classroom-call-token` | 9 | ACTIVE | On | Live code differs from repository source |
| `account-deletion-request` | 7 | ACTIVE | On | Live code differs from repository source |

**Source drift requiring reconciliation:** the deployed classroom-call function returns HTTP 400 for a LiveKit/upstream failure, while repository source returns HTTP 502 with a service-unavailable message. The deployed account-deletion function is an older implementation; repository source contains additional response/header and duplicate-request race-handling improvements. Do not redeploy either function blindly. Review the exact live/repository diff, run appropriate tests, then deploy only through a controlled change with owner approval.

The AI Teacher deployed v9 source matches the repository copy. The function authenticates the caller, checks approved-teacher or active guardian/student-link eligibility, validates input, applies database quota checks, and calls the AI provider server-side. The OpenAI key must remain in Supabase Function Secrets. Secret values are not readable in this audit and must never be pasted into chat or browser code.

**Not verified:** a successful authenticated AI answer, provider secret presence, quota behaviour with real accounts, LiveKit secret presence, or a real separate-device classroom call. The request-only account deletion function records an adult request for manual review; it does not delete accounts or child records automatically.

### Database schema and access controls

Read-only inspection reconfirmed:
- `classrooms.Country` is free-text. There is no enforced `network_type`, normalized verified country code or approved cross-border partnership field.
- `teacher_profiles` has approval status but no verified country fields.
- `classroom_members` stores membership and guardian-consent status.
- `guardian_relationships` is the separate family/guardian relationship model.
- Student progress policies allow a student to read their own rows, active linked guardians to read linked learner progress, and approved classroom teachers to read only approved/consented classroom-member progress. Student inserts are bound to their own authenticated ID and an active guardian relationship.
- Classroom membership approval is constrained to the approved owning teacher and approved guardian-consent status.

**Network safety:** Family Network is represented by guardian relationships. Local School and International Network are not separate enforced database network types yet. A teacher-entered country string is not verified country evidence. Do not expose real cross-border student data or describe the current pilot as a live international network.

### Migrations

The live migration history currently ends with the 10 November 2026 entries. Repository migration `supabase/migrations/20261120_rate_limit_guardian_consent_codes.sql` is **not applied**. The private issuance-counter table `private.guardian_consent_code_issuance` is absent. The live `private.create_guardian_consent_code()` function is owned by postgres, SECURITY DEFINER, has an empty search path, denies anon execution and permits authenticated execution; it does not yet enforce the proposed three-code-per-hour limit.

The migration has a review and rollback file, but applying it changes production database behaviour. It requires explicit owner approval and the controlled apply/verification sequence in `GUARDIAN_CONSENT_RATE_LIMIT_REVIEW_2026-11-26.md`. No database schema, migration, policy, secret or user data was changed during this audit.

### Supabase advisors — observed 30 November 2026

**Security**
- Three informational “RLS enabled, no policy” findings: `private.ai_teacher_daily_usage`, `private.classroom_join_attempts`, and `public.account_deletion_requests`. The reviewed design intentionally denies direct client table access; do not add broad policies just to silence the notices.
- One warning remains: **Leaked Password Protection Disabled**. Review the Auth plan/settings with the project owner and re-run the advisor after any approved change.

**Performance**
- Five unused-index notices.
- Two multiple-permissive-SELECT-policy warnings: `homework_assignments` and `student_learning_progress`. These policies represent different teacher, student and guardian access paths. Do not remove indexes or combine policies without query-plan evidence and positive/negative RLS tests.

**Health**
- No findings returned.

Recent log-source discovery returned PostgreSQL and PgBouncer logs; no Edge Function log source appeared in that sample. This is not evidence of successful AI or call requests.

## 5. Progress-saving architecture

The shared `student-cloud-progress.js` helper:
- validates subject/activity lengths and score/count bounds;
- uses authenticated user identity for cloud inserts;
- uses existing Supabase RLS as the access authority;
- keeps device-local history separate from secure cloud progress;
- supports an identity-bound retry queue for new authenticated progress records;
- caps the queue at 100 records and expires entries after 30 days;
- does not upload legacy anonymous local history; and
- checks duplicate operation IDs and rejects conflicting duplicate data.

The three existing Node test modules previously contained 20 tests. The audit branch adds regression coverage for the English and Geography UUID fallbacks, the shared helper's UUID validation, and the Geography completion-handler invocation. The latest recorded PR-head workflow **46398886320** passed after the Geography and shared-device history fixes. The PR record reports 25 tests passed, and the workflow test/static-audit steps completed successfully. Automated tests do not replace real-device or live-account acceptance.

**Remaining progress work**
- Audit every lesson and quiz caller for stable per-attempt operation IDs and reliable retry controls.
- Test offline/reconnect and account-switch behaviour on Android with separate adult-controlled test accounts.
- Verify parent visibility from a second device and unrelated-account denial.
- Test browser storage disabled/full and ensure the UI never claims a cloud save without server confirmation.
- Keep device-only Independent Student history clearly distinguished from secure cross-device cloud records.

## 6. Consolidated supporting documents

Use this map rather than treating every dated file as a separate competing status report.

| Document | Purpose |
|---|---|
| `README.md` | Project entry point and current package link |
| `SOURCE_CODE_COMPLETION_PACKAGE_2026-11-24.md` | Subject-by-subject source map, shared systems, backend inventory and integration order |
| `GREAT_MINDS_MASTER_GUIDE.md` | Architecture and integration guide |
| `PRODUCTION_READINESS.md` | Production, safety and release gates |
| `OWNER_ACTIONS.md` | Chronological owner test and engineering log |
| `PROJECT_STATUS.md` | Historical engineering chronology; older entries are not current status |
| `FINAL_ANDROID_ACCEPTANCE_TESTS.md` | Android and separate-account acceptance checklist |
| `OWNER_ANDROID_ACCEPTANCE_RUN_SHEET_2026-11-30.md` | Step-by-step owner test procedure, pass criteria, defect log and release blockers |
| `TOMORROW_OWNER_TEST_SESSION_2026-11-24.md` | Condensed owner test session |
| `SAFE_CLOUD_SYNC_AND_NETWORK_SEPARATION_DESIGN_2026-11-24.md` | Progress sync and Family/Local/International model |
| `PROGRESS_SAVE_AUDIT_SUPPLEMENT_2026-11-26.md` | Vocabulary retry correction and progress audit |
| `GUARDIAN_CONSENT_RATE_LIMIT_REVIEW_2026-11-26.md` | Pending production migration, verification and rollback |
| `CHILD_PRIVACY_SECURITY_REVIEW_2026-11-09.md` | Child privacy and consent technical review |
| `ACCOUNT_DELETION_WORKFLOW.md` and `ACCOUNT_DELETION_RETENTION_AUDIT_2026-11-09.md` | Request-only deletion and retention process |
| `DATA_RETENTION_DECISIONS_REQUIRED.md` | Owner decisions still needed for retention/deletion |
| `PRIVACY_POLICY_WORKING_DRAFT.md` | Internal draft only; not final legal policy |
| `PUBLISHING_READINESS.md` and `STORE_LISTING_DRAFT.md` | Store preparation drafts and owner decisions |
| `PLAY_STORE_BRAND_DIRECTION.md` | Brand and store asset direction |
| `LIVEKIT_SETUP.md` | Classroom call provider setup |

Older versions of the documents remain useful for chronology but are subordinate to this master package where their status differs.

## 7. Owner acceptance still required

Use separate adult-controlled fictional test accounts and real Android devices. Do not use real children's personal data during testing.

1. Home screen, all three home pages, every subject tile, login and unified hub.
2. Student, Parent and Teacher sign-in, sign-out, password reset, session expiry and role boundaries.
3. English alphabet, picture/word matching, vowels, vocabulary, stories and audio stop/navigation.
4. Mathematics, English, Science and other subject quizzes; progress save, retry, offline queue and reconnect.
5. Student A offline progress must never upload under Student B; verify A's own account can later sync.
6. Guardian consent code, expiry, one-time use, teacher approval and revocation.
7. Unrelated parent/student/teacher accounts must not read another learner's records or classroom.
8. Teacher homework assignment, student submission, teacher marking and linked parent view on a second device.
9. AI Teacher authenticated response, unrelated-account rejection, quota, microphone, Listen, Stop and navigation cleanup.
10. Classroom calls on separate devices: camera/microphone start OFF, teacher-only start/end, guardian observer-only, network interruption and disconnect cleanup.
11. Slow network, browser storage restrictions, small-screen layout, keyboard/focus, accessibility and missing resources.
12. Adult account-deletion request workflow only; verify manual review and retention process. Do not delete production accounts as a test.

## 8. Privacy, child-safety and legal gates

- Current guardian consent is an authenticated, verified-email account plus an affirmative guardian declaration. It does **not** independently prove legal guardianship.
- Choose and implement a suitable guardian-verification process for each launch territory and obtain qualified legal/privacy review.
- Finalise data inventory, privacy notice, consent language, vendor/processor disclosures, retention, export/correction, consent withdrawal, account closure and backup deletion.
- Keep child-to-child messaging disabled until moderation, reporting, blocking, adult escalation, retention and realtime authorization are implemented and tested.
- Keep live AI voice disabled until runtime, safety controls, provider disclosures, retention and parent controls are verified.
- Do not expose Supabase service-role keys, OpenAI keys or LiveKit secrets in browser source, public files or chat.

## 9. Android and publishing status

The repository is a GitHub Pages web app. The current source inventory does not contain a native Android project, Capacitor configuration, Android package manifest, service worker or signed Android App Bundle. Native Android packaging has not started.

Before any store submission:
- complete web and Android acceptance;
- decide the first-release feature set and launch territories;
- finalise privacy/legal and guardian verification;
- produce and test the signed native build;
- complete store declarations, age rating, privacy disclosures, app access instructions, screenshots, support and publisher details; and
- obtain the owner's explicit submission approval.

## 10. Four separate completion measures

Do not combine these into one percentage:
1. **Source engineering** — code and documentation present and statically checked.
2. **Live service/deployment** — website and backend runtime operation verified.
3. **Owner acceptance** — Android, separate-account, audio/video and cross-device tests passed.
4. **Launch readiness** — privacy/legal, retention/deletion, guardian verification and native packaging complete.

A source file, checklist or successful CI run cannot substitute for a real device/account test. The project is **not** independently certified as fully working, child-safe or store-ready.

## 11. Safe next work order

1. Latest recorded audit-branch CI **46398886320** passed after the Geography and shared-device history fixes; the PR record reports 25 tests passed, and static checks passed.
2. Owner reviews and explicitly approves merge of the draft PR; merge will trigger the configured GitHub Pages deployment.
3. Reconcile the live classroom-call and account-deletion Edge Function source drift; do not deploy blindly.
4. Continue the caller-by-caller progress ID/retry audit; targeted fixes now cover the Geography completion handler and independent local-history account-scope separation.
5. Obtain owner approval before applying the guardian-code rate-limit migration or changing production Auth settings.
6. Run the Android and separate-account acceptance session using the new owner run sheet.
7. Complete guardian/legal, privacy and retention decisions.
8. Only then begin native Android packaging and release preparation.

**Audit conclusion:** Great Minds AI has substantial learning content, a modular web app, deployed Supabase functions, identity-bound progress retry and a successful static CI/deployment history. The main remaining work is controlled source/backend reconciliation, full progress-caller review, authenticated AI and LiveKit runtime verification, Android/separate-account acceptance, verified network boundaries, guardian/legal safeguards and native packaging.


## Owner scope confirmation — 9 December 2026

The owner clarified the acceptance scope for the combined completion package:

- **Student, Parent, Teacher and classroom workflows:** owner reports these were tested successfully in the previous session. Do not restart the full account/classroom test suite as the first priority. Preserve this as owner-reported prior acceptance, and only perform focused regression checks if a code change touches these flows or a defect is found.
- **AI Teacher:** the outstanding reported issue is voice/audio playback. The owner reports the text/AI response flow is otherwise usable. Prioritise tracing the speech/playback path, browser voice availability, user-gesture requirements, audio status/error handling and Android Chrome compatibility. Do not claim the voice issue is fixed until it is tested on the owner's Android phone.
- **Android acceptance:** the owner will perform hands-on testing on their own Android phone. Engineering work should provide a concise test sheet and fix source defects found from the owner's results; do not describe the phone as tested by the assistant.
- **Main engineering priority:** thoroughly inspect all application pages, lesson banks, question/answer accuracy, subject-picture matching, navigation and links, progress-save/retry handling, accessibility/readability, and missing or broken local assets. Report findings by page/subject, repair verified source defects in the audit branch, and rerun CI.
- Keep all work in this single master package. Preserve the existing colourful rocket home screen and do not change its design without explicit approval.

### Latest audit-branch CI evidence

The current audit-branch head at the time of this update (d2481c83cda20e185780bb2d65c36f2d187cf39a) has a completed successful GitHub Actions run 48224193968 (workflow run 507). Its job steps Test authenticated student progress helper and Run static audit both completed successfully. This is a source-level workflow result, not browser, Android, AI voice, or live-account acceptance.

### Revised order of work

1. Continue page-by-page source audit and lesson-content/asset/navigation review; record exact findings and fix confirmed defects on the audit branch.
2. Trace and repair AI Teacher voice playback; keep text-answer success and voice playback as separate checks.
3. Keep prior Student/Parent/Teacher/classroom owner tests as accepted historical evidence; run only targeted regression checks where code changes warrant them.
4. Give the owner the Android acceptance sheet and use their phone-test results to resolve defects.
5. Rerun automated checks on the final repair head and update this master package with the verified results.
6. Request explicit approval before merging/deploying. Do not modify live database, Auth settings, secrets, or Edge Functions as part of source-only repairs.


## Source-audit update — 9 December 2026

**Current repair branch head:** `8b69cbef08d6da38ffed5eae20e34a7d5608eeb1`  
**Draft PR:** #3 — remains open, draft, unmerged and not deployed.

### Confirmed source repairs in this branch

- Geography's 20-question practice bank no longer presents every correct answer in the first position; answer rotation retains the original correct-answer mapping and score calculation.
- The 20-question Geography practice quiz now attempts an authenticated progress save at completion, reuses one operation ID for retries in the same attempt, prevents duplicate concurrent saves, and displays a retry control when cloud saving is not confirmed.
- The Geography 5-question World Explorer quiz's final completion handler already attempts to save progress and offers a retry; the separate 15-question expanded challenge also has a save/retry path.
- AI Teacher speech selection now prefers the requested language, then falls back to the device's default/first available speech voice if that language is not installed. It still reports a clear failure if the device exposes no speech voices or playback errors. This is a source-level fallback improvement only; actual Android audio playback remains unverified until the owner tests the phone.

### Latest automated verification

Commit `8b69cbef08d6da38ffed5eae20e34a7d5608eeb1`, workflow run **48229120890** (run number 513): completed successfully. The authenticated student-progress helper test step and the static repository audit step both completed successfully. This validates the repository's automated tests and static source checks for this branch head; it does not validate actual browser audio, Android behaviour, live Supabase data access or account workflows.

### Initial caller inventory for the current subject audit

A source scan of `math.html`, `science.html`, `history.html`, `computer.html`, `home-science.html`, `social-studies.html`, `vocabulary.html`, `general-knowledge.html`, `guided-research.html` and `index.html` confirmed the shared progress helper is included on the main quiz/subject pages (guided research and home page are exceptions by design in this initial scan). The first eight subject/quiz pages expose between one and three direct `gmSaveStudentProgress` call sites each. This is only an inventory, not proof that every quiz saves correctly; each quiz completion and retry path still needs caller-level review.

The repository's static audit passed, including local href/src reference resolution and JavaScript syntax parsing. No claim is made here that every learning fact, image-to-caption match, or interactive control has been fully content-reviewed. Continue the page-by-page review and record each confirmed defect before marking the audit complete.

### Owner acceptance boundary remains unchanged

- Prior Student, Parent, Teacher and classroom tests remain owner-reported successful historical acceptance.
- Owner will test Android audio and page behaviour directly. Assistant must not claim to have tested the owner's phone.
- AI Teacher text answer flow is reported by owner as working; the outstanding reported issue is audio playback.
- Preserve the existing colourful rocket home screen. No merge, publish, production database change, migration, secret change or Edge Function deployment is authorized by this source work.


### Subject quiz answer-balance and progress-ID follow-up — 9 December 2026

A broader source review found repeated answer-position bias in the 20-question practice banks: History, Computer Studies, Home Science, Social Studies and General Knowledge had every correct answer in option 1 (array index 0); Science's larger practice bank also showed this pattern. The practice renderer has now been updated on those pages to rotate the displayed option order by question while mapping the selected displayed index back to the original answer key. Feedback still displays the original correct answer and the score increments only for the correct displayed choice. Mathematics' extended bank and Geography's 20-question bank already use rotated answer choices from earlier corrections.

The Science practice save fallback also used a timestamp/random string, which does not satisfy the shared progress helper's UUID operation-ID validation. It has been changed to a UUID-formatted fallback. This was a source defect identified by inspection; successful authenticated cloud saving still requires a real test account/device confirmation.

**Files updated in this follow-up:** `science.html`, `history.html`, `computer.html`, `home-science.html`, `social-studies.html`, `general-knowledge.html`.

**Verification state:** these latest answer-order and Science ID changes are committed to the audit branch. A fresh GitHub Actions result for the newest branch head has not yet been returned in the current check; do not mark this follow-up CI-passed until that run is observed. The earlier successful run 48229120890 applies to its earlier head only.

**Content review boundary:** answer-position bias is corrected in the listed extended practice banks, but factual validation of every lesson, every short quiz, every image/caption pair and every dynamic activity remains in progress. The repository-wide static link/syntax audit does not perform educational fact-checking or visual inspection.


### Progress operation-ID compatibility audit — 9 December 2026

The shared progress helper enforces UUID-shaped operation IDs. A caller audit found six subject-page fallback generators using a timestamp-prefixed `gm-` value that the helper rejects. These fallbacks have now been converted to UUID-formatted values in Mathematics, Science, History, Computer Studies, Home Science and General Knowledge. History's short-quiz save fallback was included. Existing UUID fallbacks on English, Vocabulary, Social Studies and Geography were retained.

Regression coverage in `scripts/progress-operation-id-callers.test.mjs` now checks all ten core subject pages for the invalid timestamp-prefixed form and checks the rotated-answer mapping on the seven affected extended practice banks plus Geography. The latest run for commit `ec565263ac69c5c20fd8a4404f7a0574dec424a4` (workflow run **48229831915**, run number 523) completed successfully. The authenticated progress-helper tests and static repository audit both passed.

### Learning-page source review — current scope

- Reviewed source for Mathematics, English, Vocabulary, Science, History, Computer Studies, Home Science, Social Studies, General Knowledge and Geography.
- Confirmed local image references in those pages carry alt text, and static repository checks pass for local file references and JavaScript syntax.
- Checked the short quiz banks in Mathematics, English, Science, History, Computer Studies, Social Studies and Geography for obvious factual inconsistencies; the inspected questions and keyed answers appear internally consistent at this initial pass. General Knowledge's five-answer explanation set also appears consistent on inspection.
- Home Science's five-question radio quiz wraps each radio input in a text label; a simple static input-ID scan initially flagged these, but manual inspection confirmed they are labelled by their wrapping labels.
- This is not a full curriculum review. Age-level progression, every fact in every lesson, all picture-to-caption relationships, all generated/dynamic activities, and hands-on usability still require further review and owner testing. Avoid marking those areas complete prematurely.

### Current branch and deployment boundary

All work remains on the draft repair branch and PR #3. No merge or GitHub Pages deployment has occurred. No live Supabase data, RLS policies, migrations, secrets, authentication configuration, or Edge Functions have been changed.


### Wider repository progress-save caller sweep — 9 December 2026

A wider scan of every HTML page using `gmSaveStudentProgress` found three additional UUID incompatibilities outside the ten core subject pages: `encyclopedia.html`, `reading-writing.html`, and `student-profile.html`. All three have now been changed to UUID-formatted fallback IDs. The regression test now covers all 26 identified pages that call the shared progress helper, including the core subjects, extra lessons, guided research, games, creative arts, connected practice and student profile. The latest expanded test commit is `697fc708e3053a4359186ad1daa95b24bf2f651a`; its workflow result is pending observation and must be checked before this expanded sweep is marked CI-passed.

The scan found no further timestamp-prefixed save IDs in the other progress-calling pages checked. This check is limited to the current repository branch and the shared helper call sites; it does not prove that a live Supabase insert will succeed for every student, because guardian consent, RLS and account state remain runtime conditions.


### Additional learning activities — answer balance and cloud wiring — 9 December 2026

Extended practice answer choices are now rotated while preserving original answer indexes on the Encyclopedia quick knowledge check and extended challenge, Reading & Writing extended challenge, Creative Arts challenge, Guided Research challenge and Life Skills Check. The Life Skills page explicitly states that its quiz runs on-device and does not send a progress record; this privacy-preserving behaviour has been retained. No cloud progress tracking was added to that page.

Guided Research had a save handler that called `gmSaveStudentProgress` but did not load Supabase JS, `supabase-config.js`, or `student-cloud-progress.js`. Those script dependencies are now loaded at the end of the page so they are available before a learner can complete the quiz. A regression test checks this wiring. This remains subject to authenticated owner-side acceptance testing; CI only verifies source/test behaviour.

The new rotation changes and Guided Research helper connection are committed on the audit branch. Latest automated verification for these newest changes is pending; do not mark this group complete until the workflow result is checked.


### CI correction note — Life Skills renderer

The first CI run after adding answer rotation to the additional learning activities reported a JavaScript syntax error in the Life Skills renderer (one extra closing parenthesis). The 30 Node regression tests had all passed, but the static audit correctly rejected the page. The extra parenthesis has now been removed in `life-skills.html`. A fresh CI run for the corrected branch head is required before this additional activity batch is marked verified.


### Additional activity batch — verification result — 9 December 2026

The Life Skills syntax correction and all preceding answer-rotation, UUID, and Guided Research helper-wiring changes are included in the successful PR workflow run **48230494928** (run number 538) for commit `dffc1b2a06909b617db3bab74802ca50f43aa9b8`. The 30 Node tests passed and the static audit passed after scanning 63 HTML files, 10 JavaScript files, 132 executable inline script blocks and 621 local href/src references. The earlier failed run 48230389647 is retained in the audit history; it exposed the extra parenthesis and is superseded by the successful corrected run.

The SVG source review also confirmed that sampled English, Science, Geography, History and Computer Studies illustration files have semantic SVG titles/descriptions and valid viewBoxes. The corresponding core page image tags have alt text. This is a sampled source inspection, not a visual device rendering review of all 99 SVG assets.

**Newly source-verified changes:** answer rotation in Encyclopedia (quick check and extended challenge), Reading & Writing, Creative Arts, Guided Research and Life Skills; Guided Research now loads its required Supabase/progress helper scripts. Life Skills remains deliberately local-only per its own notice. Real-device usability and authenticated cloud writes remain owner acceptance tasks.


### Extra subject lesson quizzes — answer-order improvement — 9 December 2026

The five-question lesson quizzes in `english-extra.html`, `math-extra.html`, `science-extra.html`, `computer-extra.html` and `social-extra.html` now rotate the existing answer buttons by lesson. The original inline answer indexes remain attached to their original buttons, so the existing answer key and scoring logic are preserved. This removes a predictable first-choice pattern in several of these short lesson quizzes without rewriting their educational content.

A regression test now checks that all five extra subject pages include the button-rotation logic. Commit `56cd675acfe3e2536093040a0ea08306d1d6952e` contains the test update; the latest workflow for this newest group is still pending observation at the time of this package note. The existing successful workflow 48230494928 verifies the preceding batch, not this newer five-page addition.


### Advanced Learning check-in — answer-order improvement — 9 December 2026

The five-question Advanced Learning check-in now rotates displayed answer choices by question index while passing the original answer index into the existing scoring function. This preserves its keyed answers and explanations. A regression test covers the original-index mapping. Commit `30ec7c85af190c6242b0f9e006abbbd42fb2bba5` contains the new test; automated workflow verification for the extra-subject and Advanced Learning answer-order updates remains pending at the time of this note.


### Extra-subject and Advanced Learning verification — 9 December 2026

The five extra subject lesson pages and Advanced Learning answer-order changes are included in successful workflow run **48230782609** (run number 546), associated with commit `30ec7c85af190c6242b0f9e006abbbd42fb2bba5`. The authenticated student-progress tests and static audit both passed. The static audit parses all inline scripts and checks local references, so it also verified the Life Skills syntax correction and the Guided Research script wiring included earlier in this branch. The owner Android run sheet now contains a focused checklist for these changed activities.

The latest code verification therefore covers the answer-order changes across the additional practice pages and the broader progress-ID caller audit. It does not replace live cloud-write testing or the owner's Android audio/interaction checks.


### Exact regression-test count — latest successful code workflow

The detailed job log for successful workflow **48230782609** (run number 546) confirms **32 tests passed, 0 failed**. This includes the expanded progress-ID caller audit, subject and additional-activity answer-order mapping checks, Guided Research helper wiring, and the existing authenticated progress-helper tests.


### Latest audit scan totals — repair branch

For successful workflow **48230782609** (run number 546), the static audit scanned **63 HTML files**, **10 JavaScript files**, parsed **137 executable inline script blocks**, and checked **621 local href/src references**. The 132-inline-script figure in the older main-branch snapshot above is historical and should not be confused with this later repair-branch scan.

## 10. Continued learning-area and illustration audit — 9 December 2026

The next page-by-page review covered english-9.html, english-story-studio.html, dictionary.html, picture-stories.html, discovery-creativity.html, homework.html and life-skills.html.

### Picture Stories — source mapping verified

- Confirmed **8 books** are present: Space Adventure, ABC Picture Book, Little Science Book, Wonderful World, How Earth Got Its Patches, Learning Together, Mr Hare and the Jackal, and Leo Finds His Mighty Roar.
- Confirmed all **70 non-ABC story pages** reference an existing illustration key in the page's embedded picture catalogue.
- Confirmed the ABC book uses a separate matching illustration catalogue for its letter pages, with matching descriptive alt-text entries and mapped SVG assets where provided.
- Added a regression test to check the eight-book catalogue, every page-to-illustration mapping, ABC illustration keys and the existence of mapped SVG files.
- Latest workflow run **48232558280** (run 553) passed **33 tests, 0 failed** and the static repository audit passed. This includes the new Picture Stories mapping test.
- This is a source-data and path audit. It does not claim that every illustration has been visually inspected on a Samsung phone or that every image renders correctly in Android Chrome.

### Other page checks

- English Story Studio: the four comprehension questions match the story text; completion triggers a protected progress-save attempt; the writing area remains device-local and is not uploaded.
- Dictionary: word definitions, example sentences and search/filter logic were reviewed; learner practice sentences are stored locally on the device.
- Discovery & Creativity: reviewed the visible starter activities and answer keys; no obvious mismatch found in the sampled activities. Full age-level and curriculum review remains open.
- Homework: the page clearly separates Supabase-protected classroom homework from older local Teacher/Student/Parent demonstration tabs. Its warning explicitly says not to enter real children's personal information in the local demonstration.
- Life Skills: privacy-preserving local-only quiz behaviour remains in place; no cloud progress upload was added.

### Still outstanding

- Full visual inspection of the complete illustration library and real-device image rendering.
- Broader factual accuracy, age suitability, reading-level and curriculum review across all lesson and story pages.
- Owner Android checks, especially AI Teacher audio, voice output settings, actual account boundaries, cloud-save confirmation, and navigation.
- Live Supabase security and consent verification must remain read-only until the owner explicitly approves any production change.

## 11. Extra subject lesson content review — 9 December 2026

Reviewed the five-question lesson sets and answer explanations in English, Mathematics, Science, Computer Studies and Social Studies extra-lesson pages.

- English: noun identification, subject-verb agreement, story character, spelling of “friend”, and question-mark use. Sampled answers and explanations agree with the prompts.
- Mathematics: division, half of eight, triangle sides, metres-to-centimetres conversion and multiplication. Answer keys and explanations agree with the displayed choices.
- Science: photosynthesis, heart function, states of matter, Earth's place in the Solar System and renewable solar energy. Sampled answers agree with the questions.
- Computer Studies: keyboard as input device, password privacy, folder purpose, algorithm meaning and sensor detection. Answer keys align with the intended beginner concepts.
- Social Studies: opposite compass direction, firefighter role, respectful behaviour, water conservation and learning about cultures. Answer keys align with the displayed choices.
- The answer-order rotation remains separate from original answer indexes, as covered by the existing regression tests.

This is a targeted source review of five short quiz sets, not a complete curriculum, age-band, accessibility or expert subject-matter review. Continue broader content review page by page.
