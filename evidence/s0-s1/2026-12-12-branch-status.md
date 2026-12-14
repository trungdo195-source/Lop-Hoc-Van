# S0/S1 branch status — 2026-12-12

Base commit is `3fcb9426120e82b6e9b2fd8632fb9852696447ac` on `dev/s0-s1`. No commit was created. Results below describe tested S0/S1 branches only. No whole acceptance TC has been fully run. These branch results do not change the R1.1 register or turn a partial branch result into a whole-case PASS.

## PASS — tested branches

- `REQ-ATT-002 / TC-ATT-002`: the attendance domain returns present before and at `17:45:00`, late at `17:45:01`, not-open before opening, and closed at `18:45:00`. This is a pure domain test; live clock-boundary acceptance remains NOT RUN.
- `REQ-CARD-002 / TC-CARD-002`: unit tests verify markers `01` circle `#0055C7`, `02` square `#7825B5`, `03` and stable IDs for four or more duplicate names. UI rendering and actual card scanning remain NOT RUN.
- `REQ-ORG-001 / TC-ORG-001`: the running app returns five fixture groups. Live API returns eleven 9A sessions: one current demo session and ten synthetic history sessions. The 9A roster returns eleven fixture students. No 9B attendance workflow was tested.
- `REQ-RBAC-002 / TC-RBAC-002`: the support fixture can read 9A, is denied 9B, is denied account creation, and loses attendance-write and history access after those permissions are revoked. Other resources and the full permission matrix remain NOT RUN.
- `REQ-STU-003 / TC-STU-003`: API returns `DUPLICATE_NAME` before creation; confirmation creates a separate stable ID and returns the matching IDs. No existing record is merged. UI confirmation interaction remains NOT RUN.
- `REQ-B02-002 / TC-B02-002`: database integration verifies one attendance row for a student/session, identical operation replay after closure, changed-payload conflict, and permission revocation at the write boundary. Network loss, unknown acknowledgement, reconnect, and multi-device behavior remain NOT RUN.
- `REQ-ATT-009 / TC-ATT-009`: live API returns ten seeded synthetic history rows for the fixture student. Five-row default UI, group/time presentation, and fee fixture display remain NOT RUN.
- `REQ-B02-001 / TC-B02-001`: live Owner fixture login, group read, integration logout, and server-session revocation pass. Public signup is absent from the implemented routes. Full account isolation remains NOT RUN.
- `REQ-RBAC-001 / TC-RBAC-001` and `REQ-B02-004 / TC-B02-004`: Owner login and denied support administration pass. Two-admin parity, all mother-role decisions, and the complete deny matrix remain NOT RUN.

## NOT RUN — whole cases or untested branches

Every whole acceptance TC remains NOT RUN because its complete `given_s0_s1 / when_s0_s1 / expected_s0_s1` was not exercised. The whole `TC-ATT-001` through `TC-ATT-009`, `TC-STU-001` through `TC-STU-003`, `TC-CARD-001`, `TC-CARD-002`, and `TC-UI-001` remain NOT RUN. The whole `TC-B02-001`, `TC-B02-002`, `TC-B02-004`, `TC-RBAC-001`, `TC-RBAC-002`, and `TC-RBAC-003` remain NOT RUN despite the branch checks above.

`TC-B02-003`, `TC-GOV-001` through `TC-GOV-004`, all `REV-T` and `UI-REV-T` review cases, `TC-ATT-004` cancellation/absence rules, correction and audit behavior, due-session finalization, scroll/focus retention, sequential `1.2` second feedback, camera/QR scanning, and the complete network-loss paths remain NOT RUN.

Windows browser interaction, iPad Safari, and phone acceptance are NOT RUN. They require Owner-side device evidence. SEC is NOT VERIFIED. No current software test is BLOCKED. Earlier harness, network, startup, and API failures were corrected and rerun; see the execution record.
